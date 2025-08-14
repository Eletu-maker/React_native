import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { Cate1, Cate2, Cate3, Cate4 } from "../asset/Icon";
import CategoryBox from "./CategoryBox";

const info = [
  { id: 1, name: <Cate1 /> },
  { id: 2, name: <Cate2 /> },
  { id: 3, name: <Cate3 /> },
  { id: 4, name: <Cate4 /> },
  { id: 5, name: <Cate1 /> },
];

const CategoryScroll = () => {
  const [selected, setSelected] = useState(0);

  return (
    <View>
      <FlatList
        data={info}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CategoryBox  
            icon={item.name}
            onPress={() => setSelected(item.id)}
            isSelected={selected === item.id}
          />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 10,
          gap: 16,
          paddingHorizontal: 20,
        }}
      />
    </View>
  );
};

export default CategoryScroll;

const styles = StyleSheet.create({});
