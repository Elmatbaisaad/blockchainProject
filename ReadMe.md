# Système de Vote Décentralisé 🗳️

[![Ethereum](https://img.shields.io/badge/Ethereum-3C3C3D?style=for-the-badge&logo=ethereum&logoColor=white)](https://ethereum.org/)
[![Solidity](https://img.shields.io/badge/Solidity-363636?style=for-the-badge&logo=solidity&logoColor=white)](https://soliditylang.org/)
[![MetaMask](https://img.shields.io/badge/MetaMask-E2761B?style=for-the-badge&logo=metamask&logoColor=white)](https://metamask.io/)

## 👥 Équipe de Développement

Le projet a été réalisé en équipe de **10 développeurs** passionnés par la blockchain et les technologies décentralisées.

### 🔧 Smart Contract & Backend
**Développement du cœur du système**
- Carolina HENAO URIBE
- Saad EL MATBAI
- Marwane ZAIM SASSI

*Responsables de l'écriture du smart contract en Solidity, des scripts de déploiement et de l'architecture backend.*

### 🎨 Interface Utilisateur
**Création de l'expérience utilisateur**
- Mouad KARROUM
- Ismail BRAHIMI

*Développement de l'interface web intuitive pour interagir avec le système de vote.*

### 🧪 Tests & Quality Assurance
**Validation et optimisation du système**
- Roa CHAIR
- Fatima-Zohra BAKALI
- Meme HOUEIBIB
- Enzo SEGHI
- Vladimir KREMNEV

*Tests exhaustifs, debugging, simulation d'utilisateurs et assurance qualité.*

### 🤝 Approche Collaborative

Ce projet a été développé selon une **approche collaborative**. Bien que des responsabilités principales aient été attribuées, chaque membre a contribué à tous les aspects du projet, partageant ses connaissances et son expertise.

---

## 📋 Description

Un système de vote décentralisé construit sur la blockchain Ethereum, garantissant la transparence, la sécurité et l'immutabilité du processus électoral.

## ✨ Fonctionnalités

- 🔐 **Vote sécurisé** via smart contracts Ethereum
- 👤 **Un compte MetaMask = Un électeur**
- 🚫 **Vote unique** par adresse
- 📊 **Résultats transparents** et vérifiables
- ⏰ **Contrôle administrateur** pour ouvrir/fermer les votes

## 🔧 Fonctionnement du Système

### 🏛️ Principe de Base

Notre système utilise la blockchain Ethereum et MetaMask pour garantir un processus électoral décentralisé et sécurisé.

### 👥 Gestion des Électeurs

#### Un compte MetaMask = Un électeur

Chaque compte MetaMask représente un électeur unique :
- ✅ Unicité garantie par l'adresse blockchain
- 📈 Traçabilité complète des transactions  
- 🔒 Sécurité cryptographique native

#### Processus de Vote

1. **Compte requis** : Chaque électeur doit posséder un compte MetaMask distinct
2. **Vote unique** : Chaque compte ne peut voter qu'une seule fois

### 🏆 Liste des Candidats

- 📌 **Liste statique** définie lors du déploiement
- 🚫 **Impossible à modifier** après déploiement
- ✅ **Intégrité garantie** du processus électoral


### ⚖️ Règles de Vote

#### 🎯 Unicité du Vote
- **Une chance unique** par adresse MetaMask
- **Immutable** : Impossible de modifier après soumission

#### ⏱️ Période de Vote  
- **Ouverture** : Contrôlée par l'administrateur
- **Fermeture définitive** : Plus aucun vote possible après fermeture
- **Permanence** : Tous les votes stockés sur la blockchain

#### 🔄 Processus Étape par Étape

1. 🔗 **Connexion** MetaMask
2. 🎯 **Sélection** du candidat
3. ✅ **Confirmation** de la transaction
4. ⛓️ **Enregistrement** sur la blockchain
5. 🚫 **Exclusion** définitive du vote


#### ✅ Démarrage du projet

        Pour démarrer le projet, suivez les étapes ci-dessous :

        1. Installez les dépendances nécessaires :
            ```bash
            npm install

            ```
            2. Compilez le smart contract :
                ```bash
                npx hardhat compile
                ```

            3. Lancez un nœud local Hardhat :
                ```bash
                npx hardhat node
                ```

            4. Dans un autre terminal, déployez le smart contract sur le réseau local :
                ```bash
                npx hardhat run scripts/deploy.js --network localhost
                ```

            5. Lancez le serveur pour l'interface utilisateur :
                ```bash
                npx http-server frontend -p 8000
                ```


## 📖 Utilisation

### Pour les Électeurs

1. **Installer MetaMask** et créer un compte
2. **Se connecter** à l'application
3. **Sélectionner** votre candidat
4. **Confirmer** la transaction

---
