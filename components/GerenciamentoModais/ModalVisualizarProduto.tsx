import { Cores } from '@/constants/Colors';
import { buscarCategoria } from '@/servicos/categorias';
import { Produto } from '@/servicos/produtos';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type Props = {
  visivel: boolean;
  fechar: () => void;
  produto: Produto;
};

type PropsConteudo = {
  fechar: () => void;
  produto: Produto;
};

export default function ModalVisualizarProduto({
  visivel,
  fechar,
  produto,
}: Props) {

  // Cria o conteúdo somente quando o modal estiver aberto
  if (!visivel) {
    return null;
  }

  return (
    <ConteudoVisualizarProduto
      key={`${produto.id}-${produto.categoria_id}-${produto.imagem}`}
      fechar={fechar}
      produto={produto}
    />
  );
}

function ConteudoVisualizarProduto({
  fechar,
  produto,
}: PropsConteudo) {

  const [categoria, setCategoria] = useState('Carregando...');
  const [erroImagem, setErroImagem] = useState(false);

  // Busca o nome da categoria do produto
  useEffect(() => {
    let ativo = true;

    async function carregarCategoria() {
      try {
        const dados = await buscarCategoria(produto.categoria_id);

        if (ativo) {
          setCategoria(dados.nome);
        }
      } catch (error) {
        if (ativo) {
          setCategoria('Categoria indisponível');
        }

        console.log(error);
      }
    }

    carregarCategoria();

    return () => {
      ativo = false;
    };
  }, [produto.categoria_id]);

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={fechar}
    >
      <View style={estilos.fundoModal}>
        <View style={estilos.modal}>

          {/* Botão voltar */}
          <TouchableOpacity
            style={estilos.botaoFechar}
            onPress={fechar}
          >
            <Ionicons
              name="chevron-back"
              size={24}
              color={Cores.preto}
            />
          </TouchableOpacity>

          <ScrollView
            style={estilos.rolagem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={estilos.conteudo}
          >

            <View style={estilos.informacoesProduto}>

              {/* Imagem do produto */}
              <View style={estilos.areaImagem}>
                {produto.imagem && !erroImagem ? (
                  <Image
                    source={{ uri: produto.imagem }}
                    style={estilos.imagemProduto}
                    resizeMode="contain"
                    onError={() => setErroImagem(true)}
                  />
                ) : (
                  <View style={estilos.semImagem}>
                    <Ionicons
                      name="image-outline"
                      size={65}
                      color={Cores.azul}
                    />

                    <Text style={estilos.textoSemImagem}>
                      Imagem indisponível
                    </Text>
                  </View>
                )}
              </View>

              {/* Nome e preço */}
              <View style={estilos.informacoes}>
                <Text style={estilos.nome}>
                  {produto.nome}
                </Text>

                <Text style={estilos.preco}>
                  {produto.preco.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </Text>
              </View>

              {/* Categoria */}
              <View style={estilos.areaCategoria}>
                <Ionicons
                  name="pricetag-outline"
                  size={16}
                  color={Cores.azul}
                />

                <Text style={estilos.categoria}>
                  {categoria}
                </Text>
              </View>

              {/* Estoque e destaque */}
              <View style={estilos.detalhes}>
                <View style={estilos.areaEstoque}>
                  <Ionicons
                    name="cube-outline"
                    size={18}
                    color={Cores.azul}
                  />

                  <Text style={estilos.estoque}>
                    Estoque: {produto.estoque}
                  </Text>
                </View>

                {produto.destaque && (
                  <View style={estilos.areaDestaque}>
                    <Ionicons
                      name="star"
                      size={14}
                      color={Cores.laranja}
                    />

                    <Text style={estilos.destaque}>
                      Destaque
                    </Text>
                  </View>
                )}
              </View>

              {/* Descrição */}
              <Text style={estilos.tituloDescricao}>
                Descrição
              </Text>

              <Text style={estilos.descricao}>
                {produto.descricao}
              </Text>

            </View>

            <View style={estilos.espacoOnda} />

            {/* Onda */}
            <Image
              source={require('../../assets/images/ondaclara.png')}
              style={estilos.onda}
              resizeMode="stretch"
            />

          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  fundoModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modal: {
    width: '90%',
    maxWidth: 500,
    height: '80%',
    maxHeight: 650,
    backgroundColor: Cores.branco,
    borderRadius: 20,
    overflow: 'hidden',
    paddingTop: 12,
  },

  botaoFechar: {
    marginLeft: 15,
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },

  rolagem: {
    flex: 1,
  },

  conteudo: {
    flexGrow: 1,
  },

  informacoesProduto: {
    paddingHorizontal: 18,
  },

  areaImagem: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  imagemProduto: {
    width: '100%',
    height: 230,
  },

  semImagem: {
    width: '100%',
    height: 230,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F6F9',
    borderRadius: 10,
    gap: 8,
  },

  textoSemImagem: {
    fontFamily: 'PoppinsRegular',
    fontSize: 11,
    color: '#777777',
  },

  informacoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },

  nome: {
    flex: 1,
    fontFamily: 'PoppinsSemiBold',
    fontSize: 16,
    color: Cores.preto,
  },

  preco: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 16,
    color: Cores.laranja,
  },

  areaCategoria: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 8,
  },

  categoria: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: Cores.azul,
    flexShrink: 1,
  },

  detalhes: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
    marginBottom: 15,
  },

  areaEstoque: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  estoque: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: '#555555',
  },

  areaDestaque: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0DF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    gap: 5,
  },

  destaque: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 10,
    color: Cores.laranja,
  },

  tituloDescricao: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 13,
    color: Cores.preto,
    marginBottom: 5,
  },

  descricao: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: '#555555',
    lineHeight: 20,
  },

  espacoOnda: {
    flexGrow: 1,
    minHeight: 10,
  },

  onda: {
    width: '100%',
    height: 160,
    flexShrink: 0,
  },
});