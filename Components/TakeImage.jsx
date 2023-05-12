import { useEffect, useState, useRef } from "react";
import { PermissionsAndroid, TextInput, TouchableOpacity,Text, Image, View, ToastAndroid } from "react-native";
import  {Camera } from 'expo-camera'
import { estilo } from "./estilo";
import { Boton } from "./Boton";

export function TakeImage({picture}){
    // CONTENIDO DEL ARCHIVO
    let camRef = useRef(null)
    
    useEffect(() => {
        Camera.requestCameraPermissionsAsync()
        .then((r) => console.log("Permisos"))
        PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE)
        PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE)
        .then((r) => console.log("Permisos a storage"))
    },[])

    function Foto(){
        camRef.current.takePictureAsync()
        .then((r) => {
            picture(r.uri)
        })
        .catch((e) => console.log("error"))
    }

    return(
        <View>
            <Camera ref={camRef} type={Camera.Constants.Type.back} style = {{width:480,height:640,display:"flex"}}/>
            <View style={{display:"flex",flexDirection:"row",justifyContent:"center"}}>
                <Boton text={"capturar"} style={estilo.styleModal.styleBoton} onPress={Foto}/>
            </View>
        </View>
    )        
}