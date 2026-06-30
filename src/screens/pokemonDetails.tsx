import React from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator, Button } from 'react-native';

import { PokemonDetailsScreenProps } from '../types/navigatorTypes';
import { getPokemonImage } from '../utils/pokemonImages';
import { getBackgroundColor } from '../utils/backgroundColor';
import { TypeBadge } from '../components/typeBadge';
import { PokemonDetailsStatList } from '../components/pokemonDetailsStats';
import { useGetPokemonByNameQuery } from '../services/pokemonApi';

function PokemonDetailsScreen({ route }: PokemonDetailsScreenProps) {
  const pokemonName = route.params?.pokemonName;
  const { data: pokemon, error, isLoading, refetch } = useGetPokemonByNameQuery(pokemonName || '');

  if (isLoading) {
    return <ActivityIndicator style={styles.loading} />;
  }

  if (error || !pokemon) {
    return (
      <View style={styles.errorContainer}>
        <Text>Oops! Couldn't load this pokemon</Text>
        <Button title="Try again" onPress={() => refetch()} />
      </View>
    );
  }

  const cardColor = getBackgroundColor(pokemon.types[0]?.type.name || 'normal');

  return (
    <View style={[styles.container]}>
      <View style={[styles.header, { backgroundColor: cardColor }]}>
        <View style={styles.pokemonNameContainer}>
          <Text style={styles.pokemonId}>#{pokemon.id}</Text>
          <Text style={styles.pokemonName}>{pokemon.name}</Text>
          <View style={styles.pokemonTypesContainer}>
            {pokemon.types.map(({ type: { name } }) => (
              <TypeBadge key={name} name={name} color="#fff" />
            ))}
          </View>
        </View>
        <Image source={getPokemonImage(pokemon.id)} style={styles.pokemonImage} />

        <View style={styles.bubbleTopRightCorner} />
        <View style={styles.bubbleTopRightInnerSmall} />
        <View style={styles.bubbleTopLeftMedium} />
        <View style={styles.bubbleTopLeftSmall} />
        <View style={styles.bubbleTopLeftSuperSmall} />

        <View style={[styles.statsBar]} />
      </View>

      <View style={styles.content}>
        <View style={styles.pokemonInfo}>
          <View style={styles.pokemonInfoItem}>
            <Text style={styles.pokemonInfoItemText}>Height</Text>
            <Text style={styles.pokemonInfoItemValue}>{pokemon.height}</Text>
          </View>
          <View style={styles.pokemonInfoItem}>
            <Text style={styles.pokemonInfoItemText}>Weight</Text>
            <Text style={styles.pokemonInfoItemValue}>{pokemon.weight}</Text>
          </View>
          <View style={styles.pokemonInfoItem}>
            <Text style={styles.pokemonInfoItemText}>Base Exp</Text>
            <Text style={styles.pokemonInfoItemValue}>{pokemon.base_experience}</Text>
          </View>
        </View>

        <View style={styles.baseStatsContainer}>
          <Text style={styles.baseStatsTitle}>Base Stats</Text>
          <PokemonDetailsStatList details={pokemon.stats} barColor={cardColor} />
        </View>
      </View>
    </View>
  );
}

export default PokemonDetailsScreen;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#fff',
  },
  header: {
    width: '100%',
    flex: 0.5,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  pokemonNameContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    padding: 18,
  },
  pokemonName: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
    textTransform: 'capitalize',
  },
  pokemonId: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
    textTransform: 'uppercase',
  },
  pokemonTypesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 6,
  },
  pokemonImage: {
    width: 170,
    height: 'auto',
    aspectRatio: 1,
    position: 'absolute',
    bottom: 20,
    right: 20,
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.27,
    shadowRadius: 6,
  },
  statsBar: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#fff',
    width: '100%',
    height: 50,
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
  },
  bubbleTopRightCorner: {
    position: 'absolute',
    top: -50,
    right: -40,
    backgroundColor: '#ffffff27',
    width: 220,
    height: 220,
    borderRadius: 110,
  },
  bubbleTopRightInnerSmall: {
    position: 'absolute',
    top: 80,
    right: 130,
    backgroundColor: '#ffffff60',
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  bubbleTopLeftMedium: {
    position: 'absolute',
    top: 80,
    left: -20,
    backgroundColor: '#ffffff17',
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  bubbleTopLeftSmall: {
    position: 'absolute',
    top: 17,
    left: 47,
    backgroundColor: '#ffffff37',
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  bubbleTopLeftSuperSmall: {
    position: 'absolute',
    top: 13,
    left: 120,
    backgroundColor: '#ffffff70',
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  content: {
    width: '100%',
    flex: 0.5,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    padding: 18,
    backgroundColor: '#fff',
  },
  pokemonInfo: {
    marginTop: -30,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-around',
    borderRadius: 10,
  },
  pokemonInfoItem: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5e5',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 17,
  },
  pokemonInfoItemText: {
    fontSize: 10,
    fontWeight: '700',
    color: 'gray',
    textTransform: 'capitalize',
    marginBottom: 2,
  },
  pokemonInfoItemValue: {
    fontSize: 18,
    fontWeight: '500',
    color: '#000',
  },
  baseStatsContainer: {
    width: '100%',
    height: '100%',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  baseStatsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    textTransform: 'capitalize',
  },
  loading: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
