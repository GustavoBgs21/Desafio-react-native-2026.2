
import { Cores } from '@/constants/Colors';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ComponentProps, useState } from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type Props = {
  titulo: string;
  texto: string;
  icone: ComponentProps<typeof Ionicons>['name'];
};

export function Accordion({ titulo, texto, icone }: Props) {
  const [aberto, setAberto] = useState(false);

  return (
    <View style={estilos.caixa}>
      <TouchableOpacity
        style={estilos.cabecalho}
        onPress={() => setAberto(!aberto)}
        activeOpacity={0.8}
      >
        <Ionicons
          name={icone}
          size={23}
          color={Cores.azul}
        />

        <Text style={estilos.titulo}>
          {titulo}
        </Text>

        <Ionicons
          name={aberto ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={Cores.azul}
        />
      </TouchableOpacity>

      {aberto && (
        <Text style={estilos.texto}>
          {texto}
        </Text>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: {
    backgroundColor: '#DDF1F8',
    borderRadius: 13,
    marginBottom: 9,
    overflow: 'hidden',
  },

  cabecalho: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    gap: 12,
  },

  titulo: {
    flex: 1,
    fontFamily: 'PoppinsSemiBold',
    fontSize: 13,
    color: Cores.azul,
  },

  texto: {
    fontFamily: 'PoppinsRegular',
    fontSize: 11,
    lineHeight: 18,
    color: '#425563',
    paddingHorizontal: 48,
    paddingBottom: 13,
  },
});
