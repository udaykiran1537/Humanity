import { View, Text, Image } from 'react-native'
import { TextInput } from 'react-native'
import { StyleSheet, } from 'react-native'
import React from 'react'
import CheckBox from '@react-native-community/checkbox';
import { useState } from 'react'
import { TouchableOpacity } from 'react-native'



export default function Signup(props) {
    const [isChecked, setIsChecked] = useState(false);



    return (
        <View>
            <View style={{ flexDirection: 'row', alignItems: 'center ', justifyContent: 'space-between', padding: 20, marginTop: 10 }}>
                <TouchableOpacity onPress={() => props.navigation.goBack()}>

                <Image  source={require('../assests/arrow.png')} style={{ width: 17, height: 10, alignSelf: "center", marginLeft: 10 }} />
                </TouchableOpacity>
                <Image source={require('../assests/loginlogo.png')} style={{ width: 25, height: 25, }} />
            </View>
            <View>
                <Text style={{ width: 289, fontWeight: '600', fontSize: 27, alignSelf: 'center', marginTop: 32, marginLeft: 50 }}>Create your account</Text>
            </View>
            <View style={{ marginTop: 30 }}>
                <Text style={styles.font}>Name</Text>
                <TextInput placeholder='Enter Your Name' style={{ marginLeft: 52, backgroundColor: "#FAFAFA", fontSize: 15, marginTop: 10, padding: 5 }} />
                <Text style={styles.font}>Email</Text>
                <TextInput placeholder='Enter Your Email' style={{ marginLeft: 52, backgroundColor: "#FAFAFA", fontSize: 15, marginTop: 10, padding: 5 }} />
                <Text style={styles.font}>Password</Text>
                <TextInput placeholder='*******' secureTextEntry style={{ marginLeft: 52, backgroundColor: "#FAFAFA", fontSize: 15, marginTop: 10, padding: 5 }} />
                <Text style={styles.font}>Confirm Password</Text>
                <TextInput placeholder='*******' secureTextEntry style={{ marginLeft: 52, backgroundColor: "#FAFAFA", fontSize: 15, marginTop: 10, padding: 5 }} />
            </View>
            <View style={styles.checkboxContainer}>
                <CheckBox
                    value={isChecked}
                    onValueChange={(newValue) => setIsChecked(newValue)}
                    tintColors={{ true: '#3bd550ff', false: '#2ced45ff' }}
                />
                <Text style={styles.checkboxLabel}>I agree to the <Text style={{ color: '#3bd550ff' }}>Terms & Conditions</Text></Text>
            </View>
            <View>
                <TouchableOpacity style={{ width: 288, height: 50, backgroundColor: '#00B140', borderRadius: 10, alignSelf: 'center', justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#f0f6f2ff', textAlign: 'center', }}>Sign up</Text>
                </TouchableOpacity>
                <Text style={{ fontSize: 18, color: '#888888', textAlign: 'center', marginTop: 30 }}>
                    or sign up with
                </Text>
            </View>
            <View style={{ flexDirection: 'row', marginTop: 20 , width: '100%' , alignItems: 'center', justifyContent: 'space-evenly'}}>
                        <TouchableOpacity><Image style={{height:28, width:27}} source={require('../assests/google.png')}  /></TouchableOpacity>
                        <TouchableOpacity><Image style = {{width:17, height:26}} source={require('../assests/facebook.png')}  /></TouchableOpacity>
                        <TouchableOpacity><Image style = {{height:25,width:31}} source={require('../assests/twitter.png')}  /></TouchableOpacity>
                    </View>
                    <Text style={{ fontSize: 15, color: '#000000', textAlign: 'center', marginTop: 60 }}>
                                Don't have an account? <Text style={{ color: '#00B140', fontWeight: 'bold' }}>Sign in</Text>
                    
                            </Text>






        </View>
    )


}
const styles = StyleSheet.create({
    font: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'left',
        marginTop: 20,
        marginLeft: 50,
        color: '#7b7b7bff'
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 50,
        marginTop: 20,
    },
    checkboxLabel: {
        fontSize: 16,
        color: '#333',
        marginLeft: 8,
    }
})