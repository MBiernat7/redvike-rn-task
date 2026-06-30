import { NativeStackScreenProps } from '@react-navigation/native-stack';

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export type RootStackParamList = {
  Home: undefined;
  PokemonDetails: { pokemonName: string };
};

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type PokemonDetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'PokemonDetails'>;
