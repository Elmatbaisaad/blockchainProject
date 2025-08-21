// Configuration
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; 
const CONTRACT_ABI = [
    {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "electeur",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "candidatId",
                "type": "uint256"
            }
        ],
        "name": "NouveauVote",
        "type": "event"
    },
    {
        "inputs": [{"internalType": "string","name": "_nom","type": "string"}],
        "name": "ajouterCandidat",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [{"internalType": "address","name": "","type": "address"}],
        "name": "aVote",
        "outputs": [{"internalType": "bool","name": "","type": "bool"}],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{"internalType": "uint256","name": "","type": "uint256"}],
        "name": "candidats",
        "outputs": [
            {"internalType": "uint256","name": "id","type": "uint256"},
            {"internalType": "string","name": "nom","type": "string"},
            {"internalType": "uint256","name": "nombreVotes","type": "uint256"}
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "fermerVote",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "nombreCandidats",
        "outputs": [{"internalType": "uint256","name": "","type": "uint256"}],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "obtenirResultats",
        "outputs": [
            {"internalType": "string[]","name": "noms","type": "string[]"},
            {"internalType": "uint256[]","name": "votes","type": "uint256[]"}
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "organisateur",
        "outputs": [{"internalType": "address","name": "","type": "address"}],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "voteActif",
        "outputs": [{"internalType": "bool","name": "","type": "bool"}],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{"internalType": "uint256","name": "_candidatId","type": "uint256"}],
        "name": "voter",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];

// Variables globales
let provider;
let signer;
let contract;
let currentAccount;

// Éléments DOM
const connectBtn = document.getElementById('connectBtn');
const statusEl = document.getElementById('status');
const accountEl = document.getElementById('account');
const voteSectionEl = document.getElementById('voteSection');
const candidatsListEl = document.getElementById('candidatsList');
const resultsEl = document.getElementById('results');
const adminSectionEl = document.getElementById('adminSection');
const closeVoteBtnEl = document.getElementById('closeVoteBtn');
const refreshResultsBtn = document.getElementById('refreshResults');

// Connexion MetaMask

async function connectWallet() {
    if (typeof window.ethereum !== 'undefined') {
        try {
            try {
                await window.ethereum.request({
                    method: 'wallet_switchEthereumChain',
                    params: [{ chainId: '0x539' }], // 1337 en hexadécimal
                });
            } catch (switchError) {
                // Si le réseau n'existe pas, l'ajouter
                if (switchError.code === 4902) {
                    await window.ethereum.request({
                        method: 'wallet_addEthereumChain',
                        params: [{
                            chainId: '0x539',
                            chainName: 'Hardhat Local',
                            rpcUrls: ['http://127.0.0.1:8545'],
                            nativeCurrency: {
                                name: 'ETH',
                                symbol: 'ETH',
                                decimals: 18
                            }
                        }]
                    });
                }
            }
            // Demander l'accès au compte
            const accounts = await window.ethereum.request({ 
                method: 'eth_requestAccounts' 
            });
            currentAccount = accounts[0];
            
            // Configurer le provider et le signer
            provider = new ethers.providers.Web3Provider(window.ethereum);
            signer = provider.getSigner();
            
            // Créer l'instance du contrat
            contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
            console.log("Contract address:", CONTRACT_ADDRESS);
console.log("Contract object:", contract);
console.log("Current network:", await provider.getNetwork());
            // Mettre à jour l'interface
            statusEl.textContent = 'Connecté';
            statusEl.style.color = '#48bb78';
            accountEl.textContent = currentAccount.slice(0, 6) + '...' + currentAccount.slice(-4);
            connectBtn.textContent = 'Connecté ✓';
            connectBtn.disabled = true;
            
            // Afficher la section de vote
            voteSectionEl.style.display = 'block';
            
            // Vérifier si c'est l'organisateur
            await checkIfOrganizer();
            
            // Charger les candidats et résultats
            await loadCandidates();
            await loadResults();
            
        } catch (error) {
            console.error('Erreur de connexion:', error);
            alert('Erreur de connexion à MetaMask');
        }
    } else {
        alert('Veuillez installer MetaMask!');
    }
}

// Vérifier si l'utilisateur est l'organisateur
async function checkIfOrganizer() {
    try {
        const organizer = await contract.organisateur();
        if (organizer.toLowerCase() === currentAccount.toLowerCase()) {
            adminSectionEl.style.display = 'block';
        }
    } catch (error) {
        console.error('Erreur:', error);
    }
}

