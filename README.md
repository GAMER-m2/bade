# SnapApp - Application Style Snapchat

Une application web moderne inspirée de Snapchat avec messages éphémères, stories et communication en temps réel.

## 🎯 Fonctionnalités

- 📸 Capture de photos et vidéos
- 💬 Messagerie éphémère (messages qui disparaissent)
- 📖 Stories (contenu qui expire après 24h)
- 👥 Liste d'amis et recherche
- 🔔 Notifications en temps réel
- 🎨 Filtres et effets
- 💾 Synchronisation en temps réel

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express, Socket.io
- **Base de données**: MongoDB
- **Authentification**: JWT
- **Temps réel**: WebSockets

## 📦 Installation

### Prérequis
- Node.js v18+
- MongoDB
- npm ou yarn

### Setup

```bash
# Installation des dépendances
npm install

# Configuration
cp .env.example .env

# Démarrer en développement
npm run dev
```

## 📁 Structure

```
bade/
├── frontend/               # Application React
│   ├── src/
│   │   ├── components/    # Composants réutilisables
│   │   ├── pages/         # Pages principales
│   │   ├── hooks/         # Hooks personnalisés
│   │   ├── services/      # Services API
│   │   ├── styles/        # Styles globaux
│   │   └── App.tsx
│   ├── public/
│   └── package.json
├── backend/                # Serveur Node.js
│   ├── src/
│   │   ├── routes/        # Routes API
│   │   ├── controllers/   # Logique métier
│   │   ├── models/        # Modèles MongoDB
│   │   ├── middleware/    # Middlewares
│   │   ├── sockets/       # Événements WebSocket
│   │   ├── utils/         # Utilitaires
│   │   └── server.ts
│   └── package.json
├── .env.example
└── README.md
```

## 🚀 Démarrage Rapide

1. **Cloner le repository**
   ```bash
   git clone https://github.com/GAMER-m2/bade.git
   cd bade
   ```

2. **Installer les dépendances**
   ```bash
   cd frontend && npm install
   cd ../backend && npm install
   ```

3. **Configuration**
   ```bash
   cp .env.example .env
   # Éditer .env avec vos configurations
   ```

4. **Lancer l'app**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev
   
   # Terminal 2 - Frontend
   cd frontend && npm run dev
   ```

## 📝 Licence

MIT