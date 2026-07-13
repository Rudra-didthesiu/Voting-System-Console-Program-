// Represents a candidate in the voting system.
// Stores candidate details and handles vote increment.
export class Candidate {
    public id: number;
    public name: string;
    public votes: number;
    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
        this.votes = 0;
    }
    incrementVote(): void {
    this.votes++;
}

}