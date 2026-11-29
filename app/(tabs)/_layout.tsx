import Cabecalho from '@/components/Cabecalho';
import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { Cores } from '@/constants/Colors';
import { usarAutenticacao } from '@/contextos/ContextoAutenticacao';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Tabs } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

export default function TabLayout() {
  const { autenticado, carregando } = usarAutenticacao();

  if (carregando) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <ActivityIndicator size="large" color={Cores.azul} />
      </View>
    );
  }

  // Impede o acesso às telas internas sem login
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

        tabBarStyle: {
          position: 'absolute',
          bottom: 18,
          paddingLeft: 4,
          paddingRight: 4,
          height: 72,

          backgroundColor: Cores.azul,
          borderRadius: 40,
          borderTopWidth: 0,

          paddingTop: 8,
          paddingBottom: 8,
          paddingHorizontal: 6,

          elevation: 12,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.18,
          shadowRadius: 8,
        },

        tabBarLabelStyle: {
          fontFamily: 'PoppinsRegular',
          fontSize: 10,
          marginBottom: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <IconSymbol
              size={28}
              name="house.fill"
              color={typeof color === 'string' ? color : Cores.cinza}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explorar',
          tabBarIcon: ({ color }) => (
            <IconSymbol
              size={28}
              name="paperplane.fill"
              color={typeof color === 'string' ? color : Cores.cinza}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="gerenciamento"
        options={{
          title: 'Gerenciamento',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person-outline"
              size={size}
              color={typeof color === 'string' ? color : Cores.cinza}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="contato"
        options={{
          title: 'Contato',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="headset-outline"
              size={size}
              color={typeof color === 'string' ? color : Cores.cinza}
            />
          ),
        }}
      />
    </Tabs>
  );
}