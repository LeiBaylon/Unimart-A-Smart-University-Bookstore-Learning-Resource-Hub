# 🔥 Firebase Setup Guide

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: **Unimart University Bookstore**
4. Enable Google Analytics (optional)
5. Create project

## Step 2: Enable Authentication

1. In Firebase Console, go to **Build** > **Authentication**
2. Click **Get Started**
3. Enable **Email/Password** authentication
4. (Optional) Enable **Google** sign-in

## Step 3: Create Firestore Database

1. Go to **Build** > **Firestore Database**
2. Click **Create database**
3. Start in **Production mode** (or Test mode for development)
4. Choose a location (e.g., us-central)
5. Click **Enable**

## Step 4: Setup Storage

1. Go to **Build** > **Storage**
2. Click **Get Started**
3. Start in **Production mode** (or Test mode)
4. Click **Done**

## Step 5: Get Frontend Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to **Your apps**
3. Click **Web app** icon (</>)
4. Register app with nickname: "Unimart Frontend"
5. Copy the configuration object

**Update `frontend/.env`:**
```env
REACT_APP_API_URL=http://localhost:5000/api/v1

# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your_api_key_here
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

## Step 6: Get Backend Service Account

1. In Firebase Console, go to **Project Settings** > **Service accounts**
2. Click **Generate new private key**
3. Save the JSON file as `serviceAccountKey.json`
4. Move it to `backend/config/` directory

**⚠️ IMPORTANT:** Add to `.gitignore`:
```
backend/config/serviceAccountKey.json
```

**Alternative (Production):** Store as environment variable:
```env
FIREBASE_SERVICE_ACCOUNT='{"type":"service_account","project_id":"...","private_key":"..."}'
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
```

## Step 7: Setup Firestore Security Rules

In Firebase Console, go to **Firestore Database** > **Rules**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId || 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Products collection
    match /products/{productId} {
      allow read: if true; // Public read
      allow write: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Categories collection
    match /categories/{categoryId} {
      allow read: if true; // Public read
      allow write: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Cart collection
    match /carts/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Orders collection
    match /orders/{orderId} {
      allow read: if request.auth != null && 
                    (resource.data.userId == request.auth.uid || 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update: if request.auth != null && 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Reviews collection
    match /reviews/{reviewId} {
      allow read: if true;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

## Step 8: Setup Storage Security Rules

In Firebase Console, go to **Storage** > **Rules**:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Product images - public read, admin write
    match /products/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && 
                     firestore.get(/databases/(default)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // User uploads - authenticated users
    match /uploads/{userId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
  }
}
```

## Step 9: Initialize Firestore Collections

The backend will automatically create collections when data is added. You can also manually create them:

1. Go to **Firestore Database**
2. Click **Start collection**
3. Collection ID: `categories`
4. Add first document with auto-ID:
   ```json
   {
     "name": "Textbooks",
     "slug": "textbooks",
     "description": "Academic textbooks for all courses",
     "imageUrl": "",
     "createdAt": [timestamp]
   }
   ```

## Step 10: Test the Setup

Start the application:

```bash
# Backend
cd backend
npm start

# Frontend (new terminal)
cd frontend
npm start
```

Visit http://localhost:3000 and try:
- Register a new account
- Login
- Browse products
- Add items to cart

## Firestore Data Structure

```
/users/{userId}
  - email: string
  - firstName: string
  - lastName: string
  - role: string (student/admin/super_admin)
  - studentId: string
  - phone: string
  - emailVerified: boolean
  - createdAt: timestamp
  - updatedAt: timestamp

/products/{productId}
  - name: string
  - slug: string
  - sku: string
  - categoryId: string
  - description: string
  - price: number
  - compareAtPrice: number
  - stockQuantity: number
  - isbn: string
  - author: string
  - publisher: string
  - isRentable: boolean
  - rentalPrice: number
  - isFeatured: boolean
  - imageUrls: array
  - tags: array
  - createdAt: timestamp
  - updatedAt: timestamp
  - deletedAt: timestamp (nullable)

/categories/{categoryId}
  - name: string
  - slug: string
  - description: string
  - imageUrl: string
  - createdAt: timestamp

/carts/{userId}/items/{itemId}
  - productId: string
  - quantity: number
  - isRental: boolean
  - addedAt: timestamp

/orders/{orderId}
  - userId: string
  - orderNumber: string
  - status: string
  - items: array
  - subtotal: number
  - tax: number
  - shippingFee: number
  - total: number
  - shippingAddress: object
  - paymentMethod: string
  - paymentStatus: string
  - createdAt: timestamp
  - updatedAt: timestamp

/reviews/{reviewId}
  - productId: string
  - userId: string
  - rating: number
  - title: string
  - comment: string
  - createdAt: timestamp
```

## Advantages of Firebase

✅ **No Database Server Required** - Fully managed cloud database  
✅ **Real-time Updates** - Live data synchronization  
✅ **Built-in Authentication** - Email/password, Google, Facebook, etc.  
✅ **Scalable Storage** - Cloud file storage for images  
✅ **Offline Support** - Works offline with local cache  
✅ **Security Rules** - Declarative access control  
✅ **Free Tier** - Generous free usage limits  

## Free Tier Limits

- **Firestore:** 1GB storage, 50K reads/day, 20K writes/day
- **Authentication:** Unlimited users
- **Storage:** 5GB storage, 1GB/day downloads
- **Hosting:** 10GB storage, 360MB/day bandwidth

For a university bookstore, the free tier should be sufficient for development and moderate production use.

---

**Next Steps:**
1. Complete Firebase Console setup
2. Add credentials to `.env` files
3. Download and place service account key
4. Run the application
5. Test authentication and data operations
