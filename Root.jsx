import { useState,useContext, useEffect} from "react";
import { Contexto } from "./Context/Contexto";
import { ScrollView, View,PermissionsAndroid, Alert } from "react-native";
import { Entry } from "./Components/Entry";
import { MyModal } from "./Components/MyModal";
import { estilo } from "./Components/estilo";
import { Input } from "./Components/Input"
import * as Linking from "expo-linking"
import { Dialog } from "./Components/Dialog";

export  function Root(){
    let {modal,entries,getFile,ImportFromUri, getImportDialog, setImportDialog, getImportFileName,setImportFileName, ConfirmImport} = useContext(Contexto)
    let [entradas,setEntradas] = useState([])
    


    useEffect(()=>{
        //app estaba cerrada, se abre dessde el archivo
        Linking.getInitialURL().then((url)=>{
            if(url){
                ImportFromUri(url);
            }
        });
        // app en segundo plano
        const subscripion = Linking.addEventListener('url',(e) =>{
            ImportFromUri(e.url);
        });
        return ()=> subscripion.remove();
    },[])

    useEffect(() => {
        // console.log("camboEntradas", entries.length)
        let arr = []
        entries.map((item) =>{
            arr.push(<Entry idEntry={item} key={item}/>)
        })
        setEntradas(arr)
    },[entries])
    useEffect(() => {
        try{
            PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.READ_PHONE_NUMBERS)
            .then((granted) =>{
                if(granted){
                    console.log("Permiso conceddo")
                } else {
                    PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_PHONE_NUMBERS)
                    .then((r) => console.log("OK"))
                    .catch((r) => console.log("NOK"))
                }                
            })
            // .catch((e) => cons.log(e))
        } catch(e){
            console.log(e)
        }
    },[])
    return(        
    <>
        <View style ={estilo.view}>
            <ScrollView>
                {entradas}
            </ScrollView>
            {modal > 0 ? <MyModal idEntry={getFile}/>: <Input/>}
            <Dialog visible={getImportDialog} Cancelar={()=>setImportDialog(false)} estilo={estilo} idEntry={getImportFileName} setName={setImportFileName} Guardar={ConfirmImport}/>
        </View>
    </>
    )
}