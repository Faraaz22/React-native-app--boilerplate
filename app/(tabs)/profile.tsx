import { View, Text, TouchableOpacity, StyleSheet, Image, Alert } from "react-native";
import { useAuth } from "@/hooks/useAuth";
import { Colors } from "@/constants/colors";

export default function ProfileScreen() {
  const { user, signOut } = useAuth();

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign Out", style: "destructive", onPress: signOut },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {user?.photoUrl ? (
          <Image source={{ uri: user.photoUrl }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitial}>
              {user?.displayName?.[0]?.toUpperCase() ?? user?.email?.[0]?.toUpperCase() ?? "?"}
            </Text>
          </View>
        )}
        <Text style={styles.name}>{user?.displayName ?? "User"}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>User ID</Text>
          <Text style={styles.infoValue} numberOfLines={1}>{user?.uid}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email Verified</Text>
          <Text style={[styles.infoValue, { color: user?.emailVerified ? Colors.success : Colors.error }]}>
            {user?.emailVerified ? "Yes" : "No"}
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 24 },
  header: { alignItems: "center", marginTop: 48, marginBottom: 32 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 12 },
  avatarPlaceholder: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center", marginBottom: 12,
  },
  avatarInitial: { fontSize: 32, fontWeight: "700", color: "#fff" },
  name: { fontSize: 22, fontWeight: "700", color: Colors.text, marginBottom: 4 },
  email: { fontSize: 14, color: Colors.textSecondary },
  infoCard: {
    backgroundColor: Colors.inputBackground,
    borderRadius: 12, borderWidth: 1,
    borderColor: Colors.border, padding: 16, marginBottom: 32,
  },
  infoRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
  infoLabel: { fontSize: 14, color: Colors.textSecondary },
  infoValue: { fontSize: 14, color: Colors.text, fontWeight: "500", flex: 1, textAlign: "right" },
  divider: { height: 1, backgroundColor: Colors.border },
  signOutButton: {
    borderWidth: 1, borderColor: Colors.error,
    borderRadius: 10, paddingVertical: 14, alignItems: "center",
  },
  signOutText: { color: Colors.error, fontSize: 16, fontWeight: "600" },
});