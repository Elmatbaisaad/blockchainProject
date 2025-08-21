import hre from "hardhat";

async function main() {
  console.log("Déploiement du contrat de vote...");

  const Vote = await hre.ethers.getContractFactory("Vote");
  const vote = await Vote.deploy();

  await vote.waitForDeployment();

  console.log("Contrat déployé à l'adresse:", await vote.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });