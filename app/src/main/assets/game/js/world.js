import {rng,pick} from './rng.js';

const divisions=[
  {name:'Série A',level:1,clubs:[
    ['Aurora FC','Porto Claro',62,'Verde e marinho'],['Atlético do Vale','Santa Aurora',58,'Azul e branco'],['União Serrana','Serra Alta',54,'Vinho e dourado'],['Estrela do Norte','Nova Esperança',51,'Amarelo e preto'],['Ferroviário Central','Campo Novo',49,'Vermelho e cinza'],['Real Costa Azul','Mar de Dentro',57,'Ciano e branco'],['Desportivo Imperial','Vila Imperial',60,'Roxo e branco'],['Grêmio das Palmeiras','Jardim Sul',53,'Verde e ouro'],['Náutico de Cristal','Lagoa Serena',56,'Azul e prata'],['Esporte Clube Horizonte','Bela Vista',52,'Laranja e azul'],['Porto das Araucárias','Pinhal Novo',50,'Verde e branco'],['Atlético Rubi','Vila Rubi',55,'Vermelho e preto']
  ]},
  {name:'Série B',level:2,clubs:[
    ['Associação Vale Verde','Vale Verde',51],['Clube do Farol','Farol Velho',49],['Operário de Monte Azul','Monte Azul',47],['Esportivo das Águas','Águas Claras',46],['Nacional de Santa Cruz','Santa Cruz do Sul',50],['União do Cerrado','Campo Dourado',48],['Atlético das Missões','São Miguel',47],['Bons Ventos FC','Praia Serena',45],['Esporte Clube Mantiqueira','Pedra Alta',48],['Real de Vila Nova','Vila Nova',46],['Fênix do Oeste','Sol Nascente',45],['Caxambu Atlético','Caxambu',49]
  ]},
  {name:'Série C',level:3,clubs:[
    ['Juventude do Litoral','Pontal',46],['Santa Rita Futebol','Santa Rita',44],['Guarani do Planalto','Planalto Novo',45],['Clube Atlético Jatobá','Jatobá',43],['Independente da Serra','Serra Branca',44],['Estação do Sol FC','Sol Nascente',42],['União da Fronteira','Fronteira Nova',45],['Desportivo Pioneiro','Pioneira',43],['Pescadores de Itaguaí','Itaguaí',41],['Atlético Campo Belo','Campo Belo',44],['Rio das Pedras FC','Rio das Pedras',42],['Lusitano de Santa Luz','Santa Luz',43]
  ]},
  {name:'Série D',level:4,clubs:[
    ['Esporte Clube Cedro','Cedro Alto',42],['Real de Nova Lima','Nova Lima',41],['Futebol Clube Bonfim','Bonfim',40],['Atlético das Dunas','Dunas Claras',42],['União de São Bento','São Bento',39],['Vila Esperança AC','Vila Esperança',41],['Lago Azul Futebol','Lago Azul',40],['Grêmio do Ipê','Ipê Roxo',39],['Ponte do Jacarandá','Jacarandá',41],['Estrela de Mirante','Mirante',40],['Riacho Fundo Esporte','Riacho Fundo',38],['Associação Primavera','Primavera',42]
  ]}
];
export const clubs=divisions.flatMap(d=>d.clubs.map(([name,city,strength,colors='Azul e branco'])=>({name,city,country:'Brasil',strength,colors,division:d.name,level:d.level})));
export const competitions=[...divisions.map(d=>`Liga ${d.name}`),'Copa do Brasil Fictícia','Taça Continental','Seleção Nacional'];
export const tierLabels=divisions.map(d=>d.name);
export function clubLevel(name,overrides={}){return overrides[name]||clubs.find(c=>c.name===name)?.level||4}
export function clubsAtLevel(level,overrides={}){return clubs.filter(c=>clubLevel(c.name,overrides)===level)}

