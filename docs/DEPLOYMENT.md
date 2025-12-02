# 🚀 DEPLOYMENT GUIDE

Complete deployment instructions for Unimart University Bookstore application.

---

## 📋 Prerequisites

### Required Software
- **Node.js:** v16.0.0 or higher
- **PostgreSQL:** v14.0 or higher
- **npm:** v8.0.0 or higher
- **Git:** For version control

### Optional (Recommended)
- **Docker & Docker Compose:** For containerized deployment
- **Nginx:** As reverse proxy
- **PM2:** For process management
- **Redis:** For caching and sessions

---

## 🏗️ Development Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd unimart
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create environment file
cp .env.example .env

# Edit .env with your configuration
nano .env
```

**Environment Variables:**
```env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=unimart_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:3000
```

### 3. Database Setup
```bash
# Create database
createdb unimart_db

# Run migrations
psql -U postgres -d unimart_db -f migrations/init_schema.sql

# Verify
psql -U postgres -d unimart_db -c "\dt"
```

### 4. Start Backend Server
```bash
npm run dev
# Server runs on http://localhost:5000
```

### 5. Frontend Setup
```bash
cd ../frontend
npm install

# Create environment file
echo "REACT_APP_API_URL=http://localhost:5000/api/v1" > .env

# Start development server
npm start
# App runs on http://localhost:3000
```

---

## 🐳 Docker Deployment

### 1. Create Docker Files

**backend/Dockerfile:**
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
```

**frontend/Dockerfile:**
```dockerfile
FROM node:16-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### 2. Docker Compose Configuration

**docker-compose.yml:**
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:14-alpine
    environment:
      POSTGRES_DB: unimart_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./backend/migrations/init_schema.sql:/docker-entrypoint-initdb.d/init.sql
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  backend:
    build: ./backend
    environment:
      NODE_ENV: production
      DB_HOST: postgres
      DB_PORT: 5432
      DB_NAME: unimart_db
      DB_USER: postgres
      DB_PASSWORD: ${DB_PASSWORD}
      JWT_SECRET: ${JWT_SECRET}
      REDIS_HOST: redis
    depends_on:
      - postgres
      - redis
    ports:
      - "5000:5000"

  frontend:
    build: ./frontend
    depends_on:
      - backend
    ports:
      - "80:80"

volumes:
  postgres_data:
```

### 3. Deploy with Docker
```bash
# Build and start containers
docker-compose up -d

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

---

## ☁️ Production Deployment (Ubuntu/Debian)

### 1. Server Preparation
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Nginx
sudo apt install -y nginx

# Install PM2 globally
sudo npm install -g pm2
```

### 2. Setup PostgreSQL
```bash
# Switch to postgres user
sudo -u postgres psql

# Create database and user
CREATE DATABASE unimart_db;
CREATE USER unimart_user WITH ENCRYPTED PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE unimart_db TO unimart_user;
\q

# Run migrations
psql -U unimart_user -d unimart_db -f /path/to/migrations/init_schema.sql
```

### 3. Deploy Backend
```bash
# Clone repository
cd /var/www
git clone <repository-url> unimart
cd unimart/backend

# Install dependencies
npm ci --only=production

# Create production .env
cat > .env << EOF
NODE_ENV=production
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=unimart_db
DB_USER=unimart_user
DB_PASSWORD=secure_password
JWT_SECRET=$(openssl rand -base64 32)
FRONTEND_URL=https://unimart.edu
EOF

# Start with PM2
pm2 start server.js --name unimart-api
pm2 save
pm2 startup
```

### 4. Build and Deploy Frontend
```bash
cd ../frontend

# Install dependencies
npm ci

# Build for production
REACT_APP_API_URL=https://api.unimart.edu/api/v1 npm run build

# Copy to web root
sudo cp -r build /var/www/html/unimart
```

### 5. Configure Nginx

