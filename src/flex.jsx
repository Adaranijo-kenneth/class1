import React from 'react';
import { StyleSheet, View } from 'react-native';

  function LayoutComponent() {
  return (
    <View style={styles.container}>
      <View style={styles.square} />
      <View style={styles.rectangle} />
      <View style={styles.square} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    paddingTop: 50, 
  },
  square: {
    width: 100,
    height: 100,
    backgroundColor: '#d9534f', 
  },
  rectangle: {
    width: 100,
    height: 220,
    backgroundColor: '#d9534f', 
  },
});

export default LayoutComponent;