// Exemplos de uso da Champions League API
// Execute este arquivo com: node examples/api-usage.js

const axios = require('axios');

const API_BASE_URL = 'http://localhost:3000/api/v1';

async function demonstrateAPI() {
  console.log('🚀 Demonstração da Champions League API\n');

  try {
    // 1. Health Check
    console.log('1. Verificando saúde da API...');
    const health = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ API está funcionando:', health.data.message);
    console.log('');

    // 2. Buscar todos os times
    console.log('2. Buscando todos os times...');
    const teams = await axios.get(`${API_BASE_URL}/teams?limit=3`);
    console.log(`✅ Encontrados ${teams.data.data.length} times:`);
    teams.data.data.forEach(team => {
      console.log(`   - ${team.name} (${team.country}) - ${team.statistics.points} pontos`);
    });
    console.log('');

    // 3. Buscar artilheiros
    console.log('3. Buscando top 3 artilheiros...');
    const scorers = await axios.get(`${API_BASE_URL}/players/top/scorers?limit=3`);
    console.log('✅ Top artilheiros:');
    scorers.data.data.forEach((player, index) => {
      console.log(`   ${index + 1}. ${player.name} - ${player.statistics.goals} gols`);
    });
    console.log('');

    // 4. Buscar próximas partidas
    console.log('4. Buscando próximas partidas...');
    const upcoming = await axios.get(`${API_BASE_URL}/matches/upcoming?limit=2`);
    console.log(`✅ Próximas ${upcoming.data.data.length} partidas:`);
    upcoming.data.data.forEach(match => {
      const date = new Date(match.date).toLocaleDateString('pt-BR');
      console.log(`   - ${match.homeTeam.name} vs ${match.awayTeam.name} (${date})`);
    });
    console.log('');

    // 5. Buscar classificação geral
    console.log('5. Buscando classificação geral (top 3)...');
    const standings = await axios.get(`${API_BASE_URL}/standings/overall`);
    console.log('✅ Classificação geral:');
    standings.data.data.slice(0, 3).forEach((standing, index) => {
      console.log(`   ${index + 1}. ${standing.team.name} - ${standing.points} pontos (${standing.wins}V ${standing.draws}E ${standing.losses}D)`);
    });
    console.log('');

    // 6. Buscar estatísticas de um time específico
    console.log('6. Buscando estatísticas do Real Madrid...');
    const teamStats = await axios.get(`${API_BASE_URL}/teams/1/statistics`);
    const stats = teamStats.data.data;
    console.log('✅ Estatísticas do Real Madrid:');
    console.log(`   - Posição no ranking: ${stats.ranking}`);
    console.log(`   - Taxa de vitórias: ${stats.performance.winRate}%`);
    console.log(`   - Média de gols por jogo: ${stats.performance.averageGoalsFor}`);
    console.log('');

    // 7. Buscar jogadores por posição
    console.log('7. Buscando atacantes...');
    const forwards = await axios.get(`${API_BASE_URL}/players/position/FWD`);
    console.log(`✅ Encontrados ${forwards.data.data.length} atacantes:`);
    forwards.data.data.forEach(player => {
      console.log(`   - ${player.name} (${player.age} anos) - ${player.statistics.goals} gols`);
    });
    console.log('');

    // 8. Buscar histórico entre dois times
    console.log('8. Buscando histórico Real Madrid vs Manchester City...');
    const headToHead = await axios.get(`${API_BASE_URL}/matches/head-to-head/1/2`);
    const h2h = headToHead.data.data.summary;
    console.log('✅ Histórico:');
    console.log(`   - Total de jogos: ${h2h.totalMatches}`);
    console.log(`   - Vitórias Real Madrid: ${h2h.team1Wins}`);
    console.log(`   - Vitórias Manchester City: ${h2h.team2Wins}`);
    console.log(`   - Empates: ${h2h.draws}`);
    console.log('');

    console.log('🎉 Demonstração concluída com sucesso!');
    console.log('📚 Para mais informações, acesse: http://localhost:3000/api/v1/info');

  } catch (error) {
    console.error('❌ Erro ao demonstrar a API:', error.message);
    console.log('💡 Certifique-se de que a API está rodando em http://localhost:3000');
  }
}

// Executar demonstração
demonstrateAPI();