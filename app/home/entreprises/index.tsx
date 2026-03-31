import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Briefcase, Globe, MapPin, Search, SlidersHorizontal, Users } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';

function EntreprisesScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [searchText, setSearchText] = useState('');

  const entreprises = [
    {
      id: '1',
      name: 'Tech Solutions',
      sector: 'Technologie / SaaS',
      location: 'Paris',
      employees: '500+',
      website: 'www.techsolutions.fr',
      stages: 12,
      description: 'Leader en solutions technologiques innovantes pour les entreprises',
      color: '#3B82F6',
    },
    {
      id: '2',
      name: 'Digital Agency',
      sector: 'Marketing Digital / Agence',
      location: 'Lyon',
      employees: '150+',
      website: 'www.digitalagency.fr',
      stages: 8,
      description: 'Agence créative spécialisée en transformation numérique',
      color: '#EC4899',
    },
    {
      id: '3',
      name: 'Creative Studio',
      sector: 'Design / Création',
      location: 'Marseille',
      employees: '50+',
      website: 'www.creativestudio.fr',
      stages: 5,
      description: 'Studio de design créatif pour projets ambitieux',
      color: '#8B5CF6',
    },
    {
      id: '4',
      name: 'Data Insights Inc',
      sector: 'Data / BI',
      location: 'Paris',
      employees: '200+',
      website: 'www.datainsights.fr',
      stages: 15,
      description: 'Spécialiste en intelligence artificielle et big data',
      color: '#F59E0B',
    },
    {
      id: '5',
      name: 'FinTech Solutions',
      sector: 'Fintech / Finance',
      location: 'Toulouse',
      employees: '100+',
      website: 'www.fintech-solutions.fr',
      stages: 7,
      description: 'Plateforme de services financiers numériques',
      color: '#10B981',
    },
  ];

  const filteredEntreprises = entreprises.filter(
    (entreprise) =>
      entreprise.name.toLowerCase().includes(searchText.toLowerCase()) ||
      entreprise.sector.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <ThemedView style={{ flex: 1 }}>
      <FlatList
        data={filteredEntreprises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          padding: 16,
          backgroundColor: isDark ? '#1a1a1a' : '#f9fafb',
          paddingBottom: 100,
        }}
        ListHeaderComponent={() => (
          <View style={{ marginBottom: 16 }}>
            {/* Search Bar */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                backgroundColor: isDark ? '#262626' : '#f3f4f6',
                borderRadius: 12,
                borderWidth: 1,
                borderColor: isDark ? '#404040' : '#e5e7eb',
                marginBottom: 16,
              }}
            >
              <Search size={18} color={isDark ? '#9ca3af' : '#6b7280'} />
              <TextInput
                style={{
                  flex: 1,
                  fontSize: 14,
                  color: isDark ? '#fff' : '#000',
                  padding: 0,
                }}
                placeholder="Rechercher une entreprise..."
                placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
                value={searchText}
                onChangeText={setSearchText}
              />
              <TouchableOpacity>
                <SlidersHorizontal size={20} color="#2563EB" />
              </TouchableOpacity>
            </View>

            {/* Section Title */}
            <Text
              style={{
                fontSize: 18,
                fontWeight: '700',
                color: isDark ? '#fff' : '#000',
                marginBottom: 12,
              }}
            >
              Entreprises partenaires ({filteredEntreprises.length})
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.7}
            style={{
              backgroundColor: isDark ? '#262626' : '#fff',
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: isDark ? '#404040' : '#e5e7eb',
              borderTopWidth: 3,
              borderTopColor: item.color,
            }}
          >
            {/* Header with Logo and Title */}
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
              {/* Logo */}
              <View
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: item.color,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>
                  {item.name.substring(0, 2).toUpperCase()}
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '700',
                    color: isDark ? '#fff' : '#000',
                    marginBottom: 4,
                  }}
                >
                  {item.name}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: item.color,
                    fontWeight: '600',
                  }}
                >
                  {item.sector}
                </Text>
              </View>
            </View>

            {/* Description */}
            <Text
              style={{
                fontSize: 13,
                color: isDark ? '#d1d5db' : '#4b5563',
                lineHeight: 18,
                marginBottom: 12,
              }}
            >
              {item.description}
            </Text>

            {/* Info Grid */}
            <View style={{ gap: 10, marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <MapPin size={16} color="#2563EB" />
                <Text
                  style={{
                    fontSize: 13,
                    color: isDark ? '#d1d5db' : '#4b5563',
                  }}
                >
                  {item.location}
                </Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Users size={16} color="#2563EB" />
                <Text
                  style={{
                    fontSize: 13,
                    color: isDark ? '#d1d5db' : '#4b5563',
                  }}
                >
                  {item.employees}
                </Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Briefcase size={16} color="#2563EB" />
                <Text
                  style={{
                    fontSize: 13,
                    color: isDark ? '#d1d5db' : '#4b5563',
                  }}
                >
                  {item.stages} offre{item.stages > 1 ? 's' : ''} de stage
                </Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Globe size={16} color="#2563EB" />
                <Text
                  style={{
                    fontSize: 13,
                    color: '#2563EB',
                    fontWeight: '500',
                  }}
                >
                  {item.website}
                </Text>
              </View>
            </View>

            {/* Action Button */}
            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  'Offres de stage',
                  `${item.stages} offres disponibles chez ${item.name}`
                )
              }
              style={{
                backgroundColor: '#2563EB',
                paddingVertical: 11,
                borderRadius: 8,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: 'white', fontWeight: '600', fontSize: 14 }}>
                Voir les {item.stages} offre{item.stages > 1 ? 's' : ''}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </ThemedView>
  );
}

export default EntreprisesScreen;
