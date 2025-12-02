require('dotenv').config();
const app = require('./app');
const { db } = require('./config/firebase');

const PORT = process.env.PORT || 5000;

// Test Firebase connection
const startServer = async () => {
  try {
    // Test Firestore connection
    await db.collection('_health').doc('check').set({ 
      status: 'connected',
      timestamp: new Date()
    });
    console.log('✅ Firebase connected successfully');

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📍 Environment: ${process.env.NODE_ENV}`);
      console.log(`🔗 API: http://localhost:${PORT}/api/v1`);
      console.log('🔥 Using Firebase for database and authentication');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    console.error('Make sure Firebase is properly configured in backend/config/firebase.js');
    process.exit(1);
  }
};

startServer();
