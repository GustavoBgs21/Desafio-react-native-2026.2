import { Cores } from '@/constants/Colors';
import { Categoria, listarCategorias } from '@/servicos/categorias';
import { criarProduto } from '@/servicos/produtos';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Props = {
  visivel: boolean;
  fechar: () => void;
  aoCadastrar: () => void;
};

export default function ModalCriarProduto({
  visivel,
  fechar,
  aoCadastrar,
}: Props) {
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [estoque, setEstoque] = useState('');
  const [imagem, setImagem] = useState('');
  const [destaque, setDestaque] = useState(false);

  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [categoriaId, setCategoriaId] = useState<number | null>(null);
  const [mostrarCategorias, setMostrarCategorias] = useState(false);

  const [carregandoCategorias, setCarregandoCategorias] = useState(true);
  const [erroCategorias, setErroCategorias] = useState(false);
  const [erroImagem, setErroImagem] = useState(false);
  const [salvando, setSalvando] = useState(false);

  // Busca as categorias quando o modal é aberto
  useEffect(() => {
    if (!visivel) {
      return;
    }

    let ativo = true;

    async function carregarCategorias() {
      try {
        setCarregandoCategorias(true);
        setErroCategorias(false);

        const dados = await listarCategorias();

        if (ativo) {
          setCategorias(dados);
        }
      } catch (error) {
        if (ativo) {
          setErroCategorias(true);
          setCategorias([]);
        }

        console.log(error);
      } finally {
        if (ativo) {
          setCarregandoCategorias(false);
        }
      }
    }

    carregarCategorias();

    return () => {
      ativo = false;
    };
  }, [visivel]);

  const categoriaSelecionada = categorias.find(
    (categoria) => categoria.id === categoriaId
  );

  function limparFormulario() {
    setNome('');
    setDescricao('');
    setPreco('');
    setEstoque('');
    setImagem('');
    setDestaque(false);
    setCategoriaId(null);
    setMostrarCategorias(false);
    setErroImagem(false);
  }

  function fecharModal() {
    if (salvando) {
      return;
    }

    limparFormulario();
    fechar();
  }

  // Valida e cadastra o produto
  async function adicionarProduto() {
    if (salvando) {
      return;
    }

    if (
      !nome.trim() ||
      !descricao.trim() ||
      !preco.trim() ||
      !estoque.trim() ||
      !categoriaSelecionada ||
      !imagem.trim()
    ) {
      Alert.alert(
        'Atenção',
        'Preencha todos os campos.'
      );

      return;
    }

    const valorPreco = Number(preco.replace(',', '.'));
    const valorEstoque = Number(estoque);

    if (
      !/^\d+([.,]\d{1,2})?$/.test(preco.trim()) ||
      !Number.isFinite(valorPreco) ||
      valorPreco <= 0
    ) {
      Alert.alert(
        'Atenção',
        'Informe um preço válido.'
      );

      return;
    }

    if (
      !Number.isSafeInteger(valorEstoque) ||
      valorEstoque < 0
    ) {
      Alert.alert(
        'Atenção',
        'Informe uma quantidade válida de estoque.'
      );

      return;
    }

    if (!/^https?:\/\/\S+$/i.test(imagem.trim())) {
      Alert.alert(
        'Atenção',
        'Informe uma URL válida para a imagem.'
      );

      return;
    }

    try {
      setSalvando(true);

      await criarProduto({
        nome: nome.trim(),
        descricao: descricao.trim(),
        preco: valorPreco,
        estoque: valorEstoque,
        imagem: imagem.trim(),
        categoria_id: categoriaSelecionada.id,
        destaque: destaque,
      });

      limparFormulario();
      fechar();
      aoCadastrar();

      Alert.alert(
        'Sucesso',
        'Produto cadastrado com sucesso!'
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível cadastrar o produto.'
      );
    } finally {
      setSalvando(false);
    }
  }

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      onRequestClose={fecharModal}
    >
      <KeyboardAvoidingView
        style={estilos.fundoModal}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={estilos.modal}>
          {/* Cabeçalho */}
          <View style={estilos.cabecalho}>
            <TouchableOpacity
              onPress={fecharModal}
              disabled={salvando}
            >
              <Ionicons
                name="chevron-back"
                size={24}
                color={Cores.preto}
              />
            </TouchableOpacity>

            <Text style={estilos.titulo}>
              Novo Produto
            </Text>

            <View style={estilos.espacoCabecalho} />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={estilos.conteudoFormulario}
          >
            {/* Imagem */}
            <View style={estilos.areaImagem}>
              {/^https?:\/\/\S+$/i.test(imagem.trim()) && !erroImagem ? (
                <Image
                  source={{ uri: imagem.trim() }}
                  style={estilos.previewImagem}
                  resizeMode="contain"
                  onError={() => setErroImagem(true)}
                />
              ) : (
                <>
                  <Ionicons
                    name="camera-outline"
                    size={30}
                    color={Cores.azul}
                  />

                  <Text style={estilos.textoImagem}>
                    {erroImagem
                      ? 'Não foi possível carregar a imagem'
                      : 'Prévia da imagem do produto'}
                  </Text>
                </>
              )}
            </View>

            <Text style={estilos.label}>
              URL da Imagem
            </Text>

            <TextInput
              style={estilos.input}
              placeholder="https://..."
              placeholderTextColor="#999999"
              value={imagem}
              onChangeText={(texto) => {
                setImagem(texto);
                setErroImagem(false);
              }}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
              editable={!salvando}
            />

            {/* Nome */}
            <Text style={estilos.label}>
              Nome do Produto
            </Text>

            <TextInput
              style={estilos.input}
              placeholder="EX: Quilha Azul"
              placeholderTextColor="#999999"
              value={nome}
              onChangeText={setNome}
              editable={!salvando}
            />

            {/* Categoria */}
            <Text style={estilos.label}>
              Categoria
            </Text>

            <TouchableOpacity
              style={estilos.inputCategoria}
              disabled={carregandoCategorias || erroCategorias || salvando}
              onPress={() =>
                setMostrarCategorias(!mostrarCategorias)
              }
            >
              <Text
                style={[
                  estilos.textoCategoria,
                  categoriaSelecionada && {
                    color: Cores.preto,
                  },
                ]}
              >
                {carregandoCategorias
                  ? 'Carregando categorias...'
                  : erroCategorias
                    ? 'Erro ao carregar categorias'
                    : categoriaSelecionada?.nome ||
                      'Selecione a Categoria'}
              </Text>

              <Ionicons
                name={
                  mostrarCategorias
                    ? 'chevron-up'
                    : 'chevron-down'
                }
                size={18}
                color={Cores.preto}
              />
            </TouchableOpacity>

            {erroCategorias && (
              <Text style={estilos.mensagemCategoria}>
                Feche e abra o formulário para tentar novamente.
              </Text>
            )}

            {mostrarCategorias && (
              <View style={estilos.listaCategorias}>
                {categorias.length === 0 ? (
                  <Text style={estilos.mensagemCategoria}>
                    Nenhuma categoria cadastrada.
                  </Text>
                ) : (
                  categorias.map((categoria) => (
                    <TouchableOpacity
                      key={categoria.id}
                      style={estilos.opcaoCategoria}
                      onPress={() => {
                        setCategoriaId(categoria.id);
                        setMostrarCategorias(false);
                      }}
                    >
                      <Text style={estilos.textoOpcaoCategoria}>
                        {categoria.nome}
                      </Text>

                      {categoriaId === categoria.id && (
                        <Ionicons
                          name="checkmark"
                          size={18}
                          color={Cores.laranja}
                        />
                      )}
                    </TouchableOpacity>
                  ))
                )}
              </View>
            )}

            {/* Preço e estoque */}
            <View style={estilos.linha}>
              <View style={estilos.coluna}>
                <Text style={estilos.label}>
                  Preço (R$)
                </Text>

                <TextInput
                  style={estilos.inputPequeno}
                  placeholder="0,00"
                  placeholderTextColor="#999999"
                  keyboardType="decimal-pad"
                  value={preco}
                  onChangeText={setPreco}
                  editable={!salvando}
                />
              </View>

              <View style={estilos.coluna}>
                <Text style={estilos.label}>
                  Estoque
                </Text>

                <TextInput
                  style={estilos.inputPequeno}
                  placeholder="0"
                  placeholderTextColor="#999999"
                  keyboardType="number-pad"
                  value={estoque}
                  onChangeText={setEstoque}
                  editable={!salvando}
                />
              </View>
            </View>

            {/* Descrição */}
            <Text style={estilos.label}>
              Descrição
            </Text>

            <TextInput
              style={estilos.descricao}
              placeholder="Descreva o Produto..."
              placeholderTextColor="#999999"
              multiline
              textAlignVertical="top"
              value={descricao}
              onChangeText={setDescricao}
              editable={!salvando}
            />

            {/* Destaque */}
            <View style={estilos.areaDestaque}>
              <View style={estilos.informacoesDestaque}>
                <Text style={estilos.tituloDestaque}>
                  Produto em destaque
                </Text>

                <Text style={estilos.textoDestaque}>
                  Exibir nos destaques da Home
                </Text>
              </View>

              <Switch
                value={destaque}
                onValueChange={setDestaque}
                disabled={salvando}
                trackColor={{
                  false: '#CCCCCC',
                  true: Cores.azul,
                }}
                thumbColor={Cores.branco}
              />
            </View>

            {/* Botão */}
            <TouchableOpacity
              style={[
                estilos.botaoAdicionar,
                salvando && { opacity: 0.6 },
              ]}
              onPress={adicionarProduto}
              disabled={salvando}
            >
              {salvando ? (
                <ActivityIndicator
                  size="small"
                  color={Cores.branco}
                />
              ) : (
                <Text style={estilos.textoBotao}>
                  Adicionar Produto
                </Text>
              )}
            </TouchableOpacity>
          </ScrollView>

          {/* Onda */}
          <Image
            source={require('../../assets/images/ondaclara.png')}
            style={estilos.onda}
            resizeMode="cover"
          />
        </View>
      </KeyboardAvoidingView>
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
    height: '80%',
    backgroundColor: Cores.branco,
    borderRadius: 20,
    overflow: 'hidden',
    paddingHorizontal: 16,
    paddingTop: 12,
  },

  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  titulo: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 16,
    color: Cores.preto,
  },

  espacoCabecalho: {
    width: 24,
  },

  areaImagem: {
    height: 85,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Cores.laranja,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  textoImagem: {
    fontFamily: 'PoppinsRegular',
    fontSize: 11,
    color: Cores.azul,
    textAlign: 'center',
    width: 170,
    marginTop: 5,
  },

  label: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 11,
    color: Cores.preto,
    marginBottom: 2,
  },

  input: {
    height: 32,
    borderWidth: 1,
    borderColor: Cores.azul,
    borderRadius: 7,
    paddingHorizontal: 10,
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: Cores.preto,
    marginBottom: 5,
  },

  inputCategoria: {
    height: 32,
    borderWidth: 1,
    borderColor: Cores.azul,
    borderRadius: 7,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },

  textoCategoria: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: '#999999',
  },

  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },

  coluna: {
    flex: 1,
  },

  inputPequeno: {
    height: 32,
    borderWidth: 1,
    borderColor: Cores.azul,
    borderRadius: 7,
    paddingHorizontal: 10,
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: Cores.preto,
    marginBottom: 5,
  },

  descricao: {
    height: 55,
    borderWidth: 1,
    borderColor: Cores.azul,
    borderRadius: 7,
    padding: 10,
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: Cores.preto,
    marginBottom: 10,
  },

  botaoAdicionar: {
    height: 38,
    backgroundColor: Cores.laranja,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },

  textoBotao: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 14,
    color: Cores.branco,
  },

  onda: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '110%',
    height: 160,
    zIndex: -1,
  },

    conteudoFormulario: {
    paddingBottom: 25,
  },

  previewImagem: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },

  listaCategorias: {
    borderWidth: 1,
    borderColor: Cores.azul,
    borderRadius: 7,
    backgroundColor: Cores.branco,
    marginBottom: 8,
    overflow: 'hidden',
  },

  opcaoCategoria: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  textoOpcaoCategoria: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: Cores.preto,
  },

  mensagemCategoria: {
    fontFamily: 'PoppinsRegular',
    fontSize: 11,
    color: '#777777',
    padding: 8,
  },

  areaDestaque: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F1F6F9',
    borderRadius: 8,
    padding: 6,
    marginBottom: 8,
  },

  informacoesDestaque: {
    flex: 1,
  },

  tituloDestaque: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 12,
    color: Cores.preto,
  },

  textoDestaque: {
    fontFamily: 'PoppinsRegular',
    fontSize: 10,
    color: '#777777',
  },
});