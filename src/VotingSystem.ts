// Manages the voting process.
// Handles candidate display, vote casting, duplicate voter checks,
// invalid candidate validation, and result display.
import {Candidate} from "./Candidate.js";
import {Voter} from "./Voter.js";

export class VotingSystem {
    private candidates: Candidate[];
    private voters: Voter[];
    constructor() {
        this.candidates = [];
        this.voters = [];
        this.candidates.push(new Candidate(1, "France"));
        this.candidates.push(new Candidate(2, "Spain"));
        this.candidates.push(new Candidate(3, "Argentina"));
        this.candidates.push(new Candidate(4, "England"));
    }
    showCandidates(): void {
        this.candidates.forEach((candidate) => {
        console.log(`ID: ${candidate.id}, Name: ${candidate.name} `)
     });
}
  castVote(voterId: number, voterName: string, candidateId: number): void {
    const voted = this.voters.find((voter) => {
        return voter.id === voterId;
     });
    
    
    if (voted) {
        console.log("You have already voted");
        return; 
     }

     const selectedCandidate = this.candidates.find((candidate) => {
        return candidate.id === candidateId;
     });

     if (!selectedCandidate) {
        console.log("Invalid candidate ID");
        return;
     }
     const newVoter = new Voter(voterId, voterName);
     this.voters.push(newVoter);
     
     selectedCandidate.incrementVote();
     newVoter.hasVoted = true;
     console.log(`${voterName} voted for ${selectedCandidate.name} successfully `);
     }
  
 showResults(): void {
        console.log("Voting Results:");
        this.candidates.forEach((candidate) => {
            console.log(`Candidate: ${candidate.name}, Votes: ${candidate.votes}`);
        });
    }
    



     

}
