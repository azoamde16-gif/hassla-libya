const suits = [
  {s:"♥", c:"red"}, {s:"♦", c:"red"}, {s:"♣", c:""}, {s:"♠", c:""}
];
const ranks = ["A","K","Q","J","10","9","8","7","6","5","4","3","2"];
let deck=[], hand=[], scores=[0,0,0,0];

function makeDeck(){
  deck=[];
  for(const suit of suits) for(const rank of ranks)
    deck.push({rank,suit:suit.s,cls:suit.c});
}
function shuffle(a){
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
}
function newRound(){
  makeDeck(); shuffle(deck);
  hand=deck.splice(0,13);
  document.getElementById("played").textContent="—";
  document.getElementById("status").textContent="اختار ورقة من يدك";
  render();
}
function render(){
  const el=document.getElementById("hand"); el.innerHTML="";
  hand.forEach((card,i)=>{
    const b=document.createElement("button");
    b.className="card "+card.cls;
    b.innerHTML=`${card.rank}<br>${card.suit}`;
    b.onclick=()=>playCard(i);
    el.appendChild(b);
  });
  scores.forEach((x,i)=>document.getElementById("score"+i).textContent=x);
}
function playCard(i){
  const c=hand.splice(i,1)[0];
  document.getElementById("played").innerHTML=`${c.rank}<br>${c.suit}`;
  document.getElementById("status").textContent="لعبت ورقة! دورك التالي في النسخة الكاملة.";
  scores[0]++;
  render();
  if(hand.length===0) setTimeout(newRound,700);
}
document.getElementById("newRound").onclick=newRound;
document.getElementById("reset").onclick=()=>{scores=[0,0,0,0];render()};
newRound();
