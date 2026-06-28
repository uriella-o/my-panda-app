import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from '@expo/vector-icons/FontAwesome'; 
import { router } from 'expo-router';

const HomeScreen = ({}) => {
  return (
    <View style={styles.container}>
      {/* Image Section */}
      <Image
   source={require('../../../assets/new_red_panda.png')} 
  style={styles.image}
  resizeMode="contain"
/>


      {/* Title Section */}
      <Text style={styles.title}>Bambu</Text>
      <Text style={styles.subtitle}> For You</Text>

      {/* Button Section */}
      <TouchableOpacity style={styles.button} onPress={() => router.push('/welcome')}>
        <Icon name="arrow-right" size={24} color="#fff" />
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
    height: 200,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2B2320',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#7D8C97',
    marginBottom: 50,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFC857',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 50,
  },
});

export default HomeScreen;
