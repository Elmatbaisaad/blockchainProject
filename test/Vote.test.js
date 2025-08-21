import { expect } from "chai";
import { ethers } from "hardhat";

describe("Contrat de Vote", function () {
  let vote;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    const Vote = await ethers.getContractFactory("Vote");
    vote = await Vote.deploy();
    await vote.waitForDeployment();
  });

  it("Devrait avoir 3 candidats au départ", async function () {
    expect(await vote.nombreCandidats()).to.equal(3);
  });

  it("Devrait permettre de voter", async function () {
    await vote.connect(addr1).voter(1);
    const candidat = await vote.candidats(1);
    expect(candidat.nombreVotes).to.equal(1);
  });

  it("Ne devrait pas permettre de voter deux fois", async function () {
    await vote.connect(addr1).voter(1);
    await expect(vote.connect(addr1).voter(2)).to.be.revertedWith("Deja vote");
  });
});