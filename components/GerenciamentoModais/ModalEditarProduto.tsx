import { Cores } from '@/constants/Colors';
import { Categoria, listarCategorias } from '@/servicos/categorias';
import { editarProduto, Produto } from '@/servicos/produtos';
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
  produto: Produto;
  aoEditar: () => void;
};

type PropsFormulario = {
  fechar: () => void;
  produto: Produto;
  aoEditar: () => void;
};

export default function ModalEditarProduto({
  visivel,
  fechar,
  produto,
  aoEditar,
}: Props) {

  // Cria o formulário somente quando o modal estiver aberto
  if (!visivel) {
    return null;
  }

  return (
    <FormularioEditarProduto
      key={produto.id}
      fechar={fechar}
      produto={produto}
      aoEditar={aoEditar}
    />
  );
}

function FormularioEditarProduto({
  fechar,
  produto,
  aoEditar,
}: PropsFormulario) {

  // Inicializa os campos com os dados do produto
  const [nome, setNome] = useState(produto.nome);
  const [descricao, setDescricao] = useState(produto.descricao);

  const [preco, setPreco] = useState(
    produto.preco.toFixed(2).replace('.', ',')
  );

  const [estoque, setEstoque] = useState(
    String(produto.estoque)
  );

  const [imagem, setImagem] = useState(produto.imagem || '');
  const [destaque, setDestaque] = useState(produto.destaque);

  const [categorias, setCategorias] = useState<Categoria[]>([]);

  const [categoriaId, setCategoriaId] =
    useState<number | null>(produto.categoria_id);

  const [mostrarCategorias, setMostrarCategorias] = useState(false);

  const [carregandoCategorias, setCarregandoCategorias] = useState(true);
  const [erroCategorias, setErroCategorias] = useState(false);
  const [erroImagem, setErroImagem] = useState(false);
  const [salvando, setSalvando] = useState(false);

  // Busca as categorias cadastradas na API
  useEffect(() => {
    let ativo = true;

    async function carregarCategorias() {
      try {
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
  }, []);

  const categoriaSelecionada = categorias.find(
    (categoria) => categoria.id === categoriaId
  );

  function fecharModal() {
    if (!salvando) {
      fechar();
    }
  }

  // Valida e atualiza o produto
  async function salvarAlteracoes() {
    if (salvando || carregandoCategorias || erroCategorias) {
      return;
    }

    if (
      !nome.trim() ||
      !descricao.trim() ||
      !preco.trim() ||
      !estoque.trim() ||
      !imagem.trim() ||
      !categoriaSelecionada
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
      Alert.alert('Atenção', 'Informe um estoque válido.');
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

      await editarProduto(produto.id, {
        nome: nome.trim(),
        descricao: descricao.trim(),
        preco: valorPreco,
        estoque: valorEstoque,
        imagem: imagem.trim(),
        categoria_id: categoriaSelecionada.id,
        destaque: destaque,
      });

      fechar();
      aoEditar();

      Alert.alert(
        'Sucesso',
        'Produto atualizado com sucesso!'
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível atualizar o produto.'
      );
    } finally {
      setSalvando(false);
    }
  }

  return (
    <Modal
      visible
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
              Editar Produto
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
                        ? 'Imagem indisponível'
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
                value={imagem}
                onChangeText={(texto) => {
                  setImagem(texto);
                  setErroImagem(false);
                }}
                placeholder="https://..."
                placeholderTextColor="#999999"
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
                disabled={
                  carregandoCategorias ||
                  erroCategorias ||
                  salvando
                }
                onPress={() =>
                  setMostrarCategorias(!mostrarCategorias)
                }
              >
                <Text style={estilos.textoCategoria}>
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
                        disabled={salvando}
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
                    value={preco}
                    onChangeText={setPreco}
                    keyboardType="decimal-pad"
                    editable={!salvando}
                  />
                </View>

                <View style={estilos.coluna}>
                  <Text style={estilos.label}>
                    Estoque
                  </Text>

                  <TextInput
                    style={estilos.inputPequeno}
                    value={estoque}
                    onChangeText={setEstoque}
                    keyboardType="number-pad"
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
                value={descricao}
                onChangeText={setDescricao}
                multiline
                textAlignVertical="top"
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

              {/* Botão salvar */}
              <TouchableOpacity
                style={[
                  estilos.botaoSalvar,
                  (salvando ||
                    carregandoCategorias ||
                    erroCategorias) && { opacity: 0.6 },
                ]}
                onPress={salvarAlteracoes}
                disabled={
                  salvando ||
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
                    Salvar Alterações
                  </Text>
                )}
              </TouchableOpacity>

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
    color: Cores.preto,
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

  botaoSalvar: {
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