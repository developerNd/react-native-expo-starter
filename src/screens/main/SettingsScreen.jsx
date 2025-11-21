import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Switch,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { HP, WP, FS } from "../../utils/dimentions";

const SettingsScreen = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>General</Text>
          <View style={styles.settingsCard}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons
                  name="notifications-outline"
                  size={24}
                  color="#007AFF"
                />
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>Notifications</Text>
                  <Text style={styles.settingSubtitle}>
                    Enable push notifications
                  </Text>
                </View>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: "#E0E0E0", true: "#007AFF" }}
                thumbColor="#FFFFFF"
              />
            </View>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons name="moon-outline" size={24} color="#007AFF" />
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>Dark Mode</Text>
                  <Text style={styles.settingSubtitle}>Use dark theme</Text>
                </View>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: "#E0E0E0", true: "#007AFF" }}
                thumbColor="#FFFFFF"
              />
            </View>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Ionicons
                  name="volume-high-outline"
                  size={24}
                  color="#007AFF"
                />
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>Sound</Text>
                  <Text style={styles.settingSubtitle}>
                    Enable sound effects
                  </Text>
                </View>
              </View>
              <Switch
                value={soundEnabled}
                onValueChange={setSoundEnabled}
                trackColor={{ false: "#E0E0E0", true: "#007AFF" }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <TouchableOpacity style={styles.dangerButton}>
            <Ionicons name="trash-outline" size={24} color="#FF3B30" />
            <Text style={styles.dangerButtonText}>Clear Cache</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
  header: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: WP(5),
    paddingTop: HP(6),
    paddingBottom: HP(2.5),
  },
  headerTitle: { fontSize: FS(3.5), fontWeight: "bold", color: "#000000" },
  section: { marginBottom: HP(3) },
  sectionTitle: {
    fontSize: FS(2.2),
    fontWeight: "bold",
    color: "#000000",
    marginHorizontal: WP(5),
    marginBottom: HP(1.5),
  },
  settingsCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: WP(5),
    borderRadius: WP(3),
    overflow: "hidden",
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: HP(2),
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  settingLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  settingTextContainer: { marginLeft: WP(4), flex: 1 },
  settingTitle: {
    fontSize: FS(2),
    fontWeight: "600",
    color: "#000000",
    marginBottom: HP(0.3),
  },
  settingSubtitle: { fontSize: FS(1.6), color: "#666666" },
  dangerButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: WP(5),
    padding: HP(2),
    borderRadius: WP(3),
    borderWidth: 1,
    borderColor: "#FF3B30",
  },
  dangerButtonText: {
    fontSize: FS(2),
    fontWeight: "600",
    color: "#FF3B30",
    marginLeft: WP(3),
  },
});

export default SettingsScreen;
