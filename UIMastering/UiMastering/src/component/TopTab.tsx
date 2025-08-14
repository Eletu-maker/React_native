import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";

const tabArr = ["Live", "Recorded"];

const Active_bg = "#75563B";
const Active_text = "#FFFFFF";
const Inactive_text = "#2C2016";

const TopTab = () => {
  const [activeTab, setActiveTab] = useState("Live");

  return (
    <View style={styles.container}>
      {tabArr.map((tabName) => {
        const isActive = activeTab === tabName;
        return (
          <TouchableOpacity
            key={tabName}
            style={[
              styles.tabButton,
              isActive && { backgroundColor: Active_bg },
            ]}
            onPress={() => setActiveTab(tabName)}
          >
            <Text
              style={[
                styles.tabText,
                isActive ? styles.activeText : styles.inActiveText,
              ]}
            >
              {tabName}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default TopTab;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F5F5F4",
    borderRadius: 12,
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    padding: 4,
  },
  tabButton: {
    height: 32,
    flex: 1,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  tabText: {
    width: "100%",
    textAlign: "center",
    fontSize: 14,
    fontWeight: "semibold",
  },
  activeText: {
    color: Active_text,
  },
  inActiveText: {
    color: Inactive_text,
  },
});
