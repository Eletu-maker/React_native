import { StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import SendButton from "./SendButton";

interface SocialSection {
  title: string;
  icon: React.ReactNode;
}
const SocialSection: FC<SocialSection> = ({ title, icon }) => {
  return (
    <View style={styles.container}>
      <View style={styles.circle}>{icon}</View>
      <Text style={styles.text}>{title} </Text>

      <SendButton />
    </View>
  );
};

export default SocialSection;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E4E6E8",
    paddingVertical: 15,
  },
  text: {
    marginStart: 14,
    flex: 1,
    color: "#8083A3",
    fontSize: 12,
  },
  circle: {
    height: 46,
    width: 46,
    justifyContent: "center",
    alignContent: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E4E6E8",
    borderRadius: 23,
  },
});
