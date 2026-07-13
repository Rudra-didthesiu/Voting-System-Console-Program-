import { VotingSystem } from "./VotingSystem.js";
import * as readline from "node:readline";
const votingSystem = new VotingSystem();
votingSystem.showCandidates();
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
//Ai written
rl.question("Enter your voter ID: ", (id) => {
    rl.question("Enter your name: ", (name) => {
        rl.question("Enter the candidate ID you want to vote : ", (candidateId) => {
            votingSystem.castVote(parseInt(id), name, parseInt(candidateId));
            rl.close();
            votingSystem.showResults();
            rl.close();
        });
    });
});
//# sourceMappingURL=main.js.map