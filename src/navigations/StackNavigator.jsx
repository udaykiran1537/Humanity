import { createStackNavigator } from "@react-navigation/stack";
import SplashScreen from "../components/SplashScreen";
import Login from "../components/Login";
import Signup from "../components/Signup";
import React from 'react';


const Stack = createStackNavigator();



export  const StackNavigator = () => {

    return(
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Login" component={Login}  />
            <Stack.Screen name="Signup" component={Signup}  />

        </Stack.Navigator>
    )
    
}
