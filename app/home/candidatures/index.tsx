import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Clock, MessageCircle, Send, Trash2 } from 'lucide-react-native';
import { Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';

function PostulerScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const applications = [
    {
      id: '1',
      stage: 'Développeur React Native',
      entreprise: 'Tech Solutions',
      dateApplication: '15 Mars 2026',
      status: 'en-attente',
      messageCount: 3,
      daysAgo: 14,
    },
    {
      id: '2',
      stage: 'Développeur Full Stack',
      entreprise: 'Digital Agency',
      dateApplication: '10 Mars 2026',
      status: 'accepte',
      messageCount: 5,
      daysAgo: 19,
    },
    {
      id: '3',
      stage: 'Designer UX/UI',
      entreprise: 'Creative Studio',
      dateApplication: '5 Mars 2026',
      status: 'en-attente',
      messageCount: 1,
      daysAgo: 24,
    },
    {
      id: '4',
      stage: 'Data Engineer',
      entreprise: 'Data Insights Inc',
      dateApplication: '1 Mars 2026',
      status: 'rejete',
      messageCount: 2,
      daysAgo: 28,
    },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'accepte':
        return { color: '#10b981', label: 'Acceptée', icon: '✅' };
      case 'en-attente':
        return { color: '#f59e0b', label: 'En attente', icon: '⏳' };
      case 'rejete':
        return { color: '#ef4444', label: 'Rejetée', icon: '❌' };
      default:
        return { color: '#6b7280', label: 'Inconnu', icon: '❓' };
    }
  };

  const acceptedCount = applications.filter((a) => a.status === 'accepte').length;
  const pendingCount = applications.filter((a) => a.status === 'en-attente').length;

  return (
    <ThemedView style={{ flex: 1 }}>
      <FlatList
        data={applications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          padding: 16,
          backgroundColor: isDark ? '#1a1a1a' : '#f9fafb',
          paddingBottom: 100,
        }}
        ListHeaderComponent={() => (
          <View>
            {/* Title */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 8 }}>
              <Send size={24} color="#2563EB" />
              <Text style={{ fontSize: 24, fontWeight: '700', color: isDark ? '#fff' : '#000' }}>
                Mes candidatures
              </Text>
            </View>

            {/* Stats */}
            <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
              <View
                style={{
                  flex: 1,
                  backgroundColor: '#dbeafe',
                  borderRadius: 12,
                  padding: 12,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 18, fontWeight: '700', color: '#1e40af' }}>
                  {applications.length}
                </Text>
                <Text style={{ fontSize: 11, color: '#1e40af', marginTop: 4 }}>Total</Text>
              </View>

              <View
                style={{
                  flex: 1,
                  backgroundColor: '#dcfce7',
                  borderRadius: 12,
                  padding: 12,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 18, fontWeight: '700', color: '#15803d' }}>
                  {acceptedCount}
                </Text>
                <Text style={{ fontSize: 11, color: '#15803d', marginTop: 4 }}>Acceptée</Text>
              </View>

              <View
                style={{
                  flex: 1,
                  backgroundColor: '#fef3c7',
                  borderRadius: 12,
                  padding: 12,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 18, fontWeight: '700', color: '#b45309' }}>
                  {pendingCount}
                </Text>
                <Text style={{ fontSize: 11, color: '#b45309', marginTop: 4 }}>En attente</Text>
              </View>
            </View>

            {/* Nouvelle candidature Button */}
            <TouchableOpacity
              onPress={() => Alert.alert('Nouvelle candidature', 'Accédez à la page Accueil pour postuler')}
              style={{
                backgroundColor: '#2563EB',
                paddingVertical: 12,
                borderRadius: 8,
                alignItems: 'center',
                marginBottom: 20,
              }}
            >
              <Text style={{ color: 'white', fontWeight: '600', fontSize: 14 }}>
                + Nouvelle candidature
              </Text>
            </TouchableOpacity>

            {/* Section Title */}
            <Text
              style={{
                fontSize: 16,
                fontWeight: '700',
                color: isDark ? '#fff' : '#000',
                marginBottom: 12,
              }}
            >
              Historique des candidatures
            </Text>
          </View>
        )}
        renderItem={({ item }) => {
          const statusConfig = getStatusConfig(item.status);
          return (
            <TouchableOpacity
              activeOpacity={0.7}
              style={{
                backgroundColor: isDark ? '#262626' : '#fff',
                borderRadius: 12,
                padding: 16,
                marginBottom: 12,
                borderLeftWidth: 4,
                borderLeftColor: statusConfig.color,
                borderWidth: 1,
                borderColor: isDark ? '#404040' : '#e5e7eb',
              }}
            >
              {/* Header */}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: '700',
                      color: isDark ? '#fff' : '#000',
                      marginBottom: 4,
                    }}
                  >
                    {item.stage}
                  </Text>
                  <Text style={{ fontSize: 13, color: '#2563EB', fontWeight: '600' }}>
                    {item.entreprise}
                  </Text>
                </View>

                {/* Status Badge */}
                <View
                  style={{
                    backgroundColor: statusConfig.color + '20',
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 20,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ fontSize: 11, fontWeight: '600', color: statusConfig.color }}>
                    {statusConfig.label}
                  </Text>
                </View>
              </View>

              {/* Meta Info */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 8,
                  paddingTop: 12,
                  borderTopWidth: 1,
                  borderTopColor: isDark ? '#404040' : '#e5e7eb',
                  marginBottom: 12,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Clock size={14} color={isDark ? '#9ca3af' : '#6b7280'} />
                  <Text style={{ fontSize: 12, color: isDark ? '#9ca3af' : '#6b7280' }}>
                    Il y a {item.daysAgo} jours
                  </Text>
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <MessageCircle size={14} color={isDark ? '#9ca3af' : '#6b7280'} />
                  <Text style={{ fontSize: 12, color: isDark ? '#9ca3af' : '#6b7280' }}>
                    {item.messageCount} message{item.messageCount > 1 ? 's' : ''}
                  </Text>
                </View>
              </View>

              {/* Action Buttons */}
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity
                  style={{
                    flex: 1,
                    paddingVertical: 8,
                    paddingHorizontal: 12,
                    borderRadius: 8,
                    backgroundColor: isDark ? '#404040' : '#f3f4f6',
                    alignItems: 'center',
                  }}
                  onPress={() => Alert.alert('Messages', `${item.messageCount} messages avec ${item.entreprise}`)}
                >
                  <Text style={{ fontSize: 12, fontWeight: '600', color: isDark ? '#fff' : '#000' }}>
                    Voir messages
                  </Text>
                </TouchableOpacity>

                {item.status === 'accepte' && (
                  <TouchableOpacity
                    style={{
                      flex: 1,
                      paddingVertical: 8,
                      paddingHorizontal: 12,
                      borderRadius: 8,
                      backgroundColor: '#dbeafe',
                      alignItems: 'center',
                    }}
                    onPress={() => Alert.alert('Détails', 'Consultez les détails de votre offre acceptée')}
                  >
                    <Text style={{ fontSize: 12, fontWeight: '600', color: '#1e40af' }}>Détails offre</Text>
                  </TouchableOpacity>
                )}

                {item.status !== 'accepte' && (
                  <TouchableOpacity
                    style={{
                      paddingVertical: 8,
                      paddingHorizontal: 12,
                      borderRadius: 8,
                      backgroundColor: '#fee2e2',
                    }}
                    onPress={() => Alert.alert('Supprimer', 'Candidature supprimée de votre historique')}
                  >
                    <Trash2 size={16} color="#ef4444" />
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </ThemedView>
  );
}

export default PostulerScreen;
