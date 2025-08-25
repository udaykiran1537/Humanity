import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { Image } from 'react-native'
import { LoginManager, AccessToken } from 'react-native-fbsdk-next';
import { getAuth , } from '@react-native-firebase/auth';
import auth, { GoogleAuthProvider, signInWithCredential } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';


import { TextInput } from 'react-native'




export default function Login(props) {


    async function onGoogleButtonPress() {
  // Check if your device supports Google Play
  console.log("hello")
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    let idToken;
  // Get the users ID token
  const signInResult = await GoogleSignin.signIn();
  console.log(signInResult)

  // Try the new style of google-sign in result, from v13+ of that module
  idToken = signInResult.data?.idToken;
  if (!idToken) {
    // if you are using older versions of google-signin, try old style result
    idToken = signInResult.idToken;
  }
  if (!idToken) {
    throw new Error('No ID token found');
  }

  // Create a Google credential with the token
  const googleCredential = GoogleAuthProvider.credential(signInResult.data.idToken);

  // Sign-in the user with the credential
  return signInWithCredential(getAuth(), googleCredential);
}


    async function onFacebookButtonPress() {
        // Attempt login with permissions
        console.log("hello")
        const result = await LoginManager.logInWithPermissions(['public_profile']);
      
        if (result.isCancelled) {
          throw 'User cancelled the login process';
        }
      
        // Once signed in, get the users AccesToken
        const data = await AccessToken.getCurrentAccessToken();
      
        if (!data) {
          throw 'Something went wrong obtaining access token';

        }
        console.log(data)
        // Create a Firebase credential with the AccessToken
        const facebookCredential = auth.FacebookAuthProvider.credential(data.accessToken);

      
        // Sign-in the user with the credential
        return auth().signInWithCredential(facebookCredential);
    }

  return (
    <View>
        <Image source={require('../assests/loginlogo.png')} style={{ width: 54, height: 54, marginTop: 125, alignSelf: 'center' }} />
        <View>
            <Text style={{width:289 , fontWeight:'600' ,fontSize:27, alignSelf:'center', marginTop:52, marginLeft:50} }>Sign in your account</Text>
        </View>
        <View style={{ marginTop: 50 }}>
            <Text style={styles.font}>Email</Text>
            <TextInput placeholder='Enter Your Email' style={{marginLeft:52, backgroundColor:"#FAFAFA",fontSize:15,marginTop:10, padding:5}}/>
            <Text style={styles.font}>Password</Text>
            <TextInput placeholder='*******' secureTextEntry style={{marginLeft:52, backgroundColor:"#FAFAFA",fontSize:15,marginTop:10, padding:5}}/>
        </View>
        <View>
            <TouchableOpacity style={{width:288, height: 50, backgroundColor: '#00B140', borderRadius: 10, alignSelf: 'center', justifyContent: 'center', alignItems: 'center', marginTop: 50}} onPress={() =>props.navigation.navigate('Signup')}>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#f0f6f2ff', textAlign: 'center', }} >Sign in</Text>
            </TouchableOpacity>
            <Text style={{ fontSize: 25, color: '#000000', textAlign: 'center', marginTop: 30 }}>
                or sign in with
            </Text>
        </View>
         <View style={{ flexDirection: 'row', marginTop: 70 , width: '100%' , alignItems: 'center', justifyContent: 'space-evenly'}}>
            <TouchableOpacity onPress={onGoogleButtonPress}><Image style={{height:28, width:27}} source={require('../assests/google.png')}  /></TouchableOpacity>
            <TouchableOpacity onPress={onFacebookButtonPress}  ><Image style = {{width:17, height:26}} source={require('../assests/facebook.png')} /></TouchableOpacity>
            <TouchableOpacity><Image style = {{height:25,width:31}} source={require('../assests/twitter.png')}  /></TouchableOpacity>
        </View>
        <Text style={{ fontSize: 15, color: '#000000', textAlign: 'center', marginTop: 60 }}>
            Don't have an account? <Text style={{ color: '#00B140', fontWeight: 'bold' }}>Sign Up</Text>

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
        color: '#000000', 
}})