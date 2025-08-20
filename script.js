// ==== Birthday Card Logic v5 ====
const gate = document.getElementById('gate');
const gateForm = document.getElementById('gate-form');
const gatePw = document.getElementById('gate-pw');
const gateMsg = document.getElementById('gate-msg');
const eye = document.getElementById('toggle-eye');
const lock = document.getElementById('lock');
const main = document.getElementById('main');
const dateEl = document.getElementById('date');
const balloons = document.getElementById('balloons');
const confetti = document.getElementById('confettiCanvas');
const ctx = confetti.getContext('2d');

// Date
const todayIso = new Date().toISOString().slice(0,10);
dateEl.textContent = new Date(todayIso).toLocaleDateString('id-ID', { day:'2-digit', month:'long', year:'numeric' });

// Password gate
const PASS = "tiokuuu";
function openGate(){
  lock.classList.add('unlocked');
  setTimeout(()=>{
    gate.style.opacity = '0';
    gate.style.transition = 'opacity .55s ease';
    setTimeout(()=>{ gate.style.display='none'; }, 560);
    main.hidden = false;
    sizeCanvas();
    gentleConfetti();
    spawnBalloons(16);
  }, 420);
  try{ localStorage.setItem('citra_card_unlocked', '1'); }catch{}
}
gateForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const ok = gatePw.value.trim() === PASS;
  if(ok){ openGate(); }
  else{
    gateMsg.textContent = "Password salah 🤭";
    gateForm.classList.remove('shake'); void gateForm.offsetWidth; gateForm.classList.add('shake');
    setTimeout(()=> gateMsg.textContent = "", 1500);
  }
});
try{ if(localStorage.getItem('citra_card_unlocked') === '1'){ openGate(); } }catch{}

// Eye toggle
eye.addEventListener('click', ()=>{
  gatePw.type = gatePw.type === 'password' ? 'text' : 'password';
  eye.textContent = gatePw.type === 'password' ? '👁️' : '🙈';
});

// Balloons
function spawnBalloons(n=14){
  for(let i=0;i<n;i++){
    const b = document.createElement('div');
    b.className = 'balloon';
    const left = Math.random()*100;
    const size = 20 + Math.random()*16;
    const dur = 10 + Math.random()*8;
    const delay = Math.random()*-8;
    b.style.left = left + '%';
    b.style.width = size + 'px';
    b.style.height = size*1.3 + 'px';
    b.style.setProperty('--dur', dur+'s');
    b.style.animationDelay = delay + 's, 0s';
    balloons.appendChild(b);
  }
}

// Confetti
function sizeCanvas(){ confetti.width = innerWidth; confetti.height = innerHeight }
addEventListener('resize', sizeCanvas, {passive:true});
let pieces = [];
function confettiSpawn(n=160){
  for(let i=0;i<n;i++){
    pieces.push({
      x: Math.random()*confetti.width,
      y: -20 - Math.random()*confetti.height*.25,
      s: 3+Math.random()*4,
      a: Math.random()*Math.PI*2,
      v: 1+Math.random()*2,
      rot: Math.random()*360,
      color: ['#ffb3cf','#ffd6e7','#ffc2da','#ffe1ec'][Math.floor(Math.random()*4)]
    });
  }
}
function confettiDraw(){
  ctx.clearRect(0,0,confetti.width,confetti.height);
  pieces.forEach(p=>{
    p.y += p.v; p.x += Math.sin(p.a)*0.8; p.rot += p.v*6;
    if(p.y > confetti.height+20) p.y = -10, p.x = Math.random()*confetti.width;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot * Math.PI/180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.s/2, -p.s/2, p.s, p.s*1.6);
    ctx.restore();
  });
  requestAnimationFrame(confettiDraw);
}
confettiDraw();
document.getElementById('btn-confetti').addEventListener('click', ()=> confettiSpawn(220));
function gentleConfetti(){ setTimeout(()=> confettiSpawn(120), 400); }
