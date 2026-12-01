import { Cores } from '@/constants/Colors';
import { excluirProduto, Produto } from '@/servicos/produtos';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type Props = {
  visivel: boolean;
  fechar: () => void;
  produto: Produto;
  aoExcluir: () => void;
};

export default function ModalExcluirProduto({
  visivel,
  fechar,
  produto,
  aoExcluir,
}: Props) {
  const [excluindo, setExcluindo] = useState(false);

  function fecharModal() {
    if (!excluindo) {
      fechar();
    }
  }

  // Exclui o produto selecionado
  async function confirmarExclusao() {
    if (excluindo) {
      return;
    }

    try {
      setExcluindo(true);

      await excluirProduto(produto.id);

      fechar();
      aoExcluir();

      Alert.alert(
        'Sucesso',
        'Produto excluído com sucesso!'
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível excluir o produto.'
      );
    } finally {
      setExcluindo(false);
    }
  }

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      onRequestClose={fecharModal}
    >
      <View style={estilos.fundoModal}>
        <View style={estilos.modal}>

          {/* Cabeçalho */}
          <View style={estilos.cabecalho}>
            <TouchableOpacity
              onPress={fecharModal}
              disabled={excluindo}
            >
              <Ionicons
                name="chevron-back"
                size={24}
                color={Cores.preto}
              />
            </TouchableOpacity>

            <Text style={estilos.titulo}>
              Excluir Produto
            </Text>

            <View style={estilos.espacoCabecalho} />
          </View>

          <ScrollView
            style={estilos.rolagem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={estilos.conteudo}
          >

            <View style={estilos.informacoesExclusao}>

              {/* Alerta */}
              <Ionicons
                name="warning-outline"
                size={55}
                color="#CE4141"
                style={estilos.iconeAlerta}
              />

              <Text style={estilos.pergunta}>
                Tem certeza que deseja excluir o produto
              </Text>

              <Text style={estilos.nomeProduto}>
                {produto.nome}?
              </Text>

              <Text style={estilos.aviso}>
                Esta ação não pode ser desfeita.
              </Text>

              {/* Botão excluir */}
              <TouchableOpacity
                style={[
                  estilos.botaoExcluir,
                  excluindo && { opacity: 0.6 },
                ]}
                onPress={confirmarExclusao}
                disabled={excluindo}
              >
                {excluindo ? (
                  <ActivityIndicator
                    size="small"
                    color={Cores.branco}
                  />
                ) : (
                  <Text style={estilos.textoExcluir}>
                    Excluir
                  </Text>
                )}
              </TouchableOpacity>

              {/* Botão cancelar */}
              <TouchableOpacity
                style={estilos.botaoCancelar}
                onPress={fecharModal}
                disabled={excluindo}
              >
                <Text style={estilos.textoCancelar}>
                  Cancelar
                </Text>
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
      </View>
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
    maxWidth: 440,
    height: '50%',
    maxHeight: 460,
    backgroundColor: Cores.branco,
    borderRadius: 20,
    overflow: 'hidden',
    paddingTop: 12,
  },

  cabecalho: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  titulo: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 16,
    color: Cores.azul,
  },

  espacoCabecalho: {
    width: 24,
  },

  rolagem: {
    flex: 1,
  },

  conteudo: {
    flexGrow: 1,
  },

  informacoesExclusao: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  iconeAlerta: {
    marginTop: 0,
  },

  pergunta: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 13.5,
    color: Cores.preto,
    textAlign: 'center',
    marginTop: 5,
  },

  nomeProduto: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 15,
    color: Cores.azul,
    textAlign: 'center',
    marginTop: 5,
  },

  aviso: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 12.5,
    color: '#CE4141',
    textAlign: 'center',
    marginTop: 5,
  },

  botaoExcluir: {
    width: '100%',
    minHeight: 40,
    backgroundColor: Cores.laranja,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    paddingVertical: 8,
  },

  textoExcluir: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 16,
    color: Cores.branco,
  },

  botaoCancelar: {
    width: '60%',
    minHeight: 35,
    backgroundColor: Cores.branco,
    borderWidth: 1,
    borderColor: Cores.laranja,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    paddingVertical: 8,
  },

  textoCancelar: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 14,
    color: Cores.preto,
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