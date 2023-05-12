import { View, Text, TextInput,ToastAndroid } from "react-native";
import { useContext, useState, useEffect } from "react";
import { estilo } from "./estilo";
import { Boton } from "./Boton";
import { Contexto } from "../Context/Contexto";
import * as FileSystem from 'expo-file-system'

export function Dialog({idEntry}){
    let {showModal} = useContext(Contexto)     //contenido del archivo que vamos a abrir
    let [getText,setText] = useState("")        //contenido del texto que vamos a guardar
    let [getFile,setFile] = useState("")        //contenido del archivo que vamos a abrir
    let [getName,setName] = useState("")        //nombre del archivo que vamos a guardar

    useEffect(() => {
        if(idEntry != ""){
            setName(idEntry)
        }
    },[])

    function Guardar(){
        let name =""
        if(getName === ""){
            name = idEntry
            ToastAndroid.show("Ingrese un nombre",ToastAndroid.SHORT)
            return 
        } else if(!getName.endsWith(".txt")){
            name = `${getName}.txt`
            // console.log(name)
        }
        else{
            name = getName
            // console.log("aca")
        }
        FileSystem.readDirectoryAsync(FileSystem.documentDirectory)
        .then((res) =>{
            if(res.includes(name))
            {
                FileSystem.deleteAsync(`${FileSystem.documentDirectory}${name}`)
                .then(()=>{
                    FileSystem.writeAsStringAsync(`${FileSystem.documentDirectory} ${name}`,getText)
                    .then(() => {
                        ToastAndroid.show(`Guardado con exito la entrada ${name}`,ToastAndroid.SHORT) 
                        showModal(0)
                        })
                })
                .catch(() => ToastAndroid.show("Error al guardar",ToastAndroid.SHORT))
            } else {
                FileSystem.writeAsStringAsync(`${FileSystem.documentDirectory} ${name}`,getText)
                .then(() => 
                {
                    ToastAndroid.show(`Guardado con exito la entrada ${name}`,ToastAndroid.SHORT)
                    showModal(0)
                })
                .catch(() => ToastAndroid.show("Error al guardar",ToastAndroid.SHORT))
            }
        })
    }

    return(
        <View style = {estilo.dialog}>
            <View>
                <Text style={estilo.dialog.text}>Desea guardar?</Text>
            </View>
            <View style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
                <Text style={estilo.dialog.text}>Nombre del archivo</Text>
                <TextInput style={estilo.dialog.textInput} placeholder = {idEntry} onChangeText={(val) => setName(val)}></TextInput>
            </View>
            <View style = {estilo.dialog.butonCont}>
                <Boton text="Aceptar" onPress={Guardar} style = {estilo.dialog.buton}/>
                <Boton text="Cancelar" onPress={() => showModal(0)} style = {estilo.dialog.buton}/>
            </View>
        </View>
    )
}