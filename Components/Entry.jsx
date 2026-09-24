import { Text, TextInput, View, TouchableOpacity,Alert } from "react-native"
import { estilo } from "./estilo"
import { useContext, useEffect, useState } from "react"
import { Contexto } from "../Context/Contexto"
import { func } from "prop-types"

export function Entry({idEntry}){
    let {Delete, showModal} = useContext(Contexto)
    let [getName, setName] =useState("")

    useEffect(() => {
        let name = idEntry
        // console.log(typeof idEntry,idEntry)
    },[])

    function abrir(){
        showModal(1,idEntry)
    }
    
    function eliminar(){
        showModal(-1)
        Alert.alert("Eliminar entrada?","esta por eliminar esta entrada",[
            {
                text:"aceptar",
                onPress:() => Delete(idEntry),
            },
            {
                text:"Cancelar",
                onPress:() => console.log("cancel"),
                style:"cancel"
            },
        ])
        showModal(0)
    }
    return(
        <TouchableOpacity onPress={abrir} onLongPress={eliminar}>
            <Text style={estilo.entry} placeholder="Ingrese texto"> {idEntry.replace(".txt","")}</Text>
        </TouchableOpacity>
    )
}