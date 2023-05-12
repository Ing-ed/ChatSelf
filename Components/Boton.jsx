import { View, Text, TouchableOpacity } from "react-native"
import { useContext } from "react"
import { Contexto } from "../Context/Contexto"

export function Boton({text,style,onPress}){
    return(
        <TouchableOpacity onPress={onPress} style={style}>
            <Text style= {style&&style.font}>{text}</Text>
        </TouchableOpacity>
    )
}