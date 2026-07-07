import  {Text, StyleSheet} from 'react-native';
import themeOne from './Themes/theme';

const FancyText = ({children, isChoice, isBig, isBlue }) => {
    const textstyle = [
        themeOne.Text,
        isBlue && themeOne.blueText,
        isBig === isChoice? themeOne.blueText: themeOne.bigText
        // props.isBig && themeOne.bigText
    ]

    return <Text 
                style ={textstyle}
            >
                {
                    children
                }
            </Text>


}

// const styles = StyleSheet.create(
//         {
//             text: {
//                 fontSize: 20,   
//             },
//             blueText: {
//                 color: 'blue'
//             },
//             bigText: {
//                 fontSize: '50'
//             }
//         }

// )
export default FancyText


// create a text component defining a style condition

// two types of props, style prop and default prop and child prop
// npx create-react-app (name of your app)
// female --> male -->passing data
// objects: {keyname: keyvalue} ---< these are objects
// any variabe name storing stylesheet.create for style has to be plural
// style props on a react native core commponent accepts an array
// condition ? epreIfTrue : expIfFalse
// Batch assync re.... and DOM, differences(find out)
// using conditional styling, redo the conditional style with a different text.