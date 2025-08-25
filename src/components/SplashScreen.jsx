import React from 'react'
import { ImageBackground } from 'react-native'
import { View } from 'react-native'
import { Image } from 'react-native'
import { Text } from 'react-native'
import { useEffect } from 'react'




function SplashScreen(props) {
  console.log(props)
  useEffect(() => {
    const timer = setTimeout(() => {
      
      props.navigation.replace('Login'); // Navigate to Login after 3 seconds
    }, 3000);
    

    return () => clearTimeout(timer);
  }, []);

  
  return (

    <View style={styles.container}>
      <ImageBackground source={require('../assests/smile.png')} style={styles.ImageBackground}>
        <View style={{ width: '100%', height: '100%' }}>
          <ImageBackground
            source={require('../assests/greenscreen.png')}
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          >
            
            <Image source={require('../assests/logo.png')} style={{ width:120, height: 120, marginBottom: 20,marginTop:180 }} />
            <View style={{ alignItems: 'center', justifyContent: 'center',  width : '100%' }}>
                <Text style={{ fontSize: 48, color: 'white', fontWeight: 'bold',marginBottom:150, textAlign: 'center', alignItems: 'center', fontFamily: 'Arial' }}>
                 HOPE FOR HUMANITY
                </Text>
                <Text style={{ fontSize: 30, color: '#005014', textAlign: 'center',   fontStyle: 'SemiBold' ,fontWeight: 600 }}>
                  Welcome to hope for humanity
                </Text>
            </View>

            
            </ImageBackground>
        </View>
      </ImageBackground>
    </View>



    
   


    
  )
}

const styles = {
  container: {
    flex: 1,
   
  },
    ImageBackground: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        resizeMode: 'cover',
    },
}

export default SplashScreen