// Charger les candidats
async function loadCandidates() {
    try {
        candidatsListEl.innerHTML = '<div class="loading"></div>';
        
        const nombreCandidats = await contract.nombreCandidats();
        const hasVoted = await contract.aVote(currentAccount);
        const voteActive = await contract.voteActif();
        
        candidatsListEl.innerHTML = '';
        
        for (let i = 1; i <= nombreCandidats; i++) {
            const candidat = await contract.candidats(i);
            
            const candidatCard = document.createElement('div');
            candidatCard.className = 'candidat-card';
            candidatCard.innerHTML = `
                <div class="candidat-info">
                    <h3>${candidat.nom}</h3>
                    <p>Candidat #${candidat.id}</p>
                </div>
                <button 
                    class="vote-btn" 
                    onclick="voterPour(${candidat.id})"
                    ${hasVoted || !voteActive ? 'disabled' : ''}
                >
                    ${hasVoted ? 'Déjà voté' : (voteActive ? 'Voter' : 'Vote fermé')}
                </button>
            `;
            
            candidatsListEl.appendChild(candidatCard);
        }
    } catch (error) {
        console.error('Erreur de chargement:', error);
        candidatsListEl.innerHTML = '<p>Erreur de chargement des candidats</p>';
    }
}

// Voter pour un candidat
async function voterPour(candidatId) {
    try {
        const btn = event.target;
        btn.disabled = true;
        btn.innerHTML = '<span class="loading"></span>';
        
        const tx = await contract.voter(candidatId);
        await tx.wait();
        
        alert('Vote enregistré avec succès!');
        await loadCandidates();
        await loadResults();
        
    } catch (error) {
        console.error('Erreur de vote:', error);
        alert('Erreur lors du vote: ' + error.message);
        btn.disabled = false;
        btn.textContent = 'Voter';
    }
}

// Charger les résultats
async function loadResults() {
    try {
        resultsEl.innerHTML = '<div class="loading"></div>';
        
        const [noms, votes] = await contract.obtenirResultats();
        
        resultsEl.innerHTML = '';
        
        // Créer un tableau avec les résultats triés
        const resultats = [];
        for (let i = 0; i < noms.length; i++) {
            resultats.push({ nom: noms[i], votes: votes[i].toNumber() });
        }
        
        // Trier par nombre de votes décroissant
        resultats.sort((a, b) => b.votes - a.votes);
        
        // Afficher les résultats
        resultats.forEach((resultat, index) => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            resultItem.innerHTML = `
                <strong>${index + 1}. ${resultat.nom}</strong>
                <span class="votes-count">${resultat.votes} vote${resultat.votes > 1 ? 's' : ''}</span>
            `;
            resultsEl.appendChild(resultItem);
        });
        
    } catch (error) {
        console.error('Erreur de chargement des résultats:', error);
        resultsEl.innerHTML = '<p>Erreur de chargement des résultats</p>';
    }
}

// Fermer le vote
async function fermerVote() {
    try {
        if (confirm('Êtes-vous sûr de vouloir fermer le vote ?')) {
            closeVoteBtnEl.disabled = true;
            closeVoteBtnEl.innerHTML = '<span class="loading"></span>';
            
            const tx = await contract.fermerVote();
            await tx.wait();
            
            alert('Vote fermé avec succès!');
            closeVoteBtnEl.textContent = 'Vote fermé';
            await loadCandidates();
        }
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la fermeture du vote');
        closeVoteBtnEl.disabled = false;
        closeVoteBtnEl.textContent = 'Fermer le vote';
    }
}

// Event listeners
connectBtn.addEventListener('click', connectWallet);
closeVoteBtnEl.addEventListener('click', fermerVote);
refreshResultsBtn.addEventListener('click', loadResults);

// Vérifier si MetaMask est installé au chargement
window.addEventListener('load', () => {
    if (typeof window.ethereum !== 'undefined') {
        console.log('MetaMask détecté!');
    } else {
        statusEl.textContent = 'MetaMask non détecté';
        statusEl.style.color = '#f56565';
        connectBtn.textContent = 'Installer MetaMask';
        connectBtn.addEventListener('click', () => {
            window.open('https://metamask.io/download/', '_blank');
        });
    }
});