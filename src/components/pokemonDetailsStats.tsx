import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { PokemonStat } from '../types/pokemonTypes';

const getPokemonStatBarFill = (stat: number) => {
  return (stat / 255) * 100;
};

export const PokemonDetailsStatList = ({
  details,
  barColor,
}: {
  details: PokemonStat[] | undefined;
  barColor: string;
}) => {
  if (!details) {
    return <Text>No stats for this pokemon</Text>;
  }

  return (
    <View style={styles.container}>
      {details.map(detail => {
        const statBarFill = getPokemonStatBarFill(detail.base_stat);

        return (
          <View style={styles.detailContainer} key={detail.stat.name}>
            <View style={styles.detailTextValueContainer}>
              <Text style={styles.detailText}>{detail.stat.name}</Text>
              <Text style={styles.detailValue}>{detail.base_stat}</Text>
            </View>
            <View style={styles.detailBarContainer}>
              <View style={[styles.detailBarFill, { width: `${statBarFill}%`, backgroundColor: barColor }]} />
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  detailContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailTextValueContainer: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  detailText: {
    marginRight: 10,
    fontSize: 12,
    fontWeight: '700',
    color: 'gray',
    textTransform: 'capitalize',
  },
  detailValue: {
    marginRight: 10,
    fontSize: 12,
    fontWeight: '700',
    color: '#000',
  },
  detailBarContainer: {
    width: '50%',
    height: 10,
    backgroundColor: '#f5f5e5',
    borderRadius: 5,
  },
  detailBarFill: {
    width: '70%',
    height: 10,
    backgroundColor: '#000',
    borderRadius: 5,
  },
});
