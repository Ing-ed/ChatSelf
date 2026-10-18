import { Boton } from "./Boton";
import { Modal, View, Text, TextInput, BackHandler } from "react-native";
import { useState, useEffect } from "react";

export function Dialog({ visible, Guardar, estilo, Cancelar, idEntry, setName }) {
    useEffect(()=>{
        if(!visible) return;
        const backHandler = BackHandler.addEventListener("hardwareBackPress",()=>{
            console.log("Atras")
            Cancelar();
            return true;
        });
        return ()=> backHandler.remove();
    },[visible,Cancelar])


    return (
        <Modal visible={visible} onRequestClose={Cancelar}>
            <View style={estilo.dialog}>
                <View>
                    <Text style={estilo.dialog.text}>Desea guardar?</Text>
                </View>
                <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={estilo.dialog.text}>Nombre del archivo</Text>
                    <TextInput style={estilo.dialog.textInput} placeholder={idEntry} onChangeText={(val) => setName(val)}></TextInput>
                </View>
                <View style={estilo.dialog.butonCont}>
                    <Boton text="Aceptar" onPress={Guardar} style={estilo.dialog.buton} />
                    <Boton text="Cancelar" onPress={Cancelar} style={estilo.dialog.buton} />
                </View>
            </View>
        </Modal>
    )
}