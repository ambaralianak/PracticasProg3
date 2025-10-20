import React from 'react';
import { Pressable, Text, View } from 'react-native';

function Login (props){
return (
    <View>
      <Pressable
        onPress={ ()=> props.navigation.navigate("Register")}>
              <Text>Ir al Registro</Text>
              </Pressable>
      <Pressable 
        onPress={ ()=> props.navigation.navigate("HomeMenu")}>
              <Text>Entrar en la app</Text>
              </Pressable>
      
      <Text>Formulario de Login</Text>
    </View>
  );


};
 
export default Login;
