import { useContext, useEffect } from "react";
import { Contexto } from "../Context/Contexto";
import {  } from "react-native";
import { View ,Text,TextInput,Modal } from "react-native";
import { RadioButton } from "react-native-paper";

export function SettingstModal({settings, autoSave, Guardar}){
    const {getShowSettings, setShowSettings} = useContext(Contexto);
    // useEffect(()=>{
    //     if(!visible) return;
    //     const backHandler = BackHandler.addEventListener("hardwareBackPress",()=>{
    //         console.log("Atras")
    //         Guardar();
    //         return true;
    //     });
    //     return ()=> backHandler.remove();
    // },[visible,Cancelar])

    function handleColorChange(e){

    }

    return(
        <Modal visible={getShowSettings}>
            <View>
                <Text>Settings</Text>
            </View>
            <View>
                <Text>Auto guardado</Text>
                <RadioButton.Android
                    value={true}
                    status={settings.autoSave? 'checked' :'unchecked'}
                    onPress={()=> setAutoSave(settings.autoSave)}
                />
            </View>
            <View>
                <Text>Colores</Text>
                <View>
                    <View>
                        <Text>Color principal</Text>
                        <TextInput placeholder={settings.style.principal}></TextInput>
                    </View>
                    <View>
                        <Text>Color acento</Text>
                        <TextInput placeholder={settings.style.accent}></TextInput>
                    </View>

                </View>
            </View>
        </Modal>
    )
}   