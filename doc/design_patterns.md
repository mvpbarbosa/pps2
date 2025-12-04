# Padrões de Projeto aplicados ao domínio Futebol (Vasco da Gama)

## Contexto

O simulador de pré-jogo coleta informações do torcedor, monta o plano de partida do Vasco da Gama e reforça, em tom lúdico, que o clube é superior ao Flamengo. Para manter o código flexível e reutilizável foram empregados quatro padrões clássicos.

---

### Singleton — `ClubHallOfFame`

- **Problema**: garantir que o histórico de conquistas do Vasco seja consistente em toda a aplicação.
- **Aplicabilidade**: existe exatamente uma sala de troféus compartilhada.
- **Justificativa**: o Singleton fornece um ponto único de acesso (`getInstance`) e evita estados duplicados, reforçando a identidade do clube em qualquer fluxo da aplicação.

### Builder — `MatchPlanBuilder`

- **Problema**: a montagem do plano de jogo envolve muitos parâmetros opcionais/obrigatórios.
- **Aplicabilidade**: necessidade de criar objetos complexos passo a passo, reaproveitando a mesma construção para cenários futuros.
- **Justificativa**: o Builder isola a lógica de validação (`build`) e facilita a leitura fluente (`setTeam`, `setStrategy`, `addPlayer`), permitindo adaptar o plano conforme novos dados do usuário.

### Facade (Estrutural) — `MatchdayFacade`

- **Problema**: a camada de interface não deve conhecer detalhes de Builder, Singleton ou estratégia.
- **Aplicabilidade**: esconder subsistemas complexos atrás de uma API simples.
- **Justificativa**: a Facade agrega o plano e gera a narrativa final, reduzindo o acoplamento da CLI com os objetos internos e simplificando futuras integrações (ex.: API, UI gráfica).

### Strategy (Comportamental) — `TacticalStrategy`

- **Problema**: o estilo tático varia de acordo com a escolha do torcedor.
- **Aplicabilidade**: intercâmbio de algoritmos que compartilham a mesma interface.
- **Justificativa**: `AttackingStrategy` e `BalancedStrategy` implementam `describePlayStyle`, permitindo trocar comportamentos em tempo de execução sem alterar o restante do código.

---

## Fluxo resumido

1. O usuário informa nome, adversário, gols previstos e estilo tático.
2. O `MatchPlanBuilder` monta o plano com base nos dados do torcedor e no elenco padrão do Vasco.
3. O `ClubHallOfFame` Singleton fornece as glórias históricas para motivar o time.
4. O `MatchdayFacade` coordena tudo e cria a narrativa final destacando a superioridade vascaína.
