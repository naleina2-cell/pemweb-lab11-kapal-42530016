// 1. Seleksi Simpul DOM Utama menggunakan ES6 const
const GRID_SIZE = 8;
const boardPlayerEl = document.querySelector('#board-player');
const boardBotEl = document.querySelector('#board-bot');
const playerHpEl = document.querySelector('#player-hp');
const botHpEl = document.querySelector('#bot-hp');
const turnStatusEl = document.querySelector('#turn-indicator');
const battleLogEl = document.querySelector('#battle-log');
const resultModalEl = document.querySelector('#result-modal');
// Seleksi DOM Lab Challenge
const totalShotsEl = document.querySelector('#total-shots');
const totalHitsEl = document.querySelector('#total-hits');
const totalMissesEl = document.querySelector('#total-misses');
const accuracyEl = document.querySelector('#accuracy');
const enemyFleetEl = document.querySelector('#enemy-fleet');

let botTimer = null;

// Konfigurasi Armada Kapal (Array of Objects ES6+)
const FLEET_CONFIG = [
    { name: 'Kapal Induk', size: 4 },
    { name: 'Kapal Penjelajah', size: 3 },
    { name: 'Kapal Perusak', size: 2 },
    { name: 'Kapal Selam', size: 2 }
];

// Fungsi Pembangkit Matriks Grid DOM Dinamis
const renderOceanGrid = (containerEl, owner) => {
    // Gunakan DocumentFragment agar peramban hanya melakukan 1x Layout Reflow
    const fragment = document.createDocumentFragment();

    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');

            // Menyematkan metadata koordinat menggunakan dataset API (data-row, data-col)
            cell.dataset.row = row;
            cell.dataset.col = col;
            cell.dataset.owner = owner;
            fragment.appendChild(cell);
        }
    }

    // Mengganti seluruh isi kontainer dalam satu operasi atomik
    containerEl.replaceChildren(fragment);
};
    let state = {};
const createEmptyMatrix = () =>
    Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(null));

const placeShipsRandomly = (matrix, boardEl, revealShips) => {
    FLEET_CONFIG.forEach(({ name, size }) => {
        let placed = false;

        while (!placed) {
            const isHorizontal = Math.random() < 0.5;
            const startRow = Math.floor(Math.random() * GRID_SIZE);
            const startCol = Math.floor(Math.random() * GRID_SIZE);
            const coords = [];

            for (let i = 0; i < size; i++) {
                const r = isHorizontal ? startRow : startRow + i;
                const c = isHorizontal ? startCol + i : startCol;

                if (r < GRID_SIZE && c < GRID_SIZE && matrix[r][c] === null) {
                    coords.push({ r, c });
                }
            }

            if (coords.length === size) {
                coords.forEach(({ r, c }) => {
                    matrix[r][c] = { shipName: name, hit: false };

                    if (revealShips) {
                        // Seleksi sel DOM spesifik menggunakan atribut data-row dan data-col
                        const targetCell = boardEl.querySelector(
                            `[data-row="${r}"][data-col="${c}"]`
                        );

                        const shipImg = document.createElement('img');
                        shipImg.src = 'assets/images/ship-player.png';
                        shipImg.alt = name;
                        targetCell.appendChild(shipImg);
                    }
                });

                placed = true;
            }
        }
    });
};
const addBattleLog = (message) => {
    const li = document.createElement('li');
    const time = new Date().toLocaleTimeString('id-ID');

    // Menggunakan textContent (bukan innerHTML) untuk menjamin keamanan dari XSS
    li.textContent = `[${time}] ${message}`;
    battleLogEl.prepend(li);
};

const updateScoreboard = () => {
    playerHpEl.textContent = state.playerHp;
    botHpEl.textContent = state.botHp;
};
// Lab Challenge 1: Statistik Akurasi Real-Time

const updateAccuracyStats = () => {
    const totalShots = state.botShots
        .flat()
        .filter(Boolean).length;

    const totalHits = 11 - state.botHp;

    const totalMisses = totalShots - totalHits;

    const accuracy = totalShots === 0
        ? 0
        : (totalHits / totalShots) * 100;

    totalShotsEl.textContent = totalShots;
    totalHitsEl.textContent = totalHits;
    totalMissesEl.textContent = totalMisses;
    accuracyEl.textContent = `${accuracy.toFixed(2)}%`;
};

