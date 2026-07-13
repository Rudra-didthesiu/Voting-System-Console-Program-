// Represents a voter in the voting system.
// Stores voter details and tracks voting status.
export class Voter{
    public id: number;
    public name: string;
    public hasVoted: boolean;
    constructor(id:number, name:string){
        this.id=id;
        this.name=name;
        this.hasVoted=false;
    }

}