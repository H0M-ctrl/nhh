const PASSWORD = '192005';
const MUSIC_URL = 'https://dl.nghmaty.com/serv1/songs/sha3by/Tarek.El-She5/Tarek.El-She5%20-%20Ya%20Sed%20El%20-Nas.Mohamed.Zyead.mp3';

const MESSAGE_TEXT = `النهارده
12/12
الساعة 12:12
حبيت أقولك بحبك أوي وبحبك
اكتر من نفسي وبعشقك حرفيا
والمسخ ي طويل عريض مش
هيوصف رب حبي ليكي وربنا
ميحرمناش منك ابدآ لحد عيوني
وأنتي بجد أحلى لما من نفسي
حصلت عارف حبي ليكي اما تطول
العمر ميخليش عني اب بدة
وميخليش عنك اب دايما طول
عمري ي رب بحبك أوي أوي أوي
🌍❤️❤️❤️

بجد حابب أقولك اني بجد ببقي
ببكي والله لأانك قموره وهيمنه وقلبي
بنبض ويتخاف عليا اكتر من
نفسي بجد 🤷‍♀️🖤 وعلى كل حاجة
بتعمليها معايا ليها حلو جوابا بيفتحي
جوابي ويفضل قاعد افكر فيكي و
لمسه تمسكي يديك علطول وي الله دة غير
الضحك اللي ببكي كل يوم وبحبك أوي
ينور عيني بعشقك ي رقية وبجد
حياتي تكوني من نصيبي❤️⏱️🖤
وبحبك يا أم العيال اكتر من
نفسي والله ⚫❤️❤️

بصي بقا عاوزك تعرفي انك حاجة
اساسية في حياتي🤧🌀
اليوم مينفصشي يديك اذبيكي يقيني
كل حياتي✊🏻⚫🖤
بحب كل حاجة معاكي منستاهيش
ازاي زى ضحكتك وإنا بكلمك و
فرحتي لما بضحكي مسدء منك وفي
لهفتي عليكي وانتي في الكلية🤯🩷

بصي والله لو فضلت اوصف وأتكلم
عنك لحد مليون سنه مش هقدر
اوصف لنتي عملتي ايه خليتي
حياتي
معني ايه فيا جديد خليتي لي
دقيقه فيها بقا احسن
من اللي قبلها ان حياتي
معاكي
الا بيكي ي أم العيالللل😂😍😢`;

const CRYSTAL_MESSAGES = {
  1: 'كل يوم معاكي هو يوم جديد من السعادة',
  2: 'ضحكتك هي أجمل موسيقى في حياتي',
  3: 'وجودك يضيء كل الظلام حواليا',
  4: 'معاكي الدنيا كلها بتبقى أجمل'
};

let isUnlocked = false;

document.addEventListener('DOMContentLoaded', () => {
  initPasswordGate();
  createParticles();
  createFloatingHearts();
  initStardustCanvas();
  initInteractiveElements();
});

function initPasswordGate() {
  const passwordInput = document.getElementById('passwordInput');
  const unlockBtn = document.getElementById('unlockBtn');
  const errorMsg = document.getElementById('errorMsg');
  const passwordGate = document.getElementById('passwordGate');
  const mainContent = document.getElementById('mainContent');

  createGateParticles();

  const checkPassword = () => {
    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === '192005') {
      isUnlocked = true;
      errorMsg.textContent = '';

      passwordGate.style.opacity = '0';
      passwordGate.style.transition = 'opacity 1s ease';

      setTimeout(() => {
        passwordGate.classList.add('hidden');
        mainContent.classList.remove('hidden');

        playMusic();
        startTypewriter();
      }, 1000);
    } else {
      errorMsg.textContent = 'كلمة المرور غير صحيحة';
      passwordInput.value = '';
      passwordInput.style.animation = 'shake 0.5s ease';
      setTimeout(() => {
        passwordInput.style.animation = '';
        passwordInput.focus();
      }, 500);
    }
  };

  unlockBtn.addEventListener('click', (e) => {
    e.preventDefault();
    checkPassword();
  });

  passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      checkPassword();
    }
  });

  passwordInput.focus();
}

function createGateParticles() {
  const gateParticles = document.querySelector('.gate-particles');
  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${5 + Math.random() * 10}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    gateParticles.appendChild(particle);
  }
}

function playMusic() {
  const audio = document.getElementById('bgMusic');

  audio.play().catch(error => {
    console.log('Autoplay prevented. User interaction needed.');

    const playOnInteraction = () => {
      audio.play();
      document.removeEventListener('click', playOnInteraction);
      document.removeEventListener('touchstart', playOnInteraction);
    };

    document.addEventListener('click', playOnInteraction);
    document.addEventListener('touchstart', playOnInteraction);
  });

  audio.loop = true;
  audio.volume = 0.5;
}

function startTypewriter() {
  const typewriterElement = document.getElementById('typewriterText');
  let charIndex = 0;
  const speed = 30;

  function type() {
    if (charIndex < MESSAGE_TEXT.length) {
      typewriterElement.textContent += MESSAGE_TEXT.charAt(charIndex);
      charIndex++;
      setTimeout(type, speed);
    }
  }

  type();
}

