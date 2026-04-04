import { useRouter } from "expo-router";
import {
  Bookmark,
  CheckCircle,
  FileText,
  Search,
  TrendingUp,
  UserCircle,
} from "lucide-react-native";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  const MenuTile = ({ title, icon: Icon, path, color = "#000033" }: any) => (
    <TouchableOpacity style={styles.tile} onPress={() => router.push(path)}>
      <View style={[styles.iconContainer, { backgroundColor: color + "15" }]}>
        <Icon size={32} color={color} />
      </View>
      <Text style={styles.tileTitle}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MY JOB TRACKER</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.welcomeText}>Hello, Champ! 👋</Text>
        <Text style={styles.subText}>What would you like to do today?</Text>

        <View style={styles.grid}>
          <MenuTile title="Job Seek" icon={Search} path="/search" />
          <MenuTile title="Saved" icon={Bookmark} path="/saved" />
          <MenuTile title="Applied" icon={CheckCircle} path="/applied" />
          <MenuTile title="My Profile" icon={UserCircle} path="/profile" />
        </View>

        {/* Special Large Tile for CV Tips */}
        <TouchableOpacity
          style={styles.wideTile}
          onPress={() => alert("Coming Soon: CV & ATS Optimization Tips!")}
        >
          <View style={styles.wideTileContent}>
            <View style={styles.tipsIconContainer}>
              <FileText size={30} color="#fff" />
            </View>
            <View style={styles.tipsTextContainer}>
              <Text style={styles.tipsTitle}>CV & ATS Tips</Text>
              <Text style={styles.tipsSub}>
                Optimize your resume to get noticed by top companies.
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Optional Stats or Info Tile */}
        <View style={styles.infoBox}>
          <TrendingUp size={20} color="#000033" />
          <Text style={styles.infoText}>
            Keep applying! 70% of success is showing up.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    backgroundColor: "#000033",
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: 2,
  },
  container: {
    padding: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000033",
  },
  subText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 25,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  tile: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#f0f0f0",
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Elevation for Android
    elevation: 3,
  },
  iconContainer: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  tileTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000033",
  },
  wideTile: {
    backgroundColor: "#000033",
    borderRadius: 15,
    padding: 20,
    marginTop: 10,
  },
  wideTileContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  tipsIconContainer: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 12,
    borderRadius: 10,
  },
  tipsTextContainer: {
    marginLeft: 15,
    flex: 1,
  },
  tipsTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  tipsSub: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F4F8",
    padding: 15,
    borderRadius: 10,
    marginTop: 25,
  },
  infoText: {
    marginLeft: 10,
    fontSize: 14,
    color: "#000033",
    fontStyle: "italic",
  },
});
