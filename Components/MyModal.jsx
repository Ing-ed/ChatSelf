import { Text, TextInput, View, ScrollView,BackHandler,  ToastAndroid, Modal, KeyboardAvoidingView} from "react-native"
// import Share from 'react-native-share'
import { useContext, useEffect, useState, useRef } from "react"
import { estilo } from "./estilo"
import { Contexto } from "../Context/Contexto"
import { Boton } from "./Boton"
import * as FileSystem from 'expo-file-system'
import * as Sharing from 'expo-sharing'
import { TakeImage } from "./TakeImage"
import { Picture } from "./Picture"

export function MyModal({idEntry}){             
    // idEntry es el nombre del archivo que vamos a abrir
    // console.log(Share)
    let [getText,setText] = useState("")        //contenido del texto que vamos a guardar
    let [getName,setName] = useState("")        //nombre del archivo que vamos a guardar
    let [getCount,setCount] = useState(0)
    let [getChat,setChat] = useState([])
    let [getChatText,setChatText] = useState([])
    let [getChatCount,setChatCount] = useState(0)
    let [getDialog,setDialog] = useState(false)
    let [getCamDialog,setCamDialog] = useState(false)
    let {showModal} = useContext(Contexto)
    let chatText = []


    //usar las referencias para guardar los cambios

    function Guardar(){
        // nombre del archivo
        let name =""
        if(getName === ""){
            name = idEntry
            ToastAndroid.show("Ingrese un nombre",ToastAndroid.SHORT)
            return 
        } else if(!getName.endsWith(".txt")){
            name = `${getName.trim()}.txt`
            // console.log(name)
        }
        else{
            name = getName.trim()
            // console.log("aca")
        }
        // Cambio de nombre a imagenes
        let arr = getChatText
        console.log("Name",name)
        arr.map((item,index) =>{
            if(item.startsWith("|~|")){
                FileSystem.moveAsync({
                    from:`${item.replace("|~|","")}`,
                    to:`${FileSystem.documentDirectory}img_${name.replace(".txt","")}${index}.jpg`
                }).then(() => console.log("cambiado nombre"))
                .catch((e) =>console.log(e))
                arr[index] = `|~|img_${name.replace(".txt","")}${index}.jpg`
                console.log(arr)
            }
        })
        setChatText(arr)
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
                console.log(arr)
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

    useEffect(() =>{        
        if(idEntry != ""){
            setName(idEntry)
            FileSystem.readAsStringAsync(FileSystem.documentDirectory + idEntry)
            .then((res) => {
                let arr = JSON.parse(res)
                console.log(res)
                let count = 0;
                let chat =[]
                arr.map((item,index) =>{
                    // assignRef(index)
                    if(item.startsWith("|~|")){
                        FileSystem.getInfoAsync(`${FileSystem.documentDirectory}${item.replace("|~|","")}`).then((res) => console.log(res))
                        console.log("imagen encontrada",`${FileSystem.documentDirectory}${item.replace("|~|","")}`)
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
            })
            .catch((e) => setFile("se produjo un error al leer el archivo"))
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
        if(val !== "#/"){
            console.log(getCount,val)
            let chat = [...getChatText]
            chat.push(`|~|${val}`)
            setCount(getCount+1)
            setChatText(chat)
            // chatText = chat
            console.log("imagen encontrada")
            // console.log(getChatText)
            setChat([...getChat,
                <Picture ky = {getChatCount+1} key={getChatCount+1} src={val} Delete={Delete}/>
            ])
            setChatCount(getChatCount + 2)
        }
        setCamDialog(0)
    }
    //borrar picture seleccionada
    function Delete(ref){
        Sharing.shareAsync(`${FileSystem.documentDirectory}${getChatText.at(ref).replace("|~|","")}`)
        .then((r) => console.log(r)).catch((e) => console.log(e))
        // Share.open({type:'image/jpg',url:`${FileSystem.documentDirectory}${getChatText.at(ref).replace("|~|","")}`}).then((r) => console.log(r)).catch((e) => console.log(e))
        // console.log(ref,getChatText.at(ref))
        // Share.share({message:`${FileSystem.documentDirectory}${getChatText.at(ref).replace("|~|","")}`}).then((r) => {
        //     console.log(r.action)
        //     if(r.action === Share.sharedAction){
        //         console.log("Compartido")
        //     } else {
        //         console.log("error")
        //     }
        // }).catch((e) => console.log(e))
        // let file = chatText[ref]
        // console.log(file)
        // FileSystem.deleteAsync(`${FileSystem.documentDirectory}${file.replace("|~|","")}`).then(() => console.log("se borro", getChatText[ref])).catch((e) => console.log(e))
        // setChat(chat => chat.filter((item,index) =>index !== ref))
        // setChatText(chat => chat.filter((item,index) => index !== ref))
        // chatText.splice(ref,1)
        // setCount(getCount-1)       
    }
    // Mostrar la camara
    function Cam(){
        setCamDialog(1-getCamDialog)
    }
    
    function handleInput(text){
        setText(text)
    }
    function AddChat(){
        if(getText !== ""){
            console.log(getText)
            setChatText([...getChatText,getText])
            setChat([...getChat,<TextInput key={getChatCount + 1} style={estilo.styleModal.styleEntry} multiline onChangeText={(text)=>handleText(text,getChatCount)}>{getText}</TextInput>])
            setChatCount(getChatCount + 1)
            setText("")
        }
    }
    return(
        <KeyboardAvoidingView style = {estilo.styleModal} behavior={"height"}>
            <ScrollView centerContent={true}>  
                <View style = {{minHeight:700,height:"100%",alignItems:"center",display:"flex",flexDirection:"column",gap:5}}>
                    {getChat}
                </View>
                {/* <TextInput style={estilo.styleModal.styleEntry}/> */}
            </ScrollView>
            <View  style = {{display:"flex",flexDirection:"row",justifyContent:"center"}}>
                {/* <Boton text="Salir" onPress={() =>setDialog(true)} style={estilo.styleModal.styleBoton}/> */}
                {/* <KeyboardAvoidingView style={{flex:1}} behavior="padding"> */}
                <TextInput multiline onChangeText={handleInput} style={{width:240,height:40, paddingHorizontal:10, alignSelf:'center',backgroundColor:"#DDD",borderRadius:5,marginHorizontal:3}} value={getText}/>
                <Boton text={"F"} onPress = {Cam} style = {estilo.styleModal.styleBoton}/>
                <Boton text={"+"} onPress = {AddChat} style= {estilo.styleModal.styleBoton}/>
                {/* </KeyboardAvoidingView>                 */}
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
        </KeyboardAvoidingView>
    )
}