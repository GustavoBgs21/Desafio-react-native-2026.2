import Cabecalho from '@/components/Cabecalho';
import { HapticTab } from '@/components/HapticTab';
import { Cores } from '@/constants/Colors';
import { usarAutenticacao } from '@/contextos/ContextoAutenticacao';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Tabs } from 'expo-router';
import {
  ActivityIndicator,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const { autenticado, carregando } = usarAutenticacao();
  const { width: larguraTela } = useWindowDimensions();
  const margens = useSafeAreaInsets();

  // Calcula as margens para centralizar a TabBar
  const margemLateral = Math.max(
    18,
    (larguraTela - 540) / 2
  );

  if (carregando) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator
          size="large"
          color={Cores.azul}
        />
      </View>
    );
  }

  // Proteção das rotas
  if (!autenticado) {
    return <Redirect href="/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Cores.laranja,
        tabBarInactiveTintColor: Cores.branco,

        headerShown: true,
        header: () => <Cabecalho />,

        tabBarButton: HapticTab,

        tabBarLabelPosition: 'below-icon',

        tabBarStyle: {
          position: 'absolute',

          // Centralização da barra
          left: 0,
          right: 0,
          marginHorizontal: margemLateral,

          bottom: Math.max(margens.bottom, 8),

          height: 58,
          borderRadius: 35,
          backgroundColor: Cores.azul,

          paddingTop: 4,
          paddingBottom: 4,
          borderTopWidth: 0,

          elevation: 8,

          shadowColor: '#000',
          shadowOpacity: 0.18,
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowRadius: 8,
        },

        tabBarLabelStyle: {
          fontSize: 10,
          fontFamily: 'PoppinsRegular',
        },

        tabBarItemStyle: {
          paddingVertical: 0,
        },
      }}
    >
      {/* Home */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',

          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={24}
              color={
                typeof color === 'string'
                  ? color
                  : focused
                    ? Cores.laranja
                    : Cores.branco
              }
            />
          ),
        }}
      />

      {/* Explorar */}
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explorar',

          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={
                focused
                  ? 'compass'
                  : 'compass-outline'
              }
              size={24}
              color={
                typeof color === 'string'
                  ? color
                  : focused
                    ? Cores.laranja
                    : Cores.branco
              }
            />
          ),
        }}
      />

      {/* Gerenciamento */}
      <Tabs.Screen
        name="gerenciamento"
        options={{
          title: 'Gerenciamento',

          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={
                focused
                  ? 'storefront'
                  : 'storefront-outline'
              }
              size={24}
              color={
                typeof color === 'string'
                  ? color
                  : focused
                    ? Cores.laranja
                    : Cores.branco
              }
            />
          ),
        }}
      />

      {/* Contato */}
      <Tabs.Screen
        name="contato"
        options={{
          title: 'Contato',

          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={
                focused
                  ? 'chatbubble-ellipses'
                  : 'chatbubble-ellipses-outline'
              }
              size={24}
              color={
                typeof color === 'string'
                  ? color
                  : focused
                    ? Cores.laranja
                    : Cores.branco
              }
            />
          ),
        }}
      />
    </Tabs>
  );
}