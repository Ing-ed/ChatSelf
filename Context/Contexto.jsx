import { createContext, useState, useEffect } from "react";
import * as FileSystem from 'expo-file-system'

export let Contexto = createContext()

export function ContProvider({children}) {
    let [getVal,setVal] = useState("")
    let [getModal,setModal] = useState(0)
    let [getCantEntries,setCantEntries] = useState(0)
    let [getEntries, setEntries] = useState([])
    let [getFile,setFile] = useState("")
    // function SelectFile(idEntry){
    //     setFile(idEntry)
    // }
    function showModal(val,file=""){
        setFile(file)
        setModal(val)
    }
    
    useEffect(() =>{
        if(!getModal){
            FileSystem.readDirectoryAsync(FileSystem.documentDirectory)
            .then((res) => {
                // console.log(FileSystem.documentDirectory, res)
                let arr = res.filter((item) => item.endsWith(".txt"))
                setCantEntries(arr.length)
                setEntries(arr)
            })
            .catch((e) => console.log(e))
        }
    },[getModal])


    function Delete(item){
        FileSystem.readDirectoryAsync(FileSystem.documentDirectory)
        .then((r) =>{
            console.log(r, "item", item.replace(".txt",""))
            arr = r.filter((file) => file.includes(item.trim().replace(".txt","")))
            arr.map((file) =>{
                FileSystem.deleteAsync(FileSystem.documentDirectory + file)
                .then(()=> console.log("se borro el archivo" + file))
                let arr = getEntries
                arr.splice(arr.indexOf(item),1)
                setEntries(arr)
                setCantEntries(arr.length)
                // console.log("entradas",getEntries)
            })
        })
    }

    return(
        <Contexto.Provider value={{
            modal: getModal,
            showModal:showModal,
            cantEntries:+getCantEntries,
            entries:getEntries,
            Delete:Delete,
            file:getFile,
            }}>
            {children}
        </Contexto.Provider>
    )
}
