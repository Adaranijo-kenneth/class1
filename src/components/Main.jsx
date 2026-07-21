import Constants from 'expo-constants';
import { StyleSheet, View } from 'react-native';
// import text from './text' 
import Text from './text';


const styles = StyleSheet.create({
  container: {
    marginTop: Constants.statusBarHeight,
    flex: 1,
  },
});

const Main = () => {
  return (
    <View style={styles.container}>
      <Text textType = {'h1'}>
        header one
      </Text>
      <Text textType = {'h2'}>
        header Two
      </Text>
      <Text textType = {'h3'}>
        Header Three
      </Text>
      <Text textType = {'h4'}>
        Header Four
      </Text>
      <Text textType = {'h5'}>
        Header Five
      </Text>
      <Text style= {{color: "blue"}} >
        Hello World
      </Text>
    </View>
  );
};

export default Main;

