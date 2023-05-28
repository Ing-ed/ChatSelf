import { Image, TouchableOpacity, Alert, Dimensions, StatusBar } from "react-native";
let alto = Dimensions.get('screen').height - StatusBar.currentHeight;
let ancho = Dimensions.get('screen').width

export function Picture({src,Delete,Share,ky}){
    function dialog(){
        Alert.alert("Eliminar entrada?","esta por eliminar esta entrada",[
            // {
            //     text:"Eliminar",
            //     onPress:() => Delete(ky),
            // },
            {
                text:"Compartir",
                onPress:() => Share(ky)
            },
            {
                text:"Cancelar",
                onPress:() => console.log("cancel"),
                style:"cancel"
            }
        ])
    }
    return(
        <TouchableOpacity style={{width:ancho*0.92,height:alto*0.5}} onLongPress={dialog}>
        <Image 
            source={{uri:`${src}`}} 
            style={{width:"100%",height:"100%"}}
        />
        </TouchableOpacity>
    )
}