---
title: Puzzles
order: 47
group: Games
intro: Games that sit still and wait for you. You can really play every one of them, with a mouse, a finger or the arrow keys.
ink: vermilion
cover: chess-board 600
---

## Chess board
Press a piece and it shows where it can go.
> Build the puzzle of the day for a chess club's website.
- Pick a piece up and dots mark every square it's allowed to reach.
- You can press or drag, whichever comes first to hand.
- It says what just happened in words, not in "Qh7+".
- The pieces are drawn, and you can tell a bishop from a pawn at a glance.
Avoid: a green felt table, a move list with no board, taking a wrong move back with no word why.
Done: a beginner solves it on the third go.
Also: chess puzzle, checkers, draughts, board game, grid game
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-chess { --w: 25rem; } .u-chess .board { display: grid; grid-template-columns: repeat(8, 1fr); border: 3px solid #17191c; border-radius: 4px; overflow: hidden; touch-action: none; } .u-chess .board button { position: relative; aspect-ratio: 1; min-width: 0; padding: 0; background: #fffaf0; border: 0; cursor: pointer; } .u-chess .board .dark { background: #e39a78; } .u-chess .board .from { background: #f8b62b; } .u-chess .board .can::after { content: ""; position: absolute; inset: 34%; background: #17191c; border-radius: 50%; } .u-chess .board .can:has(svg)::after { inset: 5%; background: none; border: 4px solid #17191c; } .u-chess .board button:focus-visible { outline: 4px solid #2f55e0; outline-offset: -4px; z-index: 1; } .u-chess .board svg { height: 100%; pointer-events: none; } .u-chess footer { display: flex; align-items: center; justify-content: space-between; gap: 14px; min-height: 56px; margin-top: 12px; } .u-chess footer .u-btn { flex: none; }
</style>
<section class="u-box u-chess"><div class="board" role="grid" aria-label="Chess board"></div><footer><h3 role="status"></h3><button type="button" class="u-btn">Start again</button></footer></section>
<script>
const shapes = { p: '<circle cx="50" cy="34" r="14"/><path d="M40 48h20l6 30H34zM26 78h48v10H26z"/>', r: '<path d="M28 18h12v8h6v-8h8v8h6v-8h12v22H28zM34 40h32l4 38H30zM24 78h52v10H24z"/>', b: '<path d="M50 12q22 22 14 40H36q-8-18 14-40zM54 26 46 40M38 52h24l6 26H32zM24 78h52v10H24z"/>', n: '<path d="M30 78q0-22 18-34L32 50l-8-12 22-22 4-6 6 8q24 12 18 60zM24 78h52v10H24z"/>', q: '<path d="m24 26 14 20 12-30 12 30 14-20-8 52H32zM24 78h52v10H24z"/>', k: '<path d="M50 8v18M41 16h18M50 26q26-4 20 24-2 12-6 28H36q-4-16-6-28-6-28 20-24zM24 78h52v10H24z"/>' }, names = { p: 'pawn', r: 'castle', b: 'bishop', n: 'knight', q: 'queen', k: 'king' };
const start = '......k.' + '.....ppp' + 'p.......' + '.p......' + '........' + '..P..N..' + 'PP...PPP' + '...R..K.', root = document.querySelector('.u-chess'), board = root.querySelector('.board'), say = root.querySelector('h3'), white = c => c !== '.' && c === c.toUpperCase(), file = i => i % 8, rank = i => i / 8 | 0; let men, held, over;
const rays = { r: [[1, 0], [-1, 0], [0, 1], [0, -1]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]] }; rays.q = rays.k = [...rays.r, ...rays.b];
const reach = i => { const c = men[i], kind = c.toLowerCase(), side = white(c), out = [], at = (x, y) => x < 0 || y < 0 || x > 7 || y > 7 ? null : y * 8 + x, x = file(i), y = rank(i); if (kind === 'p') { const way = side ? -1 : 1, one = at(x, y + way); if (one !== null && men[one] === '.') { out.push(one); const two = at(x, y + 2 * way); if (y === (side ? 6 : 1) && men[two] === '.') out.push(two); } for (const dx of [-1, 1]) { const t = at(x + dx, y + way); if (t !== null && men[t] !== '.' && white(men[t]) !== side) out.push(t); } return out; } if (kind === 'n') return [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].map(([a, b]) => at(x + a, y + b)).filter(t => t !== null && (men[t] === '.' || white(men[t]) !== side)); for (const [a, b] of rays[kind]) for (let n = 1; n < (kind === 'k' ? 2 : 8); n++) { const t = at(x + a * n, y + b * n); if (t === null || (men[t] !== '.' && white(men[t]) === side)) break; out.push(t); if (men[t] !== '.') break; } return out; };
board.innerHTML = Array.from({ length: 64 }, (_, i) => `<button type="button" role="gridcell" class="${(file(i) + rank(i)) % 2 ? 'dark' : ''}" tabindex="${i === 59 ? 0 : -1}"></button>`).join(''); const cells = [...board.children];
const show = () => { const can = held === null ? [] : reach(held); cells.forEach((b, i) => { const c = men[i]; b.classList.toggle('from', i === held); b.classList.toggle('can', can.includes(i)); b.ariaLabel = `${'abcdefgh'[file(i)]}${8 - rank(i)}${c === '.' ? '' : `, ${white(c) ? 'white' : 'black'} ${names[c.toLowerCase()]}`}${can.includes(i) ? ', can go here' : ''}`; b.innerHTML = c === '.' ? '' : `<svg viewBox="7 5 86 86" aria-hidden="true" fill="${white(c) ? '#fff' : '#17191c'}" stroke="#17191c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${shapes[c.toLowerCase()]}</svg>`; }); };
const move = to => { const from = held, c = men[from]; held = null; if (from === to || !reach(from).includes(to)) { show(); return; } men[to] = c; men[from] = '.'; over = c === 'R' && to === 3; say.textContent = over ? 'Checkmate. The king’s own pawns shut him in.' : c === 'R' && rank(to) < 3 ? 'Close. He gets away. Look at the back row.' : `The ${names[c.toLowerCase()]} doesn’t do it. Start again?`; if (!over) over = 'no'; show(); };
const press = i => { if (over) return; if (held !== null && (reach(held).includes(i) || i === held)) move(i); else if (white(men[i])) { held = i; show(); } else { held = null; show(); } }, reset = () => { men = [...start]; held = null; over = false; say.textContent = 'White wins in one move'; show(); };
let drop; board.addEventListener('pointerdown', event => { const i = cells.indexOf(event.target.closest('button')); if (i < 0) return; drop = i; const was = held; press(i); if (held === was) drop = -1; }); board.addEventListener('pointerup', event => { const i = cells.indexOf(document.elementFromPoint(event.clientX, event.clientY)?.closest('.u-chess .board button')); if (held !== null && i >= 0 && i !== drop && drop >= 0) press(i); });
board.addEventListener('keydown', event => { const i = cells.indexOf(event.target), by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[event.key]; if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); press(i); } if (by && cells[i + by] && !(Math.abs(by) === 1 && rank(i) !== rank(i + by))) { event.preventDefault(); cells[i].tabIndex = -1; cells[i + by].tabIndex = 0; cells[i + by].focus(); } }); root.querySelector('footer button').addEventListener('click', reset); reset();
</script>
```

## Noughts and crosses
Three in a row, against someone who's nearly good.
> Build the "while you wait" game for a dentist's waiting room screen.
- You always go first, because you've got a tooth out.
- Marks look drawn by hand, and a line goes through the winning three.
- It makes a mistake about one time in four, so you can win.
- The score's kept for as long as you're sat there.
Avoid: an unbeatable opponent, a "Play vs Computer" menu, confetti.
Done: somebody misses their name being called.
Also: tic-tac-toe, three in a row, XO
Stage: 480
```html
<style>
/*kit*/
/*btn*/
.u-oxo { --w: 18rem; } .u-oxo .grid { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); margin-bottom: 14px; } .u-oxo .grid button { aspect-ratio: 1; padding: 14%; background: none; border: solid #17191c; border-width: 0 5px 5px 0; cursor: pointer; } .u-oxo .grid button:nth-child(3n) { border-right: 0; } .u-oxo .grid button:nth-child(n+7) { border-bottom: 0; } .u-oxo .grid button:not(:disabled):hover { background: #fff6; } .u-oxo svg { fill: none; stroke: var(--u-accent); stroke-width: 13; stroke-linecap: round; } .u-oxo .o svg { stroke: #2745bd; } .u-oxo svg path { stroke-dasharray: 300; animation: u-oxo .35s ease-out; } @keyframes u-oxo { from { stroke-dashoffset: 300; } } .u-oxo .line { position: absolute; inset: 0; pointer-events: none; } .u-oxo .line path { stroke: #17191c; stroke-width: 3.5; } .u-oxo footer { display: flex; justify-content: space-between; align-items: center; gap: 10px; min-height: 48px; } .u-oxo footer p { margin-top: 2px; }
</style>
<section class="u-box u-oxo"><div class="grid" role="group" aria-label="Board"></div><footer><div role="status"><h3></h3><p></p></div><button type="button" class="u-btn" hidden>Again</button></footer></section>
<script>
const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], root = document.querySelector('.u-oxo'), grid = root.querySelector('.grid'), again = root.querySelector('footer button'); let cells, wait, score = [0, 0];
const won = (who, b = cells) => lines.find(l => l.every(i => b[i] === who)), free = () => cells.flatMap((c, i) => c ? [] : [i]), place = ['top left', 'top middle', 'top right', 'middle left', 'middle', 'middle right', 'bottom left', 'bottom middle', 'bottom right'];
const show = () => { const line = won('x') ?? won('o'), done = line || !free().length; grid.innerHTML = cells.map((c, i) => `<button type="button" class="${c}" aria-label="${place[i]}, ${{ x: 'cross', o: 'nought' }[c] ?? 'empty'}" ${c || done || wait ? 'disabled' : ''}>${c ? `<svg viewBox="0 0 100 100" aria-hidden="true">${c === 'x' ? '<path d="M12 10q30 42 76 80"/><path d="M90 14Q58 40 10 88"/>' : '<path d="M56 8Q8 10 10 54t44 36q40-4 36-46T46 12"/>'}</svg>` : ''}</button>`).join('') + (line ? `<svg class="line" viewBox="0 0 90 90" aria-hidden="true"><path d="M${line[0] % 3 * 30 + 15} ${(line[0] / 3 | 0) * 30 + 15}L${line[2] % 3 * 30 + 15} ${(line[2] / 3 | 0) * 30 + 15}"/></svg>` : ''); root.querySelector('h3').textContent = won('x') ? 'You got it' : won('o') ? 'It got you' : done ? 'Nobody wins' : wait ? 'It’s thinking' : 'Your go'; root.querySelector('p').textContent = `You ${score[0]}, it ${score[1]}`; again.hidden = !done; };
const reply = () => { const spots = free(), wins = who => spots.find(i => won(who, cells.with(i, who))); const pick = Math.random() < .25 ? undefined : wins('o') ?? wins('x') ?? (cells[4] ? undefined : 4); cells[pick ?? spots[Math.random() * spots.length | 0]] = 'o'; wait = false; if (won('o')) score[1]++; show(); };
grid.addEventListener('click', event => { const i = [...grid.children].indexOf(event.target.closest('button')); if (i < 0 || cells[i] || wait) return; cells[i] = 'x'; if (won('x')) score[0]++; wait = !won('x') && free().length > 0; show(); if (wait) setTimeout(reply, 550); }); const reset = () => { cells = Array(9).fill(''); wait = false; show(); }; again.addEventListener('click', reset); reset(); cells[4] = 'x'; cells[0] = 'o'; show();
</script>
```

## Crossword
Type, and it knows which way you're going.
> Build the mini crossword for a local paper's website.
- The clue you're on is big, right under the grid, so you never look away.
- Typing moves you along. Pressing the same square again turns you round.
- Finished words go solid. Wrong letters are only pointed out if you ask.
- Backspace goes back, like it should.
Avoid: a list of forty clues on a phone, red squares while you're thinking, a timer.
Done: it's finished before the toast.
Also: word puzzle, mini crossword, clue, word grid
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
.u-cross { --w: 23rem; } .u-cross .grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2px; padding: 3px; background: #17191c; border-radius: 6px; } .u-cross label { color: #17191c; position: relative; aspect-ratio: 1; background: #fff; } .u-cross label.word { background: #ffe08a; } .u-cross label:has(:focus) { background: #f8b62b; } .u-cross label b { position: absolute; left: 5px; top: 2px; font-size: .875rem; } .u-cross input { width: 100%; height: 100%; padding: 8px 0 0; font: 800 2rem/1 var(--u-font); text-align: center; color: #17191c; caret-color: transparent; background: none; border: 0; border-radius: 0; } .u-cross input:focus-visible { outline: 3px solid #17191c; outline-offset: -3px; } .u-cross .bad input { color: #b0300c; text-decoration: line-through 4px; } .u-cross .clue { min-height: 4.6rem; margin: 14px 0 10px; } .u-cross .clue p { margin-bottom: 2px; font-weight: 650; }
</style>
<section class="u-box u-cross"><div class="grid" role="group" aria-label="Crossword"></div><div class="clue" role="status"><p></p><h3></h3></div><button type="button" class="u-btn">Check it</button></section>
<script>
const letters = ['SCARF', 'H.L.E', 'EAGLE', 'E.A.D', 'PIERS'].join(''), numbers = { 0: 1, 2: 2, 4: 3, 10: 4, 20: 5 }, clues = { '0a': 'Wrong thing to wear near a sewing machine', '10a': 'Bird that gets all the flags', '20a': 'Brighton’s had three', '0d': 'Counted by people who can’t sleep', '2d': 'What the pond turns into', '4d': 'Gives tea to' }, root = document.querySelector('.u-cross'), grid = root.querySelector('.grid'); let down = false, at = 0;
grid.innerHTML = [...letters].map((c, i) => c === '.' ? '<span></span>' : `<label>${numbers[i] ? `<b>${numbers[i]}</b>` : ''}<input maxlength="2" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="Row ${(i / 5 | 0) + 1}, column ${i % 5 + 1}"></label>`).join(''); const cells = [...grid.children], box = i => cells[i]?.querySelector('input');
const word = (i, d) => { const step = d ? 5 : 1, line = d ? i % 5 : (i / 5 | 0) * 5, all = [0, 1, 2, 3, 4].map(n => line + n * step).filter(n => letters[n] !== '.'); return all.length > 2 ? all : null; };
const show = () => { if (!word(at, down)) down = !down; const w = word(at, down); cells.forEach((c, i) => c.classList.toggle('word', w.includes(i))); root.querySelector('.clue p').textContent = `${numbers[w[0]]} ${down ? 'down' : 'across'}, ${w.length} letters`; root.querySelector('h3').textContent = [...letters].every((c, i) => c === '.' || box(i).value === c) ? 'That’s all of them. Go and have your toast.' : clues[`${w[0]}${down ? 'd' : 'a'}`]; };
const hop = (from, way) => { const w = word(from, down), n = w[w.indexOf(from) + way]; if (n !== undefined) box(n).focus(); };
cells.forEach((cell, i) => { const input = box(i); if (!input) return; input.addEventListener('pointerdown', () => { if (at === i && document.activeElement === input && word(i, !down)) { down = !down; show(); } }); input.addEventListener('focus', () => { at = i; show(); }); input.addEventListener('input', () => { input.value = input.value.slice(-1).toUpperCase().replace(/[^A-Z]/, ''); cell.classList.remove('bad'); if (input.value) hop(i, 1); show(); }); input.addEventListener('keydown', event => { if (event.key === 'Backspace' && !input.value) { event.preventDefault(); hop(i, -1); } const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [-5, 1], ArrowDown: [5, 1] }[event.key]; if (by) { event.preventDefault(); if (word(i, !!by[1])) down = !!by[1]; let n = i + by[0]; while (cells[n] && !box(n)) n += by[0]; if (box(n) && (by[1] || (n / 5 | 0) === (i / 5 | 0))) box(n).focus(); show(); } }); });
root.querySelector('button').addEventListener('click', () => cells.forEach((c, i) => c.classList.toggle('bad', !!box(i)?.value && box(i).value !== letters[i]))); [...'SCAR'].forEach((c, i) => { box(i).value = c; }); show();
</script>
```

