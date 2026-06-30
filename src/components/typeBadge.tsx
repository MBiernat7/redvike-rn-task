import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const TypeBadge = ({ name, color = '#000' }: { name: string; color?: string }) => {
  return (
    <View style={styles.badge}>
      <Text style={[styles.badgeText, { color }]}>{name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#00000036',
    marginRight: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
});
