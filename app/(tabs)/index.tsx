
import { Accordion } from '@/components/Accordion';
import CardProduto from '@/components/CardProduto';
import { Cores } from '@/constants/Colors';
import { usarAutenticacao } from '@/contextos/ContextoAutenticacao';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ComponentProps, useState } from 'react';
import {
  Alert,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

type NomeIcone = ComponentProps<typeof Ionicons>['name'];

type Produto = {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  icone: NomeIcone;
  imagem?: number;
};

// Produtos temporários até a integração com a API
const produtosDestaque: Produto[] = [
  {
    id: 1,
    nome: 'Prancha Big Z Pro',
    descricao: 'Performance e controle',
    preco: 899.90,
    categoria: 'Pranchas',
    icone: 'boat-outline',
  },
  {
    id: 2,
    nome: 'Kit Quilhas Performance',
    descricao: 'Estabilidade nas manobras',
    preco: 249.90,
    categoria: 'Quilhas',
    icone: 'water-outline',
    imagem: require('../../assets/images/quilha.jpg'),
  },
  {
    id: 3,
    nome: 'Leash Pro',
    descricao: 'Segurança no mar',
    preco: 119.90,
    categoria: 'Acessórios',
    icone: 'link-outline',
  },
];

const novidades: Produto[] = [
  {
    id: 4,
    nome: 'Camiseta UV Big Z',
    descricao: 'Proteção e conforto',
    preco: 129.90,
    categoria: 'Wetsuit',
    icone: 'shirt-outline',
  },
  {
    id: 5,
    nome: 'Deck Antiderrapante',
    descricao: 'Mais aderência e controle',
    preco: 159.90,
    categoria: 'Acessórios',
    icone: 'layers-outline',
  },
  {
    id: 6,
    nome: 'Capa de Prancha',
    descricao: 'Proteção para transporte',
    preco: 299.90,
    categoria: 'Pranchas',
    icone: 'briefcase-outline',
  },
];

const categorias: {
  nome: string;
  icone: NomeIcone;
}[] = [
  { nome: 'Pranchas', icone: 'boat-outline' },
  { nome: 'Wetsuit', icone: 'shirt-outline' },
  { nome: 'Quilhas', icone: 'water-outline' },
  { nome: 'Acessórios', icone: 'bag-outline' },
];

export default function Home() {
  const { usuario } = usarAutenticacao();

  const [busca, setBusca] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] =
    useState<string | null>(null);

  const nomeUsuario = usuario?.name?.split(' ')[0] || 'surfista';

  function normalizar(texto: string) {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function filtrarProdutos(lista: Produto[]) {
    return lista.filter((produto) => {
      const nomeCombina = normalizar(produto.nome).includes(
        normalizar(busca.trim())
      );

      const categoriaCombina =
        !categoriaSelecionada ||
        produto.categoria === categoriaSelecionada;

      return nomeCombina && categoriaCombina;
    });
  }

  function abrirProduto(produto: Produto) {
    Alert.alert(
      produto.nome,
      `${produto.descricao}\n\nPreço: ${produto.preco.toLocaleString(
        'pt-BR',
        {
          style: 'currency',
          currency: 'BRL',
        }
      )}`
    );
  }

  function verCatalogo() {
    Alert.alert(
      'Em breve!',
      'Estamos preparando nosso catálogo completo de produtos.'
    );
  }

  const destaquesFiltrados = filtrarProdutos(produtosDestaque);
  const novidadesFiltradas = filtrarProdutos(novidades);

  return (
    <ScrollView
      style={estilos.tela}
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

      {/* Categorias */}
      <View style={estilos.cabecalhoSecao}>
        <View style={estilos.tituloComMarca}>
          <View style={estilos.marcaLaranja} />

          <Text style={estilos.tituloSecao}>
            Categorias
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => setCategoriaSelecionada(null)}
        >
          <Text style={estilos.linkSecao}>
            {categoriaSelecionada ? 'Limpar filtro' : 'Ver todas ›'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={estilos.listaCategorias}
      >
        {categorias.map((categoria) => {
          const selecionada =
            categoriaSelecionada === categoria.nome;

          return (
            <TouchableOpacity
              key={categoria.nome}
              style={[
                estilos.cardCategoria,
                selecionada && estilos.categoriaSelecionada,
              ]}
              onPress={() =>
                setCategoriaSelecionada(
                  selecionada ? null : categoria.nome
                )
              }
            >
              <Ionicons
                name={categoria.icone}
                size={34}
                color={selecionada ? Cores.laranja : Cores.azul}
              />

              <Text style={estilos.nomeCategoria}>
                {categoria.nome}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Produtos em destaque */}
      <View style={estilos.cabecalhoSecao}>
        <View style={estilos.tituloComMarca}>
          <View style={estilos.marcaLaranja} />

          <Text style={estilos.tituloSecao}>
            Produtos em destaque
          </Text>
        </View>

        <TouchableOpacity onPress={verCatalogo}>
          <Text style={estilos.linkSecao}>Ver todos ›</Text>
        </TouchableOpacity>
      </View>

      {destaquesFiltrados.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={estilos.listaProdutos}
        >
          {destaquesFiltrados.map((produto) => (
            <CardProduto
              key={produto.id}
              nome={produto.nome}
              descricao={produto.descricao}
              preco={produto.preco}
              icone={produto.icone}
              imagem={produto.imagem}
              aoPressionar={() => abrirProduto(produto)}
            />
          ))}
        </ScrollView>
      ) : (
        <Text style={estilos.mensagemVazia}>
          Nenhum produto encontrado.
        </Text>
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
          <Text style={estilos.linkSecao}>Ver todos ›</Text>
        </TouchableOpacity>
      </View>

      {novidadesFiltradas.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={estilos.listaProdutos}
        >
          {novidadesFiltradas.map((produto) => (
            <CardProduto
              key={produto.id}
              nome={produto.nome}
              descricao={produto.descricao}
              preco={produto.preco}
              icone={produto.icone}
              imagem={produto.imagem}
              aoPressionar={() => abrirProduto(produto)}
            />
          ))}
        </ScrollView>
      ) : (
        <Text style={estilos.mensagemVazia}>
          Nenhuma novidade encontrada.
        </Text>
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

      <View style={estilos.rodape}>
        <Image
          source={require('../../assets/images/OndasFinal.png')}
          style={estilos.ondaRodape}
          resizeMode="cover"
        />
      </View>

    </ScrollView>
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
  },

  categoriaSelecionada: {
    borderColor: Cores.laranja,
    backgroundColor: '#FFF4E7',
  },

  nomeCategoria: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 10,
    color: Cores.azul,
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
