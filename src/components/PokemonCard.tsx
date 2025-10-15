import React from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';
import {PokemonListResult} from '@src/types/pokemon';
import colors from '@src/theme/colors';
import dims from '@src/theme/dimensions';
import {capitalize} from '../utils/format';

type Props = {
  item: PokemonListResult;
  onPress: () => void;
};

export default function PokemonCard({item, onPress}: Props) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.avatar}>
        <Image
          source={{
            uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${extractIdFromUrl(
              item.url,
            )}.png`,
          }}
          style={styles.image}
        />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{capitalize(item.name)}</Text>
        <Text style={styles.url}>{item.url}</Text>
      </View>
    </TouchableOpacity>
  );
}

function extractIdFromUrl(url: string) {
  const m = url.match(/\/pokemon\/(\d+)\//);
  return m ? m[1] : '0';
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: dims.padding,
    marginVertical: dims.spacingSmall,
    marginHorizontal: dims.spacingSmall,
    backgroundColor: colors.card,
    borderRadius: dims.borderRadius,
    alignItems: 'center',
    elevation: 2,
  },
  avatar: {
    width: dims.avatarSize,
    height: dims.avatarSize,
    marginRight: dims.spacingSmall,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {width: dims.avatarSize, height: dims.avatarSize},
  info: {flex: 1},
  name: {fontWeight: '700', fontSize: dims.fontLarge, marginBottom: 4},
  url: {color: '#666', fontSize: dims.fontSmall},
});
