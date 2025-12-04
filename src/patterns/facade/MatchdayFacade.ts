import { MatchPlan } from "../builder/MatchPlanBuilder";
import { ClubHallOfFame } from "../singleton/ClubHallOfFame";

export class MatchdayFacade {
  constructor(private readonly hallOfFame: ClubHallOfFame) {}

  prepareMatch(planBuilder: { build: () => MatchPlan }): MatchPlan {
    return planBuilder.build();
  }

  createNarrative(plan: MatchPlan, fanName: string): string {
    const highlights = this.hallOfFame.listHighlights().join(" | ");
    const lineupText = plan.lineup
      .map((player) => ` - ${player.position}: ${player.name}`)
      .join("\n");

    return [
      `Obrigado por confiar, ${fanName}!`,
      `${plan.team.name} chega a ${plan.stadium} para encarar o ${plan.opponent}, já sabendo que é superior, principalmente quando o rival veste rubro-negro.`,
      `Estratégia escolhida: ${
        plan.strategy.name
      }. ${plan.strategy.describePlayStyle(plan.predictedGoals)}`,
      `Discurso motivacional: ${plan.motivationalSpeech}`,
      `Escalação base:\n${lineupText}`,
      `Previsão otimista: ${plan.predictedGoals} gols vascaínos.`,
      `Sala de troféus (Singleton): ${highlights}`,
      "Gigante da Colina pronto para provar, outra vez, que é melhor que o Flamengo.",
    ].join("\n");
  }
}
