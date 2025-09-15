import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Main from './src/pages/Main'
import Login from './src/pages/Login'

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
      initialRouteName="Login"
        screenOptions={{
          headerShown: false
        }}
      >
      <Stack.Screen 
          name="Login" 
          component={Login}
        />

        <Stack.Screen 
          name="Main" 
          component={Main} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
