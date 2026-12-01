import { Cores } from '@/constants/Colors';
import {
  Categoria,
  criarCategoria,
  listarCategorias,
} from '@/servicos/categorias';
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

  const [mostrarNovaCategoria, setMostrarNovaCategoria] = useState(false);
  const [nomeNovaCategoria, setNomeNovaCategoria] = useState('');
  const [criandoCategoria, setCriandoCategoria] = useState(false);

  const [carregandoCategorias, setCarregandoCategorias] = useState(true);
  const [erroCategorias, setErroCategorias] = useState(false);
  const [erroImagem, setErroImagem] = useState(false);
  const [salvando, setSalvando] = useState(false);

  const ocupado = salvando || criandoCategoria;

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

  function cancelarNovaCategoria() {
    setMostrarNovaCategoria(false);
    setNomeNovaCategoria('');
  }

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
    cancelarNovaCategoria();
  }

  function fecharModal() {
    if (ocupado) {
      return;
    }

    limparFormulario();
    fechar();
  }

  // Cadastra uma nova categoria
  async function adicionarCategoria() {
    if (ocupado || carregandoCategorias || erroCategorias) {
      return;
    }

    const nomeCategoria = nomeNovaCategoria.trim();

    if (!nomeCategoria) {
      Alert.alert('Atenção', 'Informe o nome da categoria.');
      return;
    }

    const categoriaExiste = categorias.some(
      (categoria) =>
        categoria.nome.trim().toLowerCase() ===
        nomeCategoria.toLowerCase()
    );

    if (categoriaExiste) {
      Alert.alert(
        'Atenção',
        'Já existe uma categoria com esse nome.'
      );
      return;
    }

    try {
      setCriandoCategoria(true);

      const novaCategoria = await criarCategoria(nomeCategoria);

      setCategorias((categoriasAtuais) => [
        ...categoriasAtuais,
        novaCategoria,
      ]);

      setCategoriaId(novaCategoria.id);
      setMostrarCategorias(false);
      cancelarNovaCategoria();

      Alert.alert(
        'Sucesso',
        'Categoria cadastrada com sucesso!'
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível cadastrar a categoria.'
      );
    } finally {
      setCriandoCategoria(false);
    }
  }

  // Valida e cadastra o produto
  async function adicionarProduto() {
    if (ocupado || carregandoCategorias || erroCategorias) {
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
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    const valorPreco = Number(preco.replace(',', '.'));
    const valorEstoque = Number(estoque);

    if (
      !/^\d+([.,]\d{1,2})?$/.test(preco.trim()) ||
      !Number.isFinite(valorPreco) ||
      valorPreco <= 0
    ) {
      Alert.alert('Atenção', 'Informe um preço válido.');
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
              disabled={ocupado}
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
            style={estilos.rolagem}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={estilos.conteudoFormulario}
          >

            <View style={estilos.formulario}>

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
                editable={!ocupado}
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
                editable={!ocupado}
              />

              {/* Categoria */}
              <Text style={estilos.label}>
                Categoria
              </Text>

              <TouchableOpacity
                style={estilos.inputCategoria}
                disabled={
                  carregandoCategorias ||
                  erroCategorias ||
                  ocupado
                }
                onPress={() => {
                  setMostrarCategorias(!mostrarCategorias);

                  if (mostrarCategorias) {
                    cancelarNovaCategoria();
                  }
                }}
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

                  {categorias.length === 0 && (
                    <Text style={estilos.mensagemCategoria}>
                      Nenhuma categoria cadastrada.
                    </Text>
                  )}

                  {categorias.map((categoria) => (
                    <TouchableOpacity
                      key={categoria.id}
                      style={estilos.opcaoCategoria}
                      disabled={ocupado}
                      onPress={() => {
                        setCategoriaId(categoria.id);
                        setMostrarCategorias(false);
                        cancelarNovaCategoria();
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
                  ))}

                  {/* Nova categoria */}
                  <TouchableOpacity
                    style={estilos.botaoNovaCategoria}
                    disabled={ocupado}
                    onPress={() =>
                      setMostrarNovaCategoria(!mostrarNovaCategoria)
                    }
                  >
                    <Ionicons
                      name="add-circle-outline"
                      size={19}
                      color={Cores.azul}
                    />

                    <Text style={estilos.textoNovaCategoria}>
                      Nova Categoria
                    </Text>
                  </TouchableOpacity>

                  {mostrarNovaCategoria && (
                    <View style={estilos.formularioCategoria}>

                      <Text style={estilos.label}>
                        Nome da nova categoria
                      </Text>

                      <TextInput
                        style={estilos.input}
                        placeholder="Ex.: Leashes"
                        placeholderTextColor="#999999"
                        value={nomeNovaCategoria}
                        onChangeText={setNomeNovaCategoria}
                        editable={!ocupado}
                      />

                      <View style={estilos.botoesCategoria}>

                        <TouchableOpacity
                          style={estilos.botaoCancelarCategoria}
                          onPress={cancelarNovaCategoria}
                          disabled={ocupado}
                        >
                          <Text style={estilos.textoCancelarCategoria}>
                            Cancelar
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={[
                            estilos.botaoSalvarCategoria,
                            ocupado && { opacity: 0.6 },
                          ]}
                          onPress={adicionarCategoria}
                          disabled={ocupado}
                        >
                          {criandoCategoria ? (
                            <ActivityIndicator
                              size="small"
                              color={Cores.branco}
                            />
                          ) : (
                            <Text style={estilos.textoSalvarCategoria}>
                              Adicionar
                            </Text>
                          )}
                        </TouchableOpacity>

                      </View>
                    </View>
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
                    editable={!ocupado}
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
                    editable={!ocupado}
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
                editable={!ocupado}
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
                  disabled={ocupado}
                  trackColor={{
                    false: '#CCCCCC',
                    true: Cores.azul,
                  }}
                  thumbColor={Cores.branco}
                />
              </View>

              {/* Botão adicionar produto */}
              <TouchableOpacity
                style={[
                  estilos.botaoAdicionar,
                  (ocupado ||
                    mostrarNovaCategoria ||
                    carregandoCategorias ||
                    erroCategorias) && { opacity: 0.6 },
                ]}
                onPress={adicionarProduto}
                disabled={
                  ocupado ||
                  mostrarNovaCategoria ||
                  carregandoCategorias ||
                  erroCategorias
                }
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

            </View>

            <View style={estilos.espacoOnda} />

            {/* Onda fora das margens do formulário */}
            <Image
              source={require('../../assets/images/ondaclara.png')}
              style={estilos.onda}
              resizeMode="stretch"
            />

          </ScrollView>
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
    maxWidth: 500,
    height: '85%',
    maxHeight: 750,
    backgroundColor: Cores.branco,
    borderRadius: 20,
    overflow: 'hidden',
    paddingTop: 12,
  },

  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 16,
  },

  titulo: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 16,
    color: Cores.preto,
  },

  espacoCabecalho: {
    width: 24,
  },

  rolagem: {
    flex: 1,
  },

  conteudoFormulario: {
    flexGrow: 1,
  },

  formulario: {
    paddingHorizontal: 16,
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

  previewImagem: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },

  label: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 11,
    color: Cores.preto,
    marginBottom: 2,
  },

  input: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: Cores.azul,
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: Cores.preto,
    textAlignVertical: 'center',
    marginBottom: 5,
  },

  inputCategoria: {
    height: 40,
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
    minHeight: 40,
    borderWidth: 1,
    borderColor: Cores.azul,
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: Cores.preto,
    textAlignVertical: 'center',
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
  },

  textoBotao: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 14,
    color: Cores.branco,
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

  botaoNovaCategoria: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F4FA',
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 6,
  },

  textoNovaCategoria: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 12,
    color: Cores.azul,
  },

  formularioCategoria: {
    backgroundColor: '#F1F6F9',
    padding: 10,
  },

  botoesCategoria: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 5,
  },

  botaoCancelarCategoria: {
    flex: 1,
    height: 32,
    borderWidth: 1,
    borderColor: Cores.laranja,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  textoCancelarCategoria: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 11,
    color: Cores.preto,
  },

  botaoSalvarCategoria: {
    flex: 1,
    height: 32,
    backgroundColor: Cores.laranja,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  textoSalvarCategoria: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 11,
    color: Cores.branco,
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