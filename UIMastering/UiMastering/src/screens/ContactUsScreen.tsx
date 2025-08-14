import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import UserAvatar from '../component/UserAvatar'
import BackButton from '../component/BackButton'
import SendButton from '../component/SendButton'
import SocialCircle from '../component/SocialCircle'
import SocialSection from '../component/SocialSection'



import {FontAwesome, MaterialCommunityIcons, FontAwesome5,FontAwesome6 } from '@expo/vector-icons'
const ContactUsScreen = () => {
  return (
    <View>
    <View style={styles.container}>
        <BackButton/>
      <UserAvatar/>

    </View>
    <Text style={styles.screenTitle}>Contact Us</Text>
    <View style={styles.socialContainer}>
        <Text style={styles.socialTitle}>Social Media Platfroms </Text>

     <SocialSection title='Whatsapp' icon={<FontAwesome name="whatsapp" size={24} color="#178AD9" alignSelf= 'center' />}/>
     <SocialSection title='x'  icon={<MaterialCommunityIcons name="twitter" size={24} color="#178AD9" alignSelf= 'center' />}/>
     <SocialSection title='Instagram' icon={<MaterialCommunityIcons name="instagram" size={24} color="#178AD9" alignSelf= 'center' />}/>
     <SocialSection title='Snapchat' icon={<FontAwesome5 name="snapchat-ghost" size={24} color="#178AD9" alignSelf= 'center' />}/>
     <SocialSection title='Tik Tok' icon={<FontAwesome6 name="tiktok" size={24} color="#178AD9" alignSelf= 'center' />}/>
     </View>
   </View>
  )
}

export default ContactUsScreen

const styles = StyleSheet.create({
    container:{
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 17
    },
    socialContainer:{
        backgroundColor: '#F5F5FA',
        borderRadius: 14,
        paddingHorizontal: 18,
        paddingVertical: 15,
        marginTop: 22

    },
    socialTitle:{
        fontSize: 16,
        fontWeight:'semibold'
    },
    screenTitle:{
        fontSize: 30,
        fontWeight: 'semibold',
        marginTop: 20,
        marginStart: 19
    }
})