import { useColorScheme } from '@/hooks/use-color-scheme';
import { ChevronRight } from 'lucide-react-native';
import { Text, TouchableOpacity, View } from 'react-native';

export interface UserCardProps {
  name: string;
  firstName: string;
  email: string;
  onViewProfile?: () => void;
}

export function UserCard({ name, firstName, email, onViewProfile }: UserCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <TouchableOpacity
      onPress={onViewProfile}
      style={{
        backgroundColor: isDark ? '#262626' : '#fff',
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: isDark ? '#404040' : '#e5e7eb',
        gap: 12,
      }}
    >
      {/* Avatar */}
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: '#2563EB',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white' }}>
          {firstName.substring(0, 1)}
        </Text>
      </View>

      {/* User Info */}
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 14, fontWeight: '600', color: isDark ? '#fff' : '#000' }}>
          {name}
        </Text>
        <Text style={{ fontSize: 12, color: isDark ? '#9ca3af' : '#6b7280', marginTop: 2 }}>
          {email}
        </Text>
      </View>

      {/* Arrow */}
      <ChevronRight size={20} color="#2563EB" />
    </TouchableOpacity>
  );
}