**/etc/nginx/sites-available/unimart:**
```nginx
# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name unimart.edu www.unimart.edu;
    return 301 https://$server_name$request_uri;
}

# Frontend
server {
    listen 443 ssl http2;
    server_name unimart.edu www.unimart.edu;

    ssl_certificate /etc/letsencrypt/live/unimart.edu/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/unimart.edu/privkey.pem;

    root /var/www/html/unimart;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}

# Backend API
server {
    listen 443 ssl http2;
    server_name api.unimart.edu;

    ssl_certificate /etc/letsencrypt/live/api.unimart.edu/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.unimart.edu/privkey.pem;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**Enable site:**
```bash
sudo ln -s /etc/nginx/sites-available/unimart /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 6. SSL with Let's Encrypt
```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain certificates
sudo certbot --nginx -d unimart.edu -d www.unimart.edu
sudo certbot --nginx -d api.unimart.edu

# Auto-renewal (already configured)
sudo certbot renew --dry-run
```

---

## 🔒 Security Hardening

### 1. Firewall (UFW)
```bash
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw enable
```

### 2. Fail2Ban
```bash
sudo apt install -y fail2ban
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

### 3. Environment Security
```bash
# Secure .env file
chmod 600 /var/www/unimart/backend/.env
chown www-data:www-data /var/www/unimart/backend/.env
```

### 4. PostgreSQL Security
```bash
# Edit postgresql.conf
sudo nano /etc/postgresql/14/main/postgresql.conf

# Set:
listen_addresses = 'localhost'
max_connections = 100

# Edit pg_hba.conf
sudo nano /etc/postgresql/14/main/pg_hba.conf

# Set local connections to md5
local   all   all   md5

# Restart
sudo systemctl restart postgresql
```

---

## 📊 Monitoring

### 1. PM2 Monitoring
```bash
# View process status
pm2 status

# View logs
pm2 logs unimart-api

# Monitor resources
pm2 monit
```

### 2. Nginx Logs
```bash
# Access logs
tail -f /var/log/nginx/access.log

# Error logs
tail -f /var/log/nginx/error.log
```

### 3. PostgreSQL Monitoring
```bash
# Check connections
sudo -u postgres psql -c "SELECT * FROM pg_stat_activity;"

# Database size
sudo -u postgres psql -c "SELECT pg_size_pretty(pg_database_size('unimart_db'));"
```

---

## 🔄 Continuous Deployment

### GitHub Actions Workflow

**.github/workflows/deploy.yml:**
```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to server
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USER }}
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            cd /var/www/unimart
            git pull origin main
            cd backend && npm ci --only=production
            pm2 restart unimart-api
            cd ../frontend && npm ci && npm run build
            sudo cp -r build /var/www/html/unimart
            sudo systemctl reload nginx
```

---

## 🔧 Maintenance

### Backup Database
```bash
# Create backup directory
mkdir -p /var/backups/unimart

# Backup script
cat > /usr/local/bin/backup-unimart.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/var/backups/unimart"
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U unimart_user unimart_db | gzip > $BACKUP_DIR/unimart_$DATE.sql.gz
find $BACKUP_DIR -mtime +7 -delete
EOF

chmod +x /usr/local/bin/backup-unimart.sh

# Cron job (daily at 2 AM)
echo "0 2 * * * /usr/local/bin/backup-unimart.sh" | sudo crontab -
```

### Update Application
```bash
cd /var/www/unimart
git pull origin main
cd backend && npm ci --only=production
pm2 restart unimart-api
```

---

## 📝 Deployment Checklist

- [ ] Database created and migrated
- [ ] Environment variables configured
- [ ] SSL certificates installed
- [ ] Firewall configured
- [ ] PM2 process running
- [ ] Nginx configured and reloaded
- [ ] Backup system in place
- [ ] Monitoring enabled
- [ ] DNS records updated
- [ ] Test all endpoints
- [ ] Load testing completed

---

**Last Updated:** December 2024  
**Deployment Version:** 1.0.0
