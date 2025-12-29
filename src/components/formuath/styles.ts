import { Dimensions,StyleSheet } from "react-native";

const { width, height } = Dimensions.get('window');

export const styles =StyleSheet.create({
    all:{
        flex:1,    
    },
    hander:{
        width:'100%',
        alignItems:'center' 
        
    },title:{
        fontSize:40,
        marginTop:20,
        marginBottom:20,
        color:"#FB8F00",
        fontWeight:'bold',

    },

    container:{
        width: '100%',
        flex:1,
        backgroundColor:"#ffffffff",
        justifyContent:'flex-start',
        alignItems:'center',
    },line:{
        height:3,
        width:'100%',
        backgroundColor:"#E8DDD0"
        
    },titleLogin:{
        width:'90%',
        flexDirection:'row',
        
    
    },textLogin:{
        color:'#C6C4C2',
        fontWeight:'bold',
        fontSize:25,

    },inputs:{
        width:"90%",
        height:50,
        borderRadius:8,
        backgroundColor:"#e8ddd080",
        marginTop:12,
        paddingLeft:15,
        fontWeight:'bold',
        fontSize:17,


    },buttonLabel:{
        fontWeight:'bold',
        color:"#ffffffff",
        fontSize:20,
        textAlign:'center'
    
    },button:{
        borderRadius:10,
        alignItems:'center',
        justifyContent:'center',
        marginTop:14,
        height:50,
        width:"50%",
        backgroundColor:"#FB8F00"
    },google:{
        backgroundColor: "rgba(0, 0, 153, 0)",
        borderWidth: 2,
        borderColor: "#FB8F00",
        flexDirection: "row",

    },testGoogle:{ 
        color: "#343434ff", 
        fontWeight: "bold", 
        fontSize: 15 

    },touchCadastro:{
        backgroundColor:'#ffffff',
          padding:'4%',
          width: "100%",
          justifyContent: "center",
          alignItems: "center",
        }


})