# 🔐 SECURITY DOCUMENTATION

Comprehensive security implementation and best practices for Unimart University Bookstore.

---

## 🎯 Security Overview

### Security Principles
1. **Defense in Depth:** Multiple layers of security
2. **Least Privilege:** Minimum necessary permissions
3. **Fail Secure:** System fails to secure state
4. **Security by Design:** Built-in from the start

---

## 🔑 Authentication & Authorization

### JWT Implementation

**Token Structure:**
```json
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "userId": 1,
    "email": "student@university.edu",
    "role": "student",
    "iat": 1701234567,
    "exp": 1701838367
  }
}
```

**Security Features:**
- Token expiration (7 days)
- HS256 signing algorithm
- Secure secret key (256-bit minimum)
- httpOnly cookies (recommended for production)

**Implementation:**
```javascript
// Token generation
const token = jwt.sign(
  { userId: user.id, email: user.email, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// Token verification
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

### Password Security

**Hashing:**
- Algorithm: bcrypt
- Salt rounds: 10
- Never store plain text passwords

```javascript
// Hash password
const hashedPassword = await bcrypt.hash(password, 10);

// Verify password
const isMatch = await bcrypt.compare(password, hashedPassword);
```

**Password Requirements:**
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- Special characters recommended

### Role-Based Access Control (RBAC)

**User Roles:**
```javascript
const ROLES = {
  STUDENT: 'student',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin'
};
```

**Permission Matrix:**

| Resource | Student | Admin | Super Admin |
|----------|---------|-------|-------------|
| Browse Products | ✅ | ✅ | ✅ |
| Create Order | ✅ | ✅ | ✅ |
| Manage Products | ❌ | ✅ | ✅ |
| Manage Orders | ❌ | ✅ | ✅ |
| View All Users | ❌ | ✅ | ✅ |
| System Settings | ❌ | ❌ | ✅ |

**Middleware Implementation:**
```javascript
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }
    next();
  };
};

// Usage
router.get('/admin/dashboard', authenticate, authorize('admin', 'super_admin'), getDashboard);
```

---

## 🛡️ Input Validation & Sanitization

### Express Validator

**Registration Validation:**
```javascript
const registerValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email required'),
  body('password')
    .isLength({ min: 8 })
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must be 8+ chars with uppercase, lowercase, and number'),
  body('firstName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .escape()
    .withMessage('First name: 2-50 characters'),
  body('studentId')
    .optional()
    .trim()
    .matches(/^[0-9]{7}$/)
    .withMessage('Student ID must be 7 digits')
];
```

**Product Input Validation:**
```javascript
const productValidation = [
  body('name')
    .trim()
    .isLength({ min: 3, max: 200 })
    .escape(),
  body('price')
    .isFloat({ min: 0.01 })
    .withMessage('Price must be positive'),
  body('stockQuantity')
    .isInt({ min: 0 })
    .withMessage('Stock must be non-negative'),
  body('sku')
    .matches(/^[A-Z0-9-]+$/)
    .withMessage('SKU: uppercase letters, numbers, hyphens only')
];
```

### XSS Prevention

**Strategies:**
1. Input sanitization with `escape()`
2. Output encoding in React (automatic)
3. Content Security Policy headers
4. No `dangerouslySetInnerHTML` without sanitization

**CSP Header:**
```javascript
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    scriptSrc: ["'self'"],
    imgSrc: ["'self'", "data:", "https:"],
    connectSrc: ["'self'", "https://api.unimart.edu"]
  }
}));
```

---

## 💉 SQL Injection Prevention

### Parameterized Queries

**ALWAYS use parameterized queries:**
```javascript
// ✅ SAFE - Parameterized
const result = await pool.query(
  'SELECT * FROM users WHERE email = $1',
  [email]
);

// ❌ UNSAFE - String concatenation
const result = await pool.query(
  `SELECT * FROM users WHERE email = '${email}'`
);
```

**Complex Query Example:**
```javascript
const searchProducts = async (searchTerm, categoryId) => {
  const query = `
    SELECT p.*, c.name as category_name
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.deleted_at IS NULL
      AND ($1 IS NULL OR p.name ILIKE $1)
      AND ($2 IS NULL OR p.category_id = $2)
    ORDER BY p.created_at DESC
  `;
  
  return await pool.query(query, [
    searchTerm ? `%${searchTerm}%` : null,
    categoryId || null
  ]);
};
```

---

## 🔒 Data Protection

### Sensitive Data Handling

**Environment Variables:**
```bash
# Never commit to Git
.env
.env.local
.env.production

# Use .env.example as template
DB_PASSWORD=<your_password_here>
JWT_SECRET=<generate_secure_key>
```

**Generate Secure Keys:**
```bash
# JWT secret (256-bit)
openssl rand -base64 32

# Session secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Database Security

**Connection Security:**
```javascript
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: true } : false
});
```

**Column-Level Encryption (for sensitive data):**
```sql
-- Store encrypted payment info
CREATE EXTENSION IF NOT EXISTS pgcrypto;

INSERT INTO payment_methods (user_id, encrypted_data)
VALUES ($1, pgp_sym_encrypt($2, 'encryption_key'));
```

### Soft Deletes
```javascript
// Never permanently delete user data
const deleteUser = async (userId) => {
  return await pool.query(
    'UPDATE users SET deleted_at = NOW() WHERE id = $1',
    [userId]
  );
};
```

---

## 🚦 Rate Limiting

### Express Rate Limit

