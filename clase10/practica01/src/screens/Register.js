import React from 'react';
import { Pressable, Text, View } from 'react-native';

function Register (props){
return (
    <View>
        <Pressable
           onPress={ ()=> props.navigation.navigate("Login")}>
        <Text>Ir a Login</Text>
        </Pressable>

      <Text>Registro</Text>
    </View>
  );


};
 
export default Register;
