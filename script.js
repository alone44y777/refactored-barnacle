// Lightweight Emoji Bomb script
const explodeBtn = document.getElementById('explodeBtn');
const resetBtn = document.getElementById('resetBtn');
const stage = document.getElementById('stage');
const inputText = document.getElementById('inputText');
const emojiSelect = document.getElementById('emojiSelect');

// Create particles based on input text length (capped)
function createParticles(text, emoji){
  const count = Math.min( Math.max(text.trim().length, 6), 140 ); // between 6 and 140 particles
  const rect = stage.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  for(let i=0;i<count;i++){
    const span = document.createElement('div');
    span.className = 'particle';
    span.textContent = emoji;
    // random start near center
    const startX = centerX + (Math.random()-0.5)*40;
    const startY = centerY + (Math.random()-0.5)*20;
    span.style.left = startX + 'px';
    span.style.top = startY + 'px';
    const angle = Math.random()*Math.PI*2;
    const speed = 80 + Math.random()*260; // px/s
    const vx = Math.cos(angle)*speed;
    const vy = Math.sin(angle)*speed - (20 + Math.random()*80);
    stage.appendChild(span);

    // animate using requestAnimationFrame
    animateParticle(span, vx, vy);
  }
}

function animateParticle(el, vx, vy){
  let life = 0;
  const gravity = 350; // px/s^2
  let last = performance.now();
  const duration = 1200 + Math.random()*900; // ms

  function step(now){
    const dt = (now - last)/1000; last = now;
    life += dt*1000;
    // update position
    const x = parseFloat(el.style.left);
    const y = parseFloat(el.style.top);

    const nx = x + vx*dt;
    const ny = y + vy*dt + 0.5*gravity*(life/1000)*(life/1000);
    el.style.left = nx + 'px';
    el.style.top = ny + 'px';
    // rotation & fade
    el.style.transform = 'rotate(' + (life*0.6 % 360) + 'deg) scale(' + (1 - life/duration*0.2) + ')';
    el.style.opacity = Math.max(0, 1 - life/duration);

    if(life < duration){
      requestAnimationFrame(step);
    } else {
      // remove element when done
      if(el.parentElement) el.parentElement.removeChild(el);
    }
  }
  requestAnimationFrame(step);
}

// Clear stage
function resetStage(){
  stage.innerHTML = '';
  inputText.value = '';
}

// Button listeners
explodeBtn.addEventListener('click', ()=>{
  const text = inputText.value || 'DARK EMPIRE';
  const emoji = emojiSelect.value || '💥';
  createParticles(text, emoji);
});

resetBtn.addEventListener('click', resetStage);

// Accessibility: explode on Enter when input focused
inputText.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter') { explodeBtn.click(); }
});

// Ensure the POWER banner is visible on load (already shown in DOM)
// No extra analytics or heavy effects included.
