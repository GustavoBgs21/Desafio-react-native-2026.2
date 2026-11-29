
import { Cores } from '@/constants/Colors';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ComponentProps } from 'react';
import {
    Image,
    ImageSourcePropType,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type Props = {
  nome: string;
  descricao: string;
  preco: number;
  icone: ComponentProps<typeof Ionicons>['name'];
  imagem?: ImageSourcePropType | null;
  aoPressionar: () => void;
};

export default function CardProduto({
  nome,
  descricao,
  preco,
  icone,
  imagem,
  aoPressionar,
}: Props) {
  return (
    <TouchableOpacity
      style={estilos.card}
      onPress={aoPressionar}
      activeOpacity={0.85}
    >
      <View style={estilos.areaImagem}>
        {imagem ? (
          <Image
            source={imagem}
            style={estilos.imagem}
            resizeMode="contain"
          />
        ) : (
          <Ionicons
            name={icone}
            size={65}
            color={Cores.azul}
          />
        )}
      </View>

      <View style={estilos.informacoes}>
        <Text style={estilos.nome} numberOfLines={1}>
          {nome}
        </Text>

        <Text style={estilos.descricao} numberOfLines={1}>
          {descricao}
        </Text>
      </View>

      <View style={estilos.areaPreco}>
        <Text style={estilos.preco}>
          {preco.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          })}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  card: {
    width: 155,
    backgroundColor: Cores.branco,
    borderRadius: 14,
    overflow: 'hidden',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E3E3E3',
    elevation: 3,
  },

  areaImagem: {
    height: 125,
    backgroundColor: '#F4F9FB',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },

  imagem: {
    width: '100%',
    height: '100%',
  },

  informacoes: {
    backgroundColor: Cores.azul,
    paddingHorizontal: 8,
    paddingVertical: 6,
    minHeight: 48,
  },

  nome: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 10,
    color: Cores.branco,
  },

  descricao: {
    fontFamily: 'PoppinsRegular',
    fontSize: 8,
    color: Cores.branco,
  },

  areaPreco: {
    backgroundColor: Cores.laranja,
    paddingVertical: 6,
    alignItems: 'center',
  },

  preco: {
    fontFamily: 'PoppinsBold',
    fontSize: 12,
    color: Cores.branco,
  },
});
