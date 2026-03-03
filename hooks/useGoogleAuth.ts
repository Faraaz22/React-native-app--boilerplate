import { useEffect } from "react";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import Constants from "expo-constants";
import { loginWithGoogleCredential } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";

// Required for expo-auth-session to work on Android
WebBrowser.maybeCompleteAuthSession();

export const useGoogleAuth = () => {
  const { setLoading, setError, clearError } = useAuthStore();

  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: Constants.expoConfig?.extra?.googleWebClientId,
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;
      handleGoogleSignIn(id_token);
    } else if (response?.type === "error") {
      setError("Google Sign-In failed. Please try again.");
    }
  }, [response]);

  const handleGoogleSignIn = async (idToken: string) => {
    try {
      setLoading(true);
      clearError();
      await loginWithGoogleCredential(idToken);
    } catch (err: any) {
      setError("Google Sign-In failed. Please try again.");
    }
  };

  return {
    signInWithGoogle: () => promptAsync(),
    isGoogleAuthReady: !!request,
  };
};