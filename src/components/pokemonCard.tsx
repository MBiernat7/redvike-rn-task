import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/core';

import { getPokemonImage } from '../utils/pokemonImages';
import { HomeScreenProps } from '../types/navigatorTypes';

export const PokemonCard = React.memo(({ pokemonName, pokemonId }: { pokemonName: string; pokemonId: number }) => {
  const navigation = useNavigation<HomeScreenProps['navigation']>();

  return (
    <TouchableOpacity onPress={() => navigation.navigate('PokemonDetails', { pokemonName })} style={styles.container}>
      <View>
        <Text style={styles.pokemonId}>#{pokemonId}</Text>
        <Text style={styles.pokemonName}>{pokemonName}</Text>
      </View>

      <Image source={getPokemonImage(pokemonId)} style={styles.image} />
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    minHeight: 111,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    backgroundColor: '#f5f5e5',
    borderRadius: 10,
    padding: 10,
    marginVertical: 9,
  },
  pokemonId: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  pokemonName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000',
    textTransform: 'capitalize',
  },
  image: {
    width: 100,
    height: 'auto',
    aspectRatio: 1,
    position: 'absolute',
    right: 10,
    bottom: 0,
  },
});
