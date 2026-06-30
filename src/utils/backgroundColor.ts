export function getBackgroundColor(type: string) {
  switch (type) {
    case 'normal':
      return '#A8A878';
    case 'fire':
      return '#F08030';
    case 'water':
      return '#6890F0';
    case 'electric':
      return '#F8D030';
    case 'grass':
      return '#62BE54';
    case 'ice':
      return '#74CEC0';
    case 'fighting':
      return '#D14B61';
    case 'poison':
      return '#A55BC9';
    case 'ground':
      return '#E0A93B';
    case 'flying':
      return '#9098F5';
    case 'psychic':
      return '#F75887';
    case 'bug':
      return '#9DB024';
    case 'rock':
      return '#C2A53B';
    case 'ghost':
      return '#7268A8';
    case 'dragon':
      return '#6F58E8';
    case 'dark':
      return '#5C5366';
    case 'steel':
      return '#9098A8';
    case 'fairy':
      return '#E48ABF';
    default:
      return '#A8A878';
  }
}
