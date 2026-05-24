import { useContext } from "react";

import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

export default function ProfileScreen() {
  const { darkMode, toggleDarkMode, colors } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Text style={styles.avatarText}>
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </Text>
        </View>

        <Text style={[styles.name, { color: colors.text }]}>
          {user?.name || "User"}
        </Text>

        <Text style={[styles.email, { color: colors.subText }]}>
          {user?.email || "user@email.com"}
        </Text>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.card }]}>
          <Text style={[styles.menuText, { color: colors.text }]}>🎟 My RSVPs</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.card }]}>
          <Text style={[styles.menuText, { color: colors.text }]}>❤️ Saved Events</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.menuItem, { backgroundColor: colors.card }]}
          onPress={toggleDarkMode}
        >
          <Text style={[styles.menuText, { color: colors.text }]}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.card }]}>
          <Text style={[styles.menuText, { color: colors.text }]}>⚙️ Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.card }]}>
          <Text style={[styles.menuText, { color: colors.text }]}>📞 Contact Support</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.logoutButton, { backgroundColor: colors.button }]}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    alignItems: "center",
    marginTop: 70,
    marginBottom: 40,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  avatarText: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "bold",
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
  },

  email: {
    marginTop: 8,
    fontSize: 16,
  },

  section: {
    paddingHorizontal: 20,
  },

  menuItem: {
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
  },

  menuText: {
    fontSize: 17,
    fontWeight: "600",
  },

  logoutButton: {
    margin: 25,
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 40,
  },

  logoutText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});