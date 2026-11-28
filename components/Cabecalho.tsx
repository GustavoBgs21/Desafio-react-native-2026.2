import { Cores } from '@/constants/Colors';
import { usarAutenticacao } from '@/contextos/ContextoAutenticacao';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Cabecalho() {
  const { sair } = usarAutenticacao();
  const [saindo, setSaindo] = useState(false);

  async function fazerLogout() {
    setSaindo(true);

    try {
      await sair();
    } catch (erro) {
      Alert.alert('Aviso', 'Não foi possível encerrar a sessão no servidor.');
    } finally {
      setSaindo(false);
    }
  }

  return (
    <SafeAreaView edges={['top']} style={estilos.container}>
      <TouchableOpacity
        onPress={() => router.navigate('/(tabs)')}
      >
        <Image
          source={require('../assets/images/logoBigZhorizontal.png')}
          style={estilos.logo}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.botaoSair}
        onPress={fazerLogout}
        disabled={saindo}
      >
        <Ionicons
          name="log-out-outline"
          size={30}
          color={Cores.azul}
        />

        <Text style={estilos.textoSair}>
          {saindo ? 'Saindo...' : 'Sair'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    backgroundColor: Cores.branco,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingBottom: 10,
    borderBottomWidth: 4,
    borderBottomColor: Cores.cinza,
  },
  logo: {
    width: 150,
    height: 60,
  },
  botaoSair: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  textoSair: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 16,
    color: Cores.azul,
  },
});