function createParticles() {
  const particleRain = document.getElementById('particleRain');
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${3 + Math.random() * 7}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    particleRain.appendChild(particle);
  }
}

function createFloatingHearts() {
  const floatingHearts = document.getElementById('floatingHearts');
  const heartEmojis = ['💖', '💕', '💗', '💓', '💝'];
  const heartCount = 8;

  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart interactive-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = `${10 + Math.random() * 80}%`;
    heart.style.top = `${10 + Math.random() * 80}%`;
    heart.style.animationDuration = `${10 + Math.random() * 10}s`;
    heart.style.animationDelay = `${Math.random() * 5}s`;

    heart.addEventListener('click', () => {
      heart.classList.add('glowing');
      setTimeout(() => {
        heart.classList.remove('glowing');
      }, 1000);
    });

    floatingHearts.appendChild(heart);
  }
}

function initStardustCanvas() {
  const canvas = document.getElementById('stardustCanvas');
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = [];
  let mouse = { x: 0, y: 0 };
  let isDrawing = false;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  canvas.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    isDrawing = true;
    createStardust(e.clientX, e.clientY);
  });

  canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    mouse.x = touch.clientX;
    mouse.y = touch.clientY;
    isDrawing = true;
    createStardust(touch.clientX, touch.clientY);
  });

  canvas.addEventListener('mouseleave', () => {
    isDrawing = false;
  });

  canvas.addEventListener('touchend', () => {
    isDrawing = false;
  });

  function createStardust(x, y) {
    for (let i = 0; i < 3; i++) {
      particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        life: 1,
        decay: 0.015 + Math.random() * 0.01,
        size: 2 + Math.random() * 3,
        color: `hsl(${280 + Math.random() * 60}, 100%, 70%)`
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.life;
      ctx.fill();

      ctx.shadowBlur = 15;
      ctx.shadowColor = p.color;
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    requestAnimationFrame(animate);
  }

  animate();
}

function initInteractiveElements() {
  const cards = document.querySelectorAll('.interactive-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.add('pulse');

      createEnergyPulse(card);

      setTimeout(() => {
        card.classList.remove('pulse');
      }, 500);
    });
  });

  const crystals = document.querySelectorAll('.crystal');
  crystals.forEach(crystal => {
    crystal.addEventListener('click', () => {
      const crystalId = crystal.dataset.crystal;
      const message = CRYSTAL_MESSAGES[crystalId];

      crystal.classList.add('active');

      showCrystalMessage(message, crystal);

      setTimeout(() => {
        crystal.classList.remove('active');
      }, 2000);
    });
  });
}

function createEnergyPulse(element) {
  const rect = element.getBoundingClientRect();
  const pulse = document.createElement('div');

  pulse.style.position = 'fixed';
  pulse.style.left = rect.left + rect.width / 2 + 'px';
  pulse.style.top = rect.top + rect.height / 2 + 'px';
  pulse.style.width = '10px';
  pulse.style.height = '10px';
  pulse.style.borderRadius = '50%';
  pulse.style.background = 'gold';
  pulse.style.boxShadow = '0 0 30px gold';
  pulse.style.pointerEvents = 'none';
  pulse.style.zIndex = '9999';
  pulse.style.transform = 'translate(-50%, -50%)';
  pulse.style.animation = 'energyPulse 0.8s ease-out forwards';

  document.body.appendChild(pulse);

  setTimeout(() => {
    pulse.remove();
  }, 800);
}

function showCrystalMessage(message, crystal) {
  const rect = crystal.getBoundingClientRect();
  const messageEl = document.createElement('div');

  messageEl.textContent = message;
  messageEl.style.position = 'fixed';
  messageEl.style.left = rect.left + rect.width / 2 + 'px';
  messageEl.style.top = rect.top - 60 + 'px';
  messageEl.style.transform = 'translateX(-50%)';
  messageEl.style.background = 'rgba(0, 212, 255, 0.2)';
  messageEl.style.backdropFilter = 'blur(10px)';
  messageEl.style.color = '#fff';
  messageEl.style.padding = '10px 20px';
  messageEl.style.borderRadius = '10px';
  messageEl.style.border = '1px solid rgba(0, 212, 255, 0.3)';
  messageEl.style.fontSize = '0.9rem';
  messageEl.style.pointerEvents = 'none';
  messageEl.style.zIndex = '9999';
  messageEl.style.animation = 'messageAppear 2s ease-out forwards';
  messageEl.style.textAlign = 'center';
  messageEl.style.maxWidth = '250px';

  document.body.appendChild(messageEl);

  setTimeout(() => {
    messageEl.remove();
  }, 2000);
}

const style = document.createElement('style');
style.textContent = `
  @keyframes energyPulse {
    0% {
      transform: translate(-50%, -50%) scale(1);
      opacity: 1;
    }
    100% {
      transform: translate(-50%, -50%) scale(4);
      opacity: 0;
    }
  }

  @keyframes messageAppear {
    0% {
      opacity: 0;
      transform: translateX(-50%) translateY(10px);
    }
    20% {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    80% {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    100% {
      opacity: 0;
      transform: translateX(-50%) translateY(-10px);
    }
  }
`;
document.head.appendChild(style);