const showGameOverModal = (isPlayerWin) => {
    state.isGameOver = true;

    const titleEl = document.querySelector('#modal-title');
    const msgEl = document.querySelector('#modal-message');

    titleEl.textContent = isPlayerWin
        ? 'KEMENANGAN ARMADA!'
        : 'ARMADA ANDA TENGGELAM!';

    msgEl.textContent = isPlayerWin
        ? 'Selamat Komandan! Seluruh kapal Bot AI berhasil dihancurkan.'
        : 'Bot AI berhasil menenggelamkan seluruh kapal Anda. Coba strategi lain!';

    // Menampilkan modal dengan menghapus class 'hidden' melalui classList API
    resultModalEl.classList.remove('hidden');
};

const renderAttackEffect = (cellEl, isHit) => {
    const effectImg = document.createElement('img');

    effectImg.src = isHit
        ? 'assets/images/explosion.png'
        : 'assets/images/splash.png';

    effectImg.alt = isHit ? 'Ledakan' : 'Meleset';

    effectImg.classList.add('attack-effect');

    cellEl.classList.add(isHit ? 'cell-hit' : 'cell-miss');

    cellEl.replaceChildren(effectImg);
};


// Giliran Serangan Kecerdasan Buatan (Bot AI)
// Lab Challenge 3: Menampilkan daftar kapal musuh

const renderEnemyFleet = () => {
    const fragment = document.createDocumentFragment();

    FLEET_CONFIG.forEach(({ name, size }) => {
        const li = document.createElement('li');

        li.dataset.shipName = name;
        li.textContent = `${name} (${size} Petak)`;

        fragment.appendChild(li);
    });

    enemyFleetEl.replaceChildren(fragment);
};


// Memperbarui status kapal yang tenggelam

const updateFleetStatus = () => {
    FLEET_CONFIG.forEach(({ name }) => {

        const shipCells = state.botMatrix
            .flat()
            .filter(cell => cell && cell.shipName === name);

        const isSunk =
            shipCells.length > 0 &&
            shipCells.every(cell => cell.hit === true);

        if (isSunk) {
            const fleetItem = enemyFleetEl.querySelector(
                `[data-ship-name="${name}"]`
            );

            if (fleetItem && !fleetItem.classList.contains('sunk')) {
                fleetItem.classList.add('sunk');

                addBattleLog(`${name} musuh berhasil ditenggelamkan!`);
            }
        }
    });
};
// Lab Challenge 2: Bot AI Target Mode

const executeBotTurn = () => {
    if (state.isGameOver) return;

    const availableTargets = [];

    for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
            if (!state.playerShots[r][c]) {
                availableTargets.push({ r, c });
            }
        }
    }

    if (availableTargets.length === 0) return;

    // Menghapus target yang sudah pernah ditembak
    state.targetQueue = state.targetQueue.filter(
        ({ r, c }) => !state.playerShots[r][c]
    );

    let pick;

    // Prioritaskan Target Mode
    if (state.targetQueue.length > 0) {
        pick = state.targetQueue.shift();

        addBattleLog('BOT AI: Target Mode aktif!');
    } else {
        // Random Mode
        pick = availableTargets[
            Math.floor(Math.random() * availableTargets.length)
        ];
    }

    state.playerShots[pick.r][pick.c] = true;

    const targetCell = boardPlayerEl.querySelector(
        `[data-row="${pick.r}"][data-col="${pick.c}"]`
    );

    const shipData = state.playerMatrix[pick.r][pick.c];

    if (shipData) {
        shipData.hit = true;
        state.playerHp--;

        renderAttackEffect(targetCell, true);

        addBattleLog(
            `BOT MENEMBAK (${pick.r + 1}, ${pick.c + 1}) -> HIT! ${shipData.shipName} terkena!`
        );

        // Menentukan empat petak bertetangga
        const neighbors = [
            { r: pick.r - 1, c: pick.c },
            { r: pick.r + 1, c: pick.c },
            { r: pick.r, c: pick.c - 1 },
            { r: pick.r, c: pick.c + 1 }
        ];

        // Memastikan koordinat valid dan belum ditembak
        neighbors.forEach(({ r, c }) => {
            const isValid =
                r >= 0 &&
                r < GRID_SIZE &&
                c >= 0 &&
                c < GRID_SIZE;

            if (isValid && !state.playerShots[r][c]) {
                const alreadyQueued = state.targetQueue.some(
                    target => target.r === r && target.c === c
                );

                if (!alreadyQueued) {
                    state.targetQueue.push({ r, c });
                }
            }
        });

    } else {
        renderAttackEffect(targetCell, false);

        addBattleLog(
            `BOT MENEMBAK (${pick.r + 1}, ${pick.c + 1}) -> Meleset ke laut.`
        );
    }

    updateScoreboard();

    if (state.playerHp <= 0) {
        showGameOverModal(false);
    } else {
        state.isPlayerTurn = true;
        turnStatusEl.textContent = 'Giliran Anda: Klik Radar Musuh!';
    }
};

 

