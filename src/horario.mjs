// Aberta ou fechada, pelo horário habitual da loja e pela hora de Lisboa, onde quer que esteja quem visita.
const HORAS = {1:[[600,750],[840,1140]],2:[[600,750],[840,1140]],3:[[600,750],[840,1140]],4:[[600,750],[840,1140]],5:[[600,750],[840,1140]],6:[[600,900]],0:[]};
const DIAS = ['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const hhmm = m => `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
// Domingo de Páscoa (algoritmo gregoriano), para a Sexta-feira Santa e o Corpo de Deus.
function pascoa(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return Date.UTC(y,Math.floor(n/31)-1,n%31+1)}
export function feriado(y,m,d){
  if(['1-1','4-25','5-1','6-10','6-24','8-15','10-5','11-1','12-1','12-8','12-25'].includes(`${m}-${d}`))return true; // 24 de junho: São João, Porto
  const t=Date.UTC(y,m-1,d),p=pascoa(y);return t===p-2*864e5||t===p||t===p+60*864e5;
}
export function estado(agora=new Date()){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(agora).map(x=>[x.type,Number(x.value)]));
  const min=p.hour*60+p.minute,dia=n=>{const t=new Date(Date.UTC(p.year,p.month-1,p.day+n));return {dow:t.getUTCDay(),turnos:feriado(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate())?[]:HORAS[t.getUTCDay()]}};
  const hoje=dia(0),aberto=hoje.turnos.find(([a,b])=>min>=a&&min<b);
  if(aberto)return {aberta:true,texto:`Aberta agora, até às ${hhmm(aberto[1])}`};
  const logo=hoje.turnos.find(([a])=>a>min);if(logo)return {aberta:false,texto:`Fechada agora. Abre hoje às ${hhmm(logo[0])}`};
  for(let n=1;n<10;n++){const x=dia(n);if(x.turnos.length)return {aberta:false,texto:`Fechada agora. Abre ${n===1?'amanhã':DIAS[x.dow]} às ${hhmm(x.turnos[0][0])}`}}
  return {aberta:false,texto:''};
}
