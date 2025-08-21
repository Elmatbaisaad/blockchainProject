// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Vote {
    struct Candidat {
        uint id;
        string nom;
        uint nombreVotes;
    }

    mapping(address => bool) public aVote;
    mapping(uint => Candidat) public candidats;
    uint public nombreCandidats;
    address public organisateur;
    bool public voteActif;

    event NouveauVote(address indexed electeur, uint candidatId);
    event VoteFerme();

    constructor() {
        organisateur = msg.sender;
        voteActif = true;
        
        ajouterCandidat("Alice Dupont");
        ajouterCandidat("Bob Martin");
        ajouterCandidat("Charlie Durand");
    }

    function ajouterCandidat(string memory _nom) public {
        require(msg.sender == organisateur, "Seul l'organisateur peut ajouter");
        require(voteActif, "Vote termine");
        
        nombreCandidats++;
        candidats[nombreCandidats] = Candidat(nombreCandidats, _nom, 0);
    }

    function voter(uint _candidatId) public {
        require(voteActif, "Vote termine");
        require(!aVote[msg.sender], "Deja vote");
        require(_candidatId > 0 && _candidatId <= nombreCandidats, "Candidat invalide");

        aVote[msg.sender] = true;
        candidats[_candidatId].nombreVotes++;

        emit NouveauVote(msg.sender, _candidatId);
    }

    function fermerVote() public {
        require(msg.sender == organisateur, "Non autorise");
        voteActif = false;
        emit VoteFerme();
    }

    function obtenirResultats() public view returns (string[] memory noms, uint[] memory votes) {
        noms = new string[](nombreCandidats);
        votes = new uint[](nombreCandidats);
        
        for (uint i = 1; i <= nombreCandidats; i++) {
            noms[i-1] = candidats[i].nom;
            votes[i-1] = candidats[i].nombreVotes;
        }
        
        return (noms, votes);
    }
}