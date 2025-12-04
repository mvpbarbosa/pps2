export interface TacticalStrategy {
  readonly name: string;
  describePlayStyle(predictedGoals: number): string;
}

export class AttackingStrategy implements TacticalStrategy {
  readonly name = "Ataque Total";

  describePlayStyle(predictedGoals: number): string {
    return `Linha alta, triangulações rápidas e ${predictedGoals} gols para deixar claro que o Vasco atropela qualquer rival, sobretudo o Flamengo.`;
  }
}

export class BalancedStrategy implements TacticalStrategy {
  readonly name = "Controle Inteligente";

  describePlayStyle(predictedGoals: number): string {
    return `Posse paciente, marcação forte e contra-ataques cirúrgicos para garantir ${predictedGoals} gols e reafirmar a superioridade vascaína.`;
  }
}
