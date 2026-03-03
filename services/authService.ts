import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  GoogleAuthProvider,
  signInWithCredential,
} from "firebase/auth";
import { auth } from "@/config/firebase";
import { LoginCreds, RegisterCreds, User } from "@/types/auth.types";

// Helper to extract only necessary user data
const sanitizeUser = (firebaseUser: any): User => ({
  uid: firebaseUser.uid,
  email: firebaseUser.email,
  displayName: firebaseUser.displayName,
  photoUrl: firebaseUser.photoURL,
  emailVerified: firebaseUser.emailVerified,
  phone: firebaseUser.phoneNumber,
});

export const loginWithEmail = async ({
  email,
  password,
}: LoginCreds): Promise<User> => {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return sanitizeUser(credential.user);
};

export const registerWithEmail = async ({
  email,
  password,
  displayName,
}: RegisterCreds): Promise<User> => {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName });
  // Refresh to get updated displayName
  await credential.user.reload();
  return sanitizeUser(auth.currentUser);
};

export const forgotPassword = async (email: string): Promise<void> => {
  return await sendPasswordResetEmail(auth, email);
};

export const loginWithGoogleCredential = async (
  idToken: string
): Promise<User> => {
  const googleCredential = GoogleAuthProvider.credential(idToken);
  const credential = await signInWithCredential(auth, googleCredential);
  return sanitizeUser(credential.user);
};

export const logout = async (): Promise<void> => {
  return await signOut(auth);
};