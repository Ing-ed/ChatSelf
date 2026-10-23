import { useContext, useState } from "react";
import { Contexto } from "../Context/Contexto";
import {  } from "react-native";
import { View ,Text,TextInput,Modal,BackHandler } from "react-native";
import { RadioButton } from "react-native-paper";
import { ColorPicker } from "./ColorPicker";

export function SettingstModal(){
    const {getShowSettings, setShowSettings,setSettings,getSettings} = useContext(Contexto);
    const [getPrincipal, setPrincipal] = useState("");
    const [getAccent, setAccent] = useState("");
    console.log(getSettings)
    function handlePrincipal(color){
        setPrincipal(color)
        setSettings({...getSettings,style:{...getSettings.style,principal:color}})
    }

    function handleAccent(color){
        setAccent(color)
        setSettings({...getSettings,style:{...getSettings.style,accent:color}})
    }

    return(
        <Modal visible={getShowSettings} onRequestClose={()=> setShowSettings(false)} style={{display:"flex", justifyContent:"center", paddingVertical:10}}>
            <View>
                <Text style={{alignSelf:"center",fontSize:20}}>Ajustes</Text>
            </View>
            <View style={{display:"flex", flexDirection:"row", alignItems:"center", alignSelf:"center",height:"fit-content"}}>
                <Text>Auto guardado</Text>
                <RadioButton.Android
                    value={true}
                    status={getSettings.autoSave? 'checked' :'unchecked'}
                    onPress={()=> setSettings({...getSettings,autoSave:!getSettings.autoSave})}
                />
            </View>
            <View style={{alignSelf:"center"}}>
                <Text style={{alignSelf:"center"}}>Colores</Text>
                <View style={{display:"flex", flexDirection:"column",gap:20,width:'100%'}}>
                    <View >
                        {/* <Text>Color principal</Text> */}
                        {/* <TextInput placeholder={getSettings.style.principal} onChangeText={handlePrincipal}></TextInput> */}
                        <ColorPicker text={"Color de fondo"} onSelectColor={handlePrincipal}/>
                    </View>
                    <View>
                        {/* <Text>Color acento</Text>
                        <TextInput placeholder={getSettings.style.accent} onChangeText={handleAccent}></TextInput> */}
                        <ColorPicker text={"Color de texto"} onSelectColor={handleAccent}/>
                    </View>

                </View>
            </View>
        </Modal>
    )
}   