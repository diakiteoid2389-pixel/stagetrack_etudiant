import { SearchBar } from '@/components/search-bar';
import { StageCard } from '@/components/stage-card';
import { ThemedView } from '@/components/themed-view';
import { UserCard } from '@/components/user-card';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Send, X } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, FlatList, Modal, Text, TextInput, TouchableOpacity, View } from 'react-native';

function AccueilScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [searchText, setSearchText] = useState('');
  const [likedStages, setLikedStages] = useState<string[]>([]);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [stageLikes, setStageLikes] = useState<Record<string, number>>({
    '1': 145,
    '2': 89,
    '3': 234,
    '4': 167,
    '5': 92,
  });

  // Données d'exemple pour les stages publiés
  const stages = [
    {
      id: '1',
      companyName: 'Tech Solutions',
      title: 'Développeur React Native',
      description:
        'Rejoignez notre équipe React Native pour développer une application mobile innovante. Vous travaillerez sur l\'architecture, la performance et l\'expérience utilisateur. Nous cherchons un développeur passionné par les technologies mobiles.',
      location: 'Paris',
      type: 'Stage / 3 mois',
      publishedDate: 'Il y a 2 heures',
      comments: 12,
      isLiked: false,
    },
    {
      id: '2',
      companyName: 'Digital Agency',
      title: 'Développeur Full Stack',
      description:
        'Opportunité de stage pour rejoindre nos projets clients. Vous serez impliqué dans le développement frontend et backend. Connaissance de React, Node.js et bases de données requises. Environnement startup dynamique.',
      location: 'Lyon',
      type: 'Stage / 6 mois',
      publishedDate: 'Il y a 5 heures',
      comments: 8,
      isLiked: false,
    },
    {
      id: '3',
      companyName: 'Creative Studio',
      title: 'Designer UX/UI',
      description:
        'Nous recherchons un designer talentueux pour améliorer l\'expérience utilisateur de nos produits. Vous travaillerez sur des prototypes, des wireframes et des designs haute fidélité. Familiarité avec Figma et Adobe XD.',
      location: 'Marseille',
      type: 'Alternance / 12 mois',
      publishedDate: 'Il y a 1 jour',
      comments: 24,
      isLiked: false,
    },
    {
      id: '4',
      companyName: 'Data Insights Inc',
      title: 'Data Engineer',
      description:
        'Développez votre expertise en ingénierie des données. Vous construirez des pipelines ETL robustes, optimiserez les requêtes SQL et travaillerez avec Apache Spark. Une excellente opportunité pour apprendre les dernières technologies big data.',
      location: 'Paris',
      type: 'Stage / 4 mois',
      publishedDate: 'Il y a 1 jour',
      comments: 15,
      isLiked: false,
    },
    {
      id: '5',
      companyName: 'FinTech Solutions',
      title: 'Développeur Python Backend',
      description:
        'Rejoignez notre équipe backend pour développer des services web scalables. Stack: Python, Django, PostgreSQL. Vous participerez à toutes les étapes du développement, du design à la mise en production. CDI possible à l\'issue du stage.',
      location: 'Toulouse',
      type: 'Stage / 5 mois',
      publishedDate: 'Il y a 2 jours',
      comments: 9,
      isLiked: false,
    },
  ];

  const handleLike = (stageId: string) => {
    if (likedStages.includes(stageId)) {
      setLikedStages(likedStages.filter((id) => id !== stageId));
      setStageLikes({
        ...stageLikes,
        [stageId]: (stageLikes[stageId] || 0) - 1,
      });
    } else {
      setLikedStages([...likedStages, stageId]);
      setStageLikes({
        ...stageLikes,
        [stageId]: (stageLikes[stageId] || 0) + 1,
      });
    }
  };

  const handleComment = (stageId: string) => {
    setShowCommentModal(true);
  };

  const handleApply = (stageId: string) => {
    setShowApplyModal(true);
  };

  const handleSubmitComment = () => {
    if (commentText.trim()) {
      Alert.alert('Succès', 'Votre commentaire a été publié !');
      setCommentText('');
      setShowCommentModal(false);
    }
  };

  const handleSubmitApplication = () => {
    Alert.alert('Candidature envoyée', 'Votre candidature a été envoyée avec succès !');
    setShowApplyModal(false);
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <FlatList
        data={stages.filter(
          (stage) =>
            stage.title.toLowerCase().includes(searchText.toLowerCase()) ||
            stage.companyName.toLowerCase().includes(searchText.toLowerCase())
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          padding: 16,
          backgroundColor: isDark ? '#1a1a1a' : '#f9fafb',
          paddingBottom: 100,
        }}
        scrollEnabled={true}
        ListHeaderComponent={() => (
          <View style={{ marginBottom: 16 }}>
            {/* Search Bar */}
            <SearchBar
              placeholder="Rechercher un stage, une entreprise..."
              value={searchText}
              onChangeText={setSearchText}
              onFilterPress={() => Alert.alert('Filtres', 'La page de filtres sera implémentée prochainement')}
            />

            {/* User Card */}
            <UserCard
              name="Marie Dubois"
              firstName="Marie"
              email="marie.dubois@example.com"
              onViewProfile={() => Alert.alert('Profil', 'Accédez à votre profil complet depuis la barre de navigation')}
            />

            {/* Section Title */}
            <Text
              style={{
                fontSize: 18,
                fontWeight: '700',
                color: isDark ? '#fff' : '#000',
                marginBottom: 12,
              }}
            >
              Publications récentes
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <StageCard
            id={item.id}
            companyName={item.companyName}
            title={item.title}
            description={item.description}
            location={item.location}
            type={item.type}
            publishedDate={item.publishedDate}
            likes={stageLikes[item.id] || 0}
            comments={item.comments}
            isLiked={likedStages.includes(item.id)}
            onLike={() => handleLike(item.id)}
            onComment={() => handleComment(item.id)}
            onApply={() => handleApply(item.id)}
          />
        )}
      />

      {/* Apply Modal */}
      <Modal
        visible={showApplyModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowApplyModal(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'flex-end',
          }}
        >
          <View
            style={{
              backgroundColor: isDark ? '#262626' : '#fff',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: 20,
              maxHeight: '80%',
            }}
          >
            {/* Header */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: isDark ? '#fff' : '#000' }}>
                Lettre de candidature
              </Text>
              <TouchableOpacity onPress={() => setShowApplyModal(false)}>
                <X size={24} color={isDark ? '#fff' : '#000'} />
              </TouchableOpacity>
            </View>

            {/* Form */}
            <TextInput
              style={{
                backgroundColor: isDark ? '#404040' : '#f3f4f6',
                borderRadius: 8,
                padding: 12,
                color: isDark ? '#fff' : '#000',
                marginBottom: 16,
                minHeight: 200,
                textAlignVertical: 'top',
              }}
              placeholder="Présentez-vous et expliquez pourquoi vous êtes intéressé par cette offre..."
              placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
              multiline={true}
            />

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleSubmitApplication}
              style={{
                backgroundColor: '#2563EB',
                paddingVertical: 12,
                borderRadius: 8,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: 'white', fontWeight: '600', fontSize: 14 }}>
                Envoyer ma candidature
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Comment Modal */}
      <Modal
        visible={showCommentModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCommentModal(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'flex-end',
          }}
        >
          <View
            style={{
              backgroundColor: isDark ? '#262626' : '#fff',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: 20,
              maxHeight: '60%',
            }}
          >
            {/* Header */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: isDark ? '#fff' : '#000' }}>
                Ajouter un commentaire
              </Text>
              <TouchableOpacity onPress={() => setShowCommentModal(false)}>
                <X size={24} color={isDark ? '#fff' : '#000'} />
              </TouchableOpacity>
            </View>

            {/* Comment Input */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'flex-end',
                gap: 8,
                marginBottom: 16,
              }}
            >
              <TextInput
                style={{
                  flex: 1,
                  backgroundColor: isDark ? '#404040' : '#f3f4f6',
                  borderRadius: 20,
                  paddingHorizontal: 16,
                  paddingVertical: 10,
                  color: isDark ? '#fff' : '#000',
                }}
                placeholder="Votre commentaire..."
                placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
                value={commentText}
                onChangeText={setCommentText}
              />
              <TouchableOpacity
                onPress={handleSubmitComment}
                style={{
                  backgroundColor: '#2563EB',
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Send size={20} color="white" strokeWidth={1.5} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
}

export default AccueilScreen;
