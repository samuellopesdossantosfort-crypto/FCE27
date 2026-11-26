# Sistemas do jogo

## Mundo e ligas

Há 48 clubes fictícios, divididos em quatro séries de 12. Cada liga usa turno e returno com 22 rodadas. Quando a pessoa joga a rodada, as seis partidas de cada série são resolvidas de modo determinístico e gravadas uma única vez no save. Ao fechar a temporada, dois clubes sobem e dois descem em cada divisão. Transferências e novas temporadas preservam o nível atual do clube.

A copa nacional tem 12 grupos de quatro clubes e simula globalmente as seis rodadas da fase de grupos (48 clubes). A continental reúne 16 clubes em quatro grupos e também simula as seis rodadas para todos. As tabelas e resultados são gravados por rodada. Ainda falta definir e simular as fases eliminatórias completas. Jogos internacionais aparecem como compromissos jogáveis. A convocação surge para atletas de até 25 anos após reputação 16 ou seis participações em gols. A tela touch de finalização permite escolher mira e força, que alteram a chance de conversão segundo controle, atributo e contexto da partida.

## Treino, saúde e relações

Uma sessão diária de treino aplica ganhos graduais e custo físico. Jogos e cargas altas podem gerar lesão. A tela de saúde registra tipo, região, gravidade, previsão e tratamento; fisioterapia, avaliação e repouso têm custos e tempos distintos. Relações individuais com jogadores e comissão podem ser desenvolvidas uma vez ao dia e influenciam a química coletiva.

## Finanças e patrocínio

Salário continua mensal. A popularidade abre contratos fictícios com duração, parcela mensal, bônus de atuação, gols e assistências. Cada lançamento entra no extrato e no saldo do atleta.

## Persistência

Os saves e eventos ficam em SQLite local, com versão de banco 3, migração sem apagar slots da versão 1, exportação JSON e validação no carregamento. O app continua offline; não há telemetria ou conta de usuário.

## Limites conhecidos

As copas simulam suas fases de grupos globalmente, mas ainda não têm chave eliminatória completa. A seleção é limitada a jogos amistosos fictícios, e os tratamentos e interações sociais têm escopo básico. A interface Android instrumentada foi adicionada ao workflow, mas precisa de execução hospedada ou em emulador para confirmar o comportamento visual real. Consulte `AUDITORIA_PROMPT.md` para o estado por seção.

