import { Text, StyleSheet, TouchableOpacity, Button } from "react-native";



// ALL COMPONETE NAME MUST START WIHT CAPTIAL LETTER 
// DEFINING A VAIBALE 
// 1. CONSTANT ---> CONST
// 2. NOT CONSTANT ---> LET 
// 3. VAR ----? LET
// function Button(){ADD TASK}  <---- NAME FUNCTION METHOD
// const Button = () =>{ADD TASK} <---- ARROW FUNCION METHOD
const Buttons = ({buttonValue= 'Submit'}) => {
    // return [] or ()
    // return (                   ERROR
    //          <Text></Text> 
    //          <View></View>
    // )
    // return (                   CORRECT
    //         <>
    //          <Text></Text> 
    //          <View></View>
    //         </>
    // )
    return (
        // <TouchableOpacity style={styles.buttonStyle}>
            // <Text style={styles.textStyle}> 
            //     {props.children}
            // </Text>

            <Text style={styles.textStyle}> 
                {buttonValue}
            </Text>
        // </TouchableOpacity>
    )
}
const styles = StyleSheet.create (
    {
        buttonStyle: {
            backgroundColor: 'blue',
            padding: 50,
            width: 200,
            height:50,
            textAlign: 'center',

        }, 
        textStyle: {
            fontSize: 20,
            color: 'green'

        }
    }
)

// Buttons.defaultProps= {
//     buttonValue: "Submit"
// }


export default Buttons;