import { Cores } from '@/constants/Colors';
import { usarAutenticacao } from '@/contextos/ContextoAutenticacao';
import { StyleSheet, Text, View } from 'react-native';

export default function Home() {
  const { usuario } = usarAutenticacao();

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>
        Bem-vindo, {usuario?.name}!
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Cores.branco,
  },
  titulo: {
    fontSize: 24,
    fontFamily: 'PoppinsBold',
    color: Cores.azul,
  },
});