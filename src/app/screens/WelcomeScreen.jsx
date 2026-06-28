import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';


const WelcomeScreen = ({}) => {
  return (
    <View style={styles.container}>
      {/* Image Section */}
      <Image
        source={require('../../../assets/red_panda_logo.png')} 
        style={styles.image}
        resizeMode="contain"
      />

      {/* Button Section */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/signin')}
      >
        <Text style={styles.buttonText}>I have an account</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/signup')}
      >
        <Text style={styles.buttonText}>Create an account</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF3E4', 
    paddingHorizontal: 20,
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 40, 
  },
  button: {
    width: '80%',
    paddingVertical: 15,
    backgroundColor: '#FFC857', 
    borderRadius: 25,
    alignItems: 'center',
    marginVertical: 10, 
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default WelcomeScreen;
