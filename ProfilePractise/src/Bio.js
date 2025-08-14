import { useState } from "react"
import { Pressable, StyleSheet, Text, View } from "react-native"


export default function Bio (){
    const data = `I'm a passionate and dedicated developer currently diving deep into React Native. What drives me most is the excitement of building real-world mobile applications that are both useful and beautifully designed.
I believe in consistency, discipline, and a "learn-by-doing" mindset. I spend time not just writing code, but understanding why it works — and how to make it better. I'm not afraid to start from scratch, break things, and build them back stronger.
Every day, I challenge myself to learn something new, whether it's improving UI layout, optimizing performance, or understanding user experience. My long-term goal is to create impactful apps that people rely on and love using.`


const [state, setState] = useState(false)
const changing = () => {
    setState(!state)
  
}

    return (
        <View>
            <Text style={styles.text}>
                {!state?data.slice(0,150)+"...":data}
                </Text>
            <Pressable  onPress={changing}>
                <Text style={styles.more}>
                    {state?"Show less":"Read more"}
                    </Text>
                    </Pressable>
        </View>

    )
}

const styles = StyleSheet.create({
    more: {
        color: 'blue',
        fontSize: 16,
        alignSelf: "center"
    },
    text:{
        fontSize: 16,
        color: 'white',
        padding:10
    }
})