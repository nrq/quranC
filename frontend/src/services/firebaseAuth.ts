import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

export interface User {
  id: string;
  email: string;
  name: string;
  preferences: {
    language: string;
    theme: 'light' | 'dark';
    fontSize: number;
  };
  bookmarks: Array<{
    surah: number;
    ayah: number;
    timestamp: Date;
  }>;
  readingProgress: Array<{
    surah: number;
    ayah: number;
    completed: boolean;
    timestamp: Date;
  }>;
}

export const firebaseAuth = {
  // Register new user
  async register(name: string, email: string, password: string): Promise<User> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update profile with display name
      await updateProfile(user, { displayName: name });

      // Create user document in Firestore
      const userData: Omit<User, 'id'> = {
        email: user.email!,
        name: name,
        preferences: {
          language: 'en',
          theme: 'light',
          fontSize: 16
        },
        bookmarks: [],
        readingProgress: []
      };

      await setDoc(doc(db, 'users', user.uid), userData);

      return {
        id: user.uid,
        ...userData
      };
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Login user
  async login(email: string, password: string): Promise<User> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Get user data from Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (!userDoc.exists()) {
        throw new Error('User data not found');
      }

      const userData = userDoc.data();
      return {
        id: user.uid,
        ...userData
      } as User;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Logout user
  async logout(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Get current user
  async getCurrentUser(): Promise<User | null> {
    try {
      const user = auth.currentUser;
      if (!user) return null;

      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (!userDoc.exists()) {
        return null;
      }

      const userData = userDoc.data();
      return {
        id: user.uid,
        ...userData
      } as User;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Listen to auth state changes
  onAuthStateChanged(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (!firebaseUser) {
        callback(null);
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        
        if (!userDoc.exists()) {
          callback(null);
          return;
        }

        const userData = userDoc.data();
        callback({
          id: firebaseUser.uid,
          ...userData
        } as User);
      } catch (error) {
        callback(null);
      }
    });
  }
}; 