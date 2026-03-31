import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { BookOpen, Briefcase, Edit2, LogOut, Mail, MapPin, Phone } from 'lucide-react-native';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';

function ProfileScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const competences = [
    'React Native',
    'JavaScript',
    'TypeScript',
    'UI/UX Design',
    'Responsive Design',
    'Git',
  ];

  const formations = [
    {
      id: '1',
      title: 'Master Informatique',
      school: 'Université Paris-Tech',
      year: '2024 - 2026',
      description: 'Spécialisation: Développement Mobile',
    },
    {
      id: '2',
      title: 'Licence Informatique',
      school: 'Université Paris-Sorbonne',
      year: '2021 - 2024',
      description: 'Avec mention',
    },
  ];

  const experiences = [
    {
      id: '1',
      title: 'Développeur Front-End',
      company: 'Startup XYZ',
      duration: 'Juin 2023 - Décembre 2023',
      description: 'Développement d\'une application mobile React Native',
    },
    {
      id: '2',
      title: 'Stagiaire Développeur',
      company: 'Agence Web ABC',
      duration: 'Mars 2023 - Mai 2023',
      description: 'Création de sites web responsifs avec React',
    },
  ];

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          padding: 16,
          backgroundColor: isDark ? '#1a1a1a' : '#f9fafb',
          paddingBottom: 100,
        }}
      >
        {/* Header Profile Card */}
        <View
          style={{
            alignItems: 'center',
            marginBottom: 24,
            paddingVertical: 24,
            backgroundColor: isDark ? '#262626' : '#fff',
            borderRadius: 16,
            borderWidth: 1,
            borderColor: isDark ? '#404040' : '#e5e7eb',
          }}
        >
          <View
            style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              backgroundColor: '#2563EB',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 16,
              borderWidth: 3,
              borderColor: isDark ? '#404040' : '#e5e7eb',
            }}
          >
            <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'white' }}>MD</Text>
          </View>

          <Text
            style={{
              fontSize: 22,
              fontWeight: '700',
              color: isDark ? '#fff' : '#000',
              marginBottom: 4,
            }}
          >
            Marie Dubois
          </Text>

          <Text
            style={{
              fontSize: 14,
              color: '#2563EB',
              fontWeight: '600',
              marginBottom: 8,
            }}
          >
            Étudiante en Informatique
          </Text>

          <Text
            style={{
              fontSize: 13,
              color: isDark ? '#9ca3af' : '#6b7280',
              marginBottom: 16,
            }}
          >
            marie.dubois@example.com • Paris, France
          </Text>

          {/* Quick Stats */}
          <View style={{ flexDirection: 'row', gap: 16 }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#2563EB' }}>12</Text>
              <Text style={{ fontSize: 11, color: isDark ? '#9ca3af' : '#6b7280', marginTop: 4 }}>
                Candidatures
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#10b981' }}>2</Text>
              <Text style={{ fontSize: 11, color: isDark ? '#9ca3af' : '#6b7280', marginTop: 4 }}>
                Acceptées
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#f59e0b' }}>6</Text>
              <Text style={{ fontSize: 11, color: isDark ? '#9ca3af' : '#6b7280', marginTop: 4 }}>
                En attente
              </Text>
            </View>
          </View>
        </View>

        {/* Informations personnelles */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: '700',
            color: isDark ? '#fff' : '#000',
            marginBottom: 12,
          }}
        >
          Informations personnelles
        </Text>

        <View
          style={{
            backgroundColor: isDark ? '#262626' : '#fff',
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
            gap: 12,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              paddingBottom: 12,
              borderBottomWidth: 1,
              borderBottomColor: isDark ? '#404040' : '#e5e7eb',
            }}
          >
            <Mail size={20} color="#2563EB" />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, color: isDark ? '#9ca3af' : '#6b7280', marginBottom: 2 }}>
                Email
              </Text>
              <Text style={{ fontSize: 14, color: isDark ? '#fff' : '#000', fontWeight: '500' }}>
                marie.dubois@example.com
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              paddingBottom: 12,
              borderBottomWidth: 1,
              borderBottomColor: isDark ? '#404040' : '#e5e7eb',
            }}
          >
            <Phone size={20} color="#2563EB" />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, color: isDark ? '#9ca3af' : '#6b7280', marginBottom: 2 }}>
                Téléphone
              </Text>
              <Text style={{ fontSize: 14, color: isDark ? '#fff' : '#000', fontWeight: '500' }}>
                +33 6 12 34 56 78
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <MapPin size={20} color="#2563EB" />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, color: isDark ? '#9ca3af' : '#6b7280', marginBottom: 2 }}>
                Localisation
              </Text>
              <Text style={{ fontSize: 14, color: isDark ? '#fff' : '#000', fontWeight: '500' }}>
                75001 Paris, France
              </Text>
            </View>
          </View>
        </View>

        {/* Bio */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: '700',
            color: isDark ? '#fff' : '#000',
            marginBottom: 12,
          }}
        >
          À propos
        </Text>

        <View
          style={{
            backgroundColor: isDark ? '#262626' : '#fff',
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: isDark ? '#404040' : '#e5e7eb',
          }}
        >
          <Text
            style={{
              fontSize: 13,
              color: isDark ? '#d1d5db' : '#4b5563',
              lineHeight: 20,
            }}
          >
            Passionnée par le développement mobile et l&apos;expérience utilisateur. À la recherche d&apos;une
            opportunité de stage pour appliquer mes connaissances et développer mes compétences dans
            un environnement dynamique.
          </Text>
        </View>

        {/* Compétences */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: '700',
            color: isDark ? '#fff' : '#000',
            marginBottom: 12,
          }}
        >
          Compétences ({competences.length})
        </Text>

        <View
          style={{
            backgroundColor: isDark ? '#262626' : '#fff',
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: isDark ? '#404040' : '#e5e7eb',
          }}
        >
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {competences.map((skill, idx) => (
              <View
                key={idx}
                style={{
                  backgroundColor: '#dbeafe',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 20,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#1e40af' }}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Formations */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: '700',
            color: isDark ? '#fff' : '#000',
            marginBottom: 12,
          }}
        >
          Formations
        </Text>

        {formations.map((formation) => (
          <View
            key={formation.id}
            style={{
              backgroundColor: isDark ? '#262626' : '#fff',
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
              borderLeftWidth: 4,
              borderLeftColor: '#3B82F6',
              borderWidth: 1,
              borderColor: isDark ? '#404040' : '#e5e7eb',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 8 }}>
              <BookOpen size={20} color="#3B82F6" />
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '700',
                    color: isDark ? '#fff' : '#000',
                  }}
                >
                  {formation.title}
                </Text>
                <Text style={{ fontSize: 13, color: '#3B82F6', fontWeight: '600', marginTop: 2 }}>
                  {formation.school}
                </Text>
              </View>
            </View>
            <Text style={{ fontSize: 11, color: isDark ? '#9ca3af' : '#6b7280', marginBottom: 4 }}>
              {formation.year}
            </Text>
            <Text style={{ fontSize: 12, color: isDark ? '#d1d5db' : '#4b5563' }}>
              {formation.description}
            </Text>
          </View>
        ))}

        {/* Expériences */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: '700',
            color: isDark ? '#fff' : '#000',
            marginBottom: 12,
            marginTop: 12,
          }}
        >
          Expériences
        </Text>

        {experiences.map((exp) => (
          <View
            key={exp.id}
            style={{
              backgroundColor: isDark ? '#262626' : '#fff',
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
              borderLeftWidth: 4,
              borderLeftColor: '#EC4899',
              borderWidth: 1,
              borderColor: isDark ? '#404040' : '#e5e7eb',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 8 }}>
              <Briefcase size={20} color="#EC4899" />
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '700',
                    color: isDark ? '#fff' : '#000',
                  }}
                >
                  {exp.title}
                </Text>
                <Text style={{ fontSize: 13, color: '#EC4899', fontWeight: '600', marginTop: 2 }}>
                  {exp.company}
                </Text>
              </View>
            </View>
            <Text style={{ fontSize: 11, color: isDark ? '#9ca3af' : '#6b7280', marginBottom: 4 }}>
              {exp.duration}
            </Text>
            <Text style={{ fontSize: 12, color: isDark ? '#d1d5db' : '#4b5563' }}>
              {exp.description}
            </Text>
          </View>
        ))}

        {/* Action Buttons */}
        <TouchableOpacity
          onPress={() => Alert.alert('Modifier profil', 'Page de modification en cours de développement')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#2563EB',
            paddingVertical: 12,
            borderRadius: 8,
            marginBottom: 12,
            gap: 8,
          }}
        >
          <Edit2 size={18} color="white" />
          <Text style={{ color: 'white', fontWeight: '600', fontSize: 14 }}>Modifier mon profil</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => Alert.alert('Déconnexion', 'Vous avez été déconnecté')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: isDark ? '#404040' : '#e5e7eb',
            paddingVertical: 12,
            borderRadius: 8,
            gap: 8,
          }}
        >
          <LogOut size={18} color={isDark ? '#fff' : '#000'} />
          <Text style={{ color: isDark ? '#fff' : '#000', fontWeight: '600', fontSize: 14 }}>
            Se déconnecter
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </ThemedView>
  );
}

export default ProfileScreen;
