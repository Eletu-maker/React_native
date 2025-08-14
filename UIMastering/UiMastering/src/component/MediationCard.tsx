import { Dimensions, ImageBackground, StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import { VideoIcon } from "../assets/icon";


const PhoneHeight = Dimensions.get("window").height
const cardWidth = (PhoneHeight -20 *3)/2
interface MediationCard {
  title: string;
  date: string;
  imageUrl: string
}
const MediationCard: FC<MediationCard>  = ({title,date,imageUrl}) => {
  return (
    <ImageBackground
      source={{
        uri: imageUrl,
      }}
      style={styles.imageContainer}
      imageStyle={styles.image}
    >
      <View style={styles.overlay} />
      <View style={styles.liveBadge}>
        <Text style={styles.liveText}>Live</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{title}</Text>
        <View style={styles.buttomText}>
          <VideoIcon />
          <Text style={styles.dateText}>{date}</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

export default MediationCard;

const styles = StyleSheet.create({
  imageContainer: {
    width: 166,
    height: cardWidth,
    borderRadius: 12,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    opacity: 7,
  },
  cardContent: {
    position: "absolute",
    left: 10,
    bottom: 10,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "semibold",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  buttomText: {
    flexDirection: "row",
    alignItems: "center",
  },
  dateText: {
    color: "#FFFFFF",
    fontSize: 12,
    marginStart: 7,
  },
  liveBadge: {
    width: 39,
    height: 22,
    borderRadius: 90,
    backgroundColor: "#E41111",
    position: "absolute",
    top: 7,
    right: 10,
    justifyContent:'center',
    alignItems:"center"
  },
  liveText:{
    fontSize:11,
    fontWeight:"semibold",
    color:"#FFFFFF",
    textAlign:'center',
    width: '100%'
  }
});
