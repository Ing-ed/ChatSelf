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
        <Modal visible={getShowSettings} onRequestClose={()=> setShowSettings(false)}>
            <View>
                <Text>Settings</Text>
            </View>
            <View>
                <Text>Auto guardado</Text>
                <RadioButton.Android
                    value={true}
                    status={getSettings.autoSave? 'checked' :'unchecked'}
                    onPress={()=> setSettings({...getSettings,autoSave:!getSettings.autoSave})}
                />
            </View>
            <View>
                <Text>Colores</Text>
                <View>
                    <View>
                        {/* <Text>Color principal</Text> */}
                        {/* <TextInput placeholder={getSettings.style.principal} onChangeText={handlePrincipal}></TextInput> */}
                        <ColorPicker text={"Color principal"} onSelectColor={handleAccent}/>
                    </View>
                    <View>
                        {/* <Text>Color acento</Text>
                        <TextInput placeholder={getSettings.style.accent} onChangeText={handleAccent}></TextInput> */}
                        <ColorPicker text={"Color de acento"} onSelectColor={handleAccent}/>
                    </View>

                </View>
            </View>
        </Modal>
    )
}   