import { View,Text, TextInput, Button } from "react-native";
import { useContext, useState } from "react";
import { estilo } from "./estilo";
import { Boton } from "./Boton";
import { Contexto } from "../Context/Contexto";

export function Input(){
    let {showModal,ImportJson,getSettings} = useContext(Contexto)
    return(
        <View>
            <Boton style={{...estilo.button,backgroundColor:getSettings.style.principal}} text={"+"} onPress ={() => showModal(1)} onLongPress={ImportJson}/>
        </View>
        
    )
}