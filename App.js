import { StyleSheet, View, Text } from 'react-native';

import Constants from 'expo-constants';
// import Main from './src/components/Main';
import Main from './src/components folder/Main';
// import Home from './src/Home';

export default function App() {

  return (
    <View style ={[styles.root, styles.parent]}> 
      {/* <Text style = {styles.Child}>
        Hello world
      </Text> */}
      <Main />
      {/* <Home/> */}
    </View>
  );
}
  


const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Constants.statusBarHeight
  },
  parent : {
    color: 'red',
  },
  Child: {
    fontSize: 20,
  }
});
