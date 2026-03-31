import { Header } from '@/components/header';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Briefcase, Building2, Home, User } from 'lucide-react-native';
import { Text, View } from 'react-native';
import PostulerScreen from './candidatures';
import EntreprisesScreen from './entreprises';
import AccueilScreen from './flux-stages';
import ProfileScreen from './profil';

const Tab = createBottomTabNavigator();

export default function HomeLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? '#1a1a1a' : '#fff' }}>
      <Header />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: isDark ? '#262626' : '#fff',
            borderTopColor: isDark ? '#404040' : '#e5e7eb',
            borderTopWidth: 1,
            height: 70,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarActiveTintColor: '#2563EB',
          tabBarInactiveTintColor: isDark ? '#9ca3af' : '#6b7280',
          tabBarLabel: ({ focused, color }) => (
            <Text
              style={{
                fontSize: 12,
                fontWeight: focused ? '600' : '400',
                color: color,
                marginTop: 4,
              }}
            >
              {route.name === 'accueil' && 'Accueil'}
              {route.name === 'entreprises' && 'Entreprises'}
              {route.name === 'postuler' && 'Postuler'}
              {route.name === 'profile' && 'Profil'}
            </Text>
          ),
          tabBarIcon: ({ focused, color }) => {
            let IconComponent;
            let iconSize = 24;

            if (route.name === 'accueil') {
              IconComponent = Home;
            } else if (route.name === 'entreprises') {
              IconComponent = Building2;
            } else if (route.name === 'postuler') {
              IconComponent = Briefcase;
            } else if (route.name === 'profile') {
              IconComponent = User;
            }

            return IconComponent ? (
              <IconComponent
                size={iconSize}
                color={color}
                strokeWidth={focused ? 2.5 : 2}
              />
            ) : null;
          },
        })}
      >
        <Tab.Screen
          name="accueil"
          component={AccueilScreen}
          options={{ title: 'Accueil' }}
        />
        <Tab.Screen
          name="entreprises"
          component={EntreprisesScreen}
          options={{ title: 'Entreprises' }}
        />
        <Tab.Screen
          name="postuler"
          component={PostulerScreen}
          options={{ title: 'Postuler' }}
        />
        <Tab.Screen
          name="profile"
          component={ProfileScreen}
          options={{ title: 'Profil' }}
        />
      </Tab.Navigator>
    </View>
  );
}