**Global Rate Limit:**
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: {
    status: 'error',
    message: 'Too many requests, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

app.use('/api', limiter);
```

**Strict Rate Limit (Auth Endpoints):**
```javascript
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 login attempts per 15 minutes
  skipSuccessfulRequests: true,
  message: {
    status: 'error',
    message: 'Too many login attempts, please try again later.'
  }
});

router.post('/auth/login', authLimiter, login);
```

---

## 🔐 HTTPS & Transport Security

### SSL/TLS Configuration

**Nginx SSL (Production):**
```nginx
server {
    listen 443 ssl http2;
    server_name api.unimart.edu;

    ssl_certificate /etc/letsencrypt/live/api.unimart.edu/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.unimart.edu/privkey.pem;

    # Strong SSL configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers 'ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256';
    ssl_prefer_server_ciphers off;

    # HSTS
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Other security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
```

### Helmet.js Security Headers

```javascript
const helmet = require('helmet');

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));
```

---

## 🛒 Transaction Security

### Order Processing

**ACID Compliance:**
```javascript
const createOrder = async (userId, items, shippingInfo) => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // 1. Create order
    const orderResult = await client.query(
      'INSERT INTO orders (user_id, total, status) VALUES ($1, $2, $3) RETURNING id',
      [userId, total, 'pending']
    );
    
    // 2. Insert order items
    for (const item of items) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
        [orderResult.rows[0].id, item.productId, item.quantity, item.price]
      );
      
      // 3. Update inventory with row locking
      const stockResult = await client.query(
        'UPDATE products SET stock_quantity = stock_quantity - $1 WHERE id = $2 AND stock_quantity >= $1 RETURNING stock_quantity',
        [item.quantity, item.productId]
      );
      
      if (stockResult.rowCount === 0) {
        throw new Error(`Insufficient stock for product ${item.productId}`);
      }
    }
    
    await client.query('COMMIT');
    return orderResult.rows[0];
    
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};
```

### Inventory Locking

**Pessimistic Locking:**
```sql
BEGIN;
SELECT stock_quantity FROM products WHERE id = $1 FOR UPDATE;
-- Process order
UPDATE products SET stock_quantity = stock_quantity - $2 WHERE id = $1;
COMMIT;
```

---

## 📤 File Upload Security

### Multer Configuration

```javascript
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: './uploads/products',
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(7)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, and WebP allowed.'), false);
  }
};

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB max
  },
  fileFilter
});
```

---

## 🔍 Logging & Monitoring

### Winston Logger

**Security Events to Log:**
```javascript
const logger = require('./utils/logger');

// Login attempts
logger.info('Login attempt', { email, ip: req.ip, success: true });
logger.warn('Failed login attempt', { email, ip: req.ip });

// Unauthorized access
logger.warn('Unauthorized access attempt', { 
  user: req.user?.id, 
  resource: req.originalUrl,
  ip: req.ip 
});

// Admin actions
logger.info('Admin action', { 
  admin: req.user.id, 
  action: 'product_deleted', 
  target: productId 
});
```

**Log Rotation:**
```javascript
const winston = require('winston');
require('winston-daily-rotate-file');

const transport = new winston.transports.DailyRotateFile({
  filename: 'logs/security-%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  maxSize: '20m',
  maxFiles: '30d'
});
```

---

## 🚨 Error Handling

### Secure Error Responses

```javascript
const errorHandler = (err, req, res, next) => {
  logger.error('Error occurred', {
    error: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method,
    user: req.user?.id
  });

  // Don't leak internal errors in production
  if (process.env.NODE_ENV === 'production') {
    return res.status(500).json({
      status: 'error',
      message: 'An error occurred. Please try again later.'
    });
  }

  res.status(500).json({
    status: 'error',
    message: err.message,
    stack: err.stack
  });
};
```

---

## 📋 Security Checklist

### Pre-Production
- [ ] All environment variables secured
- [ ] JWT secret is strong (256-bit)
- [ ] Database passwords are complex
- [ ] HTTPS/SSL configured
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] Parameterized queries everywhere
- [ ] File upload restrictions in place
- [ ] Security headers configured (Helmet)
- [ ] CORS properly configured
- [ ] Error messages don't leak info
- [ ] Logging covers security events

### Infrastructure
- [ ] Firewall configured (UFW/iptables)
- [ ] SSH key-based auth only
- [ ] PostgreSQL listens on localhost only
- [ ] Regular security updates
- [ ] Fail2Ban configured
- [ ] Backup system in place
- [ ] Monitoring alerts configured

### Code Review
- [ ] No hardcoded secrets
- [ ] No SQL string concatenation
- [ ] No `eval()` or `dangerouslySetInnerHTML`
- [ ] All user input validated
- [ ] All database queries use parameters
- [ ] Authentication on sensitive routes
- [ ] Authorization checks on admin actions

---

## 🔄 Security Maintenance

### Regular Tasks

**Weekly:**
- Review security logs
- Check for failed login attempts
- Monitor rate limit triggers

**Monthly:**
- Update dependencies (`npm audit`)
- Review user permissions
- Test backup restoration

**Quarterly:**
- Security penetration testing
- Review and update security policies
- Dependency security audit

### Incident Response

1. **Detection:** Monitor logs, alerts
2. **Analysis:** Identify scope and impact
3. **Containment:** Isolate affected systems
4. **Eradication:** Remove vulnerability
5. **Recovery:** Restore normal operations
6. **Lessons Learned:** Update procedures

---

## 📚 Security Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [Express Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [PostgreSQL Security](https://www.postgresql.org/docs/current/security.html)

---

**Document Version:** 1.0.0  
**Last Updated:** December 2024
