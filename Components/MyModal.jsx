import { Text, TextInput, Image, View, ScrollView,BackHandler,  ToastAndroid, Modal } from "react-native"
import { useContext, useEffect, useState, useRef } from "react"
import { estilo } from "./estilo"
import { Contexto } from "../Context/Contexto"
import { Boton } from "./Boton"
import * as FileSystem from 'expo-file-system'
import { TakeImage } from "./TakeImage"
import { Picture } from "./Picture"

export function MyModal({idEntry}){             
    // idEntry es el nombre del archivo que vamos a abrir
    let [getText,setText] = useState([])        //contenido del texto que vamos a guardar
    let [getFile,setFile] = useState("")        //contenido del archivo que vamos a abrir
    let [getName,setName] = useState("")        //nombre del archivo que vamos a guardar
    let [getCount,setCount] = useState(0)
    let [getChat,setChat] = useState([])
    let [getChatText,setChatText] = useState([])
    let [getChatCount,setChatCount] = useState(0)
    let [getDialog,setDialog] = useState(false)
    let [getCamDialog,setCamDialog] = useState(false)
    let [getCamText,setCamText] = useState("Foto")
    let {showModal,cantEntries, modal} = useContext(Contexto)
    let RTref = useRef(null)
    let chatRef = useRef([])
    let chatText = []


    //usar las referencias para guardar los cambios

    function Guardar(){
        // console.log(getChatText)
        let aa = ""
        console.log("Chat",getChatText)
        chatText.map((chat) => {
            aa += chat + "|~|"
        })
        setText("aa",aa)
        console.log("mmm",JSON.stringify(getChatText))
        let name =""
        if(getName === ""){
            name = idEntry
            ToastAndroid.show("Ingrese un nombre",ToastAndroid.SHORT)
            return 
        } else if(!getName.endsWith(".txt")){
            name = `${getName}.txt`
            // console.log(name)
        }
        else{
            name = getName
            // console.log("aca")
        }
        FileSystem.readDirectoryAsync(FileSystem.documentDirectory)
        .then((res) =>{
            if(res.includes(name))
            {
                FileSystem.deleteAsync(`${FileSystem.documentDirectory}${name}`)
                .then(()=>{
                    // console.log(getText)
                    FileSystem.writeAsStringAsync(`${FileSystem.documentDirectory} ${name.trim()}`,JSON.stringify(getChatText))
                    .then(() => {
                        ToastAndroid.show(`Guardado con exito la entrada ${name}`,ToastAndroid.SHORT) 
                        showModal(0)
                        })
                })
                .catch(() => ToastAndroid.show("Error al guardar",ToastAndroid.SHORT))
            } else {
                let arr = getChatText
                arr.map((item,index) =>{
                    if(item.startsWith("|~|")){
                        FileSystem.moveAsync({
                            from:`${FileSystem.documentDirectory}${item.replace("|~|","")}`,
                            to:`${FileSystem.documentDirectory}${item.replace("img_","img_"+name.replace(".txt","")).replace("|~|","")}`
                        }).then(() => console.log("cambiado nombre"))
                        .catch((e) =>console.log(e))
                        arr[index] = `${item.replace("img_","img_"+name.replace(".txt",""))}`
                        console.log(arr)
                    }
                })
                console.log(arr)
                setChatText(arr)
                chatText = arr;
                FileSystem.writeAsStringAsync(`${FileSystem.documentDirectory} ${name.trim()}`,JSON.stringify(getChatText))
                .then(() => 
                {
                    ToastAndroid.show(`Guardado con exito la entrada ${name}`,ToastAndroid.SHORT)
                    showModal(0)
                })
                .catch(() => ToastAndroid.show("Error al guardar",ToastAndroid.SHORT))
            }
        })
    }
    // useEffect(() =>{
    //     getChatText.map((item,index) =>{
    //         if(item.startsWith("|~|")){
    //             chat.push(<Picture key={index} ky = {index} src={`${FileSystem.documentDirectory}${item.replace("|~|","")}`} Delete={Delete}/>)
    //             count++
    //         } else{
    //             chat.push(<TextInput key={index} style={estilo.styleModal.styleEntry} multiline onChangeText={(text)=>handleText(text,index)}>{item}</TextInput>)
    //         }
    // },[getCount])

    useEffect(() =>{        
        if(idEntry != ""){
            setName(idEntry)
            FileSystem.readAsStringAsync(FileSystem.documentDirectory + idEntry)
            .then((res) => {
                let arr = JSON.parse(res)
                let count = 0;
                let chat =[]
                arr.map((item,index) =>{
                    // assignRef(index)
                    if(item.startsWith("|~|")){
                        // chat.push(<Image key={count} style={{width:400,height:800}} source={{uri:`${FileSystem.documentDirectory}${item.replace("|~|","")}`}}/>)
                        chat.push(<Picture key={index} ky = {index} src={`${FileSystem.documentDirectory}${item.replace("|~|","")}`} Delete={Delete}/>)
                        count++
                    } else{
                        chat.push(<TextInput key={index} style={estilo.styleModal.styleEntry} multiline onChangeText={(text)=>handleText(text,index)}>{item}</TextInput>)
                    }
                    console.log("Añadido item",index)
                })
                setCount(getCount+1)
                setChatText(arr)
                chatText = arr
                setCount(count)
                setChatCount(chat.length)
                setChat(chat)
                // console.log(getChatCount)
                // console.log(JSON.parse(res))
            })
            .catch((e) => setFile("se produjo un error al leer el archivo"))
        } else {
            setChat([...getChat,
                <TextInput key={0} style={estilo.styleModal.styleEntry} multiline onChangeText={(text)=>handleText(text,getChatCount)}/>
            ])
            setChatCount(getChatCount+1)
        }
        let backhandler = BackHandler.addEventListener("hardwareBackPress",() => {
            if(getDialog){
                setDialog(0)
            } else {
                setDialog(true)
            }
            return true
        })
        return () => backhandler.remove()
    },[])
    function handleText(text,index){
        chatText.splice(index,1,text)
        setChatText(chatText)
        console.log(chatText)
    }
    
    function Pic(val){
        console.log(getCount)
        let img = `${FileSystem.documentDirectory}img_${idEntry.trim().replace(".txt","")}${getCount}.jpg`
        FileSystem.moveAsync({
            from:val,
            to:img
        }).then(()=>{
            let chat = [...getChatText]
            chat.push(`|~|img_${idEntry.trim().replace(".txt","")}${getCount}.jpg`)
            setCount(getCount+1)
            setChatText(chat)
            // chatText = chat
            console.log("imagen encontrada")
            // console.log(getChatText)
            setChat([...getChat,
                // <Image key={getChatCount+1} style={{width:400,height:800}} source={{uri:img}}/>,
                <Picture ky = {getChatCount+1} key={getChatCount+1} src={img} Delete={Delete}/>,
                <TextInput key={getChatCount+2} style={estilo.styleModal.styleEntry} multiline onChangeText={(text)=>handleText(text,getChatCount)}>{getChatText[getChatCount+2]}</TextInput>
            ])
            setChatCount(getChatCount + 2)
            setCamDialog(0)
        })
        .catch((e) => console.log(e))
    }
    //borrar picture seleccionada
    function Delete(ref){
        let file = chatText[ref]
        console.log(file)
        FileSystem.deleteAsync(`${FileSystem.documentDirectory}${file.replace("|~|","")}`).then(() => console.log("CCC")).catch((e) => console.log(e))
        setChat(chat => chat.filter((item,index) =>index !== ref))
        setChatText(chat => chat.filter((item,index) => index !== ref))
        chatText.splice(ref,1)
        // FileSystem.deleteAsync(`${FileSystem.documentDirectory}${chatText[ref].trim().replace("|~|","")}${getCount}`)
        
        
    }
    // Mostrar la camara
    function Cam(){
        setCamDialog(1-getCamDialog)
        setCamText(getCamText === "Foto"? "Cerrar":"Foto")
    }
    // Enviar mensaje y agregar nuevo espacio
    useEffect(() =>{
        console.log("useEffect",chatText)
    },[chatText])
    function AddChat(){
        let count = getChatCount;
        let chat = [...getChatText]
        chat.push("")
        setChatText(chat)
        chatText = chat
        console.log(count,count+1)
        console.log("chat",chat.length,"cuenta",getChatText.length,"count",count)
        setChat([...getChat,<TextInput key={count+1} style={estilo.styleModal.styleEntry} multiline onChangeText={(text)=>handleText(text,getChatCount)}>{chat[chat.length]}</TextInput>])
        setChatCount(getChatCount + 1)
    }
    return(
        <View style = {estilo.styleModal}>
            <ScrollView centerContent={true}>  
                <View style = {{minHeight:700,height:"100%",alignItems:"center",display:"flex",flexDirection:"column",gap:5}}>
                    {getChat}
                </View>
                {/* <TextInput style={estilo.styleModal.styleEntry}/> */}
            </ScrollView>
            <View  style = {{display:"flex",flexDirection:"row",justifyContent:"center"}}>
                {/* <Boton text="Salir" onPress={() =>setDialog(true)} style={estilo.styleModal.styleBoton}/> */}
                <Boton text={getCamText} onPress = {Cam} style = {estilo.styleModal.styleBoton}/>
                <Boton text={"+"} onPress = {AddChat} style= {estilo.styleModal.styleBoton}/>
            </View>
            {getCamDialog
            ? <TakeImage picture={Pic}/>
            :<></>}
            <Modal visible = {getDialog}>
                <View style = {estilo.dialog}>
                    <View>
                        <Text style={estilo.dialog.text}>Desea guardar?</Text>
                    </View>
                    <View style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
                        <Text style={estilo.dialog.text}>Nombre del archivo</Text>
                        <TextInput style={estilo.dialog.textInput} placeholder = {idEntry} onChangeText={(val) => setName(val)}></TextInput>
                    </View>
                    <View style = {estilo.dialog.butonCont}>
                        <Boton text="Aceptar" onPress={Guardar} style = {estilo.dialog.buton}/>
                        <Boton text="Cancelar" onPress={() => showModal(0)} style = {estilo.dialog.buton}/>
                    </View>
                </View>
            </Modal>
        </View>
    )
}