// EVENT DELEGATION: Cukup 1 Event Listener pada Kontainer #board-bot


    // Abaikan jika petak sudah pernah ditembak sebelumnya
    // EVENT DELEGATION

boardBotEl.addEventListener('click', (event) => {

    if (!state.isPlayerTurn || state.isGameOver) return;

    const cell = event.target.closest('.cell');

    if (!cell) return;

    const r = Number(cell.dataset.row);
    const c = Number(cell.dataset.col);
 
    if (state.botShots[r][c]) return;

    state.botShots[r][c] = true;
    state.isPlayerTurn = false;

    const targetShip = state.botMatrix[r][c];

    if (targetShip) {

        targetShip.hit = true;

        state.botHp--;

        renderAttackEffect(cell, true);

        addBattleLog(
            `ANDA MENEMBAK (${r + 1}, ${c + 1}) -> HIT! Mengenai kapal musuh!`
        );

    } else {

        renderAttackEffect(cell, false);

        addBattleLog(
            `ANDA MENEMBAK (${r + 1}, ${c + 1}) -> Meleset.`
        );
    }

    updateScoreboard();

    // Memperbarui Lab Challenge 1
    updateAccuracyStats();

    // Memperbarui Lab Challenge 3
    updateFleetStatus();

    if (state.botHp <= 0) {
        showGameOverModal(true);
        return;
    }

    turnStatusEl.textContent =
        'Bot AI sedang membidik koordinat...';

    botTimer = setTimeout(executeBotTurn, 700);
});

const initGame = () => {

    clearTimeout(botTimer);

    state = {
        playerMatrix: createEmptyMatrix(),
        botMatrix: createEmptyMatrix(),

        playerShots: createEmptyMatrix(),
        botShots: createEmptyMatrix(),

        playerHp: 11,
        botHp: 11,

        isPlayerTurn: true,
        isGameOver: false,

        // Antrean target Bot AI
        targetQueue: []
    };

    resultModalEl.classList.add('hidden');

    battleLogEl.replaceChildren();

    turnStatusEl.textContent =
        'Giliran Anda: Klik Radar Musuh!';

    renderOceanGrid(boardPlayerEl, 'player');
    renderOceanGrid(boardBotEl, 'bot');

    placeShipsRandomly(
        state.playerMatrix,
        boardPlayerEl,
        true
    );

    placeShipsRandomly(
        state.botMatrix,
        boardBotEl,
        false
    );

    updateScoreboard();

    // Inisialisasi Lab Challenge
    updateAccuracyStats();
    renderEnemyFleet();

    addBattleLog(
        'Pertempuran dimulai! Bidik koordinat pada Radar Musuh.'
    );
};

document.querySelector('#btn-reset').addEventListener('click', initGame);
document.querySelector('#btn-play-again').addEventListener('click', initGame);

// Jalankan permainan saat halaman siap
initGame();
