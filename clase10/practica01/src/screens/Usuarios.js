import React, { Component} from "react";
import { View, Text, Pressable, TextInput } from "react-native";
import { db, auth } from '../firebase/config';

class Usuarios extends Component {
    constructor(props){
        super(props);
        this.state ={

        }
    }
    componentDiMount(){
    db.collection('users').onSnapshot(
        docs =>{
            let users = [];
            docs.forEach( doc => {
                users.push({
                    id:doc.id,
                    data: doc.data()
                })
                this.setState({
                    usuario: users,
                    loading: false
                })
            })
        }
    );
  
    }
    render(){
        console.log(this.state.usuario)
    }
}




