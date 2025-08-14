import { StyleSheet, Text, View } from "react-native";
import React from "react";
import TopBar from "../component/TopBar";
import { WaveIcon } from "../asset/Icon";

import Scroll from "../component/Scroll";
import TopCategory from "../component/TopCategory";
import CategoryBox from "../component/CategoryBox";
import CategoryScroll from "../component/CategoryScroll";

const CategoryPage = () => {
  return (
    <View style={{ flex: 1 }}>
      <TopBar />
      <View style={{ paddingHorizontal: 20, paddingVertical: 10 }}>
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          <Text style={{ fontSize: 20, color: "#000000", fontWeight: "600" }}>
            Hello Fola
          </Text>
          <WaveIcon />
        </View>
        <Text style={{ fontSize: 16, color: "#00000080", marginTop: 10 }}>
          Let's Start Shopping!
        </Text>
      </View>
     
      <Scroll/>

      <TopCategory />

      <CategoryScroll/>
    </View>
  );
};

export default CategoryPage;

const styles = StyleSheet.create({});
