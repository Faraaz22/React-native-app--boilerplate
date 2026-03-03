import { useAuthStore } from "@/store/authStore";
import {
  loginWithEmail,
  registerWithEmail,
  forgotPassword,
  logout,
} from "@/services/authService";
import { LoginCreds, RegisterCreds } from "@/types/auth.types";

export const useAuth = () => {
  const { user, isLoading, isAuthenticated, error, setLoading, setError, clearError, reset } =
    useAuthStore();

  const login = async (credentials: LoginCreds) => {
    try {
      setLoading(true);
      clearError();
      await loginWithEmail(credentials);
    } catch (err: any) {
      setError(mapFirebaseError(err.code));
    }
  };

  const register = async (credentials: RegisterCreds) => {
    try {
      setLoading(true);
      clearError();
      await registerWithEmail(credentials);
    } catch (err: any) {
      setError(mapFirebaseError(err.code));
    }
  };

  const resetPassword = async (email: string) => {
    try {
      setLoading(true);
      clearError();
      await forgotPassword(email);
      setLoading(false);
      return true; // indicate success to the screen
    } catch (err: any) {
      setError(mapFirebaseError(err.code));
      return false;
    }
  };

  const signOut = async () => {
    try {
      await logout();
      reset();
    } catch (err: any) {
      setError(mapFirebaseError(err.code));
    }
  };

  return {
    user,
    isLoading,
    isAuthenticated,
    error,
    clearError,
    login,
    register,
    resetPassword,
    signOut,
  };
};


const mapFirebaseError = (code: string): string => {
  switch (code) {
    case "auth/invalid-email":
      return "Invalid email address.";
    case "auth/user-disabled":
      return "This account has been disabled.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Invalid email or password.";
    case "auth/email-already-in-use":
      return "An account with this email already exists.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    case "auth/network-request-failed":
      return "Network error. Please check your connection.";
    default:
      return "Something went wrong. Please try again.";
  }
};