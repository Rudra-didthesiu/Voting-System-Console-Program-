// Entry point of the app.
// Creates the voting system, accepts user input using readline,
// processes the vote, and displays the results.
import {VotingSystem} from "./VotingSystem.js";
import * as readline from "node:readline";

const votingSystem = new VotingSystem();
votingSystem.showCandidates();
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

//written with ai help
rl.question("Enter your voter ID: ", (id) => {
    rl.question("Enter your name: ", (name) => {
        rl.question("Vote for the country that will win the FIFA WC 2026 : ", (candidateId) => {
            votingSystem.castVote(parseInt(id), name, parseInt(candidateId));
            rl.close();
            votingSystem.showResults();
            rl.close();
        });
          });
            });
    

