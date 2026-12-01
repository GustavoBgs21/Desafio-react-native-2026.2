import CardProduto from '@/components/CardProduto';
import ModalVisualizarProduto from '@/components/GerenciamentoModais/ModalVisualizarProduto';
import { Cores } from '@/constants/Colors';
import { Categoria, listarCategorias } from '@/servicos/categorias';
import { listarProdutos, Produto } from '@/servicos/produtos';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect } from 'expo-router';
import { ComponentProps, useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

type NomeIcone = ComponentProps<typeof Ionicons>['name'];

type Ordenacao =
  | 'novidades'
  | 'menorPreco'
  | 'maiorPreco'
  | 'nome';

const opcoesOrdenacao: {
  valor: Ordenacao;
  nome: string;
}[] = [
  { valor: 'novidades', nome: 'Mais recentes' },
  { valor: 'menorPreco', nome: 'Menor preço' },
  { valor: 'maiorPreco', nome: 'Maior preço' },
  { valor: 'nome', nome: 'Ordem alfabética' },
];

export default function Explorar() {

  // Identifica telas maiores
  const { width } = useWindowDimensions();
  const tablet = width >= 600;

  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  const [busca, setBusca] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] =
    useState<number | null>(null);

  const [ordenacao, setOrdenacao] =
    useState<Ordenacao>('novidades');

  const [mostrarOrdenacao, setMostrarOrdenacao] =
    useState(false);

  const [produtoSelecionado, setProdutoSelecionado] =
    useState<Produto | null>(null);

  const [modalVisualizar, setModalVisualizar] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const tentarNovamente = useRef<(() => void) | null>(null);

  // Carrega os produtos e categorias da API
  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      async function carregarDados() {
        try {
          setCarregando(true);
          setErro('');

          const [dadosProdutos, dadosCategorias] =
            await Promise.all([
              listarProdutos(),
              listarCategorias(),
            ]);

          if (ativo) {
            setProdutos(dadosProdutos);
            setCategorias(dadosCategorias);

            setCategoriaSelecionada((atual) =>
              dadosCategorias.some(
                (categoria) => categoria.id === atual
              )
                ? atual
                : null
            );
          }
        } catch (error) {
          if (ativo) {
            setErro('Não foi possível carregar o catálogo.');
          }

          console.log(error);
        } finally {
          if (ativo) {
            setCarregando(false);
          }
        }
      }

      tentarNovamente.current = carregarDados;

      carregarDados();

      return () => {
        ativo = false;
        tentarNovamente.current = null;
      };
    }, [])
  );

  // Remove acentos da pesquisa
  function normalizar(texto: string) {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  // Define o ícone de cada categoria
  function obterIcone(nome: string): NomeIcone {
    switch (normalizar(nome)) {
      case 'pranchas':
        return 'boat-outline';

      case 'wetsuit':
        return 'shirt-outline';

      case 'quilhas':
        return 'water-outline';

      case 'acessorios':
        return 'bag-outline';

      case 'leashes':
        return 'link-outline';

      case 'parafinas':
        return 'cube-outline';

      default:
        return 'pricetag-outline';
    }
  }

  function obterIconeProduto(produto: Produto): NomeIcone {
    const categoria = categorias.find(
      (item) => item.id === produto.categoria_id
    );

    return obterIcone(categoria?.nome || '');
  }

  // Filtra pelo nome e pela categoria
  const produtosFiltrados = produtos.filter((produto) => {
    const nomeCombina = normalizar(produto.nome).includes(
      normalizar(busca.trim())
    );

    const categoriaCombina =
      categoriaSelecionada === null ||
      produto.categoria_id === categoriaSelecionada;

    return nomeCombina && categoriaCombina;
  });

  // Organiza os produtos conforme a ordenação escolhida
  const produtosOrdenados = [...produtosFiltrados].sort(
    (a, b) => {
      switch (ordenacao) {
        case 'menorPreco':
          return a.preco - b.preco;

        case 'maiorPreco':
          return b.preco - a.preco;

        case 'nome':
          return a.nome.localeCompare(b.nome, 'pt-BR');

        default:
          return (
            new Date(b.created_at).getTime() -
            new Date(a.created_at).getTime()
          );
      }
    }
  );

  function abrirProduto(produto: Produto) {
    setProdutoSelecionado(produto);
    setModalVisualizar(true);
  }

  function limparFiltros() {
    setBusca('');
    setCategoriaSelecionada(null);
    setOrdenacao('novidades');
    setMostrarOrdenacao(false);
  }

  return (
    <View style={estilos.tela}>
      <ScrollView
        style={estilos.rolagem}
        contentContainerStyle={estilos.conteudo}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        <View style={estilos.container}>

          {/* Cabeçalho */}
          <Text
            style={[
              estilos.titulo,
              tablet && estilos.tituloTablet,
            ]}
          >
            Explore nossa loja
          </Text>

          <Text
            style={[
              estilos.subtitulo,
              tablet && estilos.subtituloTablet,
            ]}
          >
            Encontre o equipamento ideal para o seu surf.
          </Text>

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
              value={busca}
              onChangeText={setBusca}
            />

            {busca.length > 0 && (
              <TouchableOpacity onPress={() => setBusca('')}>
                <Ionicons
                  name="close-circle"
                  size={20}
                  color="#777777"
                />
              </TouchableOpacity>
            )}
          </View>

          {/* Carregamento e tratamento de erros */}
          {carregando ? (
            <View style={estilos.areaMensagem}>
              <ActivityIndicator
                size="large"
                color={Cores.azul}
              />

              <Text style={estilos.mensagem}>
                Carregando catálogo...
              </Text>
            </View>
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

              <TouchableOpacity
                onPress={() => tentarNovamente.current?.()}
              >
                <Text style={estilos.textoLink}>
                  Tentar novamente
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {/* Categorias */}
              <View style={estilos.cabecalhoSecao}>
                <View style={estilos.tituloComMarca}>
                  <View style={estilos.marcaLaranja} />

                  <Text style={estilos.tituloSecao}>
                    Categorias
                  </Text>
                </View>

                <TouchableOpacity onPress={limparFiltros}>
                  <Text style={estilos.textoLink}>
                    Limpar filtros
                  </Text>
                </TouchableOpacity>
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={estilos.listaCategorias}
              >
                <TouchableOpacity
                  style={[
                    estilos.botaoCategoria,
                    tablet && estilos.botaoCategoriaTablet,
                    categoriaSelecionada === null &&
                      estilos.categoriaAtiva,
                  ]}
                  onPress={() => setCategoriaSelecionada(null)}
                >
                  <Ionicons
                    name="apps-outline"
                    size={tablet ? 20 : 16}
                    color={
                      categoriaSelecionada === null
                        ? Cores.branco
                        : Cores.azul
                    }
                  />

                  <Text
                    style={[
                      estilos.textoCategoria,
                      tablet && estilos.textoCategoriaTablet,
                      categoriaSelecionada === null &&
                        estilos.textoCategoriaAtiva,
                    ]}
                  >
                    Todos
                  </Text>
                </TouchableOpacity>

                {categorias.map((categoria) => {
                  const selecionada =
                    categoriaSelecionada === categoria.id;

                  return (
                    <TouchableOpacity
                      key={categoria.id}
                      style={[
                        estilos.botaoCategoria,
                        tablet && estilos.botaoCategoriaTablet,
                        selecionada && estilos.categoriaAtiva,
                      ]}
                      onPress={() =>
                        setCategoriaSelecionada(categoria.id)
                      }
                    >
                      <Ionicons
                        name={obterIcone(categoria.nome)}
                        size={tablet ? 20 : 16}
                        color={
                          selecionada
                            ? Cores.branco
                            : Cores.azul
                        }
                      />

                      <Text
                        style={[
                          estilos.textoCategoria,
                          tablet && estilos.textoCategoriaTablet,
                          selecionada &&
                            estilos.textoCategoriaAtiva,
                        ]}
                      >
                        {categoria.nome}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              {/* Cabeçalho dos produtos */}
              <View style={estilos.cabecalhoProdutos}>
                <View>
                  <View style={estilos.tituloComMarca}>
                    <View style={estilos.marcaLaranja} />

                    <Text style={estilos.tituloSecao}>
                      Produtos
                    </Text>
                  </View>

                  <Text style={estilos.quantidade}>
                    {produtosOrdenados.length}{' '}
                    {produtosOrdenados.length === 1
                      ? 'produto encontrado'
                      : 'produtos encontrados'}
                  </Text>
                </View>

                <TouchableOpacity
                  style={estilos.botaoOrdenar}
                  onPress={() =>
                    setMostrarOrdenacao(!mostrarOrdenacao)
                  }
                >
                  <Ionicons
                    name="swap-vertical-outline"
                    size={18}
                    color={Cores.azul}
                  />

                  <Text style={estilos.textoOrdenar}>
                    Ordenar
                  </Text>

                  <Ionicons
                    name={
                      mostrarOrdenacao
                        ? 'chevron-up'
                        : 'chevron-down'
                    }
                    size={14}
                    color={Cores.azul}
                  />
                </TouchableOpacity>
              </View>

              {/* Opções de ordenação */}
              {mostrarOrdenacao && (
                <View style={estilos.listaOrdenacao}>
                  {opcoesOrdenacao.map((opcao) => (
                    <TouchableOpacity
                      key={opcao.valor}
                      style={estilos.opcaoOrdenacao}
                      onPress={() => {
                        setOrdenacao(opcao.valor);
                        setMostrarOrdenacao(false);
                      }}
                    >
                      <Text style={estilos.textoOpcao}>
                        {opcao.nome}
                      </Text>

                      {ordenacao === opcao.valor && (
                        <Ionicons
                          name="checkmark-circle"
                          size={19}
                          color={Cores.laranja}
                        />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {/* Catálogo de produtos */}
              {produtosOrdenados.length > 0 ? (
                <View
                  style={[
                    estilos.listaProdutos,
                    tablet && estilos.listaProdutosTablet,
                  ]}
                >
                  {produtosOrdenados.map((produto) => (
                    <CardProduto
                      key={produto.id}
                      nome={produto.nome}
                      descricao={produto.descricao}
                      preco={produto.preco}
                      icone={obterIconeProduto(produto)}
                      imagem={
                        produto.imagem
                          ? { uri: produto.imagem }
                          : undefined
                      }
                      aoPressionar={() => abrirProduto(produto)}
                      style={[
                        estilos.cardProduto,
                        tablet && estilos.cardProdutoTablet,
                      ]}
                    />
                  ))}
                </View>
              ) : (
                <View style={estilos.areaMensagem}>
                  <Ionicons
                    name="search-outline"
                    size={50}
                    color={Cores.azul}
                  />

                  <Text style={estilos.mensagem}>
                    Nenhum produto encontrado.
                  </Text>

                  <TouchableOpacity onPress={limparFiltros}>
                    <Text style={estilos.textoLink}>
                      Limpar filtros
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}

        </View>
      </ScrollView>

      {/* Modal de visualização */}
      {produtoSelecionado && (
        <ModalVisualizarProduto
          visivel={modalVisualizar}
          fechar={() => setModalVisualizar(false)}
          produto={produtoSelecionado}
        />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: Cores.branco,
  },

  rolagem: {
    flex: 1,
  },

  conteudo: {
    flexGrow: 1,
  },

  container: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 110,
  },

  titulo: {
    fontFamily: 'PoppinsBold',
    fontSize: 23,
    color: Cores.azul,
  },

  tituloTablet: {
    fontSize: 28,
  },

  subtitulo: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: '#555555',
    marginBottom: 15,
  },

  subtituloTablet: {
    fontSize: 14,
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

  textoLink: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 11,
    color: Cores.laranja,
  },

  listaCategorias: {
    gap: 8,
    paddingRight: 5,
  },

  botaoCategoria: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E3F4FA',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
    gap: 5,
  },

  botaoCategoriaTablet: {
    paddingHorizontal: 18,
    paddingVertical: 12,
  },

  categoriaAtiva: {
    backgroundColor: Cores.azul,
  },

  textoCategoria: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 11,
    color: Cores.azul,
  },

  textoCategoriaTablet: {
    fontSize: 13,
  },

  textoCategoriaAtiva: {
    color: Cores.branco,
  },

  cabecalhoProdutos: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
    marginBottom: 13,
  },

  quantidade: {
    fontFamily: 'PoppinsRegular',
    fontSize: 10,
    color: '#777777',
    marginTop: 4,
    marginLeft: 13,
  },

  botaoOrdenar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#A9C9D9',
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 5,
  },

  textoOrdenar: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 11,
    color: Cores.azul,
  },

  listaOrdenacao: {
    borderWidth: 1,
    borderColor: '#A9C9D9',
    borderRadius: 10,
    backgroundColor: '#F4F9FB',
    marginBottom: 15,
    overflow: 'hidden',
  },

  opcaoOrdenacao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E3E3E3',
  },

  textoOpcao: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: Cores.azul,
  },

  listaProdutos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },

  listaProdutosTablet: {
    justifyContent: 'flex-start',
    columnGap: '2%',
    rowGap: 16,
  },

  // Duas colunas no celular
  cardProduto: {
    width: '48%',
    marginRight: 0,
  },

  // Três colunas no tablet
  cardProdutoTablet: {
    width: '32%',
    marginRight: 0,
  },

  areaMensagem: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 45,
    gap: 12,
  },

  mensagem: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: '#777777',
    textAlign: 'center',
  },
});