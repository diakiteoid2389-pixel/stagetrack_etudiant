import { useColorScheme } from '@/hooks/use-color-scheme';
import { Heart, MessageCircle, Share2 } from 'lucide-react-native';
import { Image, Text, TouchableOpacity, View } from 'react-native';

export interface StageCardProps {
  id: string;
  companyName: string;
  companyLogo?: string;
  title: string;
  description: string;
  location: string;
  type: string;
  publishedDate: string;
  likes: number;
  comments: number;
  isLiked?: boolean;
  onLike?: () => void;
  onComment?: () => void;
  onApply?: () => void;
}

export function StageCard({
  id,
  companyName,
  companyLogo,
  title,
  description,
  location,
  type,
  publishedDate,
  likes,
  comments,
  isLiked = false,
  onLike,
  onComment,
  onApply,
}: StageCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View
      style={{
        backgroundColor: isDark ? '#262626' : '#fff',
        borderRadius: 12,
        marginBottom: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: isDark ? '#404040' : '#e5e7eb',
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
      }}
    >
      {/* Header - Company Info */}
      <View style={{ padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        {/* Company Logo */}
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            backgroundColor: '#2563EB',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
          }}
        >
          {companyLogo ? (
            <Image source={{ uri: companyLogo }} style={{ width: '100%', height: '100%' }} />
          ) : (
            <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>
              {companyName.substring(0, 1)}
            </Text>
          )}
        </View>

        {/* Company & Date */}
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: isDark ? '#fff' : '#000' }}>
            {companyName}
          </Text>
          <Text style={{ fontSize: 12, color: isDark ? '#9ca3af' : '#6b7280', marginTop: 2 }}>
            {publishedDate}
          </Text>
        </View>
      </View>

      {/* Divider */}
      <View
        style={{
          height: 1,
          backgroundColor: isDark ? '#404040' : '#e5e7eb',
          marginHorizontal: 16,
        }}
      />

      {/* Main Content */}
      <View style={{ padding: 16 }}>
        {/* Title */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: '700',
            color: isDark ? '#fff' : '#000',
            marginBottom: 8,
          }}
        >
          {title}
        </Text>

        {/* Description */}
        <Text
          style={{
            fontSize: 14,
            color: isDark ? '#d1d5db' : '#4b5563',
            lineHeight: 20,
            marginBottom: 12,
          }}
          numberOfLines={3}
        >
          {description}
        </Text>

        {/* Meta Info */}
        <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 12, color: '#2563EB', fontWeight: '600' }}>📍</Text>
            <Text style={{ fontSize: 12, color: isDark ? '#9ca3af' : '#6b7280' }}>
              {location}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 12, color: '#2563EB', fontWeight: '600' }}>🎯</Text>
            <Text style={{ fontSize: 12, color: isDark ? '#9ca3af' : '#6b7280' }}>{type}</Text>
          </View>
        </View>
      </View>

      {/* Divider */}
      <View
        style={{
          height: 1,
          backgroundColor: isDark ? '#404040' : '#e5e7eb',
          marginHorizontal: 16,
        }}
      />

      {/* Actions Footer */}
      <View
        style={{
          flexDirection: 'row',
          padding: 12,
          gap: 8,
          justifyContent: 'space-between',
        }}
      >
        {/* Like Button */}
        <TouchableOpacity
          onPress={onLike}
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 8,
            backgroundColor: isLiked ? '#fee2e2' : isDark ? '#404040' : '#f3f4f6',
            gap: 6,
          }}
        >
          <Heart
            size={18}
            color={isLiked ? '#ef4444' : isDark ? '#9ca3af' : '#6b7280'}
            fill={isLiked ? '#ef4444' : 'none'}
          />
          <Text
            style={{
              fontSize: 12,
              fontWeight: '500',
              color: isLiked ? '#ef4444' : isDark ? '#d1d5db' : '#4b5563',
            }}
          >
            {likes}
          </Text>
        </TouchableOpacity>

        {/* Comment Button */}
        <TouchableOpacity
          onPress={onComment}
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 8,
            backgroundColor: isDark ? '#404040' : '#f3f4f6',
            gap: 6,
          }}
        >
          <MessageCircle size={18} color={isDark ? '#9ca3af' : '#6b7280'} />
          <Text style={{ fontSize: 12, fontWeight: '500', color: isDark ? '#d1d5db' : '#4b5563' }}>
            {comments}
          </Text>
        </TouchableOpacity>

        {/* Apply Button */}
        <TouchableOpacity
          onPress={onApply}
          style={{
            flex: 1.2,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 8,
            backgroundColor: '#2563EB',
            gap: 6,
          }}
        >
          <Share2 size={18} color="white" strokeWidth={1.5} />
          <Text style={{ fontSize: 12, fontWeight: '600', color: 'white' }}>Postuler</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
