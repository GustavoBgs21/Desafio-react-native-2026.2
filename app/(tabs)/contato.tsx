import { Cores } from '@/constants/Colors';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

export default function Contato() {

  // Identifica telas maiores
  const { width } = useWindowDimensions();
  const tablet = width >= 600;

  // Abre os links de contato
  async function abrirLink(url: string) {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Atenção',
        'Não foi possível abrir este link.'
      );
    }
  }

  return (
    <View style={estilos.tela}>
      <ScrollView
        style={estilos.rolagem}
        contentContainerStyle={estilos.conteudo}
        showsVerticalScrollIndicator={false}
      >

        <View style={estilos.container}>

          {/* Cabeçalho */}
          <Text style={estilos.titulo}>
            Fale conosco
          </Text>

          <Text style={estilos.subtitulo}>
            Estamos prontos para te atender.
          </Text>

          {/* Banner */}
          <Image
            source={require('../../assets/images/bannerContato.png')}
            style={[
              estilos.banner,
              tablet && estilos.bannerTablet,
            ]}
            resizeMode={tablet ? 'contain' : 'cover'}
          />

          {/* Apresentação */}
          <Text style={estilos.apresentacao}>
            Tem alguma dúvida sobre nossos produtos ou precisa
            de ajuda para escolher seu próximo equipamento?
            Entre em contato com nossa equipe.
          </Text>

          {/* Título da seção */}
          <View style={estilos.cabecalhoSecao}>
            <View style={estilos.marcaLaranja} />

            <Text style={estilos.tituloSecao}>
              Canais de atendimento
            </Text>
          </View>

          {/* WhatsApp */}
          <TouchableOpacity
            style={estilos.itemContato}
            activeOpacity={0.8}
            onPress={() =>
              abrirLink('https://wa.me/5532984112595')
            }
          >
            <View style={estilos.icone}>
              <Ionicons
                name="logo-whatsapp"
                size={25}
                color={Cores.azul}
              />
            </View>

            <View style={estilos.informacoes}>
              <Text style={estilos.nomeContato}>
                WhatsApp
              </Text>

              <Text style={estilos.valorContato}>
                (32) 99999-9999
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={Cores.laranja}
            />
          </TouchableOpacity>

          {/* Email */}
          <TouchableOpacity
            style={estilos.itemContato}
            activeOpacity={0.8}
            onPress={() =>
              abrirLink('mailto:contato@bigzsurfshop.com.br')
            }
          >
            <View style={estilos.icone}>
              <Ionicons
                name="mail-outline"
                size={25}
                color={Cores.azul}
              />
            </View>

            <View style={estilos.informacoes}>
              <Text style={estilos.nomeContato}>
                E-mail
              </Text>

              <Text style={estilos.valorContato}>
                contato@bigzsurfshop.com.br
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={Cores.laranja}
            />
          </TouchableOpacity>

          {/* Instagram */}
          <TouchableOpacity
            style={estilos.itemContato}
            activeOpacity={0.8}
            onPress={() =>
              abrirLink('https://www.instagram.com/codejr/')
            }
          >
            <View style={estilos.icone}>
              <Ionicons
                name="logo-instagram"
                size={25}
                color={Cores.azul}
              />
            </View>

            <View style={estilos.informacoes}>
              <Text style={estilos.nomeContato}>
                Instagram
              </Text>

              <Text style={estilos.valorContato}>
                @BigZSurfShop
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={Cores.laranja}
            />
          </TouchableOpacity>

          {/* Site */}
          <TouchableOpacity
            style={estilos.itemContato}
            activeOpacity={0.8}
            onPress={() =>
              abrirLink('https://www.codejr.com.br')
            }
          >
            <View style={estilos.icone}>
              <Ionicons
                name="globe-outline"
                size={25}
                color={Cores.azul}
              />
            </View>

            <View style={estilos.informacoes}>
              <Text style={estilos.nomeContato}>
                Site oficial
              </Text>

              <Text style={estilos.valorContato}>
                www.bigzsurfshop.com.br
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={Cores.laranja}
            />
          </TouchableOpacity>

          {/* Mensagem de encerramento */}
          <View style={estilos.mensagemFinal}>
            <Ionicons
              name="heart-outline"
              size={28}
              color={Cores.laranja}
            />

            <Text style={estilos.tituloMensagem}>
              Conte com a gente!
            </Text>

            <Text style={estilos.textoMensagem}>
              Dentro e fora da água, estamos com você.
            </Text>
          </View>

        </View>

        {/* Preenche o espaço disponível no tablet */}
        {tablet && (
          <View style={estilos.espacoRodape} />
        )}

        {/* Rodapé */}
        <View
          style={[
            estilos.rodape,
            tablet && estilos.rodapeTablet,
          ]}
        >
          <Image
            source={require('../../assets/images/OndasFinal.png')}
            style={estilos.ondaRodape}
            resizeMode={tablet ? 'stretch' : 'cover'}
          />
        </View>

      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: Cores.branco,
  },

  rolagem: {
    flex: 1,
  },

  conteudo: {
    flexGrow: 1,
  },

  container: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 20,
  },

  titulo: {
    fontFamily: 'PoppinsBold',
    fontSize: 23,
    color: Cores.azul,
  },

  subtitulo: {
    fontFamily: 'PoppinsRegular',
    fontSize: 12,
    color: '#555555',
    marginBottom: 15,
  },

  banner: {
    width: '100%',
    height: 175,
    borderRadius: 17,
  },

  // Mantém a proporção original do banner no tablet
  bannerTablet: {
    width: '100%',
    height: undefined,
    aspectRatio: 1799 / 874,
    borderRadius: 17,
  },

  apresentacao: {
    fontFamily: 'PoppinsRegular',
    fontSize: 11,
    color: '#555555',
    lineHeight: 18,
    marginTop: 12,
    textAlign: 'justify',
  },

  cabecalhoSecao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 22,
    marginBottom: 12,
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

  itemContato: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Cores.branco,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#DDE6EB',
    borderRadius: 14,
    marginBottom: 10,
  },

  icone: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: '#E3F4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  informacoes: {
    flex: 1,
    marginHorizontal: 12,
  },

  nomeContato: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 13,
    color: Cores.azul,
  },

  valorContato: {
    fontFamily: 'PoppinsRegular',
    fontSize: 11,
    color: '#777777',
    marginTop: 3,
  },

  mensagemFinal: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    marginBottom: 5,
    gap: 4,
  },

  tituloMensagem: {
    fontFamily: 'PoppinsSemiBold',
    fontSize: 14,
    color: Cores.azul,
  },

  textoMensagem: {
    fontFamily: 'PoppinsRegular',
    fontSize: 11,
    color: '#777777',
    textAlign: 'center',
  },

  espacoRodape: {
    flexGrow: 1,
  },

  rodape: {
    width: '100%',
    marginTop: 5,
    height: 150,
    flexShrink: 0,
  },

  rodapeTablet: {
    height: 220,
  },

  ondaRodape: {
    width: '100%',
    height: '100%',
  },
});