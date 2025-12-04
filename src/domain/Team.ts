import { Player } from "./Player";

export class Team {
  constructor(
    public readonly name: string,
    public readonly colors: string[],
    public readonly anthemSnippet: string,
    public readonly players: Player[] = []
  ) {}

  addPlayer(player: Player): void {
    this.players.push(player);
  }
}
