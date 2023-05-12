import { StyleSheet, Dimensions } from "react-native"
let alto = Dimensions.get('screen').height
let ancho = Dimensions.get('screen').width
let altoWin = Dimensions.get("window").height
let anchowin = Dimensions.get('window').width

export let estilo = StyleSheet.create({
    view:{
        height:altoWin,
        paddingVertical:20,
        paddingTop:50,
        width:ancho,
        backgroundColor:'#DFDFDF',
        display:'flex',
        flexDirection:'column'
    },

    entry:{
        borderRadius:20,
        margin:10,
        marginVertical:10,
        height:100,
        textAlign:'center',
        textAlignVertical:'center',
        backgroundColor:'#AFAFAF',
        shadowColor: "#000",
        shadowOffset: {
            width: 10,
            height: 0,
        },
        shadowOpacity: 1,
        shadowRadius: 10.0,

        elevation: 15,
        padding:20
    },

    styleModal:{
        position:'absolute',
        display:"flex",
        margin:5,
        marginVertical:35,
        paddingTop:10,
        backgroundColor:'rgba(52,52,52,0.5)',
        height:altoWin -100,
        width:anchowin -10,
        borderRadius:10,
        justifyContent:'center',
        styleEntry:{
            width:"95%",
            alignSelf:'center',
            marginVertical:10,
            backgroundColor:"#AAAAAA",
            fontSize:20,
            borderRadius:10,
            padding:20
        },
        styleBoton:{
            width:100,
            height:40,
            margin:10,
            backgroundColor:"#DDD",
            borderRadius:10,
            alignSelf:'center',
            alignItems:'center',
            justifyContent:'center',
            marginVertical:10,
            font:{
                fontSize:30
            }
        }
    },

    dialog:{
        height:altoWin -200,
        width:anchowin -20,
        marginVertical:40,
        borderRadius:20,
        alignSelf:'center',
        backgroundColor:"#DDD",
        display:'flex',
        flexDirection:"column",
        justifyContent:'center',
        gap:10,
        alignItems:'center',
        padding:50,
        text:{
            fontSize:20,
        },
        textInput:{
            borderWidth:1,
            width:200,
            textAlign:'center',
            fontSize:15,
        },
        butonCont:{
            
            display:'flex',
            flexDirection:'row',
            gap:10
        },
        buton:{
            borderWidth:1,
            borderRadius:10,
            width:150,
            alignItems:'center',
            font:{
                fontSize:20,
                
            }
        }
    },

    button:{
        width:100,
        height:100,
        marginBottom:0,
        marginEnd:10,
        display:'flex',
        justifyContent:'center',
        alignSelf:'flex-end',
        alignItems:'center',
        backgroundColor:'#70CAEE',
        borderRadius:50,
        font:{
            fontSize:50
        },
        shadowColor:"00AAE4",
        shadowOffset:{width:10,height:0},
        shadowOpacity:1,
        elevation:20
    }
})