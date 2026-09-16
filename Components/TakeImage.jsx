import { useEffect, useState, useRef } from "react";
import { PermissionsAndroid, TextInput, TouchableOpacity,Text, Image, View, ToastAndroid } from "react-native";
import  {Camera } from 'expo-camera'
import { estilo } from "./estilo";
import { Boton } from "./Boton";
import { camStyle } from "./camStyle"
import * as ImagePicker from "expo-image-picker"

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

    async function Galery(){
        //chequeo de permisos
        ToastAndroid.show("Entrando a galeria",ToastAndroid.SHORT);
        const permissionRessult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if(!permissionRessult.granted){
            ToastAndroid.show("Se requiere permiso de galeria",ToastAndroid.SHORT);
            return;
        }
        //Abrir la galeria
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes:ImagePicker.MediaTypeOptions.Images,
            allowsEditing:true,
            quality:1
        });
        if(!result.canceled && result.assets && result.assets.length > 1){
            picture(result.assets[0].uri);
        } else if (!result.canceled && result.uri){
            picture(result.uri);
        }
    }

    function Foto(){
        camRef.current.takePictureAsync()
        .then((r) => {
            picture(r.uri)
        })
        .catch((e) => console.log("error"))
    }
    function quit(){
        picture("#/")
    }

    return(
        <View>
            <View style={{display:"flex",flexDirection:"row",justifyContent:"center", alignItems:"center"}}>
                <Camera ref={camRef} type={Camera.Constants.Type.back} style = {estilo.camPrev}>
                    <Boton text={"X"} style={estilo.camPrev.botonCerrar} onPress={quit}/>
                    <Boton text={"O"} style={estilo.camPrev.botonFoto} onPress={Foto} onLongPress={Galery}/>
                    <Boton text={"G"} style={estilo.camPrev.botonGaleria} onPress={Galery}/>
                </Camera>
            </View>
        </View>
    )        
}