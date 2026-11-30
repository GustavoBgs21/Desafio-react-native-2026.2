import { Accordion } from '@/components/Accordion';
import CardProduto from '@/components/CardProduto';
import ModalVisualizarProduto from '@/components/GerenciamentoModais/ModalVisualizarProduto';
import { Cores } from '@/constants/Colors';
import { usarAutenticacao } from '@/contextos/ContextoAutenticacao';
import { Categoria, listarCategorias } from '@/servicos/categorias';
import { listarProdutos, Produto } from '@/servicos/produtos';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect, useRouter } from 'expo-router';
import { ComponentProps, useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type NomeIcone = ComponentProps<typeof Ionicons>['name'];

export default function Home() {
  const { usuario } = usarAutenticacao();
  const router = useRouter();

  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  const [busca, setBusca] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] =
    useState<number | null>(null);

  const [produtoSelecionado, setProdutoSelecionado] =
    useState<Produto | null>(null);

  const [modalVisualizar, setModalVisualizar] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [tentativa, setTentativa] = useState(0);

  const nomeUsuario = usuario?.name?.split(' ')[0] || 'surfista';

  // Carrega os dados sempre que o usuário retorna à Home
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
            setErro('Não foi possível carregar os produtos da loja.');
          }

          console.log(error);
        } finally {
          if (ativo) {
            setCarregando(false);
          }
        }
      }

      carregarDados();

      return () => {
        ativo = false;
      };
    }, [tentativa])
  );

  // Remove acentos e diferenças entre maiúsculas e minúsculas
  function normalizar(texto: string) {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  // Define os ícones de acordo com o nome da categoria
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

  // Filtra os produtos pela busca e pela categoria
  function filtrarProdutos(lista: Produto[]) {
    return lista.filter((produto) => {
      const nomeCombina = normalizar(produto.nome).includes(
        normalizar(busca.trim())
      );

      const categoriaCombina =
        categoriaSelecionada === null ||
        produto.categoria_id === categoriaSelecionada;

      return nomeCombina && categoriaCombina;
    });
  }

  function abrirProduto(produto: Produto) {
    setProdutoSelecionado(produto);
    setModalVisualizar(true);
  }

  function verCatalogo() {
    router.push('/(tabs)/explore');
  }

  // Separa os produtos em destaque
  const produtosDestaque = produtos.filter(
    (produto) => produto.destaque
  );

  // Seleciona os seis produtos cadastrados mais recentemente
  const novidades = [...produtos]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    )
    .slice(0, 6);

  const produtosFiltrados = filtrarProdutos(produtos);

  const filtroAtivo =
    busca.trim().length > 0 ||
    categoriaSelecionada !== null;

  // Reutiliza o componente CardProduto
  function renderizarProdutos(
    lista: Produto[],
    mensagem: string
  ) {
    if (lista.length === 0) {
      return (
        <Text style={estilos.mensagemVazia}>
          {mensagem}
        </Text>
      );
    }

    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={estilos.listaProdutos}
      >
        {lista.map((produto) => (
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
          />
        ))}
      </ScrollView>
    );
  }

  return (
    <View style={estilos.tela}>
      <ScrollView
        contentContainerStyle={estilos.conteudo}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Boas-vindas */}
        <View style={estilos.boasVindas}>
          <Text style={estilos.titulo}>
            Olá, {nomeUsuario}!
          </Text>

          <Text style={estilos.subtitulo}>
            Pronto para pegar a próxima onda?
          </Text>
        </View>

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

        {/* Banner */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={verCatalogo}
        >
          <ImageBackground
            source={require('../../assets/images/yago tubo.jpg')}
            style={estilos.banner}
            imageStyle={estilos.imagemBanner}
            resizeMode="cover"
          >
            <View style={estilos.sombraBanner} />

            <View style={estilos.conteudoBanner}>
              <Text style={estilos.tituloBanner}>
                ENCONTRE SUA
              </Text>

              <Text style={estilos.tituloBannerLaranja}>
                GRANDE ONDA
              </Text>

              <Text style={estilos.textoBanner}>
                Equipamentos de alta performance para o seu surf.
              </Text>

              <View style={estilos.botaoBanner}>
                <Text style={estilos.textoBotaoBanner}>
                  Confira agora
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={15}
                  color={Cores.branco}
                />
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* Apresentação da loja */}
        <Text style={estilos.apresentacao}>
          A Big Z Surf Shop é feita para quem vive a paixão
          pelo surf. Encontre pranchas, equipamentos e
          acessórios para aproveitar cada onda.
        </Text>

        {carregando ? (
          <View style={estilos.areaMensagem}>
            <ActivityIndicator
              size="large"
              color={Cores.azul}
            />

            <Text style={estilos.mensagemVazia}>
              Carregando produtos...
            </Text>
          </View>
        ) : erro ? (
          <View style={estilos.areaMensagem}>
            <Ionicons
              name="alert-circle-outline"
              size={40}
              color={Cores.laranja}
            />

            <Text style={estilos.mensagemErro}>
              {erro}
            </Text>

            <TouchableOpacity
              onPress={() => setTentativa(tentativa + 1)}
            >
              <Text style={estilos.tentarNovamente}>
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

              <TouchableOpacity
                onPress={() => {
                  if (categoriaSelecionada !== null) {
                    setCategoriaSelecionada(null);
                  } else {
                    verCatalogo();
                  }
                }}
              >
                <Text style={estilos.linkSecao}>
                  {categoriaSelecionada !== null
                    ? 'Limpar filtro'
                    : 'Ver todas ›'}
                </Text>
              </TouchableOpacity>
            </View>

            {categorias.length > 0 ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={estilos.listaCategorias}
              >
                {categorias.map((categoria) => {
                  const selecionada =
                    categoriaSelecionada === categoria.id;

                  return (
                    <TouchableOpacity
                      key={categoria.id}
                      style={[
                        estilos.cardCategoria,
                        selecionada &&
                          estilos.categoriaSelecionada,
                      ]}
                      onPress={() =>
                        setCategoriaSelecionada(
                          selecionada ? null : categoria.id
                        )
                      }
                    >
                      <Ionicons
                        name={obterIcone(categoria.nome)}
                        size={34}
                        color={
                          selecionada
                            ? Cores.laranja
                            : Cores.azul
                        }
                      />

                      <Text
                        style={estilos.nomeCategoria}
                        numberOfLines={2}
                      >
                        {categoria.nome}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            ) : (
              <Text style={estilos.mensagemVazia}>
                Nenhuma categoria cadastrada.
              </Text>
            )}

            {filtroAtivo ? (
              <>
                {/* Resultados da pesquisa */}
                <View style={estilos.cabecalhoSecao}>
                  <View style={estilos.tituloComMarca}>
                    <View style={estilos.marcaLaranja} />

                    <Text style={estilos.tituloSecao}>
                      Resultados da busca
                    </Text>
                  </View>

                  <TouchableOpacity
                    onPress={() => {
                      setBusca('');
                      setCategoriaSelecionada(null);
                    }}
                  >
                    <Text style={estilos.linkSecao}>
                      Limpar
                    </Text>
                  </TouchableOpacity>
                </View>

                {renderizarProdutos(
                  produtosFiltrados,
                  'Nenhum produto encontrado.'
                )}
              </>
            ) : (
              <>
                {/* Produtos em destaque */}
                <View style={estilos.cabecalhoSecao}>
                  <View style={estilos.tituloComMarca}>
                    <View style={estilos.marcaLaranja} />

                    <Text style={estilos.tituloSecao}>
                      Produtos em destaque
                    </Text>
                  </View>

                  <TouchableOpacity onPress={verCatalogo}>
                    <Text style={estilos.linkSecao}>
                      Ver todos ›
                    </Text>
                  </TouchableOpacity>
                </View>

                {renderizarProdutos(
                  produtosDestaque,
                  'Nenhum produto em destaque.'
                )}

                {/* Novidades */}
                <View style={estilos.cabecalhoSecao}>
                  <View style={estilos.tituloComMarca}>
                    <View style={estilos.marcaLaranja} />

                    <Text style={estilos.tituloSecao}>
                      Novidades da loja
                    </Text>
                  </View>

                  <TouchableOpacity onPress={verCatalogo}>
                    <Text style={estilos.linkSecao}>
                      Ver todos ›
                    </Text>
                  </TouchableOpacity>
                </View>

                {renderizarProdutos(
                  novidades,
                  'Nenhuma novidade encontrada.'
                )}
              </>
            )}
          </>
        )}

        {/* Nossa essência */}
        <View style={estilos.cabecalhoSecao}>
          <View style={estilos.tituloComMarca}>
            <View style={estilos.marcaLaranja} />

            <Text style={estilos.tituloSecao}>
              Nossa essência
            </Text>
          </View>
        </View>

        <Accordion
          titulo="Missão"
          icone="locate-outline"
          texto="Oferecer produtos e equipamentos de qualidade para quem vive a paixão pelo surf."
        />

        <Accordion
          titulo="Visão"
          icone="eye-outline"
          texto="Ser uma loja de referência para surfistas, aproximando pessoas do esporte e do mar."
        />

        <Accordion
          titulo="Valores"
          icone="diamond-outline"
          texto="Qualidade, confiança, respeito ao oceano e paixão pelo surf."
        />

        {/* Rodapé */}
        <View style={estilos.rodape}>
          <Image
            source={require('../../assets/images/OndasFinal.png')}
            style={estilos.ondaRodape}
            resizeMode="cover"
          />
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

  conteudo: {
    paddingHorizontal: 18,
    paddingTop: 15,
    paddingBottom: 0,
  },

  boasVindas: {
    marginBottom: 14,
  },

  titulo: {
    fontFamily: 'PoppinsBold',
    fontSize: 23,
    color: Cores.azul,
  },

  subtitulo: {
    fontFamily: 'PoppinsRegular',
    fontSize: 13,
    color: '#555555',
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

  banner: {
    height: 155,
    marginTop: 17,
    borderRadius: 17,
    overflow: 'hidden',
    justifyContent: 'center',
  },

  imagemBanner: {
    borderRadius: 17,
  },

  sombraBanner: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 35, 65, 0.48)',
  },

  conteudoBanner: {
    paddingHorizontal: 16,
    width: '75%',
  },

  tituloBanner: {
    fontFamily: 'PoppinsBold',
    fontSize: 17,
    color: Cores.branco,
  },

  tituloBannerLaranja: {
    fontFamily: 'PoppinsBold',
    fontSize: 22,
    color: Cores.laranja,
    marginTop: -5,
  },

  textoBanner: {
    fontFamily: 'PoppinsRegular',
    fontSize: 10,
    color: Cores.branco,
    marginTop: 3,
  },

  botaoBanner: {
    backgroundColor: Cores.laranja,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 9,
  },

  textoBotaoBanner: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 10,
    color: Cores.branco,
  },

  apresentacao: {
    fontFamily: 'PoppinsRegular',
    fontSize: 11,
    color: '#555555',
    lineHeight: 18,
    marginTop: 12,
    textAlign: 'justify',
  },

  cabecalhoSecao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 10,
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

  linkSecao: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 10,
    color: Cores.laranja,
  },

  listaCategorias: {
    gap: 10,
    paddingRight: 5,
  },

  cardCategoria: {
    width: 82,
    height: 88,
    borderRadius: 15,
    backgroundColor: '#E3F4FA',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: 4,
  },

  categoriaSelecionada: {
    borderColor: Cores.laranja,
    backgroundColor: '#FFF4E7',
  },

  nomeCategoria: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 10,
    color: Cores.azul,
    textAlign: 'center',
  },

  listaProdutos: {
    paddingVertical: 3,
    paddingRight: 5,
  },

  mensagemVazia: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: '#777777',
    paddingVertical: 15,
  },

  areaMensagem: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 25,
    gap: 8,
  },

  mensagemErro: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: '#777777',
    textAlign: 'center',
  },

  tentarNovamente: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 12,
    color: Cores.azul,
    padding: 8,
  },

  rodape: {
    marginHorizontal: -18,
    marginTop: 5,
    height: 150,
  },

  ondaRodape: {
    width: '100%',
    height: '100%',
  },
});