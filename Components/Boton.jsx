import { View, Text, TouchableOpacity } from "react-native"
import { useContext } from "react"
import { Contexto } from "../Context/Contexto"

export function Boton({text,style,onPress,onLongPress,dis = false}){
    // console.log(dis)
    return(
        <TouchableOpacity onPress={onPress} onLongPress={onLongPress} style={style} disabled ={dis}>
            <Text style= {style&&style.font}>{text}</Text>
        </TouchableOpacity>
    )
}