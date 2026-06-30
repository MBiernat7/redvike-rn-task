import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { PokemonListItem } from '../types/pokemonTypes';
import { PokemonCard } from './pokemonCard';

type PokemonListProps = {
  data: PokemonListItem[];
};

export const PokemonList = ({ data }: PokemonListProps) => {
  return (
    <FlatList
      data={data}
      keyExtractor={item => item.name}
      renderItem={({ item }) => (
        <PokemonCard pokemonName={item.name} pokemonId={Number(item.url.split('/').filter(Boolean).pop())} />
      )}
      ListEmptyComponent={
        <View style={styles.emptyListComponent}>
          <Text>Oops! No pokemon found.</Text>
        </View>
      }
      showsVerticalScrollIndicator={false}
      initialNumToRender={10}
      maxToRenderPerBatch={10}
      windowSize={7}
      removeClippedSubviews
      style={styles.list}
      contentContainerStyle={styles.contentContainer}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    width: '100%',
    flex: 1,
  },
  emptyListComponent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    flexGrow: 1,
  },
});
