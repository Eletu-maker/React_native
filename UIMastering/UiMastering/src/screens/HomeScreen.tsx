import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TopTab from '../component/TopTab'
import MediationCard from '../component/MediationCard'
import { dummyData } from '../Data/data'

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={{
        color:'#1D150F',
        fontSize: 20,
        fontWeight: 'semibold',
        marginBottom: 6
      }}>Meditations</Text>
      <Text style={{
        color: "#2C2016",
        fontSize: 14,
        marginBottom: 16

      }}>
        Lorem ipsum dolor sit amet consectetur adipisicin
      </Text>
      <TopTab/>
      
      <FlatList 
      data={dummyData}
      keyExtractor={item => item.id}
      renderItem={({item}) => <MediationCard imageUrl={item.image} title={item.title} date={item.date}/>}
      showsVerticalScrollIndicator={false}
      numColumns={2}
      columnWrapperStyle={{
        justifyContent: 'space-between',
        marginBottom: 16,

      }}
      contentContainerStyle={
        {
            paddingBottom: 150,
            paddingTop: 24
        }
      }
      />
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    container:{
        paddingTop:50,
        paddingHorizontal: 16,

    }
})