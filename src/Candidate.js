export class Candidate {
    id;
    name;
    votes;
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.votes = 0;
    }
    incrementVote() {
        this.votes++;
    }
}
//# sourceMappingURL=Candidate.js.map