import { Cores } from '@/constants/Colors';
import { usarAutenticacao } from '@/contextos/ContextoAutenticacao';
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

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [entrando, setEntrando] = useState(false);

  const { fazerLogin } = usarAutenticacao();

  // Identifica telas maiores
  const { width } = useWindowDimensions();
  const tablet = width >= 600;

  async function entrar() {
    if (email.trim() === '' || senha === '') {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Atenção', 'Informe um e-mail válido.');
      return;
    }

    setEntrando(true);

    try {
      await fazerLogin(email.trim(), senha);
      router.replace('/(tabs)');
    } catch (erro) {
      Alert.alert(
        'Erro no login',
        'Não foi possível entrar. Verifique seus dados e tente novamente.'
      );
    } finally {
      setEntrando(false);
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
              Bem-vindo Surfista!
            </Text>

            <Text style={estilos.subtitulo}>
              Faça login para continuar
            </Text>

            {/* Campos */}
            <View style={estilos.formulario}>
              <TextInput
                style={estilos.input}
                placeholder="E-mail"
                placeholderTextColor="#888888"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={email}
                onChangeText={setEmail}
                editable={!entrando}
              />

              <TextInput
                style={estilos.input}
                placeholder="Senha"
                placeholderTextColor="#888888"
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
                editable={!entrando}
              />
            </View>

            {/* Botão entrar */}
            <TouchableOpacity
              style={[
                estilos.botao,
                entrando && { opacity: 0.6 },
              ]}
              onPress={entrar}
              disabled={entrando}
            >
              <Text style={estilos.textoBotao}>
                {entrando ? 'Entrando...' : 'Entrar'}
              </Text>
            </TouchableOpacity>

            {/* Cadastro */}
            <View style={estilos.cadastro}>
              <Text style={estilos.textoCadastro}>
                Não tem uma conta?{' '}
              </Text>

              <TouchableOpacity
                onPress={() => router.push('/cadastro')}
                disabled={entrando}
              >
                <Text style={estilos.linkCadastro}>
                  Cadastre-se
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
    paddingTop: 25,
  },

  // Centralização em tablets
  containerTablet: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingTop: 20,
    paddingBottom: 20,
  },

  logo: {
    width: 200,
    height: 200,
  },

  titulo: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 25,
    color: Cores.preto,
    textAlign: 'center',
  },

  subtitulo: {
    fontFamily: 'PoppinsRegular',
    fontSize: 16,
    color: Cores.preto,
    textAlign: 'center',
  },

  formulario: {
    width: '100%',
    marginTop: 35,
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
    marginTop: 25,
  },

  textoBotao: {
    fontFamily: 'PoppinsSemiBold',
    color: Cores.branco,
    fontSize: 18,
  },

  cadastro: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 10,
  },

  textoCadastro: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 14,
    color: Cores.preto,
  },

  linkCadastro: {
    fontFamily: 'PoppinsBold',
    fontSize: 14,
    color: Cores.laranja,
  },

  espacoRodape: {
    flex: 1,
    minHeight: 20,
  },

  espacoRodapeTablet: {
    flex: 0,
    minHeight: 15,
  },

  ondas: {
    width: '100%',
    height: 180,
    flexShrink: 0,
  },

  ondasTablet: {
    width: '100%',
    height: 250,
  },
});