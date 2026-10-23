import { Text, TextInput, View,Modal, TouchableOpacity,Alert, ToastAndroid } from "react-native"
import { estilo } from "./estilo"
import { useContext, useEffect, useState } from "react"
import { Contexto } from "../Context/Contexto"
import { Dialog } from "./Dialog"
import { Boton } from "./Boton"
import { func } from "prop-types"

export function Entry({idEntry}){
    let {Delete, showModal, RenameFile,getSettings} = useContext(Contexto)
    let [getName, setName] =useState("")
    let [getDialog,setDialog] = useState(false);

    useEffect(() => {
        let name = idEntry
        // console.log(typeof idEntry,idEntry)
    },[])

    useEffect(()=>{
        console.log("Cancelarr")
    },[getDialog])

    function abrir(){
        showModal(1,idEntry)
    }
    
    function Rename(newName){
        ToastAndroid.show(`Renombrando archivo ${idEntry}`,ToastAndroid.SHORT);
        RenameFile(idEntry,newName)
        setDialog(false);

    }
    function eliminar(){
        // showModal(-1)
        Alert.alert("opciones","Seleccione la opcion que desea",[
            {
                text:"Eliminar",
                onPress:() => Delete(idEntry),
            },
            {
                text:"Renombrar",
                onPress:()=> setDialog(true),
            },
            {
                text:"Cancelar",
                onPress:() => showModal(0),
                style:"cancel"
            },
        ])
        // showModal(0)
    }
    return(
        <View>
            <TouchableOpacity onPress={abrir} onLongPress={eliminar}>
                <Text style={{...estilo.entry,backgroundColor:getSettings.style.principal,color:getSettings.style.accent}} placeholder="Ingrese texto"> {idEntry.replace(".txt","")}</Text>
            </TouchableOpacity>
            <Dialog Guardar={()=> Rename(getName)} visible = {getDialog} estilo={estilo} Cancelar={()=> setDialog(false)}idEntry={idEntry} setName={setName}/>
        </View>
    )
}