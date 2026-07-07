import {Text as NativeText, StyleSheet} from 'react-native';
import theme from '../Themes/theme';

const Text = ({textType, style, ...props}) =>{
    const textProperty = [
        textType === "h1" && styles.headerOne,
        textType === "h2" && styles.headerTwo,
        textType === "p" && styles.text,
        style

    ]
    return <NativeText syle={textProperty} {...props} />
}

const styles = StyleSheet.create({
    text: {
        color: theme.colors.primary,
        fontSize: theme.fontSizes.paragraph,
        fontWeight: theme.fontWeights.normal,
        font: theme.fonts.main
    },
    headerTwo: { 
        color: theme.colors.primary,
        fontSize: theme.fontSizes.headingTwo,
        fontWeight: theme.fontWeights.normal,
        font: theme.fonts.main
    },
    headerOne: {
        color: theme.colors.primary,
        fontSize: theme.fontSizes.headingOne,
        fontWeight: theme.fontWeights.normal,
        font: theme.fonts.main
    }
}
)
export default Text;