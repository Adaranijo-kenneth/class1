// import { Text, View, StyleSheet, FlatList, Pressable } from 'react-native';
// import Constants from 'expo-constants'; 
// import { useState } from 'react';
// import FancyText from './fancyText';
// import Buttons from './components folder/Button';

// const Home = () => {
//     return (
//         <FlatList
//             data = {repositories}
//             renderItem={function ({item}){
//                 return <View>
//                             <Text>
//                                 {item.fullName}
//                             </Text>
//                             <Text>
//                                 {item.description}
//                             </Text>
//                             <Text>
//                                 {item.id}
//                             </Text>
//                             <Text>
//                                 {item.language}
//                             </Text>
//                         </View>
//             }}
//             ItemSeparatorComponent= {() => <View style = {{marginTop: 10}}/>}
//         />
//     )
// }
// function Home (props){

//     return (
//     <Pressable
//     style= {props.style}
//     onPress={function(){
//         return Alert.alert('You are welcome Bussy')
//     }}
//     >
//         <Text>Hello World</Text>
//     </Pressable>
// )
// }
// export default Home;
// const repositories = [
//   {
//     id: 'jaredpalmer.formik',
//     fullName: 'jaredpalmer/formik',
//     description: 'Build forms in React, without the tears',
//     language: 'TypeScript',
//     forksCount: 1589,
//     stargazersCount: 21553,
//     ratingAverage: 88,
//     reviewCount: 4,
//     ownerAvatarUrl: 'https://avatars2.githubusercontent.com/u/4060187?v=4',
//   },
//   {
//     id: 'rails.rails',
//     fullName: 'rails/rails',
//     description: 'Ruby on Rails',
//     language: 'Ruby',
//     forksCount: 18349,
//     stargazersCount: 45377,
//     ratingAverage: 100,
//     reviewCount: 2,
//     ownerAvatarUrl: 'https://avatars1.githubusercontent.com/u/4223?v=4',
//   },
//   {
//     id: 'django.django',
//     fullName: 'django/django',
//     description: 'The Web framework for perfectionists with deadlines.',
//     language: 'Python',
//     forksCount: 21015,
//     stargazersCount: 48496,
//     ratingAverage: 73,
//     reviewCount: 5,
//     ownerAvatarUrl: 'https://avatars2.githubusercontent.com/u/27804?v=4',
//   },
//   {
//     id: 'reduxjs.redux',
//     fullName: 'reduxjs/redux',
//     description: 'Predictable state container for JavaScript apps',
//     language: 'TypeScript',
//     forksCount: 13902,
//     stargazersCount: 52869,
//     ratingAverage: 0,
//     reviewCount: 0,
//     ownerAvatarUrl: 'https://avatars3.githubusercontent.com/u/13142323?v=4',
//   },
// ];

// const Home = () => {
//           return <View style = {styles.parent}>
//                   <FancyText isBlue choice={true} >
//                     Your fullName
//                   </FancyText>
//                   <FancyText isBig={true}>
//                     Your fullName
//                   </FancyText>
                
//                   <FancyText>
//                     Your fullName
//                   </FancyText>
//                   <Buttons 
//                       // buttonValue = 'kayode'
//                   />
//                   {/* <Buttons>
//                     Kayode
//                   </Buttons> */}

//                   </View>
            
        
     

// };


// const seperationComponent = () => <View/>
// const Home = () => {
//     return <FlatList
//     data = {repositories}
//     ItemSeparatorComponent={
//         seperationComponent
//     }
//     renderItem={
//             item => {
//                 return (
//                           <View key={item.id}>
//                      <Text style =
//                         {styles.tagOne}
//                     >
//                          fullName: {item.item.fullName}
//                      </Text>
//                      <Text>
//                          ID: {item.item.id}
//                      </Text>
//                      <Text>
//                          description: {item.item.description}
//                      </Text>
//                      <Text>
//                          language: {item.item.language}
//                      </Text>
//                  </View>)
        
//     }}/>
// }

// const Main = () => {
//     //return (
//     //     <View style= {styles.Body}>
//     //         {repositories.map(
//     //     (element, idx) => (
            
//     //             <View key={element.id}>
//     //                 <Text>
//     //                     fullName: {element.fullName}
//     //                 </Text>
//     //                 <Text>
//     //                     ID: {element.id}
//     //                 </Text>
//     //                 <Text>
//     //                     description: {element.description}
//     //                 </Text>
//     //             </View>)
            
        
//     // )}

//     //     </View>
//     // )
// }

// const styles = StyleSheet.create(
//     {   

//     tagOne: {
//         color: "red"
//     },
//     tagTwo : {
//         color: 'green'
//     }
// }   )
// const Home = () => {
//     return (
//         <View style = {styles.Parent}>
//             <Text> 
//                 Kayode
//             </Text>
//             <Text>
//                 RN
//             </Text>
//         </View>
//     )
// }
// const styles = StyleSheet.create({
//     Parent: {
//         flex: 1,
//         alignItems: 'center',
//         justifyContent: 'center',
//         paddingTop: Constants.statusBarHeight
//     },
//     child: {
//         color: '#00ff2a',
//         fontSize: '50',
//     }
// })






// export default Home;



