import { useEffect, useState, useRef } from "react";
import { PermissionsAndroid, TextInput, TouchableOpacity,Text, Image, Alert, View, ToastAndroid } from "react-native";
import { Camera, CameraView, useCameraPermissions } from 'expo-camera';
import { estilo, ButtonColor } from "./estilo";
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
        
        // Diagnóstico de permisos
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        
        if (!permissionResult.granted) {
            Alert.alert("Permisos", "No se otorgaron los permisos de galería.");
            return;
        }
        
        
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
                <CameraView ref={camRef} facing="back" style = {estilo.camPrev}>
                    <Boton text={"X"} style={estilo.camPrev.botonCerrar} onPress={quit}/>
                    {/* <Boton text={"O"} style={estilo.camPrev.botonFoto} onPress={Foto} onLongPress={Galery}/> */}
                    <TouchableOpacity onPress={Foto} style={estilo.camPrev.botonFoto}>
                        <View style={{backgroundColor:ButtonColor,width:50, height:50, borderRadius:50}}/>
                    </TouchableOpacity>
                    <Boton text={"G"} style={estilo.camPrev.botonGaleria} onPress={Galery}/>
                </CameraView>
            </View>
        </View>
    )        
}