import { createContext, useState, useEffect } from "react";
import { Alert, ToastAndroid } from 'react-native'
import * as FileSystem from 'expo-file-system/legacy'

import * as DocumentPicker from "expo-document-picker"

export let Contexto = createContext()

const defaultSettings = {
    autoSave:true,
    style : {
        accent:"#0038FF",
        principal:"#fff"
    }
}

export function ContProvider({ children }) {
    let [getVal, setVal] = useState("")
    let [getModal, setModal] = useState(0)
    let [getCantEntries, setCantEntries] = useState(0)
    let [getEntries, setEntries] = useState([])
    let [getFile, setFile] = useState("")
    let [getImportDialog, setImportDialog] = useState(false);
    let [getPendingImportChat, setPendingImportChat] = useState(null);
    let [getImportFileName, setImportFileName] = useState("");
    let [getShowSettings, setShowSettings] = useState(false);
    let [getAutoSave, setAutoSave] = useState(true)
    let [getSettings, setSettings] = useState(defaultSettings)
    let [getSettingsLoadded, setSettingsLoadded] = useState(false)

    useEffect(() => {
        if (!getModal) {
            FileSystem.readDirectoryAsync(FileSystem.documentDirectory)
                .then((res) => {
                    console.log("archivos", res)
                    let arr = res.filter((item) => item.endsWith(".txt"))
                    setCantEntries(arr.length)
                    setEntries(arr)
                })
                .catch((e) => console.log(e))
        }
    }, [getModal])

    useEffect(()=>{
        const settingsFile = `${FileSystem.documentDirectory}settings.json`
        
        FileSystem.getInfoAsync(settingsFile)
        .then((info) =>{
            if(info.exists){
                FileSystem.readAsStringAsync(settingsFile)
                .then((res) =>{
                    setSettings(JSON.parse(res));
                    setSettingsLoadded(true);
                })
            } else {
                setSettings(defaultSettings);
                setSettingsLoadded(true);
            }
        })
    },[])

    async function SaveSettings(){
        const res = await FileSystem.writeAsStringAsync(`${FileSystem.documentDirectory}settings.json`,JSON.stringify(getSettings))
    }
    useEffect(()=>{
        if(getSettingsLoadded)
            SaveSettings();
    },[getSettings,getSettingsLoadded])

    async function ImportFromUri(uri) {
        try {
            //copia temporal
            const tempFileName = `temp_${Date.now()}.chs`;
            const tempUri = `${FileSystem.cacheDirectory}${tempFileName}`;
            //Copiar el archivo al temporal
            await FileSystem.copyAsync({
                from: uri,
                to: tempUri
            });

            // Extraer nombre aproximado desde la URI o asignar uno genérico
            const rawName = uri.split('/').pop() || "nota_importada.chs";
            const cleanName = rawName
                .replace(/\.chs$/i, '')
                .replace(/\.json$/i, '')
                .replace(/\s+/g, '_');
            //Lectura del archivo
            const content = await FileSystem.readAsStringAsync(tempUri, {
                encoding: FileSystem.EncodingType.UTF8,
            });

            const arr = JSON.parse(content);
            if (!Array.isArray(arr)) return;

            let newChat = [];
            for (let index = 0; index < arr.length; index++) {
                if (typeof arr[index] === 'string' && arr[index].startsWith("|~|")) {
                    const rawB64 = arr[index].replace("|~|", "").trim();
                    const imageName = `img_${cleanName}_${index}.jpg`;
                    const imagePath = `${FileSystem.documentDirectory}${imageName}`;

                    await FileSystem.writeAsStringAsync(imagePath, rawB64, {
                        encoding: FileSystem.EncodingType.Base64,
                    });
                    newChat.push(`|~|${imageName}`);
                } else {
                    newChat.push(arr[index]);
                }
            }
            
            setPendingImportChat(newChat);
            setImportFileName(cleanName);
            setImportDialog(true);

        } catch (error) {
            Alert.alert("Error al abrir el archivo", `${error.message || error}`);
        }
    }

    async function ConfirmImport(){
        if(!getImportFileName || getImportFileName.trim() === ""){
            ToastAndroid.show("Ingresa un nombre valido");
            return
        }
        const noteName = getImportFileName.endsWith(".txt") ? getImportFileName.trim() : `${getImportFileName.trim()}.txt`;
        const path = `${FileSystem.documentDirectory}${noteName}`
        try{
            await FileSystem.writeAsStringAsync(path,JSON.stringify(getPendingImportChat));
            setEntries((prev) =>{
                if(!prev.includes(noteName)){
                    const updated = [...prev,noteName];
                    setCantEntries(updated.length);
                    return updated;
                }
                return prev;
            });
            ToastAndroid.show("Archivo importado con exito", ToastAndroid.SHORT);
            setImportDialog(false);
            setPendingImportChat(null);
            setImportFileName("");
        } catch(err){
            Alert.alert("Error:", "No se pudo guardar la nota");
        }
    }

    async function ImportJson() {
        try {
            // openFileDialog
            const result = await DocumentPicker.getDocumentAsync({
                type: 'application/json',
                copyToCacheDirectory: true
            });
            if (result.canceled) {
                return;
            }
            //obtener el nombre del documento
            const selectedFile = (result.assets && result.assets.length > 0)
                ? result.assets[0]
                : result;

            if (!selectedFile || !selectedFile.uri) {
                Alert.alert("Error", "No se pudo obtener la ubicación del archivo seleccionado.");
                return;
            }
            const fileName = selectedFile.name;
            // leer el contenido
            const content = await FileSystem.readAsStringAsync(selectedFile.uri, {
                encoding: FileSystem.EncodingType.UTF8,
            });
            const arr = JSON.parse(content);
            if (!Array.isArray(arr)) {
                Alert.alert("Error, el archivo no tiene un formato valido");
                return;
            }
            let newChat = []
            for (let index = 0; index < arr.length; index++) {
                if (arr[index].startsWith("|~|")) {
                    const rawB64 = arr[index].replace("|~|", "");
                    const imageName = `img_${fileName.replace(".chs", "")}${index}.jpg`;
                    const imagePath = `${FileSystem.documentDirectory}${imageName}`;
                    await FileSystem.writeAsStringAsync(imagePath, rawB64, {
                        encoding: FileSystem.EncodingType.Base64,
                    });
                    newChat.push(`|~|${imageName}`);
                } else {
                    newChat.push(arr[index]);
                }
            }
            //guardar la nota reconstruida
            const noteName = fileName.replace(".json", ".txt").replace(/\s+/g, '_');
            const path = `${FileSystem.documentDirectory}${noteName}`;
            await FileSystem.writeAsStringAsync(path, JSON.stringify(newChat));
            ToastAndroid.show("Nota importada con exito", ToastAndroid.SHORT);
            setEntries((prevEntries) => {
                if (!prevEntries.includes(noteName)) {
                    const updatedList = [...prevEntries, noteName];
                    setCantEntries(updatedList.length);
                    return updatedList;
                }
                return prevEntries;
            });
        } catch (Err) {
            Alert.alert(`Ocurrio un problema: ${Err}`);
        }
    }

    async function RenameFile(idEntry, newName) {
        //Paso 1: Renombrar archivo
        await FileSystem.moveAsync({
            from: `${FileSystem.documentDirectory}${idEntry}`,
            to: `${FileSystem.documentDirectory}${newName}.txt`
        });
        //Paso 2: Renombrar imagenes
        const res = await FileSystem.readAsStringAsync(`${FileSystem.documentDirectory + newName}.txt`); //leer el archivo nuveo
        const arr = JSON.parse(res);    //array de string
        for (let index = 0; index < arr.length; index++) {
            //buscar imagenes
            if (arr[index].startsWith("|~|")) {
                //renombrar imagen
                await FileSystem.moveAsync({
                    from: `${FileSystem.documentDirectory}${arr[index].replace("|~|", "")}`,
                    to: `${FileSystem.documentDirectory}img_${newName}${index}.jpg`
                })
                arr[index] = `|~|img_${newName}${index}.jpg`
            }
            //Paso 3: Renombrar referencias
        }
        //Paso 4: Guardar el archivo de nuevo
        await FileSystem.writeAsStringAsync(`${FileSystem.documentDirectory}${newName}.txt`, JSON.stringify(arr));
        setEntries(arr);

        ToastAndroid.show(`Operacion realizada con exito`, ToastAndroid.SHORT);
    }

    function showModal(val, file = "") {
        setFile(file)
        setModal(val)
        console.log("showModal",val)
    }



    async function Delete(item) {
        let file = await FileSystem.readDirectoryAsync(FileSystem.documentDirectory);
        const arrFilt = file.filter((file) => file.includes(item.trim().replace(".txt", "")));
        console.log(arrFilt, "item", item.replace(".txt", ""))
        arrFilt.map((file) => {
            FileSystem.deleteAsync(FileSystem.documentDirectory + file)
                .then(() => console.log("se borro el archivo" + file))
                // console.log("entradas",getEntries)
            })
        let arr = getEntries.filter((itemArr) => itemArr !== item);
        // arr.splice(arr.indexOf(item), 1)
        setEntries(arr)
        setCantEntries(arr.length)
    }

return (
    <Contexto.Provider value={{
        modal: getModal,
        showModal: showModal,
        cantEntries: +getCantEntries,
        entries: getEntries,
        Delete: Delete,
        getFile: getFile,
        ImportJson: ImportJson,
        ImportFromUri: ImportFromUri,
        RenameFile: RenameFile,
        getImportDialog:getImportDialog,
        setImportDialog,setImportDialog,
        getImportFileName:getImportFileName,
        setImportFileName:setImportFileName,
        ConfirmImport:ConfirmImport,
        getShowSettings:getShowSettings,
        setShowSettings:setShowSettings,
        getSettings:getSettings,
        setSettings:setSettings,
        getAutoSave:getAutoSave,
        setAutoSave:setAutoSave
    }}>
        {children}
    </Contexto.Provider>
)
}
