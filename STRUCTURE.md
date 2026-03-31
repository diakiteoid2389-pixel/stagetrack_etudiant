# 📱 StageLink - Structure des Écrans

## 🎯 Après Connexion (Home)

La structure utilise **React Navigation Bottom Tab Navigator** avec 4 onglets principaux :

### Onglets de Navigation

#### 1. **Accueil** 🏠 (`/app/home/accueil.tsx`)
- Affiche les **publications récentes de stages** par les entreprises
- Liste des offres avec:
  - Titre du stage
  - Nom de l'entreprise
  - Localisation
  - Durée du stage
  - Niveau requis (Junior/Confirmé)
- **Données d'exemple** : 3 offres intégrées

#### 2. **Entreprises** 🏢 (`/app/home/entreprises.tsx`)
- Liste des **entreprises partenaires**
- Chaque carte affiche:
  - Nom de l'entreprise
  - Secteur d'activité
  - Localisation (avec icône 📍)
  - Nombre d'employés (avec icône 👥)
  - Site web (avec icône 🌐)
  - Bouton "Voir les offres"
- **Design interactif** avec TouchableOpacity

#### 3. **Postuler** 📤 (`/app/home/postuler.tsx`)
- **Mes candidatures** - suivi des candidatures
- Affiche:
  - Titre du stage
  - Entreprise
  - Date de candidature
  - Statut (Acceptée ✅ / En attente ⏳ / Rejetée ❌)
- Bouton "Nouvelle candidature"
- Section conseil avec tips

#### 4. **Profil** 👤 (`/app/home/profile.tsx`)
- Affichage des informations personnelles:
  - Avatar (initial "U")
  - Nom utilisateur
  - Email
  - Téléphone
  - Localisation
- Boutons d'action:
  - "Modifier mon profil"
  - "Se déconnecter"

### 📍 Header Global
- **Logo "StageLink"** à gauche (en bleu #2563EB)
- **Avatar utilisateur** à droite (cliquable)
- Barre de séparation subtile

## 🎨 Design & Couleurs

### Palette Principale
- **Bleu Principal**: `#2563EB`
- **Bleu Foncé**: `#1E40AF`
- **Succès**: `#10b981`
- **Avertissement**: `#f59e0b`
- **Danger**: `#ef4444`

### Thèmes
- **Mode Clair**: Fond blanc, texte noir
- **Mode Sombre**: Fond gris foncé (#1a1a1a), cartes (#262626)

### Icônes
- Utilise **Lucide React Native**
- Icônes disponibles pour chaque onglet:
  - Home, Building2, Briefcase, User, Send, Edit2, etc.

## 📂 Structure des Fichiers

```
app/
  home/
    _layout.tsx          # Bottom Tab Navigator
    accueil.tsx          # Écran Accueil
    entreprises.tsx      # Écran Entreprises
    postuler.tsx         # Écran Postuler
    profile.tsx          # Écran Profil

components/
  header.tsx             # Header global avec logo et avatar
  themed-view.tsx        # Composant View avec thème

constants/
  colors.ts              # Palette de couleurs centralisée
  theme.ts               # Configuration du thème
```

## 🚀 Navigation

### Flux de Connexion
```
Login → /auth/login → Success → Navigate to /home
```

### Navigation Intra-Home
Les 4 onglets sont accessibles via la **Bottom Tab Bar**

### Redirection Profil
Avatar dans le header → Navigue vers **Profil** de l'onglet

## ⚙️ Configuration Actuelle

- **Package.json** : React Navigation, Expo Router, Lucide React Native inclus
- **ThemeProvider** : Gère les modes clair/sombre globalement
- **Expo Router** : Navigation par fichiers

## 💡 Prochaines Étapes (À Implémenter)

1. Connecter les écrans à une **API réelle**
2. Ajouter des **détails des offres** dans une page dédiée
3. Implémenter la **page de candidature**
4. Ajouter la **gestion des états de profil**
5. Intégrer **Authentification** (JWT, etc.)
6. Ajouter des **animations** avec React Native Reanimated
7. **Tests unitaires** et intégration

## 📚 Ressources

- [React Navigation Bottom Tab Navigator](https://reactnavigation.org/docs/bottom-tab-navigator/)
- [Lucide React Native](https://github.com/lucide-icons/lucide)
- [Expo Router Documentation](https://docs.expo.dev/routing/introduction/)
