import { Image, TouchableOpacity, Alert } from "react-native";

export function Picture({src,Delete,ky}){
    console.log(Delete)
    function dialog(){
        Alert.alert("Eliminar entrada?","esta por eliminar esta entrada",[
            {
                text:"aceptar",
                onPress:() => Delete(ky),
            },
            {
                text:"Cancelar",
                onPress:() => console.log("cancel"),
                style:"cancel"
            }
        ])
    }
    return(
        <TouchableOpacity style={{width:400,height:800}} /*onLongPress={dialog}*/>
        <Image 
        source={{uri:`${src}`}} 
        style={{width:400,height:800}}
        />
        </TouchableOpacity>
    )
}