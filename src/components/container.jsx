import theme from "../Themes/theme";
import {View, StyleSheet} from 'react-native'

const Container = (props) => {
        const styleCondition = [
            props.ViewType === "sec1" && styles.sectionOne,
            props.ViewType === "sec2" && styles.sectionTwo,
            props.ViewType === "sec3" && styles.sectionThree,
            props.ViewType === "sec4" && styles.sectionFour,
            props.style
        ]
        return <View style = {styleCondition}>
            {props.children}
        </View>
}

const styles = StyleSheet.create({
        sectionOne: {
            flexDirection: theme.flexdisplay.flexColumn,
            flex: theme.flexdisplay.flex,
            alignItems: theme.alignments.center,
            justifyContent: theme.justifyContent.center,
            padding: theme.padding.paddingTwo,
            
        },
        sectionTwo: {
            flexDirection: theme.flexdisplay.flexRow,
            alignItems: theme.alignments.center,
            justifyContent: theme.justifyContent.spaceEvenly,
            gap: theme.gap.gapTwo,
            width: theme.widths.widthOne,
            height: theme.height.heightOne,
            marginTop: theme.padding.paddingOne,
            // flexWrap: 'wrap',
            flexGrow: 0,
        },
        sectionThree: {
            flexDirection: theme.flexdisplay.flexRow,
            alignItems: theme.alignments.center,
            justifyContent: theme.justifyContent.spaceBetween,
            width: theme.widths.widthOne,
            height: theme.height.heightOne,
            marginTop: theme.padding.paddingOne,
        },
        sectionFour: {
            width: theme.widths.widthTwo,
            height: theme.height.heightTwo
        }

})

export default Container;