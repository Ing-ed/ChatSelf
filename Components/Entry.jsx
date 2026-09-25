import { Text, TextInput, View,Modal, TouchableOpacity,Alert, ToastAndroid } from "react-native"
import { estilo } from "./estilo"
import { useContext, useEffect, useState } from "react"
import { Contexto } from "../Context/Contexto"
import { Boton } from "./Boton"
import { func } from "prop-types"

export function Entry({idEntry}){
    let {Delete, showModal, RenameFile} = useContext(Contexto)
    let [getName, setName] =useState("")
    let [getDialog,setDialog] = useState(false);

    useEffect(() => {
        let name = idEntry
        // console.log(typeof idEntry,idEntry)
    },[])

    function abrir(){
        showModal(1,idEntry)
    }
    
    function Rename(newName){
        ToastAndroid.show(`Renombrando archivo ${idEntry}`,ToastAndroid.SHORT);
        RenameFile(idEntry,newName)
        setDialog(false);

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
                onPress:() => showModal(0),
                style:"cancel"
            },
            {
                text:"Renombrar",
                onPress:()=> setDialog(true),
            }
        ])
        showModal(0)
    }
    return(
        <TouchableOpacity onPress={abrir} onLongPress={eliminar}>
            <Text style={estilo.entry} placeholder="Ingrese texto"> {idEntry.replace(".txt","")}</Text>
            <Modal visible = {getDialog}>
                <View style = {estilo.dialog}>
                    <View>
                        <Text style={estilo.dialog.text}>Desea guardar?</Text>
                    </View>
                    <View style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
                        <Text style={estilo.dialog.text}>Nombre del archivo</Text>
                        <TextInput style={estilo.dialog.textInput} placeholder = {idEntry} onChangeText={(val) => setName(val)}></TextInput>
                    </View>
                    <View style = {estilo.dialog.butonCont}>
                        <Boton text="Aceptar" onPress={()=> Rename(getName)} style = {estilo.dialog.buton}/>
                        <Boton text="Cancelar" onPress={() => showModal(0)} style = {estilo.dialog.buton}/>
                    </View>
                </View>
            </Modal>
        </TouchableOpacity>
    )
}