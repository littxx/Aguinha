/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

function App() {
  return (
    <View style={styles.container}>
      <Text>oi</Text>
      <Text>comecando aqui</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1, // ocupa a tela toda
    justifyContent: 'center', // centraliza vertical
    alignItems: 'center',
    fontSize: 30, // centraliza horizontal
    color: 'white',
  },
});

export default App;
