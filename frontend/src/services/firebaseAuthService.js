// Firebase Authentication Service
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import api from './api';

const authService = {
  // Register new user
  register: async (userData) => {
    try {
      // Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        userData.email,
        userData.password
      );

      const user = userCredential.user;

      // Update profile with display name
      await updateProfile(user, {
        displayName: `${userData.firstName} ${userData.lastName}`
      });

      // Create user document in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        studentId: userData.studentId || null,
        role: 'student',
        phone: null,
        emailVerified: false,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });

      // Get ID token
      const token = await user.getIdToken();

      return {
        status: 'success',
        data: {
          token,
          user: {
            id: user.uid,
            email: user.email,
            firstName: userData.firstName,
            lastName: userData.lastName,
            role: 'student'
          }
        }
      };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Login user
  login: async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Get user data from Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const userData = userDoc.data();

      // Get ID token
      const token = await user.getIdToken();

      return {
        status: 'success',
        data: {
          token,
          user: {
            id: user.uid,
            email: user.email,
            firstName: userData?.firstName,
            lastName: userData?.lastName,
            role: userData?.role || 'student'
          }
        }
      };
    } catch (error) {
      if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
        throw new Error('Invalid email or password');
      }
      throw new Error(error.message);
    }
  },

  // Logout user
  logout: async () => {
    try {
      await signOut(auth);
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Get current user
  getCurrentUser: async () => {
    try {
      const user = auth.currentUser;
      if (!user) return null;

      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const userData = userDoc.data();
      const token = await user.getIdToken();

      return {
        status: 'success',
        data: {
          token,
          user: {
            id: user.uid,
            email: user.email,
            firstName: userData?.firstName,
            lastName: userData?.lastName,
            role: userData?.role || 'student',
            emailVerified: user.emailVerified
          }
        }
      };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Reset password
  resetPassword: async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return { status: 'success', message: 'Password reset email sent' };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Auth state observer
  onAuthStateChange: (callback) => {
    return onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const userData = userDoc.data();
        const token = await user.getIdToken();
        
        callback({
          id: user.uid,
          email: user.email,
          firstName: userData?.firstName,
          lastName: userData?.lastName,
          role: userData?.role || 'student',
          token
        });
      } else {
        callback(null);
      }
    });
  }
};

export default authService;
