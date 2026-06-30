import React, { useMemo, useState } from 'react';
import { Text, TextInput, StyleSheet, ActivityIndicator, View, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useGetPokemonsQuery } from '../services/pokemonApi';
import { PokemonList } from '../components/pokemonList';

function HomeScreen() {
  const [search, setSearch] = useState('');
  const { data: pokemons, error, isLoading, refetch } = useGetPokemonsQuery();
  const filtered = useMemo(() => {
    const results = pokemons?.results ?? [];
    return results.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  }, [pokemons, search]);

  function handleSearchInput(text: string) {
    setSearch(text);
  }

  function renderContent() {
    if (isLoading) {
      return <ActivityIndicator style={styles.loading} />;
    }

    if (error) {
      return (
        <View style={styles.errorContainer}>
          <Text>Oops! Something went wrong</Text>
          <Button title="Try again" onPress={() => refetch()} />
        </View>
      );
    }

    return <PokemonList data={filtered} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Pokédex</Text>
      <TextInput
        placeholder="Search for a pokemon"
        onChangeText={handleSearchInput}
        value={search}
        style={styles.searchInput}
        placeholderTextColor="#000"
      />
      {renderContent()}
    </SafeAreaView>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    padding: 18,
    backgroundColor: '#fbfaf6',
  },
  title: {
    textAlign: 'left',
    fontSize: 32,
    fontWeight: '800',
  },
  searchInput: {
    marginVertical: 12,
    paddingVertical: 13,
    paddingHorizontal: 18,
    backgroundColor: '#fff',
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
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
