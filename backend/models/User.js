/**
 * User Model - Firebase Version
 * Database operations for users collection in Firestore
 */

const { db, auth } = require('../config/firebase');
const bcrypt = require('bcryptjs');

class User {
  /**
   * Create new user in Firebase Auth and Firestore
   */
  static async create({ email, password, firstName, lastName, studentId, role = 'student' }) {
    try {
      // Create user in Firebase Authentication
      const userRecord = await auth.createUser({
        email,
        password,
        displayName: `${firstName} ${lastName}`,
        disabled: false
      });

      // Hash password for additional security layer (optional)
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user document in Firestore
      const userData = {
        email,
        passwordHash: hashedPassword,
        firstName,
        lastName,
        studentId: studentId || null,
        role,
        phone: null,
        emailVerified: false,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await db.collection('users').doc(userRecord.uid).set(userData);

      // Set custom claims for role
      await auth.setCustomUserClaims(userRecord.uid, { role });

      return {
        id: userRecord.uid,
        email: userRecord.email,
        firstName,
        lastName,
        studentId,
        role,
        createdAt: userData.createdAt
      };
    } catch (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }
  }

  /**
   * Find user by email
   */
  static async findByEmail(email) {
    try {
      const usersRef = db.collection('users');
      const snapshot = await usersRef.where('email', '==', email).where('isActive', '==', true).limit(1).get();
      
      if (snapshot.empty) {
        return null;
      }

      const doc = snapshot.docs[0];
      return {
        id: doc.id,
        ...doc.data()
      };
    } catch (error) {
      throw new Error(`Failed to find user: ${error.message}`);
    }
  }

  /**
   * Find user by ID
   */
  static async findById(id) {
    try {
      const doc = await db.collection('users').doc(id).get();
      
      if (!doc.exists || doc.data().isActive === false) {
        return null;
      }

      return {
        id: doc.id,
        ...doc.data()
      };
    } catch (error) {
      throw new Error(`Failed to find user: ${error.message}`);
    }
  }

  /**
   * Compare password
   */
  static async comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  /**
   * Update user profile
   */
  static async update(id, updates) {
    try {
      const allowedFields = ['firstName', 'lastName', 'phone'];
      const updateData = {};
      
      Object.keys(updates).forEach(key => {
        if (allowedFields.includes(key)) {
          updateData[key] = updates[key];
        }
      });

      if (Object.keys(updateData).length === 0) {
        throw new Error('No valid fields to update');
      }

      updateData.updatedAt = new Date();

      await db.collection('users').doc(id).update(updateData);

      // Update Firebase Auth display name if changed
      if (updateData.firstName || updateData.lastName) {
        const user = await this.findById(id);
        await auth.updateUser(id, {
          displayName: `${user.firstName} ${user.lastName}`
        });
      }

      return await this.findById(id);
    } catch (error) {
      throw new Error(`Failed to update user: ${error.message}`);
    }
  }

  /**
   * Get all users (admin only)
   */
  static async findAll(limit = 50, startAfter = null) {
    try {
      let query = db.collection('users')
        .orderBy('createdAt', 'desc')
        .limit(limit);

      if (startAfter) {
        const startDoc = await db.collection('users').doc(startAfter).get();
        query = query.startAfter(startDoc);
      }

      const snapshot = await query.get();
      const users = [];

      snapshot.forEach(doc => {
        users.push({
          id: doc.id,
          ...doc.data()
        });
      });

      return users;
    } catch (error) {
      throw new Error(`Failed to get users: ${error.message}`);
    }
  }

  /**
   * Deactivate user account
   */
  static async deactivate(id) {
    try {
      await db.collection('users').doc(id).update({
        isActive: false,
        deletedAt: new Date(),
        updatedAt: new Date()
      });

      await auth.updateUser(id, { disabled: true });
    } catch (error) {
      throw new Error(`Failed to deactivate user: ${error.message}`);
    }
  }
}

module.exports = User;
