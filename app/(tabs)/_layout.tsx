import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { Cores } from '@/constants/Colors';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Cores.laranja,
        tabBarInactiveTintColor: Cores.cinza,
        headerShown: false,
        tabBarButton: HapticTab,
        
        tabBarStyle: {
          backgroundColor: Cores.azul,
          height: 65,
          paddingTop: 6,
          paddingBottom: 6,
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
          title: 'Explore',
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