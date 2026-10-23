import { Text, TextInput, View, ScrollView,BackHandler,  ToastAndroid, Platform,  Alert,  KeyboardAvoidingView} from "react-native"
// import Share from 'react-native-share'
// import {Buffer} from 'buffer'
import { useContext, useEffect, useState, useRef } from "react"
import { estilo,BgColor,ButtonColor } from "./estilo"
import { Contexto } from "../Context/Contexto"
import { Boton } from "./Boton"
import * as FileSystem from 'expo-file-system/legacy'
import * as Sharing from 'expo-sharing'
import { TakeImage } from "./TakeImage"
import { Picture } from "./Picture"
import { Dialog } from "./Dialog"

export function MyModal({idEntry}){             
    // idEntry es el nombre del archivo que vamos a abrir
    // console.log(Share)
    let [getText,setText] = useState("")        //contenido del texto que vamos a guardar
    let [getName,setName] = useState("")        //nombre del archivo que vamos a guardar
    let [getCount,setCount] = useState(0)
    let [getChat,setChat] = useState([])
    let [getShare,setShare] = useState([])
    let [getChatText,setChatText] = useState([])
    let [getChatCount,setChatCount] = useState(0)
    let [getDialog,setDialog] = useState(false)
    let [getCamDialog,setCamDialog] = useState(false)
    let {showModal,getSettings} = useContext(Contexto)
    let chatText = []


    useEffect(() =>{        
        try{
            if(idEntry != ""){
                setName(idEntry)
                console.log("Abriendo ",idEntry)
                FileSystem.readAsStringAsync(FileSystem.documentDirectory + idEntry)
                .then((res) => {
                    ToastAndroid.show(`Abriendo ${FileSystem.documentDirectory + idEntry}`,ToastAndroid.SHORT);
                    let arr = JSON.parse(res)
                    console.log(res)
                    let count = 0;
                    let chat =[]
                    arr.map((item,index) =>{
                        // assignRef(index)
                    if(item.startsWith("|~|")){
                        FileSystem.getInfoAsync(`${FileSystem.documentDirectory}${item.replace("|~|","").split("|")[0]}`).then((res) => console.log(res))
                        console.log("imagen encontrada",`${FileSystem.documentDirectory}${item.replace("|~|","")}`)
                        chat.push(
                            <View>
                                {/* <Text>{item.replace("|~|","").split("|")[0]}</Text> */}
                                <Picture key={index} ky = {index} src={`${FileSystem.documentDirectory}${item.replace("|~|","").split("|")[0]}`} Delete={Delete} Share={ShareImage}/>
                                <Text style={{
                                    position: 'absolute',
                                    bottom: 2,
                                    right: 6,
                                    fontSize: 8,
                                    backgroundColor:"#0000.4",
                                    color: BgColor
                                    }}>
                                    {item.replace("|~|","").split("|")[1]}
                                </Text>
                            </View>
                        )
                        count++
                    } else{
                        chat.push(
                        <View style={estilo.styleModal.styleEntry} >
                            <TextInput key={index} multiline onChangeText={(text)=>handleText(text,index)}>
                                {item.split("|")[0]}
                            </TextInput>
                            <Text style={{
                                position: 'absolute',
                                bottom: 2,
                                right: 6,
                                fontSize: 8,
                                color: ButtonColor
                                }}>
                                {item.split("|")[1]}
                            </Text>
                        </View>)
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
            .catch((e) => console.log("se produjo un error al leer el archivo", FileSystem.documentDirectory + idEntry))
        } 
        let backhandler = BackHandler.addEventListener("hardwareBackPress",() => {
            if(!getSettings.autoSave){
                if(getDialog){
                    setDialog(0)
                } else {
                    setDialog(true)
                }
            } else {
                showModal(false);
            }
            return true
        })
        return () => backhandler.remove()
    } catch(err){
        Alert.alert(`Error; ${err}`);
    }
    },[]);


    async function autoSave(updatedChat) {
        // Si no hay un nombre definido (es una nota nueva), generamos uno automático único
        let currentName = getName;
        console.log(currentName)
        if (!currentName || currentName.trim() === "") {
            const date = new Date();
            currentName = `Nota_${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}_${String(date.getHours()).padStart(2, '0')}${String(date.getMinutes()).padStart(2, '0')}${String(date.getSeconds()).padStart(2, '0')}.txt`;
            setName(currentName);
        } else if (!currentName.endsWith(".txt")) {
            currentName = `${currentName.trim()}.txt`;
        }

        try {
            // Procesamos los nombres de las imágenes locales si vienen de la cámara/galería
            let processedChat = [...updatedChat];
            for (let index = 0; index < processedChat.length; index++) {
                let item = processedChat[index];
                if (typeof item === "string" && item.startsWith("|~|") && item.includes("file")) {
                    const rawPath = item.replace("|~|", "").split("|")[0];
                    const timePart = item.replace("|~|", "").split("|")[1] || GetHour();
                    const permanentName = `img_${currentName.replace(".txt", "")}_${index}.jpg`;
                    const permanentPath = `${FileSystem.documentDirectory}${permanentName}`;

                    // Movemos o copiamos la imagen temporal al directorio definitivo
                    await FileSystem.copyAsync({
                        from: rawPath,
                        to: permanentPath
                    });

                    processedChat[index] = `|~|${permanentName}|${timePart}`;
                }
            }

            // Escribimos el archivo físicamente en el storage
            await FileSystem.writeAsStringAsync(`${FileSystem.documentDirectory}${currentName}`, JSON.stringify(processedChat));
            console.log("Autoguardado exitoso:", currentName);
        } catch (error) {
            console.log("Error en autoguardado:", error);
        }
    }
    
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
            if(item.startsWith("|~|") && item.includes("file")){
                FileSystem.moveAsync({
                    from:`${item.replace("|~|","").split("|")[0]}`,
                    to:`${FileSystem.documentDirectory}img_${name.replace(".txt","")}${index}.jpg`
                }).then(() => {
                    console.log("cambiado nombre")
                    arr[index] = `|~|img_${name.replace(".txt","")}${index}.jpg|${item.replace("|~|","").split("|")[1]}`
                }).catch((e) =>console.log(`Error: ${e}`))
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
                    FileSystem.writeAsStringAsync(`${FileSystem.documentDirectory}${name.trim()}`,JSON.stringify(getChatText))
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


    function handleText(text,index){
        chatText.splice(index,1,text)
        setChatText(chatText)
        console.log(chatText)
    }
    async function Compartir() {
        try {
            let arr = [];

            for (const item of getChatText) {
                if (typeof item === "string" && item.startsWith("|~|")) {
                    try {
                        const imageName = item.replace("|~|", "").split("|")[0];
                        const b64 = await FileSystem.readAsStringAsync(
                            `${FileSystem.documentDirectory}${imageName}`,
                            { encoding: FileSystem.EncodingType.Base64 }
                        );
                        arr.push(`|~|${b64}`);
                    } catch (err) {
                        Alert.alert("Error", `Error al leer la imagen ${item.replace("|~|", "")}: ${err}`);
                    }
                } else {
                    arr.push(item);
                }
            }

            // 1. Preparamos el contenido JSON
            const arrJson = JSON.stringify(arr, null, 2);

            // 2. Definimos el nombre y la ruta dentro del cache del dispositivo
            const fileName = idEntry ? `${idEntry.replace(".txt", "")}.chs` : "nota.chs";
            const fileUri = `${FileSystem.cacheDirectory}${fileName}`;

            // 3. Escribimos el archivo físicamente
            await FileSystem.writeAsStringAsync(fileUri, arrJson, {
                encoding: FileSystem.EncodingType.UTF8,
            });

            // 4. Verificamos que se pueda compartir en el dispositivo
            const isAvailable = await Sharing.isAvailableAsync();
            if (!isAvailable) {
                Alert.alert("Error", "La función de compartir no está disponible en este dispositivo");
                return;
            }

            // 5. Abrimos el diálogo nativo enviando el archivo .json
            await Sharing.shareAsync(fileUri, {
                mimeType: 'application/json',
                dialogTitle: `Compartir ${fileName}`,
                UTI: 'public.json' // Necesario para compatibilidad con iOS
            });

            if (Platform.OS === 'android') {
                ToastAndroid.show("Compartido con éxito", ToastAndroid.SHORT);
            }

        } catch (Err) {
            Alert.alert("Error", `Ocurrió un problema: ${Err.message || Err}`);
        }
    }
    function GetHour(){
        const date = new Date()
        const day = String(date.getDate()).padStart(2, '0')
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const hours = String(date.getHours()).padStart(2, '0')
        const minutes = String(date.getMinutes()).padStart(2, '0')

        return `${day}/${month} ${hours}:${minutes}`
    }
    function AddPic(val){
        if(val !== "#/"){
            console.log(getCount,val)
            let chat = [...getChatText]
            const timeData = GetHour();
            chat.push(`|~|${val}|${timeData}`)
            if(getSettings.autoSave)
                autoSave(chat);
            setChatText(chat)
            chatText = chat
            console.log(chatText)
            setCount(getCount+1)
            // chatText = chat
            console.log(getChatCount, getChatCount+1)
            setChat([...getChat,
                <View>
                    <Picture ky = {getChatCount} key={getChatCount+1} src={val} Delete={Delete} Share={ShareImage}/>
                    <Text style={{
                        position: 'absolute',
                        bottom: 2,
                        right: 6,
                        fontSize: 8,
                        backgroundColor:"#0000.4",
                        color: BgColor
                        }}>
                        {timeData}
                    </Text>
                </View>
            ])
            setChatCount(getChatCount + 1);
        }
        setCamDialog(0)
    }
    //compartir seleccion
    function ShareImage(ref){
        let file = chatText.at(ref).replace("|~|","")
        console.log(ref, file)//.replace("|~|",""))
        if(!file.startsWith("file:///")){
            file = `${FileSystem.documentDirectory}${file}`
        } 
        Sharing.shareAsync(file)
        .then((r) => console.log(r)).catch((e) => console.log(e))
    }
    //borrar picture seleccionada
    function Delete(ref){
        let file = chatText[ref]
        console.log(file)
        FileSystem.deleteAsync(`${FileSystem.documentDirectory}${file.replace("|~|","")}`).then(() => console.log("se borro", getChatText[ref])).catch((e) => console.log(e))
        setChat(chat => chat.filter((item,index) =>index !== ref))
        setChatText(chat => chat.filter((item,index) => index !== ref))
        chatText.splice(ref,1)
        setCount(getCount-1)       
    }
    // Mostrar la camara
    function Cam(){
        setCamDialog(1-getCamDialog)
    }
    
    function handleInput(text){
        setText(text)
    }
    //obtener la hora
    
    function AddChat(){
        if(getText !== ""){
            console.log(getText)
            const timeData = GetHour()
            const fullData = `${getText}|${timeData}`
            let chat = [...getChatText];
            chat.push(fullData);
            if(getSettings.autoSave)
                autoSave(chat);
            setChatText([...getChatText,`${getText}|${timeData}`])
            setChat([...getChat,
            <View style={estilo.styleModal.styleEntry}>
                <TextInput 
                    key={getChatCount + 1} 
                    multiline 
                    onChangeText={(text)=>handleText(text,getChatCount)}
                    >
                        {getText}
                </TextInput>
                <Text style={{
                    position: 'absolute',
                    bottom: 2,
                    right: 6,
                    fontSize: 8,
                    color: ButtonColor
                    }}>
                    {timeData}
                </Text>
            </View>
            ])
            setChatCount(getChatCount + 1);
            setText("")
        }
    }
    return(
        <KeyboardAvoidingView keyboardVerticalOffset={100} style = {estilo.styleModal}behavior={Platform.OS === "ios" ? "padding" : "height"}>
            <ScrollView centerContent={true}>  
                <View style = {{flex:1,alignItems:"center",display:"flex",flexDirection:"column",gap:5}}>
                    {getChat}
                </View>
                {/* <TextInput style={estilo.styleModal.styleEntry}/> */}
            </ScrollView>
            <View  style = {{display:"flex",flexDirection:"row",justifyContent:"center"}}>
                {/* <Boton text="Salir" onPress={() =>setDialog(true)} style={estilo.styleModal.styleBoton}/> */}
                {/* <KeyboardAvoidingView style={{flex:1}} behavior="padding"> */}
                <Boton text={"📨"} onPress = {Compartir} style ={estilo.styleModal.styleBoton} />
                <TextInput multiline onChangeText={handleInput} style={{width:240,height:40, paddingHorizontal:10, alignSelf:'center',backgroundColor:"#DDD",borderRadius:5,marginHorizontal:3}} value={getText}/>
                <Boton text={"📷"} onPress = {Cam} style = {estilo.styleModal.styleBoton}/>
                <Boton text={"➤"} onPress = {AddChat} style= {estilo.styleModal.styleBoton}/>
                {/* </KeyboardAvoidingView>                 */}
            </View>
            {getCamDialog
            ? <TakeImage picture={AddPic}/>
            :<></>}
            <Dialog visible={getDialog} Guardar={Guardar} estilo={estilo} Cancelar={()=>showModal(false)} idEntry={idEntry} setName={setName}/>
            {/* <Modal visible = {getDialog}>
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
            </Modal> */}
        </KeyboardAvoidingView>
    )
}