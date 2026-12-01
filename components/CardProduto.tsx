import { Cores } from '@/constants/Colors';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ComponentProps, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

type Props = {
  nome: string;
  descricao: string;
  preco: number;
  icone: ComponentProps<typeof Ionicons>['name'];
  imagem?: ImageSourcePropType | null;
  aoPressionar: () => void;
  style?: StyleProp<ViewStyle>;
};

type PropsImagem = {
  imagem?: ImageSourcePropType | null;
  icone: ComponentProps<typeof Ionicons>['name'];
};

// Exibe a imagem ou o ícone da categoria
function ImagemProduto({
  imagem,
  icone,
}: PropsImagem) {
  const [erroImagem, setErroImagem] = useState(false);

  return (
    <View style={estilos.areaImagem}>
      {imagem && !erroImagem ? (
        <Image
          source={imagem}
          style={estilos.imagem}
          resizeMode="contain"
          onError={() => setErroImagem(true)}
        />
      ) : (
        <Ionicons
          name={icone}
          size={65}
          color={Cores.azul}
        />
      )}
    </View>
  );
}

export default function CardProduto({
  nome,
  descricao,
  preco,
  icone,
  imagem,
  aoPressionar,
  style,
}: Props) {
  return (
    <TouchableOpacity
      style={[estilos.card, style]}
      onPress={aoPressionar}
      activeOpacity={0.85}
    >

      {/* Imagem do produto */}
      <ImagemProduto
        key={JSON.stringify(imagem ?? null)}
        imagem={imagem}
        icone={icone}
      />

      {/* Informações do produto */}
      <View style={estilos.informacoes}>
        <Text
          style={estilos.nome}
          numberOfLines={1}
        >
          {nome}
        </Text>

        <Text
          style={estilos.descricao}
          numberOfLines={1}
        >
          {descricao}
        </Text>
      </View>

      {/* Preço */}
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