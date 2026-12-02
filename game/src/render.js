// Rendering only: the game's state in, DOM out. Every screen is plain HTML text
// (crisp at any size, readable when the screenshots shrink), styled by styles.css.
// No game rule lives here: render reads state and writes the page, nothing else.
import { ROUNDS, SPARKS } from './config.js';
import { SCREEN_END, SCREEN_PLAY, SCREEN_START, currentWord } from './state.js';

function sparksRow(sparks) {
  let out = '';
  for (let i = 0; i < SPARKS; i += 1) out += i < sparks ? '✦ ' : '✧ ';
  return out.trim();
}

function hud(game) {
  return `<header class="hud">
    <div class="hud-box"><span class="hud-label">SCORE</span><span class="hud-value">${game.score}</span></div>
    <div class="hud-box"><span class="hud-label">ROUND</span><span class="hud-value">${Math.min(game.roundIndex + 1, ROUNDS)} / ${ROUNDS}</span></div>
    <div class="hud-box"><span class="hud-label">STREAK</span><span class="hud-value">x${Math.min(5, Math.max(1, game.streak))} 🔥</span></div>
    <div class="hud-box"><span class="hud-label">SPARKS</span><span class="hud-value sparks">${sparksRow(game.sparks)}</span></div>
  </header>`;
}

function startScreen(game) {
  return `<main class="panel">
    <p class="eyebrow">⚗️ A WORD-FORGING GAME ⚗️</p>
    <h1>Compound<br>Cauldron</h1>
    <p class="tagline">Two fragments go in. One real word comes out — if you pick right.</p>
    <section class="rules"><h2>HOW TO PLAY</h2><ol>
      <li><b>Read the clue</b> — it describes one compound word.</li>
      <li><b>Click two fragments</b> in the tray to forge that word.</li>
      <li><b>Correct forge:</b> +100 points, a speed bonus, and your streak multiplier grows (x1 → x5).</li>
      <li><b>Wrong forge:</b> you lose a spark. Lose all 3 sparks and the cauldron goes cold.</li>
    </ol></section>
    <p class="twist">✨ THE TWIST: every tray hides decoys that sound right — HIVE + SUN makes nothing. Only the clue tells you which two fragments truly belong together.</p>
    <p class="controls">CONTROLS — mouse: click fragments &nbsp;•&nbsp; keys 1–8: pick a fragment &nbsp;•&nbsp; R: re-deal the tray &nbsp;•&nbsp; Enter: start</p>
    <p class="rounds">6 rounds • 3 sparks • best score ${game.best}</p>
    <button class="big-btn" data-action="start">▶ &nbsp;START FORGING</button>
  </main>`;
}

function playScreen(game) {
  const entry = currentWord(game);
  const forged = game.selected.length > 0 ? game.selected[0] + ' + ?' : '— + —';
  const tiles = game.tray.map((frag, i) => {
    const hot = game.selected.includes(frag) ? ' hot' : '';
    return `<button class="tile${hot}" data-fragment="${frag}" data-index="${i + 1}">${frag}<span class="key">${i + 1}</span></button>`;
  }).join('');
  const feedClass = game.feedbackKind === 'good' ? 'feedback good' : game.feedbackKind === 'bad' ? 'feedback bad' : 'feedback';
  return `${hud(game)}
  <main class="play">
    <p class="clue-label">🔮 THE CLUE SAYS…</p>
    <p class="clue">“${entry.clue}”</p>
    <p class="forged-label">FORGED SO FAR</p>
    <p class="forged">${forged}</p>
    <div class="tray">${tiles}</div>
    <p class="${feedClass}">${game.feedback || 'Pick two fragments to forge the word.'}</p>
    <p class="hint-line">Click two fragments — or press 1–8. R re-deals the tray. ${ROUNDS - game.roundIndex} round${ROUNDS - game.roundIndex === 1 ? '' : 's'} left after this one.</p>
  </main>`;
}

function endScreen(game) {
  const words = game.forged.length > 0 ? game.forged.join(' • ') : 'None forged — the cauldron stayed cold.';
  const verdict = game.sparks > 0 ? '🏆 Cauldron mastered!' : '💨 Out of sparks — the cauldron went cold.';
  return `<main class="panel">
    <p class="eyebrow">✨ THE BREW IS DONE ✨</p>
    <h1>${verdict}</h1>
    <p class="final-score">FINAL SCORE<br><span>${game.score}</span></p>
    <p class="stats">Best streak: x${Math.min(5, Math.max(1, game.bestStreak))} &nbsp;•&nbsp; Sparks left: ${game.sparks} &nbsp;•&nbsp; Best ever: ${game.best}</p>
    <section class="rules"><h2>WORDS YOU FORGED</h2><p class="forged-list">${words}</p></section>
    <p class="tagline">Forged ${game.forged.length} of ${ROUNDS} words. Play again and beat ${game.score}!</p>
    <button class="big-btn" data-action="restart">↻ &nbsp;FORGE AGAIN</button>
  </main>`;
}

/** Paint the whole screen for the game's current state. */
export function render(game, root) {
  if (game.screen === SCREEN_START) root.innerHTML = startScreen(game);
  else if (game.screen === SCREEN_PLAY) root.innerHTML = playScreen(game);
  else if (game.screen === SCREEN_END) root.innerHTML = endScreen(game);
}
