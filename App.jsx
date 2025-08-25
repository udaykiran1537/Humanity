import React, { use, useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import SplashScreen from './src/components/SplashScreen'
import Login from './src/components/Login'
import { StatusBar } from 'react-native'
import Signup from './src/components/Signup'
import { NavigationContainer } from '@react-navigation/native'
import { StackNavigator } from './src/navigations/StackNavigator'
import { GoogleSignin } from '@react-native-google-signin/google-signin'

function App() {

  useEffect(() => {
      GoogleSignin.configure({
  webClientId: '1045932474451-imb93npf4udoalf9s50aau723m4ekr3a.apps.googleusercontent.com'
      });
  })


  return (
    <SafeAreaView style={{ flex: 1 }}>
    <NavigationContainer>
    
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <StackNavigator />
      
      
     
   
    </NavigationContainer>
     </SafeAreaView>

  )
}

export default App