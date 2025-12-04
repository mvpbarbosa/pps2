import { Team } from "../../domain/Team";
import { Player } from "../../domain/Player";
import { TacticalStrategy } from "../strategy/TacticalStrategy";

export interface MatchPlan {
  team: Team;
  opponent: string;
  stadium: string;
  lineup: Player[];
  strategy: TacticalStrategy;
  motivationalSpeech: string;
  predictedGoals: number;
}

export class MatchPlanBuilder {
  private readonly plan: Partial<MatchPlan> = { lineup: [] };

  setTeam(team: Team): this {
    this.plan.team = team;
    return this;
  }

  setOpponent(opponent: string): this {
    this.plan.opponent = opponent;
    return this;
  }

  setStadium(stadium: string): this {
    this.plan.stadium = stadium;
    return this;
  }

  setStrategy(strategy: TacticalStrategy): this {
    this.plan.strategy = strategy;
    return this;
  }

  setMotivationalSpeech(text: string): this {
    this.plan.motivationalSpeech = text;
    return this;
  }

  setPredictedGoals(goals: number): this {
    this.plan.predictedGoals = goals;
    return this;
  }

  addPlayer(player: Player): this {
    this.plan.lineup?.push(player);
    return this;
  }

  build(): MatchPlan {
    const {
      team,
      opponent,
      stadium,
      lineup,
      strategy,
      motivationalSpeech,
      predictedGoals,
    } = this.plan;
    if (
      !team ||
      !opponent ||
      !stadium ||
      !lineup?.length ||
      !strategy ||
      !motivationalSpeech ||
      predictedGoals === undefined
    ) {
      throw new Error(
        "MatchPlan incompleto. Verifique os campos obrigatórios."
      );
    }

    return {
      team,
      opponent,
      stadium,
      lineup,
      strategy,
      motivationalSpeech,
      predictedGoals,
    };
  }
}
