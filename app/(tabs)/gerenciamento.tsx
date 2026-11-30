import ModalCriarProduto from '@/components/GerenciamentoModais/ModalCriarProduto';
import ModalEditarProduto from '@/components/GerenciamentoModais/ModalEditarProduto';
import ModalExcluirProduto from '@/components/GerenciamentoModais/ModalExcluirProduto';
import ModalVisualizarProduto from '@/components/GerenciamentoModais/ModalVisualizarProduto';
import { Cores } from '@/constants/Colors';
import { listarProdutos, Produto } from '@/servicos/produtos';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Gerenciamento() {
  const [modalVisualizar, setModalVisualizar] = useState(false);
  const [modalCriar, setModalCriar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalExcluir, setModalExcluir] = useState(false);

  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [produtoSelecionado, setProdutoSelecionado] =
    useState<Produto | null>(null);

  const [pesquisa, setPesquisa] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const [imagensComErro, setImagensComErro] =
    useState<number[]>([]);

  // Busca os produtos cadastrados na API
  const carregarProdutos = useCallback(async () => {
    try {
      setCarregando(true);
      setErro('');

      const dados = await listarProdutos();

      setProdutos(dados);
      setImagensComErro([]);
    } catch (error) {
      setErro('Não foi possível carregar os produtos.');
      console.log(error);
    } finally {
      setCarregando(false);
    }
  }, []);

  // Atualiza a lista ao entrar na tela
  useFocusEffect(
    useCallback(() => {
      carregarProdutos();
    }, [carregarProdutos])
  );

  function normalizar(texto: string) {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  const produtosFiltrados = produtos.filter((produto) =>
    normalizar(produto.nome).includes(
      normalizar(pesquisa.trim())
    )
  );

  // Calcula a quantidade total de unidades em estoque
  const totalEstoque = produtos.reduce(
    (total, produto) => total + produto.estoque,
    0
  );

  function visualizarProduto(produto: Produto) {
    setProdutoSelecionado(produto);
    setModalVisualizar(true);
  }

  function abrirEdicao(produto: Produto) {
    setProdutoSelecionado(produto);
    setModalEditar(true);
  }

  function abrirExclusao(produto: Produto) {
    setProdutoSelecionado(produto);
    setModalExcluir(true);
  }

  return (
    <View style={estilos.tela}>
      <ScrollView
        contentContainerStyle={estilos.conteudo}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* Cabeçalho */}
        <Text style={estilos.titulo}>
          Gerenciamento
        </Text>

        <Text style={estilos.subtitulo}>
          Organize e gerencie seus produtos.
        </Text>

        {/* Indicadores */}
        {!carregando && !erro && (
          <View style={estilos.indicadores}>

            <View style={estilos.cardIndicador}>
              <Ionicons
                name="cube-outline"
                size={25}
                color={Cores.azul}
              />

              <Text style={estilos.valorIndicador}>
                {produtos.length}
              </Text>

              <Text style={estilos.textoIndicador}>
                Produtos cadastrados
              </Text>
            </View>

            <View
              style={[
                estilos.cardIndicador,
                estilos.cardEstoque,
              ]}
            >
              <Ionicons
                name="layers-outline"
                size={25}
                color={Cores.laranja}
              />

              <Text style={estilos.valorIndicador}>
                {totalEstoque}
              </Text>

              <Text style={estilos.textoIndicador}>
                Unidades em estoque
              </Text>
            </View>

          </View>
        )}

        {/* Pesquisa */}
        <View style={estilos.areaPesquisa}>
          <Ionicons
            name="search-outline"
            size={21}
            color={Cores.azul}
          />

          <TextInput
            style={estilos.inputPesquisa}
            placeholder="Buscar produtos..."
            placeholderTextColor="#777777"
            value={pesquisa}
            onChangeText={setPesquisa}
          />

          {pesquisa.length > 0 && (
            <TouchableOpacity
              onPress={() => setPesquisa('')}
            >
              <Ionicons
                name="close-circle"
                size={20}
                color="#777777"
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Botão novo produto */}
        <TouchableOpacity
          style={estilos.botaoNovo}
          onPress={() => setModalCriar(true)}
        >
          <Ionicons
            name="add-circle-outline"
            size={22}
            color={Cores.branco}
          />

          <Text style={estilos.textoNovo}>
            Novo Produto
          </Text>
        </TouchableOpacity>

        {/* Título da seção */}
        <View style={estilos.cabecalhoSecao}>
          <View style={estilos.tituloComMarca}>
            <View style={estilos.marcaLaranja} />

            <Text style={estilos.tituloSecao}>
              Meus produtos
            </Text>
          </View>

          {!carregando && !erro && (
            <Text style={estilos.quantidade}>
              {produtosFiltrados.length}{' '}
              {produtosFiltrados.length === 1
                ? 'produto'
                : 'produtos'}
            </Text>
          )}
        </View>

        {/* Listagem */}
        {carregando ? (
          <ActivityIndicator
            size="large"
            color={Cores.azul}
            style={estilos.carregamento}
          />
        ) : erro ? (
          <View style={estilos.areaMensagem}>
            <Ionicons
              name="alert-circle-outline"
              size={45}
              color={Cores.laranja}
            />

            <Text style={estilos.mensagem}>
              {erro}
            </Text>

            <TouchableOpacity onPress={carregarProdutos}>
              <Text style={estilos.textoTentarNovamente}>
                Tentar novamente
              </Text>
            </TouchableOpacity>
          </View>
        ) : produtosFiltrados.length === 0 ? (
          <View style={estilos.areaMensagem}>
            <Ionicons
              name="cube-outline"
              size={50}
              color={Cores.azul}
            />

            <Text style={estilos.mensagem}>
              {pesquisa.trim()
                ? 'Nenhum produto encontrado.'
                : 'Nenhum produto cadastrado.'}
            </Text>
          </View>
        ) : (
          produtosFiltrados.map((produto) => (
            <TouchableOpacity
              key={produto.id}
              style={estilos.card}
              activeOpacity={0.85}
              onPress={() => visualizarProduto(produto)}
            >

              {/* Imagem */}
              {produto.imagem &&
              !imagensComErro.includes(produto.id) ? (
                <Image
                  source={{ uri: produto.imagem }}
                  style={estilos.imagemProduto}
                  resizeMode="contain"
                  onError={() =>
                    setImagensComErro((atuais) =>
                      atuais.includes(produto.id)
                        ? atuais
                        : [...atuais, produto.id]
                    )
                  }
                />
              ) : (
                <View style={estilos.produtoSemImagem}>
                  <Ionicons
                    name="image-outline"
                    size={35}
                    color="#8AAEBD"
                  />
                </View>
              )}

              {/* Informações */}
              <View style={estilos.informacoes}>
                <Text
                  style={estilos.nomeProduto}
                  numberOfLines={2}
                >
                  {produto.nome}
                </Text>

                <Text style={estilos.preco}>
                  {produto.preco.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </Text>

                {/* Disponibilidade */}
                <View style={estilos.areaEstoque}>
                  <View
                    style={[
                      estilos.indicadorEstoque,
                      produto.estoque === 0 &&
                        estilos.indicadorSemEstoque,
                    ]}
                  />

                  <Text
                    style={[
                      estilos.estoque,
                      produto.estoque === 0 &&
                        estilos.semEstoque,
                    ]}
                  >
                    {produto.estoque > 0
                      ? `${produto.estoque} em estoque`
                      : 'Sem estoque'}
                  </Text>
                </View>

                {/* Destaque */}
                {produto.destaque && (
                  <View style={estilos.areaDestaque}>
                    <Ionicons
                      name="star"
                      size={11}
                      color={Cores.laranja}
                    />

                    <Text style={estilos.textoDestaque}>
                      Destaque
                    </Text>
                  </View>
                )}
              </View>

              {/* Botões de ação */}
              <View style={estilos.acoes}>
                <TouchableOpacity
                  style={estilos.botaoEditar}
                  onPress={() => abrirEdicao(produto)}
                >
                  <Ionicons
                    name="pencil-outline"
                    size={18}
                    color="#D47B13"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={estilos.botaoExcluir}
                  onPress={() => abrirExclusao(produto)}
                >
                  <Ionicons
                    name="trash-outline"
                    size={18}
                    color="#CE4141"
                  />
                </TouchableOpacity>
              </View>

            </TouchableOpacity>
          ))
        )}

      </ScrollView>

      {/* Modais */}
      <ModalCriarProduto
        visivel={modalCriar}
        fechar={() => setModalCriar(false)}
        aoCadastrar={carregarProdutos}
      />

      {produtoSelecionado && (
        <>
          <ModalVisualizarProduto
            visivel={modalVisualizar}
            fechar={() => setModalVisualizar(false)}
            produto={produtoSelecionado}
          />

          <ModalEditarProduto
            visivel={modalEditar}
            fechar={() => setModalEditar(false)}
            produto={produtoSelecionado}
            aoEditar={carregarProdutos}
          />

          <ModalExcluirProduto
            visivel={modalExcluir}
            fechar={() => setModalExcluir(false)}
            produto={produtoSelecionado}
            aoExcluir={carregarProdutos}
          />
        </>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: Cores.branco,
  },

  conteudo: {
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 100,
  },

  titulo: {
    fontFamily: 'PoppinsBold',
    fontSize: 23,
    color: Cores.azul,
  },

  subtitulo: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: '#555555',
    marginBottom: 18,
  },

  indicadores: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },

  cardIndicador: {
    flex: 1,
    backgroundColor: '#E3F4FA',
    borderRadius: 14,
    padding: 12,
    gap: 4,
  },

  cardEstoque: {
    backgroundColor: '#FFF4E7',
  },

  valorIndicador: {
    fontFamily: 'PoppinsBold',
    fontSize: 25,
    color: Cores.azul,
  },

  textoIndicador: {
    fontFamily: 'PoppinsRegular',
    fontSize: 10,
    color: Cores.azul,
  },

  areaPesquisa: {
    height: 44,
    borderWidth: 1,
    borderColor: '#A9C9D9',
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    gap: 9,
  },

  inputPesquisa: {
    flex: 1,
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: Cores.preto,
    paddingVertical: 0,
  },

  botaoNovo: {
    height: 44,
    backgroundColor: Cores.azul,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 12,
  },

  textoNovo: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 14,
    color: Cores.branco,
  },

  cabecalhoSecao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 12,
  },

  tituloComMarca: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  marcaLaranja: {
    width: 5,
    height: 23,
    borderRadius: 5,
    backgroundColor: Cores.laranja,
  },

  tituloSecao: {
    fontFamily: 'PoppinsBold',
    fontSize: 16,
    color: Cores.azul,
  },

  quantidade: {
    fontFamily: 'PoppinsRegular',
    fontSize: 11,
    color: '#777777',
  },

  card: {
    minHeight: 110,
    backgroundColor: Cores.branco,
    borderWidth: 1,
    borderColor: '#DDE6EB',
    borderRadius: 14,
    marginBottom: 10,
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  imagemProduto: {
    width: 78,
    height: 92,
    backgroundColor: '#F4F9FB',
    borderRadius: 10,
  },

  produtoSemImagem: {
    width: 78,
    height: 92,
    backgroundColor: '#F4F9FB',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  informacoes: {
    flex: 1,
    marginHorizontal: 12,
    gap: 5,
  },

  nomeProduto: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 13,
    color: Cores.azul,
  },

  preco: {
    fontFamily: 'PoppinsBold',
    fontSize: 15,
    color: Cores.laranja,
  },

  areaEstoque: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  indicadorEstoque: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#28875B',
  },

  indicadorSemEstoque: {
    backgroundColor: '#CE4141',
  },

  estoque: {
    fontFamily: 'PoppinsRegular',
    fontSize: 10,
    color: '#28875B',
  },

  semEstoque: {
    color: '#CE4141',
  },

  areaDestaque: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  textoDestaque: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 9,
    color: Cores.laranja,
  },

  acoes: {
    gap: 8,
    alignSelf: 'center',
  },

  botaoEditar: {
    width: 33,
    height: 33,
    backgroundColor: '#FFF0DC',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  botaoExcluir: {
    width: 33,
    height: 33,
    backgroundColor: '#FCE8E8',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  carregamento: {
    marginTop: 35,
  },

  areaMensagem: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    gap: 12,
  },

  mensagem: {
    fontFamily: 'PoppinsRegular',
    fontSize: 13,
    color: '#777777',
    textAlign: 'center',
  },

  textoTentarNovamente: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 13,
    color: Cores.azul,
  },
});