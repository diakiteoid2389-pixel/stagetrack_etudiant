import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity } from 'react-native';
import { ThemedView } from './themed-view';

export function Header() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handleAvatarPress = () => {
    router.push('/home/profil');
  };

  return (
    <ThemedView
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: isDark ? '#333' : '#e5e7eb',
        backgroundColor: isDark ? '#1a1a1a' : '#fff',
      }}
    >
      {/* Logo */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: 'bold',
          color: '#2563EB',
        }}
      >
        StageLink
      </Text>

      {/* Avatar */}
      <TouchableOpacity
        onPress={handleAvatarPress}
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: '#2563EB',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: 'white',
          }}
        >
          U
        </Text>
      </TouchableOpacity>
    </ThemedView>
  );
}
