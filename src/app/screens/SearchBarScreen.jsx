import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';

const SUGGESTIONS = [
  { id: '1', icon: 'shirt-outline', text: 'I want to buy a blue graphic crop top less than £20' },
  { id: '2', icon: 'shirt-outline', text: 'I would like to buy wide leg jeans in a dark wash' },
];

const SearchBarScreen = () => {
  const [query, setQuery] = useState('');

  const handleSubmit = () => {
    router.push('/search');
  };

  return (
    <View style={styles.container}>
      {/* Clothing images */}
      <Image
        source={require('../../../assets/orangeshirt.png')}
        style={styles.shirtImage}
        resizeMode="contain"
      />
      <Image
        source={require('../../../assets/jeans.png')}
        style={styles.trousersImage}
        resizeMode="contain"
      />

      {/* Panda logo*/}
      <View style={styles.logoCircle}>
        <Image
          source={require('../../../assets/new_red_panda.png')}
          style={styles.logo}
          resizeMode="cover"
        />
      </View>

      <Text style={styles.greeting}>Hello there!</Text>

      {/* Suggestions */}
      <View style={styles.suggestionsHeader}>
        <Ionicons name="sparkles" size={14} color="#7D8C97" />
        <Text style={styles.suggestionsLabel}>Suggestions</Text>
      </View>

      <View style={styles.suggestionsRow}>
        {SUGGESTIONS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.suggestionChip}
            onPress={() => setQuery(item.text)}
          >
            <Ionicons name={item.icon} size={20} color="#D9572C" style={styles.suggestionIcon} />
            <Text style={styles.suggestionText}>{item.text}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Search bar */}
      <View style={styles.searchBarWrapper}>
        <View style={styles.searchBarContainer}>
          <TextInput
            placeholder="What are you looking for today?"
            placeholderTextColor="#9AA5AC"
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSubmit}
            multiline
          />
          <View style={styles.searchBarIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="camera-outline" size={18} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={handleSubmit}>
              <Ionicons name="attach-outline" size={18} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SearchBarScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 70,
    paddingHorizontal: 24,
    alignItems: 'center',
  },

  shirtImage: {
    position: 'absolute',
    top: 30,
    left: -30,
    width: 110,
    height: 110,
    transform: [{ rotate: '-18deg' }],
  },

  trousersImage: {
    position: 'absolute',
    top: 30,
    right: -30,
    width: 110,
    height: 110,
    transform: [{ rotate: '18deg' }],
  },

  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#EAD9C8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  logo: {
    width: 80,
    height: 80,
  },

  greeting: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1F2A30',
    marginBottom: 24,
  },

  suggestionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 10,
  },

  suggestionsLabel: {
    fontSize: 13,
    color: '#7D8C97',
    marginLeft: 6,
  },

  suggestionsRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#B9D8F2',
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 8,
    marginBottom: 18,
  },

  suggestionChip: {
    flex: 1,
    backgroundColor: '#F4F6F7',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 4,
  },

  suggestionIcon: {
    fontSize: 16,
    marginBottom: 6,
  },

  suggestionText: {
    fontSize: 12,
    color: '#3B4750',
    lineHeight: 16,
  },

  searchBarWrapper: {
    width: '100%',
    marginTop: 'auto',
    paddingBottom: 30,
  },

  searchBarContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    borderColor: '#E2E6E8',
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  searchInput: {
    fontSize: 14,
    color: '#3B4750',
    minHeight: 50,
    outlineStyle: 'none',
  },

  searchBarIcons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },

  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F0935A',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});