const first=['Caio','Davi','Enzo','Iago','Luan','Mateus','Nicolas','Rafael','Samuel','Theo','Vitor','Yuri','Bruno','Cauã','Diego','Felipe','Heitor','João','Leandro','Murilo'];
const last=['Almeida','Barros','Costa','Duarte','Esteves','Ferreira','Gomes','Lima','Mendes','Nogueira','Oliveira','Pereira','Ramos','Silva','Teixeira','Vieira'];
export function roster(clubName,seed){const r=rng(seed);const positions=['GOL','ZAG','LD','LE','VOL','MC','MEI','PD','PE','ATA'];return Array.from({length:18},(_,i)=>({id:`${clubName}-${i}`,name:`${pick(r,first)} ${pick(r,last)}`,age:18+Math.floor(r()*16),position:positions[i%positions.length],overall:48+Math.floor(r()*27),morale:55+Math.floor(r()*40),fitness:75+Math.floor(r()*26),status:i<11?'Titular':'Elenco',relationship:50,chemistry:50}))}

export function leagueRound(teamNames,round){
  const ring=[...teamNames];
  for(let n=0;n<(round-1)%11;n++)ring.splice(1,0,ring.pop());
  const pairs=[];for(let i=0;i<6;i++){let home=ring[i],away=ring[11-i];if((round%2===0)&&i>0)[home,away]=[away,home];if(round>11)[home,away]=[away,home];pairs.push([home,away])}return pairs;
}
export function groupRound(teamNames,round){const ring=[...teamNames];for(let n=0;n<(round-1)%3;n++)ring.splice(1,0,ring.pop());const pairs=[];for(let i=0;i<2;i++){let home=ring[i],away=ring[3-i];if(round%2===0&&i>0)[home,away]=[away,home];if(round>3)[home,away]=[away,home];pairs.push([home,away])}return pairs}
export function nationalCupGroups(overrides={}){const tiers=[1,2,3,4].map(level=>clubsAtLevel(level,overrides));return Array.from({length:12},(_,i)=>tiers.map(t=>t[i].name))}
export function continentalGroups(clubName,overrides={}){const level=clubLevel(clubName,overrides);if(level>2)return[];const teams=[...clubsAtLevel(1,overrides).slice(0,8),...clubsAtLevel(2,overrides).slice(0,8)];if(!teams.some(x=>x.name===clubName)){const index=teams.findLastIndex(x=>clubLevel(x.name,overrides)===level);if(index>=0)teams[index]=clubs.find(x=>x.name===clubName)||{name:clubName,level}}return Array.from({length:4},(_,i)=>teams.slice(i*4,i*4+4).map(x=>x.name))}
export function groupFixtureFor(clubName,round,groups){const group=groups.find(g=>g.includes(clubName));if(!group)return null;return groupRound(group,round).find(pair=>pair.includes(clubName))||null}
function resultFor(seed,fixture){const r=rng(seed+fixture.round*303+fixture.home.length*23+fixture.away.length*17);const h=clubs.find(c=>c.name===fixture.home)?.strength||fixture.homeStrength||50;const a=clubs.find(c=>c.name===fixture.away)?.strength||fixture.awayStrength||50;return{home:Math.min(6,Math.floor(r()*2.5+Math.max(0,(h-a+5)/35))),away:Math.min(6,Math.floor(r()*2.3+Math.max(0,(a-h)/36)))} }
function tableRow(){return{p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0}}
function applyResult(table,home,away,score){for(const[name,gf,ga]of[[home,score.home,score.away],[away,score.away,score.home]]){const t=table[name]||tableRow();t.p++;t.gf+=gf;t.ga+=ga;if(gf>ga){t.w++;t.pts+=3}else if(gf===ga){t.d++;t.pts++}else t.l++;table[name]=t}}
export function makeFixtures(clubName,seed,startDate,overrides={}){
  const level=clubLevel(clubName,overrides),teamNames=clubsAtLevel(level,overrides).map(c=>c.name);if(!teamNames.includes(clubName))teamNames.push(clubName);
  const league=Array.from({length:22},(_,i)=>{const round=i+1,pairs=leagueRound(teamNames,round),own=pairs.find(p=>p.includes(clubName));const home=own[0],away=own[1];return{round,home,away,opponent:home===clubName?away:home,id:`lg${level}-${round}`,competition:`Liga ${tierLabels[level-1]}`,competitionType:'league',level,cup:false}});
  const cupGroups=nationalCupGroups(overrides);const cup=Array.from({length:6},(_,i)=>{const pair=groupFixtureFor(clubName,i+1,cupGroups)||[clubName,pick(rng(seed+i+19),clubs.filter(c=>c.name!==clubName).map(c=>c.name))];const home=pair[0],away=pair[1],rival=clubs.find(c=>c.name===(home===clubName?away:home));return{round:i+1,id:`cup${i}`,competition:'Copa do Brasil Fictícia',competitionType:'national-cup',home,away,opponent:home===clubName?away:home,opponentStrength:rival?.strength||48,cup:true,stage:`Fase de grupos · rodada ${i+1}`}});
  const contGroups=continentalGroups(clubName,overrides);const continent=contGroups.length?Array.from({length:6},(_,i)=>{const pair=groupFixtureFor(clubName,i+1,contGroups);const home=pair[0],away=pair[1],opponent=home===clubName?away:home,rival=clubs.find(c=>c.name===opponent);return{round:i+1,id:`cont${i}`,competition:'Taça Continental',competitionType:'continental',home,away,opponent,opponentStrength:rival?.strength||52,cup:true,stage:`Fase de grupos · rodada ${i+1}`}}):[];
  const rows=[...league,...cup,...continent];return rows.map((m,i)=>{const d=new Date(startDate);d.setDate(d.getDate()+((i+1)*6));return{...m,date:d.toISOString().slice(0,10),played:false,score:null}}).sort((a,b)=>a.date.localeCompare(b.date));
}
export function scheduleNationalCallup(c){
  c.world??={};c.world.callups??=[];const active=c.calendar.fixtures.some(f=>f.competitionType==='international'&&!f.played);
  const eligible=c.player.age<=25&&(c.player.reputation>=16||c.stats.goals+c.stats.assists>=6);
  if(active||!eligible||c.calendar.day<(c.world.callupCooldown||0))return false;
  const teams=['Brasil','Chile Austral','Uruguai Oriental','Paraguai do Sul'],base=new Date(`${c.calendar.date}T12:00:00`);const fixtures=Array.from({length:3},(_,i)=>{const[home,away]=groupFixtureFor('Brasil',i+1,[teams])||['Brasil',teams[i+1]],opponent=home==='Brasil'?away:home,d=new Date(base);d.setDate(d.getDate()+7*(i+1));return{round:i+1,id:`nat_${c.calendar.season}_${c.world.callups.length}_${i}`,competition:'Seleção Nacional',competitionType:'international',home,away,opponent,opponentStrength:58+i*2,playerTeam:'Brasil',cup:true,callup:true,stage:`Data FIFA · ${i+1}/3`,date:d.toISOString().slice(0,10),played:false,score:null}});
  c.calendar.fixtures.push(...fixtures);c.calendar.fixtures.sort((a,b)=>a.date.localeCompare(b.date));c.world.callups.push({date:c.calendar.date,fixtures:fixtures.map(f=>f.id),accepted:true});c.world.callupCooldown=c.calendar.day+56;
  c.news.unshift({date:c.calendar.date,title:'Convocação para a Seleção Nacional',body:`A comissão chamou você para três partidas internacionais. O primeiro compromisso será em ${fixtures[0].date}.`});c.messages.unshift({id:`callup_${c.calendar.day}`,date:c.calendar.date,from:'Seleção Nacional',subject:'Você foi convocado',body:`Sua atuação chamou a atenção da comissão. Você está convocado para três jogos internacionais.`,read:false});return fixtures;
}
export function recordLeagueRound(c,fixture,actualScore){
  c.world??={};c.world.leagueTables??={};c.world.simulatedLeagueRounds??={};c.world.clubTiers??={};
  const playerLevel=fixture.level||clubLevel(c.club,c.world.clubTiers);
  for(let level=1;level<=4;level++){
    const key=`${level}:${fixture.round}`;if(c.world.simulatedLeagueRounds[key])continue;
    const table=c.world.leagueTables[level]||{};const teams=clubsAtLevel(level,c.world.clubTiers).map(x=>x.name);if(!teams.includes(c.club)&&level===playerLevel)teams.push(c.club);
    let usedCareerMatch=false;
    for(const[home,away]of leagueRound(teams,fixture.round)){
      if(level===playerLevel&&(home===c.club||away===c.club)){
        applyResult(table,fixture.home,fixture.away,actualScore);usedCareerMatch=true;continue;
      }
      const score=resultFor(c.seed+level*10091,{round:fixture.round,home,away});applyResult(table,home,away,score);
    }
    if(level===playerLevel&&!usedCareerMatch)applyResult(table,fixture.home,fixture.away,actualScore);
    c.world.leagueTables[level]=table;c.world.simulatedLeagueRounds[key]=true;
  }
  c.world.table=c.world.leagueTables[playerLevel]||{};return c.world.table;
}
export function standingsFor(career,level=clubLevel(career.club,career.world?.clubTiers||{})){
  const table=career.world?.leagueTables?.[level]||(level===clubLevel(career.club,career.world?.clubTiers||{})?career.world?.table:null)||{};
  return clubsAtLevel(level,career.world?.clubTiers||{}).map(x=>x.name).map(name=>({name,...table[name]||tableRow(),base:clubs.find(c=>c.name===name)?.strength||50})).sort((a,b)=>b.pts-a.pts||((b.gf-b.ga)-(a.gf-a.ga))||b.base-a.base)
}
export function allStandings(career){return Object.fromEntries([1,2,3,4].map(level=>[level,standingsFor(career,level)]))}
export function resolveSeasonMovement(c){const overrides={...(c.world.clubTiers||{})},before=allStandings(c),changes=[];for(let boundary=1;boundary<4;boundary++){const promoted=before[boundary+1].slice(0,2).map(x=>x.name),relegated=before[boundary].slice(-2).map(x=>x.name);for(const name of promoted){overrides[name]=boundary;changes.push({name,from:boundary+1,to:boundary})}for(const name of relegated){overrides[name]=boundary+1;changes.push({name,from:boundary,to:boundary+1})}}c.world.clubTiers=overrides;return changes}
export function recordGlobalCupResult(c,fixture,score){
  c.world??={};c.world.competitions??={};c.world.cupTables??={};c.world.simulatedCupRounds??={};
  const key=`${fixture.competition}:${fixture.round}`;if(c.world.simulatedCupRounds[key])return c.world.competitions[fixture.competition]?.matches||[];
  const groups=fixture.competitionType==='national-cup'?nationalCupGroups(c.world.clubTiers):fixture.competitionType==='continental'?continentalGroups(c.club,c.world.clubTiers):[["Brasil","Chile Austral","Uruguai Oriental","Paraguai do Sul"]];
  const existing=c.world.competitions[fixture.competition];const data=Array.isArray(existing)?{matches:existing.slice()}:(existing||{matches:[]});const matches=data.matches||[];const table=c.world.cupTables[fixture.competition]||{};const careerTeam=fixture.playerTeam||c.club;let used=false;
  for(const group of groups)for(const[home,away]of groupRound(group,fixture.round)){
    if(fixture.competitionType==='international'&&fixture.round>3)continue;
    if((home===careerTeam||away===careerTeam)&&!used){applyResult(table,fixture.home,fixture.away,score);matches.push({round:fixture.round,home:fixture.home,away:fixture.away,score:{...score},userClub:careerTeam});used=true;continue}
    const matchScore=resultFor(c.seed+fixture.round*503+fixture.competition.length*79,{round:fixture.round,home,away});applyResult(table,home,away,matchScore);matches.push({round:fixture.round,home,away,score:matchScore});
  }
  if(!used){applyResult(table,fixture.home,fixture.away,score);matches.push({round:fixture.round,home:fixture.home,away:fixture.away,score:{...score},userClub:careerTeam})}
  data.matches=matches;data.tables=table;c.world.competitions[fixture.competition]=data;c.world.cupTables[fixture.competition]=table;c.world.simulatedCupRounds[key]=true;return matches
}
