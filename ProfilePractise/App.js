import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Profile from './src/Profile';
import Bio from './src/Bio';
import FollowButton from './src/FollowButton';
import Detail from './src/Detail';




export default function App() {
  console.log(Platform.OS)

  return (
    
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
         <Profile/>
         <Bio/>
         <FollowButton/>
         <Detail/>
          
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'gray',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    
  },
  text: {
    textAlign: 'center',
    width: '100%',
    color: 'white', 
    fontSize: 16,
  },
});
