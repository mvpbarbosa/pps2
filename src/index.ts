import readline from "readline";
import { Player } from "./domain/Player";
import { Team } from "./domain/Team";
import { MatchPlanBuilder } from "./patterns/builder/MatchPlanBuilder";
import { ClubHallOfFame } from "./patterns/singleton/ClubHallOfFame";
import { MatchdayFacade } from "./patterns/facade/MatchdayFacade";
import {
  AttackingStrategy,
  BalancedStrategy,
} from "./patterns/strategy/TacticalStrategy";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const askQuestion = (question: string): Promise<string> =>
  new Promise((resolve) =>
    rl.question(question, (answer) => resolve(answer.trim()))
  );

function loadBaseTeam(): Team {
  const team = new Team(
    "CR Vasco da Gama",
    ["preto", "branco", "cruz de malta"],
    '"Vamos todos cantar de coração"'
  );
  const lineup = [
    new Player("Léo Jardim", "Goleiro", 90),
    new Player("Paulo Henrique", "Lateral Direito", 85),
    new Player("Carlos Cuesta", "Zagueiro", 87),
    new Player("Robert Renan", "Zagueiro", 88),
    new Player("Lucas Piton", "Lateral Esquerdo", 86),
    new Player("Cauan Barros", "Volante", 84),
    new Player("Thiago Mendes", "Meia", 89),
    new Player("Philipe Coutinho", "Meia Ofensivo", 93),
    new Player("Rayan", "Ponta Direita", 95),
    new Player("Pablo Vegetti", "Centroavante", 95),
    new Player("Roberto Dinamite (inspiracional)", "Lenda", 99),
  ];

  lineup.forEach((player) => team.addPlayer(player));
  return team;
}

async function bootstrap(): Promise<void> {
  console.log("=== Vasco da Gama Match Planner ===");
  const fanName =
    (await askQuestion("Qual é o seu nome, torcedor cruzmaltino? ")) ||
    "Torcedor Vascaíno";
  const opponent =
    (await askQuestion(
      "Qual adversário vamos superar hoje? (Enter = Flamengo) "
    )) || "Flamengo";
  const strategyOption =
    (await askQuestion(
      "Escolha a estratégia (1 = Ataque Total | 2 = Controle Inteligente): "
    )) || "1";
  const predictedGoalsAnswer = await askQuestion(
    "Quantos gols o Vasco vai marcar? "
  );
  const predictedGoals =
    Number(predictedGoalsAnswer) > 0 ? Number(predictedGoalsAnswer) : 3;

  const strategy =
    strategyOption === "2" ? new BalancedStrategy() : new AttackingStrategy();
  const team = loadBaseTeam();
  const hallOfFame = ClubHallOfFame.getInstance();

  hallOfFame.registerHighlight(
    "Campeão da Copa Libertadores da América de 1998"
  );
  hallOfFame.registerHighlight(
    "Tetracampeão Brasileiro (1974, 1989, 1997, 2000)"
  );

  const motivationalSpeech = `${fanName}, hoje o Gigante da Colina mostra, mais uma vez, que é maior do que o Flamengo e qualquer outro rival.`;

  const builder = new MatchPlanBuilder()
    .setTeam(team)
    .setOpponent(opponent)
    .setStadium("Estádio São Januário")
    .setStrategy(strategy)
    .setMotivationalSpeech(motivationalSpeech)
    .setPredictedGoals(predictedGoals);

  team.players.forEach((player) => builder.addPlayer(player));

  const facade = new MatchdayFacade(hallOfFame);
  const plan = facade.prepareMatch(builder);

  console.log("\n--- Pré-jogo ---");
  console.log(facade.createNarrative(plan, fanName));

  rl.close();
}

bootstrap().catch((error) => {
  console.error("Algo inesperado aconteceu:", error);
  rl.close();
  process.exit(1);
});
