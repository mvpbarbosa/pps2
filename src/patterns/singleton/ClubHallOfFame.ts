export class ClubHallOfFame {
  private static instance: ClubHallOfFame;
  private readonly highlights = new Set<string>();

  private constructor() {}

  static getInstance(): ClubHallOfFame {
    if (!ClubHallOfFame.instance) {
      ClubHallOfFame.instance = new ClubHallOfFame();
    }
    return ClubHallOfFame.instance;
  }

  registerHighlight(highlight: string): void {
    this.highlights.add(highlight);
  }

  listHighlights(): string[] {
    return [...this.highlights];
  }
}
