import {money} from './career.js';
export function payMonth(c){const day=new Date(`${c.calendar.date}T12:00:00`).getDate();if(day!==1)return false;c.player.balance+=c.player.salary;c.finance??=[];c.finance.unshift({date:c.calendar.date,amount:c.player.salary,category:'Salário',description:`Pagamento mensal do ${c.club}`});return true}
export function addBonus(c,amount,description){c.player.balance+=amount;c.finance??=[];c.finance.unshift({date:c.calendar.date,amount,category:'Bônus',description});c.history.unshift({date:c.calendar.date,type:'Finanças',text:`${description}: ${money(amount)}.`})}
export const financialSummary=c=>({balance:money(c.player.balance),salary:money(c.player.salary),rows:(c.finance||[]).slice(0,30)});
