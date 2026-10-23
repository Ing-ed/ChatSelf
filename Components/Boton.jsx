import { View, Text, TouchableOpacity } from "react-native"
import { useContext } from "react"
import { Contexto } from "../Context/Contexto"

export function Boton({text,style,onPress,onLongPress,dis = false}){
    const {getSettings} = useContext(Contexto);
    // console.log(dis)
    return(
        <TouchableOpacity onPress={onPress} onLongPress={onLongPress} style={style} disabled ={dis}>
            <Text style= {{...style&&style.font, color:getSettings.style.accent}}>{text}</Text>
        </TouchableOpacity>
    )
}