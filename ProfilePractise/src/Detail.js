import { useState } from "react";
import { StyleSheet, TouchableOpacity, View, Text, ActivityIndicator, Modal, Button } from "react-native";

export default function Detail() {
    const [isLoading, setIsLoading] = useState(false);
      const [modalVisible, setModalVisible] = useState(false);

       const handleLoadProfile = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setModalVisible(true);
    }, 2000);
  };
  const close =() =>{
    setModalVisible(false)
  }
  return (
    <View>
      <TouchableOpacity style={styles.button} onPress={handleLoadProfile}>
        <Text style={styles.text}>Load Profile</Text>
      </TouchableOpacity>
      <View>
        {isLoading && <ActivityIndicator size="large" color="green"  alignItems= "center"/>}
      </View>
      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modal}>
            
        <Button title="Close" onPress={close} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  text: {
    color: 'white',
    fontSize: 16,
    width: '100%',
    textAlign: "center"
  }
});
