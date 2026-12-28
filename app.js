'use strict';

(function () {
  const $ = (selector, root) => (root || document).querySelector(selector);
  const view = $('#view');
  const dialog = $('#gameDialog');
  const dialogContent = $('#dialogContent');
  const toastBox = $('#toast');

  const games = [
    { id: 'reels', title: 'Golden Reels', category: 'REELS PUZZLE', icon: '✺', art: 'art-reels', description: 'A bright, slots-inspired visual reel experience. Spin the reels and enjoy the reveal — no stakes or prizes.', tag: 'REEL REVEAL', duration: '1–2 MIN' },
    { id: 'dragon', title: 'Dragon & Tiger', category: 'MEMORY CLASH', icon: '🐉', art: 'art-dragon', description: 'A dragon-and-tiger themed memory challenge. Find matching symbols before the board fills your focus.', tag: 'MEMORY', duration: '2–3 MIN' },
    { id: 'sky', title: 'Aviator Sky Dash', category: 'REFLEX ARCADE', icon: '✈', art: 'art-sky', description: 'Guide the plane to a beacon with one well-timed tap. A pure reaction challenge — no multipliers or cash-out mechanic.', tag: 'REFLEX', duration: 'UNDER 1 MIN' },
    { id: 'ali', title: 'Ali Baba Treasure Vault', category: 'TREASURE PUZZLE', icon: '🗝', art: 'art-ali', description: 'Read the clue, choose the matching treasure door and unlock a new little puzzle.', tag: 'PUZZLE', duration: '1–2 MIN' }
  ];

  const state = { completed: 0, bestReaction: null, memoryBest: null, view: 'home' };
  let toastTimer = null;
  let gameTimer = null;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }

  function showToast(message) {
    toastBox.textContent = message;
    toastBox.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBox.classList.remove('show'), 2600);
  }

  function finishGame(message) {
    state.completed += 1;
    showToast(message || 'Nice run! Thanks for playing.');
    updateStats();
  }

  function updateStats() {
    const done = $('#completedCount');
    const reaction = $('#bestReaction');
    if (done) done.textContent = String(state.completed);
    if (reaction) reaction.textContent = state.bestReaction === null ? '—' : state.bestReaction + ' ms';
  }

  function gameCard(game, featured) {
    return '<article class="game-card ' + game.art + (featured ? ' featured-card' : '') + '">' +
      '<div class="game-art"><div class="art-orbit"></div><span class="game-emoji">' + game.icon + '</span><span class="art-spark spark-a">✦</span><span class="art-spark spark-b">✧</span><span class="game-tag">' + game.tag + '</span></div>' +
      '<div class="game-card-body"><div class="game-category">' + game.category + '</div><h3>' + game.title + '</h3><p>' + game.description + '</p><div class="game-card-bottom"><span>' + game.duration + '</span><button class="play-button" data-game="' + game.id + '">Play now <b>↗</b></button></div></div>' +
      '</article>';
  }

  function homeMarkup() {
    return '<div class="eyebrow"><span class="eyebrow-dot"></span> YOUR PERSONAL PLAYSPACE</div>' +
      '<div class="welcome-row"><div><h1>A little fun.<br><em>A fresh escape.</em></h1><p class="lead">Welcome to Raddy Anna — pick a game, take a break and enjoy the moment.</p></div><div class="welcome-stamp"><span>✦</span><small>MADE FOR<br>PLAY</small></div></div>' +
      '<section class="hero-banner"><div class="hero-copy"><div class="hero-kicker">THE LOUNGE IS OPEN</div><h2>Find your<br><i>next little adventure.</i></h2><p>Four original free-play experiences. No deposits, no stakes and no cash prizes — just games.</p><button class="hero-button" data-view="games">Enter the game lounge <span>↗</span></button></div><div class="hero-art"><div class="hero-ring ring-one"></div><div class="hero-ring ring-two"></div><div class="hero-gem">✧</div><div class="hero-chip chip-one">✦</div><div class="hero-chip chip-two">◈</div><div class="hero-glow"></div></div></section>' +
      '<div class="section-heading"><div><div class="eyebrow">PICK YOUR MOOD</div><h2>Featured games</h2></div><button class="text-link" data-view="games">View all <span>→</span></button></div>' +
      '<div class="game-grid">' + games.slice(0, 3).map(g => gameCard(g, false)).join('') + '</div>' +
      '<div class="session-strip"><div class="session-icon">✧</div><div><strong>Your session</strong><span>Progress stays in this browser tab only.</span></div><div class="session-stat"><b id="completedCount">0</b><small>GAMES PLAYED</small></div></div>' +
      '<p class="safety-note"><b>Free-play notice</b> · Raddy Anna is an independent entertainment demo. It has no real-money betting, deposits, withdrawals, redeemable points or cash prizes.</p>';
  }

  function gamesMarkup() {
    return '<div class="eyebrow"><span class="eyebrow-dot"></span> CHOOSE YOUR EXPERIENCE</div><div class="page-title-row"><div><h1>The game lounge</h1><p class="lead">A small collection of original arcade-style games, ready to play.</p></div><div class="collection-count"><b>04</b><span>GAMES</span></div></div>' +
      '<div class="game-grid all-games">' + games.map(g => gameCard(g, false)).join('') + '</div>' +
      '<p class="safety-note"><b>All games are free-play.</b> No betting, stake, cash-out, deposits, prizes or redeemable rewards are available.</p>';
  }

  function arcadeMarkup() {
    return '<div class="eyebrow"><span class="eyebrow-dot"></span> HOW THE LOUNGE WORKS</div><h1>Play your way.</h1><p class="lead">Quick rounds, simple controls and a clean experience on mobile or desktop.</p>' +
      '<div class="guide-grid"><article class="guide-card"><span class="guide-number">01</span><div class="guide-icon">✺</div><h3>Golden Reels</h3><p>Start a free visual spin and enjoy a colourful reel reveal. It does not award points or prizes.</p></article>' +
      '<article class="guide-card"><span class="guide-number">02</span><div class="guide-icon">🐉</div><h3>Dragon & Tiger</h3><p>Match themed symbols in a memory board. Find every pair to complete the challenge.</p></article>' +
      '<article class="guide-card"><span class="guide-number">03</span><div class="guide-icon">✈</div><h3>Aviator Sky Dash</h3><p>Watch the plane move and tap the beacon at the right moment. No multiplier or cash-out features.</p></article>' +
      '<article class="guide-card"><span class="guide-number">04</span><div class="guide-icon">🗝</div><h3>Ali Baba Treasure Vault</h3><p>Use the clue to select the matching door. A short logic puzzle, not a chance-based prize game.</p></article></div>' +
      '<div class="rules-panel"><div class="rules-symbol">✓</div><div><h3>Built for entertainment</h3><p>No money is required to play. There are no deposits, wagers, withdrawals, redeemable coins, cash prizes or payment links. Session progress is temporary and clears when you leave or refresh the page.</p></div></div>';
  }

  function render(viewName) {
    state.view = viewName;
    const pages = { home: homeMarkup, games: gamesMarkup, arcade: arcadeMarkup };
    const titles = { home: 'OVERVIEW', games: 'GAME LOUNGE', arcade: 'ARCADE GUIDE' };
    view.innerHTML = (pages[viewName] || homeMarkup)();
    $('#breadcrumbText').textContent = titles[viewName] || titles.home;
    document.querySelectorAll('.nav-link').forEach(button => {
      button.classList.toggle('active', button.dataset.view === viewName);
    });
    updateStats();
    $('#sidebar').classList.remove('open');
  }

  function openGameShell(game, markup) {
    clearInterval(gameTimer);
    dialogContent.innerHTML = '<div class="dialog-kicker">' + game.category + '</div><h2 id="dialogTitle">' + game.title + '</h2><p class="dialog-description">' + game.description + '</p>' + markup;
    if (!dialog.open) dialog.showModal();
  }

  function closeGame() {
    clearInterval(gameTimer);
    if (dialog.open) dialog.close();
  }

  function startReels() {
    const game = games[0];
    const symbols = ['✦', '◈', '☼', '❖', '✧', '♢'];
    openGameShell(game, '<div class="reel-stage"><div class="reel-window"><span id="reelA">✦</span><span id="reelB">◈</span><span id="reelC">☼</span></div><div class="reel-caption" id="reelCaption">Ready for a little visual sparkle?</div></div><button class="dialog-action" id="spinButton">Spin the reels <span>✧</span></button><p class="game-disclaimer">Visual-only reel animation. No stake, balance, payout or prize.</p>');
    $('#spinButton').addEventListener('click', function () {
      const button = $('#spinButton');
      if (button.disabled) return;
      button.disabled = true;
      button.textContent = 'Spinning…';
      $('#reelCaption').textContent = 'The reels are turning…';
      let ticks = 0;
      gameTimer = setInterval(function () {
        $('#reelA').textContent = symbols[Math.floor(Math.random() * symbols.length)];
        $('#reelB').textContent = symbols[Math.floor(Math.random() * symbols.length)];
        $('#reelC').textContent = symbols[Math.floor(Math.random() * symbols.length)];
        ticks += 1;
        if (ticks >= 14) {
          clearInterval(gameTimer);
          $('#reelCaption').textContent = 'A little sparkle for your day. Play again whenever you like.';
          button.disabled = false;
          button.innerHTML = 'Spin again <span>✧</span>';
        }
      }, 95);
    });
  }

  function startDragonMemory() {
    const game = games[1];
    const faces = ['🐉', '🐅', '💎', '👑', '🐉', '🐅', '💎', '👑'];
    const tiles = faces.sort(() => Math.random() - 0.5);
    let open = [];
    let matched = 0;
    let moves = 0;
    let locked = false;
    const tileMarkup = tiles.map((face, index) =>
      '<button class="memory-tile" type="button" data-index="' + index + '" data-face="' + face + '" aria-label="Hidden tile"><span class="tile-back">?</span><span class="tile-face">' + face + '</span></button>'
    ).join('');
    openGameShell(game, '<div class="memory-meta"><span>PAIRS FOUND <b id="pairCount">0 / 4</b></span><span>MOVES <b id="moveCount">0</b></span></div><div class="memory-board">' + tileMarkup + '</div><div class="game-result" id="memoryResult">Find all four matching pairs.</div><button class="dialog-action secondary-action" id="memoryReset">New board <span>↻</span></button><p class="game-disclaimer">Memory puzzle only. No stakes or rewards.</p>');
    $('#memoryReset').addEventListener('click', startDragonMemory);
    $('.memory-board').addEventListener('click', function (event) {
      const tile = event.target.closest('.memory-tile');
      if (!tile || locked || tile.classList.contains('matched') || tile.classList.contains('revealed')) return;
      tile.classList.add('revealed');
      tile.setAttribute('aria-label', 'Revealed ' + tile.dataset.face);
      open.push(tile);
      if (open.length === 2) {
        moves += 1;
        $('#moveCount').textContent = String(moves);
        if (open[0].dataset.face === open[1].dataset.face) {
          open.forEach(item => item.classList.add('matched'));
          matched += 1;
          $('#pairCount').textContent = matched + ' / 4';
          open = [];
          if (matched === 4) {
            $('#memoryResult').textContent = 'All pairs found in ' + moves + ' moves. Great memory!';
            finishGame('Dragon & Tiger memory board completed.');
          }
        } else {
          locked = true;
          gameTimer = setTimeout(function () {
            open.forEach(item => {
              item.classList.remove('revealed');
              item.setAttribute('aria-label', 'Hidden tile');
            });
            open = [];
            locked = false;
          }, 700);
        }
      }
    });
  }

  function startSkyDash() {
    const game = games[2];
    openGameShell(game, '<div class="sky-instructions">Tap <b>HIT BEACON</b> when the plane reaches the glowing zone.</div><div class="sky-track" id="skyTrack"><div class="sky-cloud cloud-one"></div><div class="sky-cloud cloud-two"></div><div class="sky-target" id="skyTarget"></div><div class="sky-plane" id="skyPlane">✈</div></div><div class="sky-readout" id="skyReadout">READY WHEN YOU ARE</div><button class="dialog-action" id="skyStart">Start flight <span>↗</span></button><p class="game-disclaimer">One-tap reaction challenge. No multiplier, cash-out, stake or prize.</p>');
    let startTime = 0;
    let target = 68;
    let active = false;
    const plane = $('#skyPlane');
    const readout = $('#skyReadout');
    $('#skyTarget').style.left = target + '%';
    $('#skyStart').addEventListener('click', function () {
      if (active) return;
      active = true;
      target = 55 + Math.floor(Math.random() * 28);
      $('#skyTarget').style.left = target + '%';
      plane.style.transition = 'none';
      plane.style.left = '4%';
      readout.textContent = 'FLIGHT IN PROGRESS…';
      $('#skyStart').textContent = 'Hit beacon';
      startTime = performance.now();
      requestAnimationFrame(function () {
        plane.style.transition = 'left 3.2s linear';
        plane.style.left = '94%';
      });
      gameTimer = setTimeout(function () {
        if (!active) return;
        active = false;
        readout.textContent = 'Beacon passed. Try another flight!';
        $('#skyStart').textContent = 'Try again';
      }, 3250);
    });
    $('#skyStart').addEventListener('click', function () {
      if (!active) return;
      const rect = $('#skyTrack').getBoundingClientRect();
      const planeRect = plane.getBoundingClientRect();
      const targetRect = $('#skyTarget').getBoundingClientRect();
      const planeCenter = planeRect.left + planeRect.width / 2;
      const targetCenter = targetRect.left + targetRect.width / 2;
      const distance = Math.abs(planeCenter - targetCenter);
      const elapsed = Math.round(performance.now() - startTime);
      if (distance <= rect.width * 0.055) {
        active = false;
        clearTimeout(gameTimer);
        state.bestReaction = state.bestReaction === null ? elapsed : Math.min(state.bestReaction, elapsed);
        readout.textContent = 'BEACON HIT · ' + elapsed + ' ms';
        $('#skyStart').textContent = 'Fly again';
        finishGame('Sky Dash beacon reached!');
      } else {
        readout.textContent = distance < rect.width * 0.13 ? 'So close — tap as the plane enters the glow.' : 'Not at the beacon yet — keep watching!';
      }
    });
  }

  function startAliPuzzle() {
    const game = games[3];
    const rounds = [
      { clue: 'I shine at night and guide a traveller. Which door is mine?', answer: 'moon', labels: [['☀', 'Sun'], ['☾', 'Moon'], ['✿', 'Flower']] },
      { clue: 'I have a crown of light and brighten the day. Find me.', answer: 'sun', labels: [['☾', 'Moon'], ['☀', 'Sun'], ['♢', 'Gem']] },
      { clue: 'I am precious, sparkling and cut into many bright faces.', answer: 'gem', labels: [['♢', 'Gem'], ['✿', 'Flower'], ['☀', 'Sun']] }
    ];
    let round = 0;
    let solved = 0;
    function drawRound() {
      const item = rounds[round % rounds.length];
      openGameShell(game, '<div class="vault-scene"><div class="vault-gate">𓊝</div><div class="vault-level">RIDDLE ' + (round + 1) + '</div><h3 id="vaultClue">' + item.clue + '</h3><div class="door-grid">' + item.labels.map(entry => '<button class="vault-door" type="button" data-answer="' + entry[1].toLowerCase() + '"><span>' + entry[0] + '</span><b>' + entry[1] + '</b></button>').join('') + '</div><div class="game-result" id="vaultResult">Choose the door that matches the clue.</div></div><p class="game-disclaimer">Logic puzzle only. No random payout, stake or prize.</p>');
      $('.door-grid').addEventListener('click', function (event) {
        const button = event.target.closest('.vault-door');
        if (!button || button.disabled) return;
        if (button.dataset.answer === item.answer) {
          button.classList.add('correct');
          $('.game-result').textContent = 'Correct! The treasure clue is solved.';
          solved += 1;
          finishGame('Ali Baba clue solved.');
          setTimeout(function () {
            round += 1;
            drawRound();
          }, 800);
        } else {
          button.classList.add('wrong');
          button.disabled = true;
          $('.game-result').textContent = 'That door does not match. Try another clue door.';
        }
      });
    }
    drawRound();
  }

  function launchGame(id) {
    const launchers = { reels: startReels, dragon: startDragonMemory, sky: startSkyDash, ali: startAliPuzzle };
    if (launchers[id]) launchers[id]();
  }

  document.addEventListener('click', function (event) {
    const viewButton = event.target.closest('[data-view]');
    if (viewButton) {
      render(viewButton.dataset.view);
      return;
    }
    const gameButton = event.target.closest('[data-game]');
    if (gameButton) {
      launchGame(gameButton.dataset.game);
      return;
    }
  });

  $('#menuButton').addEventListener('click', function () {
    $('#sidebar').classList.toggle('open');
  });
  $('#dialogClose').addEventListener('click', closeGame);
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) closeGame();
  });
  dialog.addEventListener('close', function () {
    clearInterval(gameTimer);
  });

  $('#year').textContent = String(new Date().getFullYear());
  render('home');
})();