import { useState,useContext, useEffect } from "react";
import { Contexto } from "./Context/Contexto";
import { ScrollView, View } from "react-native";
import { Entry } from "./Components/Entry";
import { MyModal } from "./Components/MyModal";
import { estilo } from "./Components/estilo";
import { Input } from "./Components/Input"


export  function Root(){
    let {modal,entries,file} = useContext(Contexto)
    let [entradas,setEntradas] = useState([])
    
    useEffect(() => {
        // console.log("camboEntradas", entries.length)
        let arr = []
        entries.map((item) =>{
            arr.push(<Entry idEntry={item} key={item}/>)
        })
        setEntradas(arr)
    },[entries])
    return(        
    <>
        <View style ={estilo.view}>
            <ScrollView>
                {entradas}
                {/* <Input/> */}
            </ScrollView>
        {modal > 0 ? <MyModal idEntry={file}/>: <Input/>}
        </View>
    </>
    )
}