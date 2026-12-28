const $ = s => document.querySelector(s);

// Game Data
const games = [
    ["Memory Flip", "▦", "Match a pair of symbols."],
    ["Quick Reflex", "ϟ", "Tap when the panel turns green."],
    ["Number Trail", "#", "Complete the number sequence."],
    ["Word Spark", "Aa", "Unscramble a simple word."],
    ["Pattern Pop", "◈", "Choose the next shape."],
    ["Daily Check-in", "✦", "Collect a daily demo check-in."]
];

// User State
let user = JSON.parse(localStorage.getItem("ra_user") || "null");
let coins = +(localStorage.getItem("ra_coins") || 250);
let played = +(localStorage.getItem("ra_played") || 0);
let history = JSON.parse(localStorage.getItem("ra_history") || "[]");

function save() {
    localStorage.setItem("ra_coins", coins);
    localStorage.setItem("ra_played", played);
    localStorage.setItem("ra_history", JSON.stringify(history));
    const coinEl = $("#coins");
    if (coinEl) coinEl.textContent = coins;
}

// --- Pages ---

function homePage() {
    return `
        <div class="eyebrow">YOUR DAILY PLAYSPACE</div>
        <h1>Good evening, ${user?.name || "player"} ✦</h1>
        <p class="muted">A little play, a fresh challenge, and a reason to come back.</p>
        
        <div class="hero">
            <div class="eyebrow">THE LOUNGE IS OPEN</div>
            <h2>Play for the<br><em>joy of it.</em></h2>
            <p class="muted">Explore quick challenges and collect fictional demo coins.</p>
            <button class="primary" data-view="games">Explore games ↗</button>
        </div>

        <h2>Today at a glance</h2>
        <div class="stats">
            <article class="card">
                Demo coin balance<strong>${coins}</strong>
                <small>Virtual points only</small>
            </article>
            <article class="card">
                Challenges played<strong>${played}</strong>
                <small>Local demo activity</small>
            </article>
            <article class="card">
                Profile<strong>${user?.name || "Guest"}</strong>
                <small>Browser-local profile</small>
            </article>
        </div>

        <h2>Featured challenges</h2>
        ${gameCards(3)}
        <p class="notice">Demo only: coins have no monetary value.</p>
    `;
}

function gameCards(n = 6) {
    return '<div class="games">' + games.slice(0, n).map((g, i) => `
        <article class="card game">
            <div class="symbol">${g[1]}</div>
            <h3>${g[0]}</h3>
            <p class="muted">${g[2]}</p>
            <button data-game="${i}">Play demo ↗</button>
        </article>
    `).join('') + '</div>';
}

function adminPanel() {
    return `
        <div class="eyebrow">CONTROL ROOM</div>
        <h1>Admin Dashboard</h1>
        
        <div style="display:flex; gap:10px; margin-bottom:20px;">
            <button class="action" onclick="requestDeposit(500)">Simulate User Deposit (₹500)</button>
            <button class="action" onclick="requestWithdraw(100)">Simulate User Withdrawal (₹100)</button>
        </div>

        <article class="card">
            <p><strong>User:</strong> ${user?.name || "Guest"}</p>
            <p><strong>Current Balance:</strong> <span id="admin-balance-display">${coins}</span> Coins</p>
            <p><strong>Total Deposits:</strong> ₹12,450 (Simulated)</p>
            <p><strong>Total Withdrawals:</strong> ₹8,300 (Simulated)</p>
            <hr style="border-color:#303247; margin:10px 0;">
            <p><strong>Payment
