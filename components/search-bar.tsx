import { useColorScheme } from '@/hooks/use-color-scheme';
import { Search, SlidersHorizontal } from 'lucide-react-native';
import { TextInput, TouchableOpacity, View } from 'react-native';

export interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onFilterPress?: () => void;
}

export function SearchBar({
  placeholder = 'Rechercher un stage...',
  value,
  onChangeText,
  onFilterPress,
}: SearchBarProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: isDark ? '#262626' : '#f3f4f6',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: isDark ? '#404040' : '#e5e7eb',
      }}
    >
      {/* Search Icon */}
      <Search size={18} color={isDark ? '#9ca3af' : '#6b7280'} />

      {/* Input */}
      <TextInput
        style={{
          flex: 1,
          fontSize: 14,
          color: isDark ? '#fff' : '#000',
          padding: 0,
        }}
        placeholder={placeholder}
        placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
        value={value}
        onChangeText={onChangeText}
      />

      {/* Filter Button */}
      <TouchableOpacity onPress={onFilterPress}>
        <SlidersHorizontal size={20} color="#2563EB" />
      </TouchableOpacity>
    </View>
  );
}
