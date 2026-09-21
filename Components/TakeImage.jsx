import { useEffect, useState, useRef } from "react";
import { PermissionsAndroid, TextInput, TouchableOpacity,Text, Image, Alert, View, ToastAndroid } from "react-native";
import  {Camera } from 'expo-camera'
import { estilo } from "./estilo";
import { Boton } from "./Boton";
import { camStyle } from "./camStyle"
import * as ImagePicker from "expo-image-picker"

export function TakeImage({picture}){
    // CONTENIDO DEL ARCHIVO
    let camRef = useRef(null)
    
   useEffect(() => {
        (async () => {
            // Expo maneja de forma segura las solicitudes de hardware desde aquí
            await Camera.requestCameraPermissionsAsync();
            await ImagePicker.requestMediaLibraryPermissionsAsync();
        })();
    }, [])

    async function Galery() {
    try {
        ToastAndroid.show("1. Entrando a función", ToastAndroid.SHORT);
        
        // Diagnóstico de permisos
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        ToastAndroid.show(`2. Permiso concedido: ${permissionResult.granted}`, ToastAndroid.SHORT);
        
        if (!permissionResult.granted) {
            Alert.alert("Permisos", "No se otorgaron los permisos de galería.");
            return;
        }
        
        ToastAndroid.show("3. Intentando abrir galería nativa...", ToastAndroid.SHORT);
        
        // Aquí es donde lo más probable es que se interrumpa en el APK
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 1
        });

        ToastAndroid.show("4. Galería cerrada, procesando resultado", ToastAndroid.SHORT);

        if (!result.canceled && result.assets && result.assets.length > 0) {
            picture(result.assets[0].uri); 
        } else {
            Alert.alert("Cancelado", `Valores: ${JSON.stringify(result)}`);
        }

        } catch (error) {
            // SI LA APP SE ROMPE, ESTO TE VA A MOSTRAR EL ERROR REAL EN PANTALLA
            Alert.alert(
                "ERROR CRÍTICO CAPTURADO", 
                `Mensaje: ${error.message}\n\nStack: ${error.stack ? error.stack.substring(0, 150) : 'No stack'}`
            );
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