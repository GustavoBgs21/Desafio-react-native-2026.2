
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export default function FundoOndas() {
  return (
    <View style={estilos.container} pointerEvents="none">
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 400 110"
        preserveAspectRatio="none"
      >
        <Path
          d="M0 28 C65 0 120 8 190 32 C260 57 330 48 400 20 L400 110 L0 110 Z"
          fill="#B9E8F3"
        />

        <Path
          d="M0 48 C65 22 125 30 195 54 C265 77 330 65 400 40 L400 110 L0 110 Z"
          fill="#83D0E5"
        />

        <Path
          d="M0 72 C75 45 140 55 210 76 C280 95 340 82 400 65 L400 110 L0 110 Z"
          fill="#DDF4FA"
        />
      </Svg>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    width: '100%',
    height: 100,
    marginTop: 10,
    marginHorizontal: -18,
  },
});