## Sudoku
It never tells you off. It just doesn't lie.
> Build the daily number puzzle for a coffee company's app.
- Press a square, then a number. Pressing the number again rubs it out.
- Every square with the same number lights up, which is how people solve it.
- Two the same in a row are pointed out at once, in words.
- It counts how many of each number are left.
Avoid: nine by nine on a phone with tiny pencil marks, a mistakes counter, a hint you have to buy.
Done: someone does it every morning for a year.
Also: number puzzle, number grid, logic puzzle, 6x6
Stage: half 600
```html
<style>
/*kit*/
.u-sudoku { --w: 23rem; } .u-sudoku .grid { display: grid; grid-template-columns: repeat(6, 1fr); background: #fff; border: 4px solid #17191c; border-radius: 6px; overflow: hidden; } .u-sudoku .grid button { aspect-ratio: 1; min-width: 0; padding: 0; font: 500 1.625rem/1 var(--u-font); color: #2745bd; background: none; border: solid #b9bfc6; border-width: 0 1px 1px 0; cursor: pointer; } .u-sudoku .grid button:nth-child(3n) { border-right: 3px solid #17191c; } .u-sudoku .grid button:nth-child(6n) { border-right: 0; } .u-sudoku .grid button:nth-child(n+7):nth-child(-n+12), .u-sudoku .grid button:nth-child(n+19):nth-child(-n+24) { border-bottom: 3px solid #17191c; } .u-sudoku .grid .given { font-weight: 850; color: #17191c; } .u-sudoku .grid .same { background: #ffe08a; } .u-sudoku .grid .clash { color: #b0300c; text-decoration: underline 3px; } .u-sudoku .grid .at { background: #f8b62b; } .u-sudoku .grid button:focus-visible { outline: 3px solid #17191c; outline-offset: -4px; } .u-sudoku h3 { min-height: 2.2em; margin: 14px 0 8px; font-size: 1.25rem; } .u-sudoku .keys { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; } .u-sudoku .keys button { display: grid; gap: 2px; padding: 8px 0 6px; font: 800 1.5rem/1 var(--u-font); color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 8px; cursor: pointer; } .u-sudoku .keys small { font: 500 .9375rem/1 var(--u-font); } .u-sudoku .keys button:disabled { background: none; border-color: transparent; color: var(--u-muted); }
</style>
<section class="u-box u-sudoku"><div class="grid" role="grid" aria-label="Number puzzle"></div><h3 role="status"></h3><div class="keys" role="group" aria-label="Numbers"></div></section>
<script>
const solved = '513624624153165432342561436215251346', gaps = '.1..246.4..31.5......56.4...152...46', root = document.querySelector('.u-sudoku'), grid = root.querySelector('.grid'), keys = root.querySelector('.keys'); let nums = [...gaps].map(c => c === '.' ? '' : c), at = 7; nums[7] = solved[7];
const start = [...gaps].map(c => c !== '.'), row = i => i / 6 | 0, col = i => i % 6, box = i => (row(i) / 2 | 0) * 2 + (col(i) / 3 | 0), clash = (a, b) => a !== b && nums[a] && nums[a] === nums[b] && (row(a) === row(b) ? 'row' : col(a) === col(b) ? 'column' : box(a) === box(b) ? 'box' : false);
grid.innerHTML = nums.map(() => '<button type="button" role="gridcell"></button>').join(''); keys.innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<button type="button" data-n="${n}">${n}<small></small></button>`).join(''); const cells = [...grid.children];
const show = () => { cells.forEach((b, i) => { b.textContent = nums[i]; b.tabIndex = i === at ? 0 : -1; b.className = [start[i] && 'given', i === at && 'at', i !== at && nums[at] && nums[i] === nums[at] && 'same', nums.some((_, k) => clash(i, k)) && 'clash'].filter(Boolean).join(' '); b.ariaLabel = `Row ${row(i) + 1}, column ${col(i) + 1}, ${nums[i] || 'empty'}`; }); for (const k of keys.children) { const left = 6 - nums.filter(n => n === k.dataset.n).length; k.lastChild.textContent = left > 0 ? `${left} left` : 'done'; k.disabled = left <= 0 && nums[at] !== k.dataset.n; } const pair = nums.flatMap((_, i) => nums.map((_, k) => i < k && clash(i, k) && [nums[i], clash(i, k)])).find(Boolean); root.querySelector('h3').textContent = pair ? `Two ${pair[0]}s in one ${pair[1]}` : nums.join('') === solved || nums.every(Boolean) ? 'That’s the lot. Same time tomorrow?' : start[at] ? 'That one was there to begin with' : `${nums.filter(n => !n).length} to go`; };
const put = n => { if (start[at]) return; nums[at] = nums[at] === n ? '' : n; show(); }; grid.addEventListener('click', event => { const i = cells.indexOf(event.target); if (i >= 0) { at = i; show(); } }); keys.addEventListener('click', event => { const n = event.target.closest('button')?.dataset.n; if (n) put(n); });
grid.addEventListener('keydown', event => { const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -6, ArrowDown: 6 }[event.key]; if (/^[1-6]$/.test(event.key)) put(event.key); if (event.key === 'Backspace' && !start[at]) { nums[at] = ''; show(); } if (by && cells[at + by]) { event.preventDefault(); at += by; show(); cells[at].focus(); } }); show();
</script>
```

## Word guess
Five letters, six goes.
> Build the daily word game for a library's website.
- Letters turn over one at a time, which is the whole fun of it.
- Right place, wrong place and not in it each have a shape as well as a colour.
- The keyboard remembers what you've ruled out.
- It says how you did like a person would.
Avoid: green and yellow that look the same to one man in twelve, a share grid nobody asked for, words nobody knows.
Done: the whole family does the same one.
Also: wordle, word game, letters, guess the word, on-screen keyboard
Stage: half 620
```html
<style>
/*kit*/
.u-guess { --w: 23rem; } .u-guess h3 { min-height: 1.1em; margin-bottom: 12px; text-align: center; } .u-guess .rows { display: grid; gap: 6px; width: min(270px, 100%); margin: 0 auto 14px; } .u-guess .rows div { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; } .u-guess .rows span { display: grid; place-items: center; aspect-ratio: 1; font-size: 1.75rem; line-height: 1; font-weight: 850; color: #17191c; background: #fff; border: 2px solid #17191c; border-radius: 6px; } .u-guess .no { color: #fff !important; background: #54595f !important; } .u-guess .near { background: #f8b62b !important; border-radius: 50% !important; } .u-guess .yes { color: #fff !important; background: #16794a !important; border-radius: 0 !important; } .u-guess .rows .turn { animation: u-guess .4s; } @keyframes u-guess { 50% { scale: 1 0; } } .u-guess .keys { display: grid; gap: 5px; } .u-guess .keys div { display: flex; justify-content: center; gap: 4px; } .u-guess .keys button { flex: 1 1 0; max-width: 34px; min-width: 0; height: 44px; padding: 0; font: 700 1rem/1 var(--u-font); color: #17191c; background: #fff; border: 1px solid #17191c; border-radius: 6px; cursor: pointer; } .u-guess .keys button[data-k="Enter"], .u-guess .keys button[data-k="Backspace"] { flex: 1.7 1 0; max-width: 60px; }
</style>
<section class="u-box u-guess" tabindex="-1"><h3 role="status">Two down, four to go</h3><div class="rows"></div><div class="keys"></div></section>
<script>
const word = 'PLANT', root = document.querySelector('.u-guess'), rows = root.querySelector('.rows'), keys = root.querySelector('.keys'), say = root.querySelector('h3'), marks = { no: 'not in it', near: 'in the wrong place', yes: 'right' }; let done = ['CHAIR', 'STALE'], now = '', turning = -1;
const judge = g => { const left = [...word]; const out = [...g].map((c, i) => c === word[i] ? (left[i] = '', 'yes') : ''); return out.map((m, i) => { if (m) return m; const at = left.indexOf(g[i]); if (at < 0) return 'no'; left[at] = ''; return 'near'; }); };
keys.innerHTML = ['QWERTYUIOP', 'ASDFGHJKL', '>ZXCVBNM<'].map(r => `<div>${[...r].map(c => c === '>' ? '<button type="button" data-k="Enter">Try</button>' : c === '<' ? '<button type="button" data-k="Backspace" aria-label="Rub out">Del</button>' : `<button type="button" data-k="${c}">${c}</button>`).join('')}</div>`).join('');
const show = () => { rows.innerHTML = Array.from({ length: 6 }, (_, r) => { const g = done[r] ?? (r === done.length ? now.padEnd(5) : '     '), m = done[r] ? judge(g) : []; return `<div>${[...g].map((c, i) => `<span class="${m[i] ?? ''} ${r === turning ? 'turn' : ''}" style="animation-delay: ${i * .12}s" ${m[i] ? `role="img" aria-label="${c}, ${marks[m[i]]}"` : ''}>${c.trim()}</span>`).join('')}</div>`; }).join(''); const best = {}; for (const g of done) judge(g).forEach((m, i) => { if (['no', 'near', 'yes'].indexOf(m) >= ['no', 'near', 'yes'].indexOf(best[g[i]] ?? 'no')) best[g[i]] = m; }); for (const b of keys.querySelectorAll('button')) b.className = best[b.dataset.k] ?? ''; };
const type = k => { if (done.at(-1) === word || done.length === 6) return; turning = -1; if (k === 'Backspace') now = now.slice(0, -1); else if (k === 'Enter') { if (now.length < 5) { say.textContent = `${5 - now.length} more ${now.length === 4 ? 'letter' : 'letters'}`; return; } done.push(now); now = ''; turning = done.length - 1; const won = done.at(-1) === word, n = 6 - done.length; say.textContent = won ? ['', '', 'Two? Really?', 'That was quick', 'Very respectable', 'Got there', 'Just about'][done.length] : n ? `${n} ${n === 1 ? 'go' : 'goes'} left` : `It was ${word.toLowerCase()}`; } else if (/^[A-Z]$/i.test(k) && now.length < 5) now += k.toUpperCase(); show(); };
keys.addEventListener('click', event => { if (event.target.dataset.k) type(event.target.dataset.k); }); root.addEventListener('keydown', event => { if (event.key === 'Enter' && event.target.closest('button')) return; if (event.key === 'Backspace' || event.key === 'Enter' || /^[a-z]$/i.test(event.key) && !event.metaKey && !event.ctrlKey) { event.preventDefault(); type(event.key); } }); show();
</script>
```

## Memory pairs
Turn two over. Were they the same?
> Build the matching game for a children's hospital tablet.
- Twelve cards, six pictures, drawn so they can't be mixed up.
- The two you turned stay up long enough to actually look at.
- Pairs you've found stay face up, so the board gets easier.
- It counts goes, and only compares you with yourself.
Avoid: a timer, sounds you can't turn off, pictures that need reading.
Done: a four-year-old beats their dad.
Also: concentration, matching game, flip cards, snap, pelmanism
Stage: 460
```html
<style>
/*kit*/
/*btn*/
.u-memory-pairs { --w: 20rem; } .u-memory-pairs .cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; } .u-memory-pairs .cards button { position: relative; aspect-ratio: 4 / 5; min-width: 0; padding: 0; background: #b0300c; border: 3px solid #17191c; border-radius: 10px; cursor: pointer; } .u-memory-pairs .cards button:not(.up)::before { content: ""; position: absolute; inset: 12%; border: 3px solid #f8b62b; border-radius: 50%; } .u-memory-pairs .cards .up { background: #fff; } .u-memory-pairs .cards .got { background: #ffe08a; } .u-memory-pairs .cards svg { position: absolute; inset: 8%; width: 84%; height: 84%; } .u-memory-pairs footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 14px; }
</style>
<section class="u-box u-memory-pairs"><div class="cards" role="group" aria-label="Cards"></div><footer><h3 role="status"></h3><button type="button" class="u-btn">Shuffle</button></footer></section>
<script>
const pics = { fish: '<path fill="#2f55e0" d="M8 50q28-40 60 0l22-20v40L68 50q-32 40-60 0z"/><circle cx="28" cy="46" r="4" fill="#17191c"/>', house: '<path fill="#f8b62b" d="M20 46h60v42H20z"/><path fill="#f2542d" d="M10 48 50 12l40 36z"/><path fill="#17191c" d="M42 62h16v26H42z"/>', leaf: '<path fill="#16794a" d="M16 84Q8 22 84 14q4 72-68 70z"/><path d="M16 84 60 38"/>', hat: '<path fill="#7b1832" d="M28 66V22h44v44z"/><path fill="#17191c" d="M8 66h84v12H8z"/><path stroke="#f8b62b" stroke-width="9" d="M28 54h44"/>', moon: '<path fill="#8ecbf5" d="M62 10a42 42 0 1 0 26 60Q48 70 62 10z"/>', cup: '<path fill="#f78fb3" d="M18 30h50v38q0 20-25 20T18 68z"/><path fill="none" d="M68 40q24-2 20 16-4 12-20 10"/>' }, root = document.querySelector('.u-memory-pairs'), box = root.querySelector('.cards'), say = root.querySelector('h3'); let cards, up, got, goes, busy;
const show = () => { [...box.children].forEach((b, i) => { const open = up.includes(i) || got.has(i); b.className = got.has(i) ? 'got up' : open ? 'up' : ''; b.ariaLabel = open ? cards[i] : `Card ${i + 1}, face down`; b.innerHTML = open ? `<svg viewBox="0 0 100 100" aria-hidden="true" stroke="#17191c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${pics[cards[i]]}</svg>` : ''; }); };
const deal = () => { cards = Object.keys(pics).flatMap(k => [k, k]); for (let i = 11; i; i--) { const k = Math.random() * (i + 1) | 0; [cards[i], cards[k]] = [cards[k], cards[i]]; } up = []; got = new Set(); goes = 0; busy = false; box.innerHTML = cards.map(() => '<button type="button"></button>').join(''); say.textContent = 'Turn two over'; show(); };
box.addEventListener('click', event => { const i = [...box.children].indexOf(event.target.closest('button')); if (i < 0 || got.has(i) || up.includes(i) || busy) return; up.push(i); show(); if (up.length < 2) return; goes++; const [a, b] = up; if (cards[a] === cards[b]) { got.add(a).add(b); up = []; say.textContent = got.size === 12 ? `All six, in ${goes} goes` : `Two ${{ leaf: 'leaves', fish: 'fish' }[cards[a]] ?? `${cards[a]}s`}`; show(); } else { say.textContent = 'Not those two'; busy = true; setTimeout(() => { up = []; busy = false; show(); }, 1100); } });
root.querySelector('footer button').addEventListener('click', deal); deal();
// The first go, so there's something to look at.
for (const p of [1, 6]) { const k = cards.findIndex((c, i) => c === 'fish' && i !== 1); [cards[p], cards[k]] = [cards[k], cards[p]]; got.add(p); } goes = 1; say.textContent = 'Two fish'; show();
</script>
```

## Sliding puzzle
One gap, and everything moves through it.
> Build the "you're early" game for a ferry company's waiting page.
- Press a tile next to the gap and it slides in. So does a whole row.
- It's a picture, and the numbers are only there if you want them.
- It's always one you can finish. Half of random ones aren't.
- When it's done the gap fills in and the picture's whole.
Avoid: tiles that jump, a hundred-move minimum, a photo with no landmarks.
Done: the boat comes and someone says "hang on".
Also: fifteen puzzle, tile puzzle, picture tiles
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-sliding-puzzle { --w: 19rem; } .u-sliding-puzzle .frame { position: relative; aspect-ratio: 1; background: #17191c; border: 6px solid #17191c; border-radius: 10px; overflow: hidden; } .u-sliding-puzzle .frame button { position: absolute; width: 33.33%; height: 33.33%; padding: 0; background: none; border: 1px solid #17191c; overflow: hidden; cursor: pointer; transform: translate(calc(var(--x) * 100%), calc(var(--y) * 100%)); transition: transform .16s; } .u-sliding-puzzle .frame b { position: absolute; left: 6px; top: 6px; min-width: 26px; padding: 3px 0; font: 800 1.125rem/1.1 var(--u-font); color: #17191c; background: #fff; border-radius: 5px; } .u-sliding-puzzle .frame button:focus-visible { outline: 4px solid #fff; outline-offset: -6px; } .u-sliding-puzzle footer { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 14px; }
</style>
<section class="u-box u-sliding-puzzle"><div class="frame" role="group" aria-label="Sliding picture"></div><footer><h3 role="status"></h3><button type="button" class="u-btn">Mix it up</button></footer></section>
<script>
const art = '<path fill="#f8b62b" d="M0 0h300v300H0z"/><circle cx="222" cy="74" r="44" fill="#fffaf0"/><path fill="#2f55e0" d="M0 180h300v120H0z"/><path fill="#8ecbf5" d="M0 206h300v10H0zM0 240h300v10H0zM0 274h300v10H0z"/><g stroke="#17191c" stroke-width="5" stroke-linejoin="round"><path fill="#fff" d="M50 116h170v46H50z"/><path fill="#f2542d" d="M100 40h36v76h-36zM156 58h30v58h-30z"/><path fill="#17191c" d="M100 40h36v16h-36zM156 58h30v14h-30z"/><path fill="#7b1832" d="M14 160h262l-34 62H48z"/></g><g fill="#17191c"><circle cx="78" cy="138" r="9"/><circle cx="112" cy="138" r="9"/><circle cx="146" cy="138" r="9"/><circle cx="180" cy="138" r="9"/></g>', root = document.querySelector('.u-sliding-puzzle'), frame = root.querySelector('.frame'), say = root.querySelector('h3'); let at, moves;
// at[place] is the tile sitting there. Tile 8 is the gap.
frame.innerHTML = Array.from({ length: 9 }, (_, t) => `<button type="button" data-t="${t}" aria-label="Tile ${t + 1}"><svg viewBox="${t % 3 * 100} ${(t / 3 | 0) * 100} 100 100" aria-hidden="true">${art}</svg><b>${t + 1}</b></button>`).join(''); const tiles = [...frame.children];
const show = () => { const done = at.every((t, i) => t === i); at.forEach((t, i) => { tiles[t].style.setProperty('--x', i % 3); tiles[t].style.setProperty('--y', i / 3 | 0); }); tiles[8].hidden = !done; for (const t of tiles) t.lastChild.hidden = done; say.textContent = done ? moves ? `Done, in ${moves}` : 'All aboard' : moves ? `${moves} ${moves === 1 ? 'move' : 'moves'}` : 'Nearly there'; };
const push = place => { const gap = at.indexOf(8), same = (place / 3 | 0) === (gap / 3 | 0), step = same ? Math.sign(place - gap) : place % 3 === gap % 3 ? 3 * Math.sign(place - gap) : 0; if (!step) return false; for (let g = gap; g !== place; g += step) at[g] = at[g + step]; at[place] = 8; return true; };
frame.addEventListener('click', event => { const t = event.target.closest('button')?.dataset.t; if (t !== undefined && push(at.indexOf(+t))) { moves++; show(); } }); frame.addEventListener('keydown', event => { const gap = at.indexOf(8), from = { ArrowLeft: gap % 3 < 2 && gap + 1, ArrowRight: gap % 3 && gap - 1, ArrowUp: gap < 6 && gap + 3, ArrowDown: gap > 2 && gap - 3 }[event.key]; if (event.key.startsWith('Arrow')) event.preventDefault(); if (from !== undefined && from !== false && !(from === 0 && !gap) && push(from)) { moves++; show(); } });
root.querySelector('footer button').addEventListener('click', () => { for (let n = 0; n < 80;) { const gap = at.indexOf(8), to = [gap - 3, gap + 3, gap % 3 ? gap - 1 : -1, gap % 3 < 2 ? gap + 1 : -1].filter(p => p >= 0 && p < 9); push(to[Math.random() * to.length | 0]); n++; } moves = 0; show(); say.textContent = 'Off you go'; }); at = [0, 1, 2, 3, 4, 5, 6, 7, 8]; for (const p of [5, 4, 7, 6]) push(p); moves = 0; show();
</script>
```

## Minefield
The numbers tell you how many are next to it.
> Build the quiet game for a night-shift worker's phone.
- The first press is always safe, and opens a patch to start from.
- Holding a square down, or the F key, plants a flag.
- A switch turns pressing into flagging, for people with cold thumbs.
- When you lose, it shows where they all were.
Avoid: grey bevels, a smiley face, losing on the first press.
Done: they get it down to under a minute.
Also: minesweeper, mines, flags, logic game
Stage: half 560
```html
<style>
/*kit*/
/*btn*/
/*switch*/
.u-mines { --w: 23rem; } .u-mines .field { display: grid; grid-template-columns: repeat(8, 1fr); gap: 3px; margin: 12px 0; padding: 5px; background: #17191c; border-radius: 10px; touch-action: manipulation; } .u-mines .field button { aspect-ratio: 1; min-width: 0; padding: 0; font: 850 1.125rem/1 var(--u-font); color: #17191c; background: #c8dc4b; border: 0; border-radius: 5px; cursor: pointer; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; } .u-mines .field .open { background: #fffaf0; } .u-mines .field .bang { background: #f2542d; } .u-mines .field button:focus-visible { outline: 3px solid #2f55e0; } .u-mines .field svg { width: 70%; margin: auto; pointer-events: none; } .u-mines header, .u-mines label { display: flex; align-items: center; justify-content: space-between; gap: 12px; } .u-mines label { font-weight: 650; }
</style>
<section class="u-box u-mines"><header><h3 role="status"></h3><button type="button" class="u-btn">New field</button></header><div class="field" role="grid" aria-label="Field"></div><label>Pressing plants a flag<input type="checkbox" role="switch" class="u-switch"></label></section>
<script>
const flag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#f2542d" stroke="#17191c" stroke-width="2" stroke-linejoin="round" d="M7 3l13 6-13 6z"/><path stroke="#17191c" stroke-width="3" stroke-linecap="round" d="M7 3v19"/></svg>', mine = '<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="#17191c" stroke-width="3" stroke-linecap="round" d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19"/><circle cx="12" cy="12" r="7" fill="#17191c"/></svg>', inks = ['', '#2745bd', '#16794a', '#b0300c', '#7b1832', '#17191c', '#17191c', '#17191c', '#17191c'], root = document.querySelector('.u-mines'), field = root.querySelector('.field'), sw = root.querySelector('input'); let mines, open, flags, end, boom, wait;
const near = i => [-9, -8, -7, -1, 1, 7, 8, 9].map(d => i + d).filter(n => n >= 0 && n < 64 && Math.abs(n % 8 - i % 8) < 2), count = i => near(i).filter(n => mines.has(n)).length; field.innerHTML = '<button type="button" role="gridcell"></button>'.repeat(64); const cells = [...field.children];
const show = () => { cells.forEach((b, i) => { const o = open.has(i), m = end && mines.has(i), n = o ? count(i) : 0; b.className = `${o ? 'open' : ''} ${boom === i ? 'bang' : ''}`; b.style.color = inks[n]; b.innerHTML = m ? mine : flags.has(i) ? flag : n || ''; b.ariaLabel = `Row ${(i / 8 | 0) + 1}, column ${i % 8 + 1}, ${m ? 'mine' : flags.has(i) ? 'flag' : o ? n || 'clear' : 'not opened'}`; }); const left = 9 - flags.size; root.querySelector('h3').textContent = end === 'won' ? 'All clear' : end ? 'That was one' : `${left} ${left === 1 ? 'mine' : 'mines'} to find`; };
const lay = safe => { const no = new Set([safe, ...near(safe)]); mines = new Set(); while (mines.size < 9) { const i = Math.random() * 64 | 0; if (!no.has(i)) mines.add(i); } }, spread = i => { if (open.has(i) || flags.has(i)) return; open.add(i); if (!count(i)) near(i).forEach(spread); };
const plant = i => { if (end || open.has(i)) return; if (!flags.delete(i)) flags.add(i); show(); }, dig = i => { if (end || flags.has(i)) return; if (!mines.size) lay(i); if (mines.has(i)) { end = 'lost'; boom = i; flags.clear(); } else { spread(i); if (open.size === 55) end = 'won'; } show(); }, fresh = first => { mines = new Set(); open = new Set(); flags = new Set(); end = false; boom = -1; if (first !== undefined) dig(first); show(); };
let held = false; field.addEventListener('pointerdown', event => { const i = cells.indexOf(event.target); held = false; if (i >= 0) wait = setTimeout(() => { held = true; plant(i); }, 420); }); for (const t of ['pointerup', 'pointerleave', 'pointercancel']) field.addEventListener(t, () => clearTimeout(wait)); field.addEventListener('contextmenu', event => { event.preventDefault(); clearTimeout(wait); const i = cells.indexOf(event.target); if (i >= 0 && !held) { held = true; plant(i); setTimeout(() => { held = false; }, 50); } });
field.addEventListener('click', event => { const i = cells.indexOf(event.target.closest('button')); if (i < 0 || held) { held = false; return; } if (sw.checked) plant(i); else dig(i); }); field.addEventListener('keydown', event => { const i = cells.indexOf(event.target), by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[event.key]; if (event.key.toLowerCase() === 'f') plant(i); if (by && cells[i + by]) { event.preventDefault(); cells[i + by].focus(); } }); root.querySelector('header button').addEventListener('click', () => fresh()); fresh(27);
</script>
```

## Dice
Throw them, keep the good ones.
> Build the dice for playing board games over a video call.
- They tumble, and land as real dice faces, not as numbers.
- Press one to keep it. The rest get thrown again.
- The total's there, big, so nobody has to count.
- The throws use the browser's secure random numbers, so it's fair.
Avoid: 3D dice that take four seconds, a "Roll!" sound, one die when the game needs two.
Done: nobody argues about the one on the carpet.
Also: roll, die, random number, craps, yahtzee
Stage: half 400
```html
<style>
/*kit*/
/*btn*/
.u-dice { --w: 26rem; } .u-dice .five { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 16px 0; } .u-dice .five button { aspect-ratio: 1; min-width: 0; padding: 0; background: #fff; border: 3px solid #17191c; border-radius: 18%; box-shadow: 0 5px 0 #17191c; cursor: pointer; rotate: var(--lean); } .u-dice .five [aria-pressed="true"] { background: #f8b62b; box-shadow: none; translate: 0 5px; rotate: 0deg; } .u-dice .five.go button:not([aria-pressed="true"]) { animation: u-dice .5s ease-out; } @keyframes u-dice { from { translate: 0 -40px; rotate: -200deg; } } .u-dice footer { display: flex; align-items: center; gap: 14px; }
</style>
<section class="u-box u-dice"><h3 role="status"></h3><div class="five" role="group" aria-label="Dice. Press one to keep it"></div><footer><button type="button" class="u-btn main">Throw</button><p>Press the ones you want to keep</p></footer></section>
<script>
const spots = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]], root = document.querySelector('.u-dice'), five = root.querySelector('.five'), kept = new Set([0, 3]); let dice = [6, 2, 3, 6, 1], goes = 1;
five.innerHTML = dice.map(() => '<button type="button"></button>').join(''); const each = [...five.children], show = () => { each.forEach((b, i) => { b.ariaPressed = kept.has(i); b.ariaLabel = `${dice[i]}${kept.has(i) ? ', kept' : ''}`; b.style.setProperty('--lean', `${[-4, 3, -2, 5, -3][(i + dice[i]) % 5]}deg`); b.innerHTML = `<svg viewBox="0 0 90 90" aria-hidden="true">${spots[dice[i]].map(s => `<circle cx="${s % 3 * 24 + 21}" cy="${(s / 3 | 0) * 24 + 21}" r="8.5" fill="#17191c"/>`).join('')}</svg>`; }); const sum = dice.reduce((a, b) => a + b), most = Math.max(...dice.map(d => dice.filter(e => e === d).length)), face = dice.find(d => dice.filter(e => e === d).length === most); root.querySelector('h3').textContent = `${sum}${most > 1 ? `, with ${['', '', 'two', 'three', 'four', 'five'][most]} ${['', 'ones', 'twos', 'threes', 'fours', 'fives', 'sixes'][face]}` : ', and nothing matches'}`; };
root.querySelector('.main').addEventListener('click', () => { const random = crypto.getRandomValues(new Uint32Array(5)); if (kept.size === 5) kept.clear(); dice = dice.map((d, i) => kept.has(i) ? d : random[i] % 6 + 1); five.classList.remove('go'); void five.offsetWidth; five.classList.add('go'); show(); }); five.addEventListener('click', event => { const i = each.indexOf(event.target.closest('button')); if (i >= 0) { if (!kept.delete(i)) kept.add(i); show(); } }); show();
</script>
```

## Four in a row
Drop one in. Block the other one.
> Build the two-player game for a pub's table tablets.
- You press anywhere in a column and it falls to the bottom.
- Whose go it is, is a colour and a word.
- The winning four are joined up, so nobody has to be told.
- Full columns stop taking presses.
Avoid: aiming at a small arrow, a coin toss first, discs that only differ by colour.
Done: the loser pays.
Also: connect four, four in a line, drop game, two player
Stage: half 520
```html
<style>
/*kit*/
/*btn*/
.u-four { --w: 24rem; } .u-four .board { position: relative; } .u-four svg { overflow: visible; } .u-four .fall { animation: u-four .45s cubic-bezier(.5, 0, .9, .6); } @keyframes u-four { from { transform: translateY(calc(var(--from) * -1px)); } } .u-four .drops { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(7, 1fr); padding: 0 1.5%; } .u-four .drops button { padding: 0; background: none; border: 0; border-radius: 10px; cursor: pointer; } .u-four .drops button:not(:disabled):hover { background: #ffffff38; } .u-four footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 18px; }
</style>
<section class="u-box u-four"><div class="board"><svg viewBox="0 0 360 310" aria-hidden="true"></svg><div class="drops" role="group" aria-label="Columns"></div></div><footer><h3 role="status"></h3><button type="button" class="u-btn">Start again</button></footer></section>
<script>
const root = document.querySelector('.u-four'), svg = root.querySelector('svg'), drops = root.querySelector('.drops'), names = { r: 'Red', y: 'Yellow' }; let cells, turn, last;
drops.innerHTML = '<button type="button"></button>'.repeat(7); const x = i => i % 7 * 50 + 30, y = i => (i / 7 | 0) * 50 + 30;
const four = () => { for (let i = 0; i < 42; i++) for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [-1, 1]]) { const line = [0, 1, 2, 3].map(n => [i % 7 + dx * n, (i / 7 | 0) + dy * n]); if (cells[i] && line.every(([a, b]) => a >= 0 && a < 7 && b < 6 && cells[b * 7 + a] === cells[i])) return line.map(([a, b]) => b * 7 + a); } };
const show = () => { const won = four(); svg.innerHTML = `<path fill="#17191c" d="M8 4h344v302H8z"/>${cells.map((c, i) => c ? `<g class="${i === last ? 'fall' : ''}" style="--from: ${y(i)}"><circle cx="${x(i)}" cy="${y(i)}" r="22" fill="${c === 'r' ? '#f2542d' : '#f8b62b'}"/>${c === 'r' ? `<circle cx="${x(i)}" cy="${y(i)}" r="9" fill="none" stroke="#17191c" stroke-width="3"/>` : ''}</g>` : '').join('')}<path fill="#2f55e0" fill-rule="evenodd" stroke="#17191c" stroke-width="4" d="M4 4h352v302H4z${cells.map((_, i) => `M${x(i) - 19} ${y(i)}a19 19 0 1 0 38 0a19 19 0 1 0-38 0`).join('')}"/>${won ? `<path stroke="#fff" stroke-width="9" stroke-linecap="round" d="M${x(won[0])} ${y(won[0])}L${x(won[3])} ${y(won[3])}"/>` : ''}<path stroke="#17191c" stroke-width="10" stroke-linecap="round" d="M4 4v312M356 4v312"/>`; [...drops.children].forEach((b, c) => { const free = [0, 1, 2, 3, 4, 5].filter(r => !cells[r * 7 + c]).length; b.disabled = !!won || !free; b.ariaLabel = `Column ${c + 1}, ${free ? `${free} free` : 'full'}`; }); root.querySelector('h3').textContent = won ? `${names[cells[won[0]]]} wins` : cells.every(Boolean) ? 'Nobody wins' : `${names[turn]}’s go`; };
const drop = c => { const r = [5, 4, 3, 2, 1, 0].find(r => !cells[r * 7 + c]); if (r === undefined) return; last = r * 7 + c; cells[last] = turn; turn = turn === 'r' ? 'y' : 'r'; }, reset = moves => { cells = Array(42).fill(''); turn = 'r'; last = -1; moves.forEach(drop); last = -1; show(); };
drops.addEventListener('click', event => { const c = [...drops.children].indexOf(event.target); if (c >= 0) { drop(c); show(); } }); drops.addEventListener('keydown', event => { const to = { ArrowLeft: 'previousElementSibling', ArrowRight: 'nextElementSibling' }[event.key]; if (to) event.target[to]?.focus(); }); root.querySelector('footer button').addEventListener('click', () => reset([])); reset([3, 3, 2, 4, 3, 2, 1, 0]);
</script>
```

## Word search
Six things, hidden in a shed.
> Build the back-page puzzle for a gardening club's newsletter.
- You drag across the letters, and it snaps to a straight line.
- Words you've found stay ringed and get crossed off the list.
- They run across, down and slantwise, never backwards.
- With the keyboard you mark the first letter, then the last.
Avoid: words written backwards, a tiny grid, a list you have to scroll to.
Done: "spider" makes someone jump.
Also: wordsearch, find the words, letters, hidden words
Stage: half 600
```html
<style>
/*kit*/
.u-search { --w: 23rem; } .u-search svg { background: #fff; border: 3px solid #17191c; border-radius: 8px; touch-action: none; cursor: pointer; user-select: none; -webkit-user-select: none; } .u-search svg:focus-visible { outline: 3px solid #2f55e0; outline-offset: 3px; } .u-search svg text { font: 700 25px var(--u-font); text-anchor: middle; } .u-search h3 { margin: 14px 0 8px; } .u-search ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px 12px; font-weight: 650; } .u-search .done { color: var(--u-muted); text-decoration: line-through 2px; }
</style>
<section class="u-box u-search"><svg viewBox="0 0 368 368" tabindex="0" role="application" aria-label="Letters. Arrow keys move, Enter starts and ends a word"></svg><h3 role="status"></h3><ul></ul></section>
<script>
/*drag-js*/
const letters = 'PWLCGTBCAISPADEEISGIOFNBNPHIOINNTIORWTINMDSTATIELEEOOKEFLRBWWWEE', words = ['SPIDER', 'SPADE', 'TWINE', 'PAINT', 'HOSE', 'RAKE'], root = document.querySelector('.u-search'), svg = root.querySelector('svg'), found = new Map(); let from = null, to = [0, 0], keys = false;
const steps = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]], inks = ['#f8b62b', '#8ecbf5', '#f78fb3', '#c8dc4b', '#f8b62b', '#8ecbf5'], mid = n => n * 45 + 26.5, line = () => { const dx = to[0] - from[0], dy = to[1] - from[1], [sx, sy] = steps[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8]; return Array.from({ length: Math.max(Math.abs(dx), Math.abs(dy)) + 1 }, (_, i) => [from[0] + sx * i, from[1] + sy * i]).filter(([x, y]) => x >= 0 && y >= 0 && x < 8 && y < 8); };
const ring = (cells, k) => `<path stroke="${k}" stroke-width="38" stroke-linecap="round" d="M${cells[0].map(mid).join(' ')}L${cells.at(-1).map(n => mid(n) + .01).join(' ')}"/>`;
const show = () => { svg.innerHTML = `${[...found.values()].map((c, i) => ring(c, inks[i])).join('')}${from ? ring(line(), '#cfd4da') : ''}${keys ? `<circle cx="${mid(to[0])}" cy="${mid(to[1])}" r="20" fill="none" stroke="#2f55e0" stroke-width="4"/>` : ''}${[...letters].map((c, i) => `<text x="${mid(i % 8)}" y="${mid(i / 8 | 0) + 9}">${c}</text>`).join('')}`; const left = words.length - found.size; root.querySelector('h3').textContent = left ? found.size ? `${left} still in there` : 'Six things from the shed' : 'The shed’s empty'; root.querySelector('ul').innerHTML = words.map(w => `<li class="${found.has(w) ? 'done' : ''}">${w[0]}${w.slice(1).toLowerCase()}</li>`).join(''); };
const check = () => { const cells = line(), text = cells.map(([x, y]) => letters[y * 8 + x]).join(''), word = words.find(w => w === text || w === [...text].reverse().join('')); if (word) found.set(word, cells); from = null; show(); }, spot = event => { const b = svg.getBoundingClientRect(); return [event.clientX - b.x, event.clientY - b.y].map(n => Math.max(0, Math.min(7, n / b.width * 8 | 0))); };
drag(svg, event => { to = spot(event); show(); }, down => { keys = false; from = to = spot(down); show(); }, check); svg.addEventListener('keydown', event => { const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key]; if (by) { event.preventDefault(); keys = true; to = to.map((n, i) => Math.max(0, Math.min(7, n + by[i]))); show(); } if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); keys = true; if (from) check(); else { from = to; show(); } } });
found.set('SPADE', [2, 3, 4, 5, 6].map(x => [x, 1])); show();
</script>
```

## Maze
Get the sheep home before dark.
> Build the "loading the next story" game for a bedtime app.
- You drag the sheep, or use the arrow keys. It won't go through hedges.
- The way you've come stays marked, and going back rubs it out.
- There's a new one every time, and there's always a way.
- It tells you the shortest way was shorter, but kindly.
Avoid: walls you can jump by dragging fast, a timer, a maze with two ways round.
Done: it's one more, and then one more.
Also: labyrinth, path finding, find the way
Stage: 500
```html
<style>
/*kit*/
/*btn*/
.u-maze svg { background: #c8dc4b; border: 3px solid #17191c; border-radius: 10px; touch-action: none; } .u-maze svg:focus-visible { outline: 3px solid #2f55e0; outline-offset: 3px; } .u-maze .sheep { cursor: grab; } .u-maze footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 14px; }
</style>
<section class="u-box u-maze"><svg viewBox="0 0 288 288" tabindex="0" role="application" aria-label="Maze. Arrow keys move the sheep"></svg><footer><h3 role="status"></h3><button type="button" class="u-btn">New one</button></footer></section>
<script>
/*drag-js*/
const N = 8, S = 36, ways = { ArrowUp: -N, ArrowRight: 1, ArrowDown: N, ArrowLeft: -1 }, root = document.querySelector('.u-maze'), svg = root.querySelector('svg'); let gaps, trail, best;
const beside = (a, b) => b >= 0 && b < N * N && (Math.abs(a - b) === N || Math.abs(a - b) === 1 && (a / N | 0) === (b / N | 0)), id = (a, b) => a < b ? `${a}-${b}` : `${b}-${a}`, xy = i => `${i % N * S + S / 2} ${(i / N | 0) * S + S / 2}`;
const grow = () => { gaps = new Set(); const seen = new Set([0]), stack = [0], from = { 0: null }; while (stack.length) { const at = stack.at(-1), next = Object.values(ways).map(w => at + w).filter(n => beside(at, n) && !seen.has(n)); if (!next.length) { stack.pop(); continue; } const n = next[Math.random() * next.length | 0]; seen.add(n); gaps.add(id(at, n)); from[n] = at; stack.push(n); } best = 0; for (let i = N * N - 1; from[i] !== null; i = from[i]) best++; trail = [0]; };
const show = () => { const at = trail.at(-1), home = at === N * N - 1; let hedge = ''; for (let i = 0; i < N * N; i++) { const x = i % N * S, y = (i / N | 0) * S; if (beside(i, i + 1) && !gaps.has(id(i, i + 1))) hedge += `M${x + S} ${y}v${S}`; if (beside(i, i + N) && !gaps.has(id(i, i + N))) hedge += `M${x} ${y + S}h${S}`; } svg.innerHTML = `<rect x="${(N - 1) * S}" y="${(N - 1) * S}" width="${S}" height="${S}" fill="#f2542d"/><path fill="none" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" d="M${trail.map(xy).join('L')}"/><path fill="none" stroke="#17191c" stroke-width="9" stroke-linecap="round" d="${hedge}"/><path fill="none" stroke="#16794a" stroke-width="4.5" stroke-linecap="round" d="${hedge}"/><path fill="none" stroke="#17191c" stroke-width="3" stroke-linejoin="round" d="M${N * S - 28} ${N * S - 8}v-12l10-8 10 8v12z"/><g class="sheep" transform="translate(${xy(at)})" stroke="#17191c" stroke-width="2.5"><path stroke-width="4" stroke-linecap="round" d="M-5 7v6M4 7v6"/><path fill="#fff" d="M-9 7q-6-1-4-7 0-7 7-7 7-5 11 1 8 0 7 7 0 6-6 6z"/><ellipse cx="10" cy="-3" rx="5" ry="6" fill="#17191c"/></g>`; const steps = trail.length - 1; root.querySelector('h3').textContent = home ? steps === best ? 'Home, and no messing about' : `Home. ${best} steps would do it` : steps ? `${steps} ${steps === 1 ? 'step' : 'steps'}` : 'Take the sheep home'; };
const step = to => { const at = trail.at(-1); if (!beside(at, to) || !gaps.has(id(at, to)) || at === N * N - 1) return false; if (trail.at(-2) === to) trail.pop(); else trail.push(to); return true; };
drag(svg, event => { const b = svg.getBoundingClientRect(), x = (event.clientX - b.x) / b.width * N, y = (event.clientY - b.y) / b.height * N; for (let n = 0; n < 4; n++) { const at = trail.at(-1), dx = x - at % N - .5, dy = y - (at / N | 0) - .5, across = at + Math.sign(dx), down = at + Math.sign(dy) * N; if (Math.max(Math.abs(dx), Math.abs(dy)) < .6) break; if (!(Math.abs(dx) > Math.abs(dy) ? step(across) || Math.abs(dy) > .6 && step(down) : step(down) || Math.abs(dx) > .6 && step(across))) break; } show(); }); svg.addEventListener('keydown', event => { if (ways[event.key]) { event.preventDefault(); step(trail.at(-1) + ways[event.key]); show(); } });
root.querySelector('button').addEventListener('click', () => { grow(); show(); }); grow(); for (let n = 0; n < 4; n++) { const at = trail.at(-1), to = Object.values(ways).map(w => at + w).find(t => beside(at, t) && gaps.has(id(at, t)) && t !== trail.at(-2)); if (to !== undefined) step(to); } show();
</script>
```

## Card hand
The ones you can play stand up.
> Build the hand of cards for a family game played on phones.
- The cards fan out, and the ones that go are already lifted.
- One press plays a card. If nothing goes, you pick one up.
- It says the rule each time: "a heart, or a seven".
- Suits have their own shapes and their own colours, all four of them.
Avoid: dragging a card across the whole screen, a green baize, red and black suits that look alike.
Done: grandma plays it with her thumb.
Also: playing cards, deck, card game, fan, hand of cards
Stage: half 440
```html
<style>
/*kit*/
/*btn*/
.u-hand { --w: 28rem; text-align: center; } .u-hand .top { display: flex; justify-content: center; align-items: center; gap: 14px; margin-bottom: 12px; } .u-hand .card { flex: none; width: 78px; background: #fff; border: 2px solid #17191c; border-radius: 9px; overflow: hidden; } .u-hand .card text { font: 850 25px var(--u-font); letter-spacing: -1.5px; } .u-hand .deck { height: 113px; padding: 0; font: 700 1rem/1.1 var(--u-font); color: #fff; background: #b0300c; cursor: pointer; } .u-hand .deck:disabled { opacity: .55; cursor: default; } .u-hand .fan { display: flex; justify-content: center; min-height: 176px; padding-top: 38px; } .u-hand .fan button { flex: 0 1 auto; min-width: 0; padding: 0; background: none; border: 0; overflow: visible; transform-origin: 50% 300px; rotate: var(--lean); translate: 0 var(--up); transition: translate .2s; cursor: pointer; } .u-hand .fan button:not(:last-child) { width: min(44px, (100% - 174px) / (var(--n) - 1)); } .u-hand .fan button:disabled { cursor: default; } .u-hand .fan button:disabled .card { background: #e7e2da; } .u-hand .fan button:focus-visible { outline: 3px solid transparent; } .u-hand .fan button:focus-visible .card { outline: 4px solid #2f55e0; }
</style>
<section class="u-box u-hand"><div class="top"><button type="button" class="card deck">Pick one up</button><div class="pile"></div></div><h3 role="status"></h3><div class="fan" role="group" aria-label="Your cards"></div></section>
<script>
const suits = { heart: ['#f2542d', '<path d="M39 88C6 62 12 44 24 44q10 0 15 11 5-11 15-11c12 0 18 18-15 44z"/>'], diamond: ['#2f55e0', '<path d="m39 40 20 26-20 26-20-26z"/>'], spade: ['#17191c', '<path d="M39 40c32 25 24 41 10 41q-6 0-8-5l4 16H33l4-16q-2 5-8 5C15 81 7 65 39 40z"/>'], club: ['#16794a', '<circle cx="39" cy="52" r="11"/><circle cx="27" cy="69" r="11"/><circle cx="51" cy="69" r="11"/><path d="m37 66-4 26h12l-4-26z"/>'] }, ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'], full = { J: 'jack', Q: 'queen', K: 'king', A: 'ace', 8: 'eight' }, root = document.querySelector('.u-hand'), fan = root.querySelector('.fan'), deck = root.querySelector('.deck'); let hand = [['3', 'club'], ['Q', 'club'], ['7', 'spade'], ['K', 'heart'], ['2', 'heart'], ['9', 'diamond']], pile = ['7', 'heart'], goes = 0;
const draw = ([n, s]) => `<svg class="card" viewBox="0 0 78 109" aria-hidden="true" fill="${suits[s][0]}"><text x="7" y="28">${n}</text>${suits[s][1]}</svg>`, name = ([n, s]) => `${full[n] ?? n} of ${s}s`, fits = ([n, s]) => n === pile[0] || s === pile[1], pick = a => a[Math.random() * a.length | 0];
const show = () => { const any = hand.some(fits), mid = (hand.length - 1) / 2; root.querySelector('.pile').innerHTML = draw(pile); deck.disabled = any || !hand.length; root.querySelector('h3').textContent = hand.length ? any ? `${pile[1] === 'heart' ? 'A heart' : `A ${pile[1]}`}, or ${pile[0] === '8' || pile[0] === 'A' ? 'an' : 'a'} ${full[pile[0]] ?? pile[0]}` : 'None of those go' : `Gone, in ${goes}`; fan.style.setProperty('--n', hand.length); fan.innerHTML = hand.map((c, i) => `<button type="button" style="--lean: ${(i - mid) * Math.min(5, 26 / hand.length)}deg; --up: ${fits(c) ? -26 : 0}px" aria-label="${name(c)}" ${fits(c) ? '' : 'disabled'}>${draw(c)}</button>`).join(''); };
fan.addEventListener('click', event => { const i = [...fan.children].indexOf(event.target.closest('button')); if (i < 0) return; [pile] = hand.splice(i, 1); goes++; show(); }); deck.addEventListener('click', () => { hand.push([pick(ranks), pick(Object.keys(suits))]); goes++; show(); }); show();
</script>
```

## Spinner wheel
Let it decide. That's what it's for.
> Build the "what's for tea" page for a family who can't agree.
- It slows down like a real one, creeping past the last piece or two.
- The pointer's at the top and doesn't move. You can see it's fair.
- What it landed on is said in a sentence.
- You can take something off it if you really can't face it.
Avoid: a wheel for discounts, a spin that's always "so close", flashing bulbs.
Done: it's toast, again.
Also: wheel of fortune, random picker, raffle, chooser, prize wheel
Stage: 520
```html
<style>
/*kit*/
/*btn*/
.u-spin-wheel { text-align: center; } .u-spin-wheel .disc { position: relative; overflow: hidden; max-width: 290px; margin: 0 auto 14px; padding-top: 14px; } .u-spin-wheel .disc svg { transform: rotate(var(--turn, 0deg)); transition: transform var(--long, 0s) cubic-bezier(.12, .7, .12, 1); } .u-spin-wheel .disc text { font: 800 19px var(--u-font); letter-spacing: -.5px; text-anchor: end; } .u-spin-wheel .disc::after { content: ""; position: absolute; top: 0; left: 50%; margin-left: -17px; border: 17px solid transparent; border-top: 32px solid #17191c; border-bottom: 0; } .u-spin-wheel footer { display: flex; justify-content: center; gap: 8px; margin-top: 12px; }
</style>
<section class="u-box u-spin-wheel"><div class="disc"><svg viewBox="0 0 300 300" aria-hidden="true"></svg></div><h3 role="status">Go on, then</h3><footer><button type="button" class="u-btn main">Spin it</button><button type="button" class="u-btn" hidden>Not that</button></footer></section>
<script>
const inks = ['#f8b62b', '#fff', '#8ecbf5', '#f78fb3', '#c8dc4b', '#fffaf0', '#f2542d'], root = document.querySelector('.u-spin-wheel'), svg = root.querySelector('svg'), say = root.querySelector('h3'), [spin, drop] = root.querySelectorAll('button'), still = matchMedia('(prefers-reduced-motion: reduce)'); let foods = ['Curry', 'Toast', 'Eggs', 'Soup', 'Chips', 'Pasta', 'Toast again'], turn = 12, on;
const show = () => { const step = 360 / foods.length, at = a => `${150 + 146 * Math.sin(a * Math.PI / 180)} ${150 - 146 * Math.cos(a * Math.PI / 180)}`; svg.innerHTML = `${foods.map((f, i) => `<path fill="${inks[i % inks.length]}" stroke="#17191c" stroke-width="4" stroke-linejoin="round" d="M150 150L${at((i - .5) * step)}A146 146 0 ${step > 180 ? 1 : 0} 1 ${at((i + .5) * step)}z"/><text transform="rotate(${i * step - 90} 150 150)" x="284" y="156">${f}</text>`).join('')}<circle cx="150" cy="150" r="17" fill="#17191c"/>`; svg.style.setProperty('--turn', `${turn}deg`); };
const land = () => { const step = 360 / foods.length; on = Math.round((360 - turn % 360) / step) % foods.length; say.textContent = `${foods[on]}, then`; drop.hidden = foods.length < 3; spin.disabled = false; };
spin.addEventListener('click', () => { const long = still.matches ? 0 : 3.6; spin.disabled = true; drop.hidden = true; say.textContent = 'Round it goes'; turn += (long ? 1440 : 0) + Math.random() * 360; svg.style.setProperty('--long', `${long}s`); svg.style.setProperty('--turn', `${turn}deg`); setTimeout(land, long * 1000 + 60); }); drop.addEventListener('click', () => { const [gone] = foods.splice(on, 1); svg.style.setProperty('--long', '0s'); say.textContent = `No ${gone.toLowerCase()}. Try again`; drop.hidden = true; show(); }); show();
</script>
```

## Score pad
Who's winning, without a pencil.
> Build the scorer for a family's Sunday card game.
- It's a pad: names along the top, a line for each round.
- Totals change while you type, and the leader is said out loud.
- Enter moves along, and finishes the round by starting a new line.
- A minus is allowed. It's that sort of game.
Avoid: a form for each round, plus and minus buttons, a graph.
Done: nobody can say it was added up wrong.
Also: scorekeeper, points, tally, card game score, rounds
Stage: half 500
```html
<style>
/*kit*/
.u-score-pad { --w: 26rem; padding: 22px 16px 16px; color: #17191c; background: #fffaf0; border: 2px solid #17191c; border-radius: 4px; } .u-score-pad::before { content: ""; display: block; height: 10px; margin: -12px 0 14px; border-top: 6px dotted #17191c; } .u-score-pad table { width: 100%; margin-top: 12px; border-collapse: collapse; table-layout: fixed; } .u-score-pad th { padding: 4px 0; font-weight: 800; } .u-score-pad td { padding: 0; border-top: 1px solid #8ecbf5; } .u-score-pad td + td, .u-score-pad th + th { border-left: 2px solid #f78fb3; } .u-score-pad input { display: block; width: 100%; height: 44px; padding: 0; font: 600 1.25rem/1 var(--u-font); text-align: center; color: inherit; background: none; border: 0; } .u-score-pad input:focus { background: #ffe08a; } .u-score-pad input:focus-visible { outline: 2px solid #17191c; outline-offset: -2px; } .u-score-pad tfoot td { padding: 8px 0 0; font-size: 1.75rem; font-weight: 850; letter-spacing: -.05em; text-align: center; border-top: 4px double #17191c; } .u-score-pad .top { color: #b0300c; }
</style>
<section class="u-box u-score-pad"><h3 role="status"></h3><table><thead><tr></tr></thead><tbody></tbody><tfoot><tr></tr></tfoot></table></section>
<script>
const names = ['Nan', 'Theo', 'Priya', 'Gus'], rows = [[14, 6, 22, -5], [8, 19, 3, 11], [25, 10, 12, 0]], root = document.querySelector('.u-score-pad'), body = root.querySelector('tbody'), foot = root.querySelector('tfoot tr'); root.querySelector('thead tr').innerHTML = names.map(n => `<th scope="col">${n}</th>`).join('');
const add = (nums = []) => body.insertAdjacentHTML('beforeend', `<tr>${names.map((n, i) => `<td><input inputmode="text" autocomplete="off" value="${nums[i] ?? ''}" aria-label="${n}, round ${body.children.length + 1}"></td>`).join('')}</tr>`);
const show = () => { const sums = names.map((_, i) => [...body.rows].reduce((sum, r) => sum + (parseInt(r.cells[i].firstChild.value.replace('−', '-')) || 0), 0)), order = sums.map((s, i) => [s, i]).sort((a, b) => b[0] - a[0]), gap = order[0][0] - order[1][0]; foot.innerHTML = sums.map(s => `<td class="${s === order[0][0] ? 'top' : ''}">${String(s).replace('-', '−')}</td>`).join(''); root.querySelector('h3').textContent = gap ? `${names[order[0][1]]}’s winning by ${gap}` : `${names[order[0][1]]} and ${names[order[1][1]]} are level`; };
body.addEventListener('input', event => { event.target.value = event.target.value.replace(/[^\d−-]/g, '').slice(0, 4); show(); }); body.addEventListener('keydown', event => { if (event.key !== 'Enter') return; event.preventDefault(); const all = [...body.querySelectorAll('input')], next = all.indexOf(event.target) + 1; if (next === all.length) add(); body.querySelectorAll('input')[next].focus(); }); rows.forEach(add); add(); show();
</script>
```

## Bingo card
Two little ducks. Have you got it?
> Build the ticket for a care home's Thursday bingo.
- It's a real ticket: three rows, nine columns, five numbers in each.
- The caller says it the old way, and the number's huge.
- You dab it yourself. If you've missed one, it lets you catch up.
- It knows a line from a full house, and says which.
Avoid: marking them for you, balls whizzing about, prizes.
Done: "house!" from the back.
Also: bingo ticket, housey, caller, lotto, number caller
Stage: half 460
```html
<style>
/*kit*/
/*btn*/
.u-bingo { --w: 30rem; } .u-bingo .call { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; min-height: 84px; margin-bottom: 14px; } .u-bingo .call b { display: grid; place-items: center; width: 84px; height: 84px; font-size: 2.75rem; line-height: 1; font-weight: 850; letter-spacing: -.06em; color: #17191c; background: #f8b62b; border: 3px solid #17191c; border-radius: 50%; } .u-bingo .ticket { display: grid; grid-template-columns: repeat(9, 1fr); gap: 1px; padding: 1px; background: #17191c; border: 4px solid #17191c; border-radius: 6px; } .u-bingo .ticket > * { position: relative; aspect-ratio: 1 / 1.25; min-width: 0; padding: 0; background: #fffaf0; border: 0; } .u-bingo .ticket span { background: #f2a58c; } .u-bingo .ticket button { font: 800 clamp(1.125rem, 5vw, 1.5rem)/1 var(--u-font); letter-spacing: -.05em; color: #17191c; cursor: pointer; } .u-bingo .ticket [aria-pressed="true"]::after { content: ""; position: absolute; inset: 8% 2%; background: #2f55e0b3; border-radius: 48% 52% 55% 45%; }
@media (max-width: 30rem) { .u-bingo .call { grid-template-columns: auto 1fr; } .u-bingo .call .u-btn { grid-column: 1 / -1; } }
</style>
<section class="u-box u-bingo"><div class="call"><b></b><h3 role="status"></h3><button type="button" class="u-btn main">Next number</button></div><div class="ticket" role="group" aria-label="Your ticket"></div></section>
<script>
const rows = [[4, 0, 22, 31, 0, 56, 0, 73, 0], [0, 11, 27, 0, 44, 0, 68, 0, 88], [9, 13, 0, 38, 0, 59, 0, 0, 90]], says = { 1: 'Kelly’s eye', 4: 'Knock at the door', 8: 'Garden gate', 9: 'Doctor’s orders', 11: 'Legs eleven', 13: 'Unlucky for some', 21: 'Key of the door', 22: 'Two little ducks', 31: 'Get up and run', 38: 'Christmas cake', 44: 'Droopy drawers', 59: 'The Brighton line', 73: 'Queen bee', 90: 'Top of the shop' }, mine = rows.flat().filter(Boolean), root = document.querySelector('.u-bingo'), ticket = root.querySelector('.ticket'), say = root.querySelector('h3'), next = root.querySelector('.main'), called = [68, 5, 13, 40, 22], dabbed = new Set([68, 13]);
const nick = n => says[n] ?? (n < 10 ? 'On its own' : `${['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n / 10 | 0]} and ${['blank', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n % 10]}`);
ticket.innerHTML = rows.flat().map(n => n ? `<button type="button" data-n="${n}">${n}</button>` : '<span></span>').join('');
const show = text => { const n = called.at(-1), lines = rows.filter(r => r.every(x => !x || dabbed.has(x))).length; root.querySelector('b').textContent = n; say.textContent = lines === 3 ? 'House! Shout it' : text ?? (lines ? `${nick(n)}. That’s ${lines === 1 ? 'a line' : 'two lines'}` : nick(n)); for (const b of ticket.querySelectorAll('button')) b.ariaPressed = dabbed.has(+b.dataset.n); next.disabled = lines === 3 || called.length === 90; };
// Half the calls are on this ticket, so the demo doesn't take all evening.
next.addEventListener('click', () => { const left = Array.from({ length: 90 }, (_, i) => i + 1).filter(n => !called.includes(n)), want = left.filter(n => mine.includes(n)), from = want.length && Math.random() < .5 ? want : left; called.push(from[Math.random() * from.length | 0]); show(); });
ticket.addEventListener('click', event => { const n = +event.target.dataset.n; if (!n) return; if (!called.includes(n)) { show(`They haven’t called ${n}`); return; } if (!dabbed.delete(n)) dabbed.add(n); show(); }); show();
</script>
```

## Dominoes
Match an end, or knock.
> Build the game for a railway carriage with a table and no signal.
- The tiles that go are the only ones you can press.
- It turns the tile round for you and puts it on the right end.
- Stan plays straight after, and knocks when he's stuck.
- How many Stan's got left is always on show.
Avoid: dragging tiny tiles into place, a table drawn in perspective, dots you have to count.
Done: Stan wins about half the time.
Also: domino, tile game, bones, matching ends
Stage: half 480
```html
<style>
/*kit*/
/*btn*/
.u-bones { --w: 29rem; } .u-bones .chain { display: flex; flex-wrap: wrap; align-content: center; justify-content: center; gap: 4px; min-height: 132px; margin: 12px 0; padding: 10px; background: #16794a; border: 3px solid #17191c; border-radius: 10px; } .u-bones .chain svg { width: 62px; } .u-bones .hand { display: flex; flex-wrap: wrap; gap: 6px; min-height: 92px; } .u-bones .hand button { width: 44px; padding: 0; background: none; border: 0; cursor: pointer; } .u-bones .hand button:disabled { opacity: .45; cursor: default; } .u-bones .hand svg { width: 44px; } .u-bones header { display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 44px; } .u-bones header .u-btn { flex: none; }
</style>
<section class="u-box u-bones"><header><h3 role="status"></h3><button type="button" class="u-btn"></button></header><div class="chain" role="img"></div><div class="hand" role="group" aria-label="Your tiles"></div></section>
<script>
const spots = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]], root = document.querySelector('.u-bones'), chainBox = root.querySelector('.chain'), box = root.querySelector('.hand'), button = root.querySelector('header button'); let chain, hand, stan, note;
const pips = (n, x, y) => spots[n].map(s => `<circle cx="${x + 11 + s % 3 * 9}" cy="${y + 11 + (s / 3 | 0) * 9}" r="3.6" fill="#17191c"/>`).join(''), tile = ([a, b], up) => `<svg viewBox="0 0 ${up ? '44 84' : '84 44'}" aria-hidden="true"><rect x="1.5" y="1.5" width="${up ? 41 : 81}" height="${up ? 81 : 41}" rx="7" fill="#fffaf0" stroke="#17191c" stroke-width="3"/><path stroke="#17191c" stroke-width="2" d="${up ? 'M6 42h32' : 'M42 6v32'}"/>${pips(a, 2, 2)}${up ? pips(b, 2, 42) : pips(b, 42, 2)}</svg>`;
const ends = () => [chain[0][0], chain.at(-1)[1]], fits = t => t.some(n => ends().includes(n)), lay = ([a, b]) => { const [l, r] = ends(); if (a === r) chain.push([a, b]); else if (b === r) chain.push([b, a]); else if (b === l) chain.unshift([a, b]); else chain.unshift([b, a]); };
const show = () => { const over = !hand.length || !stan.length || (!hand.some(fits) && !stan.some(fits)), sum = h => h.flat().reduce((a, b) => a + b, 0); chainBox.innerHTML = chain.map(t => tile(t)).join(''); chainBox.ariaLabel = `The chain, ending in ${ends().join(' and ')}`; box.innerHTML = hand.map(t => `<button type="button" aria-label="${t.join(' and ')}" ${fits(t) && !over ? '' : 'disabled'}>${tile(t, true)}</button>`).join(''); root.querySelector('h3').textContent = !hand.length ? 'You’re out. Stan’s buying' : !stan.length ? 'Stan’s out' : over ? `Both stuck. ${sum(hand) < sum(stan) ? 'You win on dots' : 'Stan wins on dots'}` : `${note}Stan has ${stan.length}`; button.textContent = over ? 'Deal again' : 'Knock'; button.disabled = !over && hand.some(fits); button.dataset.over = over; };
const reply = () => { if (!hand.length) { show(); return; } const i = stan.findIndex(fits); note = i < 0 ? 'Knock, knock. ' : ''; if (i >= 0) lay(stan.splice(i, 1)[0]); show(); };
const deal = () => { const all = []; for (let a = 0; a < 7; a++) for (let b = a; b < 7; b++) all.push([a, b]); all.sort(() => Math.random() - .5); chain = [all.pop()]; hand = all.splice(0, 6); stan = all.splice(0, 6); note = ''; reply(); };
box.addEventListener('click', event => { const i = [...box.children].indexOf(event.target.closest('button')); if (i >= 0) { lay(hand.splice(i, 1)[0]); reply(); } }); button.addEventListener('click', () => { if (button.dataset.over === 'true') deal(); else reply(); }); deal();
</script>
```

## Jigsaw
Nine pieces, and they click.
> Build the rainy-day puzzle for a dairy farm's website.
- Pieces have proper knobs, and only fit where they fit.
- Near enough is good enough: it clicks in, and stays.
- The ones you haven't placed lie about at the bottom.
- With the keyboard, Tab picks a piece and the arrows push it.
Avoid: a thousand pieces, square ones, a ghost of the picture showing through.
Done: there are no bits under the sofa.
Also: puzzle pieces, picture puzzle, drag to fit, snap
Stage: half 600
```html
<style>
/*kit*/
/*btn*/
.u-jig { --w: 22rem; } .u-jig svg { touch-action: none; overflow: visible; } .u-jig .loose { cursor: grab; } .u-jig .loose:focus-visible { outline: 3px solid transparent; } .u-jig .loose:focus-visible > path { stroke: #2f55e0; stroke-width: 7; } .u-jig footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 12px; }
</style>
<section class="u-box u-jig"><svg viewBox="0 0 340 430" role="group" aria-label="Jigsaw"></svg><footer><h3 role="status"></h3><button type="button" class="u-btn">Tip it out</button></footer></section>
<script>
/*drag-js*/
const art = '<path fill="#8ecbf5" d="M0 0h300v300H0z"/><circle cx="246" cy="52" r="28" fill="#f8b62b"/><path fill="#16794a" d="M0 170q80-60 170-20t130-10v160H0z"/><path fill="#c8dc4b" d="M0 236q90-30 300 0v64H0z"/><g stroke="#17191c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path fill="#f2542d" d="M26 96l34-28 34 28v52H26z"/><path fill="#17191c" d="M50 118h20v30H50z"/><path stroke-width="12" d="M128 210v46M154 214v44M204 214v44M226 208v48"/><path fill="#fff" d="M112 148h120q10 40 0 70H122q-16-30-10-70z"/><path fill="#17191c" d="M136 150h44q4 34-22 32t-22-32zM196 192h34l-2 24h-26z"/><path fill="#fff" d="M222 126h46l-4 46q-18 14-36 0z"/><path fill="#f78fb3" d="M226 156h38l-3 18q-16 10-32 0z"/><path fill="#fff" d="m222 130-18-8 6 18zM268 130l18-8-6 18z"/><path d="M238 142h.1M254 142h.1M238 164h.1M252 164h.1M112 156q-22 10-18 50"/></g>', down = [[1, -1, 1], [-1, 1, -1]], across = [[1, -1], [-1, 1], [1, 1]], root = document.querySelector('.u-jig'), svg = root.querySelector('svg'), rest = [[14, 322], [120, 330], [226, 318]]; let spots;
// One side of a piece: straight at the edge, a knob anywhere else.
const h = (d, s) => s ? `l${38 * d} 0c${6 * d} ${4 * s} ${-8 * d} ${22 * s} ${12 * d} ${22 * s}s${6 * d} ${-18 * s} ${12 * d} ${-22 * s}l${38 * d} 0` : `l${100 * d} 0`, v = (d, s) => s ? `l0 ${38 * d}c${4 * s} ${6 * d} ${22 * s} ${-8 * d} ${22 * s} ${12 * d}s${-18 * s} ${6 * d} ${-22 * s} ${12 * d}l0 ${38 * d}` : `l0 ${100 * d}`, cut = i => { const r = i / 3 | 0, c = i % 3; return `M0 0${h(1, down[r - 1]?.[c])}${v(1, across[r][c])}${h(-1, down[r]?.[c])}${v(-1, across[r][c - 1])}z`; }, home = i => [20 + i % 3 * 100, 10 + (i / 3 | 0) * 100];
const show = focus => { const left = spots.filter(Boolean).length, order = [...Array(9).keys()].sort((a, b) => !!spots[a] - !!spots[b]); svg.innerHTML = `<rect x="17" y="7" width="306" height="306" fill="#fffaf0" stroke="#17191c" stroke-width="3"/>${order.map(i => { const [x, y] = spots[i] ?? home(i); return `<g ${spots[i] ? `class="loose" tabindex="0" role="button" aria-label="Piece ${i + 1}"` : ''} data-i="${i}" transform="translate(${x} ${y})"><clipPath id="u-jig-${i}"><path d="${cut(i)}"/></clipPath><g clip-path="url(#u-jig-${i})"><g transform="translate(${-(i % 3) * 100} ${-(i / 3 | 0) * 100})">${art}</g></g><path fill="none" stroke="#17191c" stroke-width="${spots[i] ? 4 : 1.5}" d="${cut(i)}"/></g>`; }).join('')}`; root.querySelector('h3').textContent = left ? `${left} to go` : 'There’s the cow'; if (focus !== undefined) svg.querySelector(`.loose[data-i="${focus}"]`)?.focus(); };
const put = (i, x, y) => { const [hx, hy] = home(i); spots[i] = Math.hypot(x - hx, y - hy) < 20 ? null : [Math.max(-10, Math.min(250, x)), Math.max(0, Math.min(330, y))]; }, tip = all => { const loose = all ?? [0, 1, 2, 3, 4, 5, 6, 7, 8]; spots = Array(9).fill(null); loose.forEach((i, n) => { spots[i] = rest[n] ?? [Math.random() * 220 + 10, Math.random() * 150 + 160]; }); show(); };
let held, from; drag(svg, (event, first) => { const k = 340 / svg.clientWidth, x = from[0] + (event.clientX - first.clientX) * k, y = from[1] + (event.clientY - first.clientY) * k; spots[held] = [x, y]; svg.querySelector(`[data-i="${held}"]`).setAttribute('transform', `translate(${x} ${y})`); }, first => { const g = first.target.closest('.loose'); if (!g) return false; held = +g.dataset.i; from = spots[held]; svg.append(g); }, () => { put(held, ...spots[held]); show(); });
svg.addEventListener('keydown', event => { const by = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[event.key], i = +event.target.dataset.i; if (by && spots[i]) { event.preventDefault(); put(i, spots[i][0] + by[0], spots[i][1] + by[1]); show(i); } }); root.querySelector('button').addEventListener('click', () => tip()); tip([4, 7, 5]);
</script>
```

## Chess clock
Press it, and it's their problem.
> Build the clock for two people and one phone, lying flat on the table between them.
- It's two halves, each the right way up for whoever's sitting there.
- Press your half when you've moved, and theirs starts.
- The half that's running is the coloured one, and it says so as well.
- Under twenty seconds it counts in tenths, because by then they matter.
Avoid: small buttons, two clocks facing the same person, a beep nobody asked for.
Done: nobody says "it was your go".
Also: game clock, two-player timer, blitz, increment, turn timer
Stage: 660
```html
<style>
/*kit*/
/*btn*/
.u-chess-clock { --w: 21rem; } .u-chess-clock .half { display: grid; place-content: center; gap: 6px; width: 100%; height: 196px; padding: 0; font: inherit; color: #17191c; text-align: center; background: #fff; border: 3px solid #17191c; border-radius: 16px; cursor: pointer; } .u-chess-clock .half:first-child { rotate: 180deg; } .u-chess-clock .half b { font-size: 5rem; line-height: .86; font-weight: 850; letter-spacing: -.01em; font-variant-numeric: tabular-nums; } .u-chess-clock .half span { min-height: 1.4em; font-size: 1.125rem; font-weight: 600; } .u-chess-clock .half.on { background: #f8b62b; } .u-chess-clock .half.gone { color: #fff; background: #b0300c; } .u-chess-clock .half:focus-visible { outline: 4px solid #2f55e0; outline-offset: 3px; } .u-chess-clock .half:active { background: #c8dc4b; } .u-chess-clock .mid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 10px 0; } .u-chess-clock .mid .u-btn { --pad: 4px; }
</style>
<section class="u-box u-chess-clock"><button type="button" class="half"><b></b><span></span></button><div class="mid"><button type="button" class="u-btn" data-do="long"></button><button type="button" class="u-btn" data-do="extra"></button><button type="button" class="u-btn" data-do="hold">Hold on</button><button type="button" class="u-btn" data-do="again">Start again</button></div><button type="button" class="half"><b></b><span></span></button></section>
<script>
const root = document.querySelector('.u-chess-clock'), halves = [...root.querySelectorAll('.half')], [long, extra, hold, again] = root.querySelectorAll('.mid button'), longs = [3, 10, 30], extras = [0, 2, 10]; let mins = 0, plus = 1, left, turn, held, since, over;
const clock = ms => { const s = Math.max(0, ms) / 1000; return s < 20 ? s.toFixed(1) : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; }, now = i => left[i] - (turn === i && !held && !over ? performance.now() - since : 0);
const show = () => { halves.forEach((h, i) => { const mine = turn === i; h.className = `half${mine && !over ? ' on' : ''}${over && mine ? ' gone' : ''}`; h.firstChild.textContent = clock(now(i)); h.lastChild.textContent = over ? mine ? 'Out of time' : 'You win' : turn === undefined ? 'Press when they’re ready' : held ? 'Holding' : mine ? 'Your go. Press when you’ve moved' : 'Their go'; }); const fresh = turn === undefined; long.textContent = `${longs[mins]} minutes`; extra.textContent = extras[plus] ? `Plus ${extras[plus]} a move` : 'Nothing extra'; long.disabled = extra.disabled = !fresh; hold.disabled = fresh || over; again.disabled = fresh; hold.textContent = held ? 'Carry on' : 'Hold on'; };
const reset = () => { left = [0, 0].map(() => longs[mins] * 60000); turn = undefined; held = over = false; show(); };
halves.forEach((h, i) => h.addEventListener('click', () => { if (over || held || turn === 1 - i) return; if (turn === i) left[i] = now(i) + extras[plus] * 1000; turn = 1 - i; since = performance.now(); halves[turn].focus({ preventScroll: true }); show(); }));
root.querySelector('.mid').addEventListener('click', event => { const what = event.target.dataset.do; if (what === 'long') { mins = (mins + 1) % 3; reset(); } else if (what === 'extra') { plus = (plus + 1) % 3; show(); } else if (what === 'again') { reset(); long.focus({ preventScroll: true }); } else if (what === 'hold') { if (held) since = performance.now(); else left[turn] = now(turn); held = !held; show(); } });
setInterval(() => { if (turn === undefined || held || over) return; if (now(turn) <= 0) { left[turn] = 0; over = true; } show(); }, 100); reset();
</script>
```

## Car park puzzle
Everybody's parked badly, and the ice-cream van needs to get out.
> Build the puzzle on the back page of a town newspaper's app.
- Cars only go forwards and backwards. Slide them, or pick one and use the arrow keys.
- One slide counts once, however far it goes.
- Slide the van to the way out and it drives off. Then it tells you the fewest slides it could have taken.
- There are three car parks, and each is worse than the last.
Avoid: a timer, stars out of three, hints that solve it for you.
Done: "just one more", twice.
Also: sliding block puzzle, traffic jam, unblock the car, parking game
Stage: 620
```html
<style>
/*kit*/
/*btn*/
.u-jam { --w: 21rem; } .u-jam p { margin: 4px 0 12px; } .u-jam .yard { position: relative; margin-bottom: 14px; border: 8px solid #17191c; border-radius: 8px; } .u-jam .yard::after { content: ""; position: absolute; right: -8px; top: calc(100% / 3); width: 8px; height: calc(100% / 6); background: #f8b62b; } .u-jam .lot { position: relative; aspect-ratio: 1; overflow: clip; background: #6b717a url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'%3E%3Cpath d='M0 3v12M0 45v12' stroke='%23fff' stroke-opacity='.55' stroke-width='3'/%3E%3C/svg%3E") 0 0 / calc(100% / 6) calc(100% / 6); } .u-jam .lot button { position: absolute; padding: 0; background: none; border: 0; border-radius: 12px; cursor: grab; touch-action: none; transition: left .15s, top .15s; } .u-jam .lot button.held { cursor: grabbing; transition: none; z-index: 1; } .u-jam .lot button.gone { left: 130% !important; opacity: 0; transition: left .9s ease-in, opacity .2s .7s; } .u-jam .lot button:focus-visible { outline: 4px solid #fff; outline-offset: -1px; } .u-jam .lot svg { height: 100%; } .u-jam .do { display: flex; gap: 8px; }
</style>
<section class="u-box u-jam"><h3 role="status"></h3><p></p><div class="yard"><div class="lot" role="group" aria-label="The car park. The way out is on the right, third row down."></div></div><div class="do"><button type="button" class="u-btn">Start again</button><button type="button" class="u-btn"></button></div></section>
<script>
/*drag-js*/
const root = document.querySelector('.u-jam'), lot = root.querySelector('.lot'), say = root.querySelector('h3'), count = root.querySelector('p'), [again, next] = root.querySelectorAll('.do button'), paints = ['#f2542d', '#2f55e0', '#f8b62b', '#16794a', '#8ecbf5', '#7b1832', '#c8dc4b', '#fffaf0', '#e39a78', '#0e9b91', '#c9cdd3'], kinds = ['orange', 'blue', 'yellow', 'green', 'sky blue', 'maroon', 'lime', 'cream', 'tan', 'teal', 'grey'];
// Each one: row, column, length, and 1 if it points up the page. The van's first. The number is the fewest slides that free it.
const parks = [[6, [[2,1,2,0],[1,1,3,0],[4,1,2,1],[2,3,3,1],[5,2,3,0],[1,4,2,1],[1,5,2,1],[0,0,2,1],[2,0,2,1],[0,2,2,0]]], [10, [[2,0,2,0],[5,0,2,0],[4,1,2,0],[1,0,3,0],[3,0,2,1],[1,5,2,1],[5,3,2,0],[0,4,3,1],[4,4,2,0],[3,3,2,1],[0,2,2,0]]], [15, [[2,0,2,0],[3,4,2,0],[4,1,2,0],[4,0,2,1],[0,1,2,1],[0,2,3,1],[0,5,3,1],[4,3,2,1],[2,3,2,1],[1,4,2,1]]]];
let which = 0, cars, moves, last, done; const free = (i, to) => { const [r, c, l, up] = cars[i]; if (to < 0 || to + l > 6) return false; for (let k = 0; k < l; k++) { const y = up ? to + k : r, x = up ? c : to + k; if (cars.some(([a, b, n, v], j) => j !== i && (v ? x === b && y >= a && y < a + n : y === a && x >= b && x < b + n))) return false; } return true; };
const art = (i, l) => { const w = l * 100, body = i ? `<rect x="9" y="15" width="${w - 18}" height="70" rx="20" fill="${paints[i - 1]}"/>${l > 2 ? `<path d="M${w - 86} 15v70" /><rect x="22" y="26" width="${w - 122}" height="48" rx="6" fill="#fff" fill-opacity=".45"/>` : '<rect x="34" y="27" width="15" height="46" rx="5" fill="#17191c"/>'}<rect x="${w - 68}" y="24" width="24" height="52" rx="7" fill="#17191c"/>` : '<rect x="8" y="13" width="184" height="74" rx="14" fill="#fdd3e1"/><path d="M136 13v74"/><rect x="150" y="24" width="24" height="52" rx="7" fill="#17191c"/><path d="M30 38 84 50 30 62z" fill="#e8a15c"/><circle cx="92" cy="50" r="19" fill="#fffaf0"/><circle cx="112" cy="50" r="7" fill="#b0300c"/>'; return `<g stroke="#17191c" stroke-width="5" stroke-linejoin="round">${body}</g>`; };
const set = i => { const [r, c, l, up] = cars[i], b = lot.children[i]; b.style.left = `${c / 6 * 100}%`; b.style.top = `${r / 6 * 100}%`; b.style.width = `${(up ? 1 : l) / 6 * 100}%`; b.style.height = `${(up ? l : 1) / 6 * 100}%`; };
const tell = () => { const [best] = parks[which]; say.textContent = done ? moves === best ? `Out in ${moves}, and nobody could do it in fewer` : `Out in ${moves}. It can be done in ${best}` : 'Let the ice-cream van out'; count.textContent = done ? 'There’ll be a queue at the beach by now.' : moves ? `${moves} ${moves === 1 ? 'slide' : 'slides'} so far` : 'It leaves on the right.'; next.textContent = which < 2 ? 'Next car park' : 'First car park'; next.classList.toggle('main', done); again.disabled = !moves; };
const go = (i, to) => { if (done) return; const k = cars[i][3] ? 0 : 1; if (cars[i][k] === to) return; cars[i][k] = to; if (last !== i) moves++; last = i; set(i); if (!i && to === 4) { done = true; lot.children[0].classList.add('gone'); } tell(); };
const load = () => { cars = parks[which][1].map(c => [...c]); moves = 0; last = -1; done = false; lot.innerHTML = cars.map(([, , l, up], i) => `<button type="button" aria-label="${i ? `${l > 2 ? 'Long ' : ''}${l > 2 ? kinds[i - 1] + ' lorry' : kinds[i - 1][0].toUpperCase() + kinds[i - 1].slice(1) + ' car'}` : 'Ice-cream van'}, moves ${up ? 'up and down' : 'left and right'}"><svg viewBox="0 0 ${up ? 100 : l * 100} ${up ? l * 100 : 100}" aria-hidden="true">${up ? `<g transform="translate(0 ${l * 100}) rotate(-90)">${art(i, l)}</g>` : art(i, l)}</svg></button>`).join('');
  cars.forEach((_, i) => { set(i); const b = lot.children[i], up = cars[i][3], k = up ? 0 : 1; let low, high, was, by; drag(b, (now, down) => { const cell = lot.clientWidth / 6; by = Math.max((low - was) * cell, Math.min((high - was) * cell, up ? now.clientY - down.clientY : now.clientX - down.clientX)); b.style[up ? 'top' : 'left'] = `${was * cell + by}px`; }, () => { if (done) return false; was = low = high = cars[i][k]; by = 0; while (free(i, low - 1)) low--; while (free(i, high + 1)) high++; b.classList.add('held'); }, () => { b.classList.remove('held'); go(i, was + Math.round(by / (lot.clientWidth / 6))); set(i); });
    b.addEventListener('keydown', event => { const d = up ? { ArrowUp: -1, ArrowDown: 1 }[event.key] : { ArrowLeft: -1, ArrowRight: 1 }[event.key]; if (event.key.startsWith('Arrow')) event.preventDefault(); if (d && free(i, cars[i][k] + d)) go(i, cars[i][k] + d); }); }); tell(); };
again.addEventListener('click', load); next.addEventListener('click', () => { which = (which + 1) % 3; load(); }); load();
</script>
```
