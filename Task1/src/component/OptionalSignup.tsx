import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { AppleLogo, GoogleLogo, FacebooKLogo } from "../asset/Logo";

const logo = [<GoogleLogo />, <AppleLogo />, <FacebooKLogo />];
const OptionalSignup = () => {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 12, color: "#575757" }}>
        - OR CONTINUE WITH -
      </Text>
      <View
        style={{
          flexDirection: "row",
          marginVertical: 20,
          justifyContent: "space-between",
          width: "60%",
        }}
      >
        {logo.map((item, index) => (
          <TouchableOpacity key={index} style={styles.options}>
            {item}
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Text style={{ fontSize: 14, color: "#575757" }}>
          Create An Account
        </Text>
        <TouchableOpacity>
          {" "}
          <Text
            style={{
              fontSize: 14,
              color: "#F83758",
              textDecorationLine: "underline",
            }}
          >
            Sign Up
          </Text>{" "}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OptionalSignup;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  options: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F83758",
  },
});
