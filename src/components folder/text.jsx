import {Text as NativeText, style, StyleSheet} from 'react-native'
import theme from '../Themes/theme'

function Text(props){
    const textStyles= [
        props.textType === "h1" && styles.headerOne,
        props.textType === "h2" && styles.headerTwo,
        props.textType === "h3" && styles.headerThree,
        props.textType === "h4" && styles.headerFour,
        props.textType === "h5" && styles.headerFive,
        props.textType === "p" && styles.paragraph,
        props.style

    ]
    return <NativeText style= {textStyles} {...props}/>
}

const styles= StyleSheet.create({
        headerOne: {
            color: theme.colors.first,
            fontSize: theme.fontsizes.fontOne,
            font: theme.fonts.font,
            fontWeight: theme.fontWeights.title,
        },
        headerTwo: {
            color: theme.colors.second,
            fontSize: theme.fontsizes.fontTwo,
            font: theme.fonts.font,
            fontWeight: theme.fontWeights.title,
        },
        headerThree: {
            color: theme.colors.third,
            fontSize: theme.fontsizes.fontThree,
            font: theme.fonts.font,
            fontWeight: theme.fontWeights.title,
        },
        headerFour: {
            color: theme.colors.fourth,
            fontSize: theme.fontsizes.fontFour,
            font: theme.fonts.font,
            fontWeight: theme.fontWeights.title,
        },
        headerFive: {
            color: theme.colors.fifth,
            fontSize: theme.fontsizes.fontFive,
            font: theme.fonts.font,
            fontWeight: theme.fontWeights.title,
        },
        Paragraph: {
            color: theme.colors.fourth,
            fontSize: theme.fontsizes.fontFive,
            font: theme.fonts.font,
            fontWeight: theme.fontWeights.paragraph,
        },
})

export default Text;