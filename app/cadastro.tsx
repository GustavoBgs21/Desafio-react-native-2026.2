import { Cores } from '@/constants/Colors';
import { usarAutenticacao } from '@/contextos/ContextoAutenticacao';
import { isAxiosError } from 'axios';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [cadastrando, setCadastrando] = useState(false);

  const { fazerCadastro } = usarAutenticacao();

  // Identifica telas maiores
  const { width } = useWindowDimensions();
  const tablet = width >= 600;

  async function cadastrar() {
    if (
      nome.trim() === '' ||
      email.trim() === '' ||
      senha === '' ||
      confirmarSenha === ''
    ) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Atenção', 'Informe um e-mail válido.');
      return;
    }

    if (senha.length < 8) {
      Alert.alert(
        'Atenção',
        'A senha deve ter pelo menos 8 caracteres.'
      );
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Atenção', 'As senhas não coincidem.');
      return;
    }

    setCadastrando(true);

    try {
      await fazerCadastro(
        nome.trim(),
        email.trim(),
        senha,
        confirmarSenha
      );

      Alert.alert('Sucesso', 'Conta criada com sucesso!');
      router.replace('/(tabs)');

    } catch (erro) {
      if (isAxiosError(erro) && erro.response?.status === 422) {
        Alert.alert(
          'Erro no cadastro',
          'Verifique os dados informados. O e-mail pode já estar cadastrado.'
        );
      } else {
        Alert.alert('Erro', 'Não foi possível criar a conta.');
      }
    } finally {
      setCadastrando(false);
    }
  }

  return (
    <SafeAreaView
      style={estilos.tela}
      edges={['top', 'left', 'right']}
    >
      <KeyboardAvoidingView
        style={estilos.teclado}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={estilos.rolagem}
          contentContainerStyle={estilos.conteudo}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >

          <View
            style={[
              estilos.container,
              tablet && estilos.containerTablet,
            ]}
          >

            {/* Logo */}
            <Image
              source={require('../assets/images/LogoBigz.png')}
              style={estilos.logo}
              resizeMode="contain"
            />

            {/* Títulos */}
            <Text style={estilos.titulo}>
              Crie sua conta!
            </Text>

            <Text style={estilos.subtitulo}>
              Preencha os dados abaixo para continuar
            </Text>

            {/* Formulário */}
            <View style={estilos.formulario}>
              <TextInput
                style={estilos.input}
                placeholder="Nome completo"
                placeholderTextColor="#888888"
                value={nome}
                onChangeText={setNome}
                editable={!cadastrando}
              />

              <TextInput
                style={estilos.input}
                placeholder="E-mail"
                placeholderTextColor="#888888"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={email}
                onChangeText={setEmail}
                editable={!cadastrando}
              />

              <TextInput
                style={estilos.input}
                placeholder="Senha"
                placeholderTextColor="#888888"
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
                editable={!cadastrando}
              />

              <TextInput
                style={estilos.input}
                placeholder="Confirmar senha"
                placeholderTextColor="#888888"
                secureTextEntry
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
                editable={!cadastrando}
              />
            </View>

            {/* Botão cadastrar */}
            <TouchableOpacity
              style={[
                estilos.botao,
                cadastrando && { opacity: 0.6 },
              ]}
              onPress={cadastrar}
              disabled={cadastrando}
            >
              <Text style={estilos.textoBotao}>
                {cadastrando ? 'Cadastrando...' : 'Criar'}
              </Text>
            </TouchableOpacity>

            {/* Voltar para o login */}
            <View style={estilos.login}>
              <Text style={estilos.textoLogin}>
                Já tem uma conta?{' '}
              </Text>

              <TouchableOpacity
                onPress={() => router.replace('/login')}
                disabled={cadastrando}
              >
                <Text style={estilos.linkLogin}>
                  Faça login
                </Text>
              </TouchableOpacity>
            </View>

          </View>

          {/* Espaçamento antes do rodapé */}
          <View
            style={[
              estilos.espacoRodape,
              tablet && estilos.espacoRodapeTablet,
            ]}
          />

          {/* Onda */}
          <Image
            source={require('../assets/images/ondaclara.png')}
            style={[
              estilos.ondas,
              tablet && estilos.ondasTablet,
            ]}
            resizeMode={tablet ? 'stretch' : 'cover'}
          />

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: Cores.branco,
  },

  teclado: {
    flex: 1,
  },

  rolagem: {
    flex: 1,
  },

  conteudo: {
    flexGrow: 1,
    alignItems: 'center',
  },

  container: {
    width: '100%',
    maxWidth: 440,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  // Centralização em tablets
  containerTablet: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingTop: 20,
    paddingBottom: 20,
  },

  logo: {
    width: 175,
    height: 175,
  },

  titulo: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 22,
    color: Cores.preto,
    textAlign: 'center',
  },

  subtitulo: {
    fontFamily: 'PoppinsRegular',
    fontSize: 14,
    color: Cores.preto,
    textAlign: 'center',
  },

  formulario: {
    width: '100%',
    marginTop: 20,
    gap: 10,
  },

  input: {
    width: '100%',
    minHeight: 48,
    borderWidth: 1.5,
    borderColor: Cores.preto,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontFamily: 'PoppinsRegular',
    fontSize: 14,
    color: Cores.preto,
    textAlignVertical: 'center',
  },

  botao: {
    width: '100%',
    minHeight: 48,
    backgroundColor: Cores.laranja,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },

  textoBotao: {
    fontFamily: 'PoppinsSemiBold',
    color: Cores.branco,
    fontSize: 18,
  },

  login: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 10,
  },

  textoLogin: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 14,
    color: Cores.preto,
  },

  linkLogin: {
    fontFamily: 'PoppinsBold',
    fontSize: 14,
    color: Cores.laranja,
  },

  espacoRodape: {
    flex: 1,
    minHeight: 15,
  },

  espacoRodapeTablet: {
    flex: 0,
    minHeight: 15,
  },

  ondas: {
    width: '100%',
    height: 150,
    flexShrink: 0,
  },

  ondasTablet: {
    width: '100%',
    height: 250,
  },
});