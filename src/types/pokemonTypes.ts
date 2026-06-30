export type PokemonListItem = { name: string; url: string };

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  abilities: PokemonAbility[];
  forms: PokemonForm[];
  game_indices: PokemonGameIndex[];
  held_items: PokemonHeldItem[];
  location_area_encounters: string;
  moves: PokemonMove[];
  past_types: PokemonTypePast[];
  past_abilities: PokemonAbilityPast[];
  past_stats: PokemonStatPast[];
  sprites: {};
  cries: {};
  species: {};
  stats: PokemonStat[];
  types: PokemonType[];
};

export type PokemonAbility = {
  is_hidden: boolean;
  slot: number;
  ability: {
    name: string;
    url: string;
  };
};

export type PokemonType = {
  slot: number;
  type: {
    name: string;
    url: string;
  };
};

export type PokemonForm = {
  name: string;
  url: string;
};

export type PokemonGameIndex = {
  game_index: number;
  version: {
    name: string;
    url: string;
  };
};

export type PokemonHeldItem = {
  item: {
    name: string;
    url: string;
  };
  version_details: PokemonHeldItemVersion[];
};

export type PokemonHeldItemVersion = {
  version: {
    name: string;
    url: string;
  };
  rarity: number;
};

export type PokemonMove = {
  move: {
    name: string;
    url: string;
  };
  version_group_details: PokemonMoveVersion[];
};

export type PokemonMoveVersion = {
  move_learn_method: {
    name: string;
    url: string;
  };
  version_group: {
    name: string;
    url: string;
  };
  level_learned_at: number;
  order: number;
};

export type PokemonAbilityPast = {
  generation: {
    name: string;
    url: string;
  };
  ability: PokemonAbility;
};

export type PokemonStatPast = {
  generation: {
    name: string;
    url: string;
  };
  stats: PokemonStat[];
};

export type PokemonStat = {
  stat: {
    name: string;
    url: string;
  };
  effort: number;
  base_stat: number;
};

export type PokemonSprite = {
  front_default: string;
  front_shiny: string;
  front_female: string;
  front_shiny_female: string;
  back_default: string;
  back_shiny: string;
  back_female: string;
  back_shiny_female: string;
};

export type PokemonCries = {
  latest: string;
  legacy: string;
};

export type PokemonFormType = {
  slot: number;
  type: {
    name: string;
    url: string;
  };
};

export type PokemonTypePast = {
  generation: {
    name: string;
    url: string;
  };
  types: PokemonType[];
};
