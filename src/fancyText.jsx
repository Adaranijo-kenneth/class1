import  {Text, StyleSheet} from 'react-native';

const FancyText = (props) => {
    const textstyle = [
        styles.text,
        props.isBlue && styles.blueText,
        props.isBig && styles.bigText
    ]

    return <Text 
                style ={textstyle}
            >
                {
                    props.children
                }
            </Text>


}

const styles = StyleSheet.create(
        {
            text: {
                fontSize: 20,   
            },
            blueText: {
                color: 'blue'
            },
            bigText: {
                fontSize: '50'
            }
        }

)
export default FancyText


// create a text component defining a style condition

// two types of props, style prop and default prop and child prop
// npx create-react-app (name of your app)
// female --> male -->passing data
// objects: {keyname: keyvalue} ---< these are objects
// any variabe name storing stylesheet.create for style has to be plural
// style props on a react native core commponent accepts an array