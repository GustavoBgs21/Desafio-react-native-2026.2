import { Cores } from '@/constants/Colors';
import { usarAutenticacao } from '@/contextos/ContextoAutenticacao';
import axios from 'axios';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [cadastrando, setCadastrando] = useState(false);

  const { fazerCadastro } = usarAutenticacao();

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
      Alert.alert('Atenção', 'A senha deve ter pelo menos 8 caracteres.');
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
      if (axios.isAxiosError(erro) && erro.response?.status === 422) {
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
    <View style={estilos.tela}>
      <View style={estilos.container}>
        <Image
          source={require('../assets/images/LogoBigz.png')}
          style={estilos.logo}
          resizeMode="contain"
        />

        <Text style={estilos.titulo}>Crie sua conta!</Text>

        <Text style={estilos.subtitulo}>
          Preencha os dados abaixo para continuar
        </Text>

        <View style={estilos.formulario}>
          <TextInput
            style={estilos.input}
            placeholder="Nome completo"
            placeholderTextColor="#888888"
            value={nome}
            onChangeText={setNome}
          />

          <TextInput
            style={estilos.input}
            placeholder="E-mail"
            placeholderTextColor="#888888"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={estilos.input}
            placeholder="Senha"
            placeholderTextColor="#888888"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TextInput
            style={estilos.input}
            placeholder="Confirmar senha"
            placeholderTextColor="#888888"
            secureTextEntry
            value={confirmarSenha}
            onChangeText={setConfirmarSenha}
          />
        </View>

        <TouchableOpacity
          style={estilos.botao}
          onPress={cadastrar}
          disabled={cadastrando}
        >
          <Text style={estilos.textoBotao}>
            {cadastrando ? 'Cadastrando...' : 'Criar'}
          </Text>
        </TouchableOpacity>

        <Image
          source={require('../assets/images/ondaclara.png')}
          style={estilos.ondas}
          resizeMode="cover"
        />
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: Cores.branco,
  },

  container: {
    flex: 1,
    backgroundColor: Cores.branco,
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  logo: {
    width: 200,
    height: 200,
    marginTop: 60,
  },

  titulo: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 22,
    color: Cores.preto,
  },

  subtitulo: {
    fontFamily: 'PoppinsRegular',
    fontSize: 14,
    color: Cores.preto,
  },

  formulario: {
    width: '100%',
    marginTop: 20,
    gap: 10,
  },

  input: {
    width: '100%',
    height: 48,
    borderWidth: 1.5,
    borderColor: Cores.preto,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontFamily: 'PoppinsRegular',
    fontSize: 14,
    color: Cores.preto,
  },

  botao: {
    width: '100%',
    height: 48,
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

  ondas: {
    position: 'absolute',
    bottom: 0,
    width: '115%',
    height: 225,
  },
});