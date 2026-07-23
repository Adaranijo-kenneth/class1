import { StyleSheet, View, Text } from 'react-native';

import Constants from 'expo-constants';
// import Main from './src/components/Main';
// import Main from './src/components/Main';
// import Home from './src/Home';
import Container from './src/components/container';
export default function App() {

  return (
    // <Container ViewType={"sec1"} style= {{backgroundColor: 'red'}}>
    //   <Container ViewType ={"sec2"} style = {{backgroundColor : 'blue'}}>
    //         <Container ViewType = {'sec4'} style = {{backgroundColor : 'green'}}>

    //         </Container>
    //   </Container>
    //   <Container ViewType ={"sec2"} style = {{backgroundColor :'yellow'}}>
    //     <Container ViewType ={"sec4"} style = {{backgroundColor : 'brown'}}>

    //     </Container>
    //     <Container ViewType ={"sec4"} style = {{backgroundColor : 'brown'}}>

    //     </Container>
    //     <Container ViewType ={"sec4"} style = {{backgroundColor : 'brown'}}>

    //     </Container>
    //     <Container ViewType ={"sec4"} style = {{backgroundColor : 'brown'}}>

    //     </Container>

    //   </Container>
    //   <Container ViewType ={"sec2"} style = {{backgroundColor : 'white'}}>
    //     <Container ViewType = {"sec4"} style = {{backgroundColor : 'yellow'}}>

    //     </Container>
    //     <Container ViewType = {"sec4"} style = {{backgroundColor : 'yellow'}}>
          
    //     </Container>
    //   </Container>
    // </Container>

    <View style={styles.flexContainer}>
      <View style={styles.flexItemA}>
        <Text>Flex item A</Text>
      </View>
      <View style={styles.flexItemB}>
        <Text>Flex item B</Text>
      </View>
    </View>

    // <Container ViewType = {"sec1"} style = {{backgroundColor: 'red'}}>
    //    <Container ViewType = {"sec2"} style = {{backgroundColor: 'blue'}}
    //   >
    //     <Container ViewType = {"sec4"} style = {{backgroundColor: 'green'}}>

    //     </Container>
    //     <Container ViewType = {"sec4"} style = {{backgroundColor: 'green'}}>
          
    //     </Container>
    //     <Container ViewType = {"sec4"} style = {{backgroundColor: 'green'}}>
          
    //     </Container>
    //   </Container>
    //   <Container ViewType = {"sec3"} style = {{backgroundColor: 'yellow'}}>
    //     <Container ViewType = {"sec4"} style = {{backgroundColor: 'green'}}>
          
    //     </Container>
    //   </Container> 
      
      
      
      
    // </Container>
    
    // <View style ={[styles.root, styles.parent]}> 
    //   {/* <Text style = {styles.Child}>
    //     Hello world
    //   </Text> */}
    //   <Main />
    //   {/* <Home/> */}
    // </View>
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
  },
    flexContainer: {
    display: 'flex',
  },
  flexItemA: {
    flexGrow: 0,
    backgroundColor: 'green',
  },
  flexItemB: {
    flexGrow: 1,
    backgroundColor: 'blue',
  },
});
