# Organisation de l'équipe

Le projet a été réalisé en équipe de 10 personnes : 

- Carolina HENAO URIBE
- Meme HOUEIBIB
- Marwane ZAIM SASSI
- Mouad KARROUM
- Roa CHAIR
- Saad EL MATBAI
- Ismail BRAHIMI
- Fatima-Zohra BAKALI
- Enzo SEGHI
- Vladimir KREMNEV

Pour ce projet, nous avons décidé de ne pas diviser les tâches de manière stricte, étant donné qu'il s'agissait d'un petit projet. Chaque membre de l'équipe a apporté ses connaissances et son expertise pour contribuer aux différents détails du projet.

Cependant, parmi les tâches les plus importantes, nous avons identifié trois grandes catégories :

   
**Développement du smart contract et le coeur du système :** 
    
    Écriture du smart contract en Solidity et des scripts pour le déploiement et l'interaction.

        Saad EL MATBAI
        Marwane ZAIM SASSI
        Carolina HENAO URIBE


**Partie graphique :**

    Création de l'interface utilisateur pour interagir avec le système de vote.

        Mouad KARROUM
        Ismail BRAHIMI

**Debugging et tests :** 

    Validation du fonctionnement du système, correction des bugs et simulation des utilisateurs.
    
        Roa CHAIR
        Fatima-Zohra BAKALI
        Meme HOUEIBIB
        Enzo SEGHI
        Vladimir KREMNEV

        ## Démarrage du projet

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


