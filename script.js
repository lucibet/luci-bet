// ==================== 1. YOUR EXACT 12 FUNCTIONAL GAMES ====================
// Exact folder names for VS Code: Keno, Aviator, Bingo, Cards, Chicken, MegaBlock, AviaMaster, Hit, RabbitRoad, Mines, FishRoad, Penalty
const activeGames = [
    { name: "keno", folder: "Keno", sub: "100X LUCKY BALLS", c1: "#e53935", c2: "#3b0505", theme: "keno" },
    { name: "aviator", folder: "Aviator", sub: "187X CRASH FLY", c1: "#d50000", c2: "#240204", theme: "aviator" },
    { name: "bingo", folder: "Bingo", sub: "MEGA JACKPOT", c1: "#1e88e5", c2: "#051938", theme: "bingo" },
    { name: "cards", folder: "Cards", sub: "HIGH LOW VIP", c1: "#2e7d32", c2: "#062109", theme: "cards" },
    { name: "chick Road", folder: "Chicken", sub: "CROSS & WIN 50X", c1: "#ec407a", c2: "#3b0518", theme: "chicken" },
    { name: "mega Block", folder: "MegaBlock", sub: "SUPER MULTIPLIER", c1: "#8e24aa", c2: "#1e042b", theme: "blocks" },
    { name: "avia Master", folder: "AviaMaster", sub: "SKY ACE 250X", c1: "#00acc1", c2: "#02262b", theme: "aviamaster" },
    { name: "Hit", folder: "Hit", sub: "INSTANT STRIKE", c1: "#f4511e", c2: "#360b02", theme: "hit" },
    { name: "rabbit Road", folder: "RabbitRoad", sub: "MEGAWAYS 500X", c1: "#43a047", c2: "#08260a", theme: "rabbit" },
    { name: "mines", folder: "Mines", sub: "DIAMONDS & BOMBS", c1: "#3949ab", c2: "#080c2e", theme: "mines" },
    { name: "fish Road", folder: "FishRoad", sub: "WILD OCEAN WIN", c1: "#039be5", c2: "#012138", theme: "fish" },
    { name: "penalty", folder: "Penalty", sub: "SHOOTOUT PRO", c1: "#00897b", c2: "#02241f", theme: "penalty" }
];

// ==================== 2. THE 30 COMING SOON GAMES ====================
const comingSoonGames = [
    { name: "Multi Hot 5", c1: "#2e7d32", c2: "#072108", theme: "slots" },
    { name: "777 Deluxe", c1: "#c62828", c2: "#290404", theme: "slots" },
    { name: "Roulette VIP", c1: "#00695c", c2: "#031f1b", theme: "keno" },
    { name: "Sweet Bonanza", c1: "#d81b60", c2: "#360417", theme: "slots" },
    { name: "Gates of Olympus", c1: "#ff6f00", c2: "#290842", theme: "olympus" },
    { name: "Dice Duel", c1: "#ef6c00", c2: "#331400", theme: "mines" },
    { name: "Plinko X", c1: "#1565c0", c2: "#041833", theme: "bingo" },
    { name: "Dragon Tiger", c1: "#ad1457", c2: "#2b0315", theme: "cards" },
    { name: "JetX Rocket", c1: "#37474f", c2: "#0a0e10", theme: "aviator" },
    { name: "Golden Wheel", c1: "#f9a825", c2: "#332002", theme: "keno" },
    { name: "Blackjack Pro", c1: "#1b5e20", c2: "#051a07", theme: "cards" },
    { name: "Baccarat Live", c1: "#6a1b9a", c2: "#180424", theme: "cards" },
    { name: "Spaceman", c1: "#283593", c2: "#070b24", theme: "aviator" },
    { name: "Book of Dead", c1: "#ff8f00", c2: "#331900", theme: "pharaoh" },
    { name: "Fruit Party", c1: "#c0ca33", c2: "#252905", theme: "slots" },
    { name: "Zeppelin", c1: "#00838f", c2: "#022226", theme: "aviamaster" },
    { name: "Poker Hold'em", c1: "#2e7d32", c2: "#072109", theme: "cards" },
    { name: "Hi-Lo Club", c1: "#5e35b1", c2: "#140929", theme: "cards" },
    { name: "Goal Crash", c1: "#00897b", c2: "#022420", theme: "penalty" },
    { name: "Lightning Dice", c1: "#0277bd", c2: "#011d30", theme: "olympus" },
    { name: "Mega Ball", c1: "#d84315", c2: "#2e0c02", theme: "bingo" },
    { name: "Crazy Time", c1: "#c2185b", c2: "#2e0415", theme: "slots" },
    { name: "Crystal Gems", c1: "#0097a7", c2: "#022429", theme: "mines" },
    { name: "Turbo Mines", c1: "#3949ab", c2: "#090d29", theme: "mines" },
    { name: "Hot Chilli", c1: "#e53935", c2: "#2e0606", theme: "slots" },
    { name: "3 Fortune", c1: "#f57f17", c2: "#1b3b1a", theme: "pharaoh" },
    { name: "Lucky Fish", c1: "#00acc1", c2: "#042536", theme: "fish" },
    { name: "White Rabbit", c1: "#8e24aa", c2: "#240730", theme: "rabbit" },
    { name: "Crash Rocket", c1: "#311b92", c2: "#090421", theme: "hit" },
    { name: "Diamond Rush", c1: "#00838f", c2: "#021e24", theme: "mines" }
];

// ==================== HIGH-RESOLUTION CASINO POSTER PAINTER ====================
function paintGamePoster(canvas, game, isSoon = false) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    // 1. Rich Radial Background
    const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.35, 10, w * 0.5, h * 0.5, w * 0.85);
    bgGrad.addColorStop(0, game.c1);
    bgGrad.addColorStop(1, game.c2);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Casino Sunburst Rays
    ctx.save();
    ctx.translate(w / 2, h * 0.38);
    ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
    for (let i = 0; i < 12; i++) {
        ctx.rotate((Math.PI * 2) / 12);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-18, -220);
        ctx.lineTo(18, -220);
        ctx.closePath();
        ctx.fill();
    }
    ctx.restore();

    // 3. Glowing Halo Behind Center Emblem
    const halo = ctx.createRadialGradient(w * 0.5, h * 0.38, 5, w * 0.5, h * 0.38, 110);
    halo.addColorStop(0, "rgba(255, 235, 120, 0.55)");
    halo.addColorStop(1, "rgba(255, 235, 120, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    // 4. Floating Gold Coins & Sparkles
    drawGoldCoin(ctx, 48, 52, 16);
    drawGoldCoin(ctx, w - 46, 62, 18);
    drawGoldCoin(ctx, 56, 175, 13);
    drawGoldCoin(ctx, w - 54, 170, 14);

    // 5. Detailed Theme Centerpiece Artwork
    ctx.save();
    if (game.theme === "aviator" || game.theme === "aviamaster") {
        // Red Crash Jet & Trajectory Curve
        ctx.strokeStyle = "#ff5252";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(30, 195);
        ctx.quadraticCurveTo(w * 0.45, 165, w - 45, 55);
        ctx.stroke();

        ctx.translate(w * 0.54, h * 0.36);
        ctx.rotate(-0.32);
        ctx.fillStyle = "#ff1744";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, 68, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Wing
        ctx.fillStyle = "#b71c1c";
        ctx.beginPath();
        ctx.moveTo(-10, -14);
        ctx.lineTo(18, -42);
        ctx.lineTo(32, -14);
        ctx.closePath();
        ctx.fill();
        // Multiplier Tag
        ctx.fillStyle = "#ffd700";
        ctx.fillRect(-26, 22, 54, 22);
        ctx.fillStyle = "#000";
        ctx.font = "900 15px Arial";
        ctx.textAlign = "center";
        ctx.fillText("187X", 1, 38);
    } else if (game.theme === "keno" || game.theme === "bingo") {
        // 3D Glossy Lottery Balls
        drawLotteryBall(ctx, w * 0.36, h * 0.34, 34, "#ffd700", "#111", "7");
        drawLotteryBall(ctx, w * 0.64, h * 0.34, 34, "#ff1744", "#fff", "21");
        drawLotteryBall(ctx, w * 0.5, h * 0.46, 38, "#00e676", "#04291b", "80");
    } else if (game.theme === "cards") {
        // Royal Ace & King Cards
        drawPlayingCard(ctx, w * 0.38, h * 0.36, -0.22, "A", "♥", "#d50000");
        drawPlayingCard(ctx, w * 0.58, h * 0.36, 0.2, "K", "♠", "#111111");
    } else if (game.theme === "chicken") {
        // Golden Cartoon Chicken + Multiplier Coins
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#ffd700";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.38, 52, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Red Comb
        ctx.fillStyle = "#ff1744";
        ctx.beginPath();
        ctx.arc(w * 0.46, h * 0.21, 12, 0, Math.PI * 2);
        ctx.arc(w * 0.52, h * 0.19, 14, 0, Math.PI * 2);
        ctx.fill();
        // Eyes & Beak
        ctx.fillStyle = "#111";
        ctx.beginPath();
        ctx.arc(w * 0.44, h * 0.36, 6, 0, Math.PI * 2);
        ctx.arc(w * 0.56, h * 0.36, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ff9100";
        ctx.beginPath();
        ctx.moveTo(w * 0.46, h * 0.41);
        ctx.lineTo(w * 0.54, h * 0.41);
        ctx.lineTo(w * 0.5, h * 0.49);
        ctx.closePath();
        ctx.fill();
    } else if (game.theme === "rabbit") {
        // White Rabbit Megaways Style
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#ffd700";
        ctx.lineWidth = 4;
        // Ears
        ctx.beginPath();
        ctx.ellipse(w * 0.42, h * 0.18, 12, 34, -0.2, 0, Math.PI * 2);
        ctx.ellipse(w * 0.58, h * 0.18, 12, 34, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Head
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.4, 48, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#1e88e5";
        ctx.beginPath();
        ctx.arc(w * 0.44, h * 0.38, 6, 0, Math.PI * 2);
        ctx.arc(w * 0.56, h * 0.38, 6, 0, Math.PI * 2);
        ctx.fill();
    } else if (game.theme === "fish") {
        // Golden Wild Fish
        ctx.fillStyle = "#ffd700";
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(w * 0.48, h * 0.39, 58, 36, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ff6d00";
        ctx.beginPath();
        ctx.moveTo(w * 0.65, h * 0.39);
        ctx.lineTo(w * 0.84, h * 0.24);
        ctx.lineTo(w * 0.82, h * 0.54);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(w * 0.36, h * 0.35, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#000";
        ctx.beginPath();
        ctx.arc(w * 0.35, h * 0.35, 4.5, 0, Math.PI * 2);
        ctx.fill();
    } else if (game.theme === "mines") {
        // Glowing Cyan Diamond & Bomb
        ctx.fillStyle = "#00e5ff";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.68, h * 0.36);
        ctx.lineTo(w * 0.5, h * 0.58);
        ctx.lineTo(w * 0.32, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (game.theme === "penalty") {
        // Stadium Goal & 3D Football
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.2, h * 0.16, w * 0.6, h * 0.38);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.38, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#111";
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.38, 12, 0, Math.PI * 2);
        ctx.fill();
    } else if (game.theme === "hit" || game.theme === "blocks") {
        // Neon 3D Cubes / Target
        ctx.fillStyle = "#ffd700";
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 3;
        ctx.fillRect(w * 0.32, h * 0.2, 54, 54);
        ctx.strokeRect(w * 0.32, h * 0.2, 54, 54);
        ctx.fillStyle = "#00e676";
        ctx.fillRect(w * 0.52, h * 0.28, 54, 54);
        ctx.strokeRect(w * 0.52, h * 0.28, 54, 54);
    } else {
        // Triple 777 Slot Reels (Matches Screenshot 5)
        for (let i = -1; i <= 1; i++) {
            const rx = w * 0.5 + i * 58 - 25;
            const ry = h * 0.2;
            ctx.fillStyle = "#ffffff";
            ctx.strokeStyle = "#ffd700";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(rx, ry, 50, 82, 8);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#d50000";
            ctx.font = "900 44px Arial Black, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("7", rx + 25, ry + 57);
        }
    }
    ctx.restore();

    // 6. Bottom Dark Gradient Overlay for Crisp 3D Typography
    const botGrad = ctx.createLinearGradient(0, h * 0.52, 0, h);
    botGrad.addColorStop(0, "rgba(0,0,0,0)");
    botGrad.addColorStop(0.45, "rgba(6, 9, 12, 0.88)");
    botGrad.addColorStop(1, "rgba(4, 6, 8, 0.98)");
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, h * 0.52, w, h * 0.48);

    // 7. 3D Gold Metallic Game Title (Like "Crash Rocket" & "3 Fortune")
    const titleText = game.name.toUpperCase();
    const fontSize = titleText.length > 11 ? 30 : 36;
    ctx.font = `900 ${fontSize}px "Montserrat", "Arial Black", sans-serif`;
    ctx.textAlign = "center";

    // Thick Black 3D Extrusion Shadow
    ctx.lineWidth = 9;
    ctx.strokeStyle = "#000000";
    ctx.strokeText(titleText, w * 0.5, h - 54);

    // Gold Gradient Fill
    const txtGrad = ctx.createLinearGradient(0, h - 85, 0, h - 45);
    txtGrad.addColorStop(0, "#fff9c4");
    txtGrad.addColorStop(0.45, "#ffd54f");
    txtGrad.addColorStop(1, "#ff6f00");
    ctx.fillStyle = txtGrad;
    ctx.fillText(titleText, w * 0.5, h - 54);

    // 8. Bottom Pill Badge
    const pillText = isSoon ? "COMING SOON" : game.sub;
    ctx.fillStyle = isSoon ? "rgba(255, 193, 7, 0.22)" : "rgba(15, 169, 116, 0.28)";
    ctx.strokeStyle = isSoon ? "#ffd700" : "#00e676";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(w * 0.16, h - 38, w * 0.68, 24, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isSoon ? "#ffd700" : "#69f0ae";
    ctx.font = "800 13px Arial, sans-serif";
    ctx.fillText(pillText, w * 0.5, h - 21);
}

function drawGoldCoin(ctx, x, y, r) {
    ctx.save();
    ctx.fillStyle = "#ffd700";
    ctx.strokeStyle = "#b8860b";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#8d6e00";
    ctx.font = `900 ${r}px Arial`;
    ctx.textAlign = "center";
    ctx.fillText("$", x, y + r * 0.35);
    ctx.restore();
}

function drawLotteryBall(ctx, x, y, r, bg, fg, num) {
    ctx.save();
    ctx.fillStyle = bg;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, r * 0.56, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#111";
    ctx.font = `900 ${Math.floor(r * 0.65)}px Arial`;
    ctx.textAlign = "center";
    ctx.fillText(num, x, y + r * 0.22);
    ctx.restore();
}

function drawPlayingCard(ctx, x, y, angle, rank, suit, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#ffd700";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-34, -48, 68, 96, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = "900 28px Arial";
    ctx.textAlign = "center";
    ctx.fillText(rank, 0, -8);
    ctx.fillText(suit, 0, 26);
    ctx.restore();
}

// ==================== PAINT 4 PRO BANNERS ====================
function paintBanners() {
    const banners = [
        {
            id: "bannerCanvas0",
            c1: "#b71c1c", c2: "#140406",
            badge: "LUCKYBIT.COM • CRASH",
            title: "AVIATOR 187X",
            sub: "FLY HIGH & CASH OUT BEFORE CRASH!",
            foot: "Instant Telebirr Payouts"
        },
        {
            id: "bannerCanvas1",
            c1: "#0d7a53", c2: "#071410",
            badge: "LUCKYBIT.COM • LIVE",
            title: "ROULETTE VIP",
            sub: "LET THE WHEEL SPIN & WIN BIG.",
            foot: "LuckyBit.com Official"
        },
        {
            id: "bannerCanvas2",
            c1: "#6a1b9a", c2: "#100826",
            badge: "WELCOME OFFER • 25 ETB",
            title: "25 ETB BONUS",
            sub: "REGISTER & PLAY ALL 12 LIVE GAMES!",
            foot: "Fast Deposit via Telebirr"
        },
        {
            id: "bannerCanvas3",
            c1: "#e65100", c2: "#1c0d02",
            badge: "INSTANT MULTIPLIERS",
            title: "MINES & PENALTY",
            sub: "MULTIPLY YOUR BET UP TO 500X!",
            foot: "24/7 Live Action"
        }
    ];

    banners.forEach((b, idx) => {
        const canvas = document.getElementById(b.id);
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;

        const grad = ctx.createRadialGradient(w * 0.78, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.8);
        grad.addColorStop(0, b.c1);
        grad.addColorStop(1, b.c2);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Decorative Casino Chips / Coins on Right
        drawGoldCoin(ctx, w - 120, 95, 36);
        drawGoldCoin(ctx, w - 70, 175, 28);
        drawGoldCoin(ctx, w - 175, 205, 24);

        // Left Text Overlay
        ctx.fillStyle = "#52ffb8";
        ctx.font = "800 20px Arial, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(b.badge, 32, 52);

        ctx.fillStyle = "#ffffff";
        ctx.font = "900 54px 'Montserrat', Arial Black, sans-serif";
        ctx.fillText(b.title, 32, 138);

        ctx.fillStyle = "#7ef2c8";
        ctx.font = "italic 800 22px Arial, sans-serif";
        ctx.fillText(b.sub, 32, 182);

        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.font = "600 18px Arial, sans-serif";
        ctx.fillText(b.foot, 32, 255);
    });
}

// ==================== STATE & INITIALIZATION ====================
let currentUser = JSON.parse(localStorage.getItem("luckybit_user")) || null;
let currentSlide = 0;

document.addEventListener("DOMContentLoaded", () => {
    paintBanners();
    populateQuickBarAndProviders();
    renderActiveGames(activeGames);
    renderComingSoonGames();
    updateAuthUI();
    startBannerAutoSlide();
});

function populateQuickBarAndProviders() {
    const quickBar = document.getElementById("quickGamesBar");
    const providerSelect = document.getElementById("providerSelect");

    quickBar.innerHTML = "";
    activeGames.forEach(game => {
        const pill = document.createElement("button");
        pill.className = "quick-pill";
        pill.innerHTML = `<i class="fa-solid fa-fire" style="color:#ff9800;"></i> <span>${game.name}</span>`;
        pill.onclick = () => launchGame(game);
        quickBar.appendChild(pill);

        const opt = document.createElement("option");
        opt.value = game.name;
        opt.textContent = game.name;
        providerSelect.appendChild(opt);
    });
}

function renderActiveGames(gamesList) {
    const grid = document.getElementById("activeGamesGrid");
    grid.innerHTML = "";

    gamesList.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card";
        card.onclick = () => launchGame(game);

        const canvas = document.createElement("canvas");
        canvas.width = 360;
        canvas.height = 330;
        paintGamePoster(canvas, game, false);

        card.appendChild(canvas);
        grid.appendChild(card);
    });
}

function renderComingSoonGames() {
    const grid = document.getElementById("comingSoonGrid");
    grid.innerHTML = "";

    comingSoonGames.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card coming-soon";

        const badge = document.createElement("span");
        badge.className = "coming-soon-ribbon";
        badge.textContent = "COMING SOON";

        const canvas = document.createElement("canvas");
        canvas.width = 360;
        canvas.height = 330;
        paintGamePoster(canvas, game, true);

        card.appendChild(badge);
        card.appendChild(canvas);
        grid.appendChild(card);
    });
}

function filterGames() {
    const selectedProvider = document.getElementById("providerSelect").value;
    const searchQuery = document.getElementById("gameSearchInput").value.toLowerCase().trim();

    const filtered = activeGames.filter(game => {
        const matchesProvider = selectedProvider === "ALL" || game.name === selectedProvider;
        const matchesSearch = game.name.toLowerCase().includes(searchQuery);
        return matchesProvider && matchesSearch;
    });

    renderActiveGames(filtered);
}

// Launch exact game folder (Keno, Aviator, Bingo, Cards, Chicken, MegaBlock, AviaMaster, Hit, RabbitRoad, Mines, FishRoad, Penalty)
function launchGame(game) {
    if (!currentUser) {
        showToast("እባክዎ መጀመሪያ ይመዝገቡ ወይም ይግቡ!");
        openAuthModal("login");
        return;
    }
    showToast(`Opening ${game.name}...`);
    setTimeout(() => {
        window.location.href = `${game.folder}/index.html`;
    }, 350);
}

// ==================== 4-BANNER ROTATOR ====================
function goToSlide(index) {
    currentSlide = index;
    const wrapper = document.getElementById("bannerSlides");
    wrapper.style.transform = `translateX(-${index * 25}%)`;

    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

function startBannerAutoSlide() {
    setInterval(() => {
        currentSlide = (currentSlide + 1) % 4;
        goToSlide(currentSlide);
    }, 3800);
}

// ==================== NAVIGATION & TABS ====================
function switchTab(tabName) {
    document.querySelectorAll(".page-view").forEach(view => view.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach(nav => nav.classList.remove("active"));

    const targetView = document.getElementById(`view-${tabName}`);
    const targetNav = document.getElementById(`nav-${tabName}`);

    if (targetView) targetView.classList.add("active");
    if (targetNav) targetNav.classList.add("active");
}

function handleProfileNav() {
    if (!currentUser) {
        openAuthModal("login");
    } else {
        switchTab("profile");
    }
}

// ==================== REGISTER, LOGIN & PROFILE ====================
function openAuthModal(mode) {
    document.getElementById("authModal").classList.remove("hidden");
    switchAuthMode(mode);
}

function closeAuthModal() {
    document.getElementById("authModal").classList.add("hidden");
}

function switchAuthMode(mode) {
    if (mode === "register") {
        document.getElementById("registerForm").classList.remove("hidden");
        document.getElementById("loginForm").classList.add("hidden");
    } else {
        document.getElementById("registerForm").classList.add("hidden");
        document.getElementById("loginForm").classList.remove("hidden");
    }
}

function togglePass(inputId) {
    const inp = document.getElementById(inputId);
    inp.type = inp.type === "password" ? "text" : "password";
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const pass = document.getElementById("regPass").value;
    const passConfirm = document.getElementById("regPassConfirm").value;

    if (pass !== passConfirm) {
        showToast("የይለፍ ቃሉ አይመሳሰልም!");
        return;
    }

    currentUser = {
        name: name,
        phone: phone,
        password: pass,
        balance: 0
    };

    localStorage.setItem("luckybit_user", JSON.stringify(currentUser));
    updateAuthUI();
    closeAuthModal();
    showToast("በተሳካ ሁኔታ ተመዝግበዋል!");
}

function handleLogin(e) {
    e.preventDefault();
    const phone = document.getElementById("loginPhone").value.trim();
    const pass = document.getElementById("loginPass").value;

    const savedUser = JSON.parse(localStorage.getItem("luckybit_user"));

    if (savedUser && savedUser.phone === phone && savedUser.password === pass) {
        currentUser = savedUser;
        updateAuthUI();
        closeAuthModal();
        showToast(`Welcome back ${currentUser.name}!`);
    } else if (!savedUser) {
        currentUser = { name: "Lucky Player", phone: phone, password: pass, balance: 0 };
        localStorage.setItem("luckybit_user", JSON.stringify(currentUser));
        updateAuthUI();
        closeAuthModal();
        showToast("Logged in successfully!");
    } else {
        showToast("ስልክ ቁጥር ወይም የይለፍ ቃል ተሳስቷል!");
    }
}

function logoutUser() {
    currentUser = null;
    updateAuthUI();
    switchTab("games");
    showToast("Logged out successfully");
}

function updateAuthUI() {
    const loggedOutHeader = document.getElementById("loggedOutHeader");
    const loggedInHeader = document.getElementById("loggedInHeader");
    const navProfileIcon = document.getElementById("navProfileIcon");
    const navProfileText = document.getElementById("navProfileText");

    if (currentUser) {
        loggedOutHeader.classList.add("hidden");
        loggedInHeader.classList.remove("hidden");

        document.getElementById("headerBalance").textContent = currentUser.balance;
        document.getElementById("profileBalance").textContent = currentUser.balance.toFixed(2);
        document.getElementById("profileUserName").textContent = currentUser.name;
        document.getElementById("profileUserPhone").textContent = currentUser.phone;

        navProfileIcon.className = "fa-regular fa-user";
        navProfileText.textContent = "Profile";
    } else {
        loggedOutHeader.classList.remove("hidden");
        loggedInHeader.classList.add("hidden");

        navProfileIcon.className = "fa-solid fa-right-to-bracket";
        navProfileText.textContent = "Login";
    }
}

// ==================== DEPOSIT & WITHDRAW (PENDING AGENT CONFIRMATION) ====================
function openDepositModal(tab = "deposit") {
    if (!currentUser) {
        showToast("Please login or register first!");
        openAuthModal("login");
        return;
    }
    document.getElementById("depositModal").classList.remove("hidden");
    document.getElementById("depositStep1").classList.remove("hidden");
    document.getElementById("depositStep2").classList.add("hidden");
    document.getElementById("pendingConfirmationStep").classList.add("hidden");
    setDwTab(tab);
}

function closeDepositModal() {
    document.getElementById("depositModal").classList.add("hidden");
}

function setDwTab(tab) {
    const depTab = document.getElementById("tabDepositBtn");
    const witTab = document.getElementById("tabWithdrawBtn");
    const depPanel = document.getElementById("depositPanel");
    const witPanel = document.getElementById("withdrawPanel");
    const title = document.getElementById("depModalTitle");

    if (tab === "deposit") {
        depTab.classList.add("active");
        witTab.classList.remove("active");
        depPanel.classList.remove("hidden");
        witPanel.classList.add("hidden");
        title.textContent = "Deposit";
    } else {
        witTab.classList.add("active");
        depTab.classList.remove("active");
        witPanel.classList.remove("hidden");
        depPanel.classList.add("hidden");
        title.textContent = "Withdraw";
    }
}

function selectAmount(amount, btnElement) {
    document.getElementById("depositAmountInput").value = amount;
    document.querySelectorAll(".amt-btn").forEach(btn => btn.classList.remove("active"));
    btnElement.classList.add("active");
}

function proceedToTransfer() {
    const amount = parseFloat(document.getElementById("depositAmountInput").value);
    if (isNaN(amount) || amount < 500) {
        showToast("Minimum deposit amount is 500 ETB!");
        return;
    }

    document.getElementById("confirmAmountDisplay").textContent = amount;
    document.getElementById("warnAmountDisplay").textContent = amount;

    document.getElementById("depositStep1").classList.add("hidden");
    document.getElementById("depositStep2").classList.remove("hidden");
}

function copyAgentPhone() {
    const phone = "0997791266";
    navigator.clipboard.writeText(phone).then(() => {
        showToast("Copied: 0997791266");
    });
}

function confirmFinalDeposit() {
    const refText = document.getElementById("transactionRefInput").value.trim();
    const amount = parseFloat(document.getElementById("depositAmountInput").value);

    if (refText.length < 4) {
        showToast("Please enter your Transaction ID or SMS confirmation!");
        return;
    }

    document.getElementById("transactionRefInput").value = "";
    document.getElementById("depositStep2").classList.add("hidden");
    document.getElementById("pendingConfirmationStep").classList.remove("hidden");

    document.getElementById("pendingTitle").textContent = "Please wait until the agent confirms your transaction.";
    document.getElementById("pendingSubtext").textContent = "Your deposit request has been submitted. Please wait while our Telebirr agent verifies and confirms your transaction.";
    document.getElementById("pendingTypeVal").textContent = "Deposit (Telebirr)";
    document.getElementById("pendingAmountVal").textContent = `${amount} ETB`;
}

function submitWithdraw() {
    const amount = parseFloat(document.getElementById("withdrawAmountInput").value);
    const phone = document.getElementById("withdrawPhoneInput").value.trim();

    if (isNaN(amount) || amount < 500) {
        showToast("Minimum withdrawal amount is 500 ETB!");
        return;
    }
    if (phone.length < 10) {
        showToast("Please enter a valid Telebirr phone number!");
        return;
    }

    document.getElementById("depositStep1").classList.add("hidden");
    document.getElementById("pendingConfirmationStep").classList.remove("hidden");

    document.getElementById("pendingTitle").textContent = "Please wait until the agent confirms your transaction.";
    document.getElementById("pendingSubtext").textContent = `Your withdrawal request to ${phone} has been submitted. Please wait until the agent confirms your transaction.`;
    document.getElementById("pendingTypeVal").textContent = "Withdraw (Telebirr)";
    document.getElementById("pendingAmountVal").textContent = `${amount} ETB`;
}

// ==================== INVITE & PROMO HELPERS ====================
function copyReferralLink() {
    const link = document.getElementById("referralLinkInput").value;
    navigator.clipboard.writeText(link).then(() => {
        showToast("Referral link copied!");
    });
}

function shareInvite() {
    copyReferralLink();
}

function togglePromoInput() {
    document.getElementById("promoInputArea").classList.toggle("hidden");
}

function redeemPromoCode() {
    const code = document.getElementById("promoCodeField").value.trim();
    if (!code) {
        showToast("Please enter a promo code!");
        return;
    }
    showToast("Promo code verified!");
    document.getElementById("promoCodeField").value = "";
}

// ==================== TOAST ALERT ====================
function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
        toast.classList.add("hidden");
    }, 3000);
}
function copyQuickTx() {
    const input = document.getElementById("quickTxSmsInput");
    if (!input || !input.value.trim()) {
        if (typeof showToast === "function") showToast("የሚቀዳ ጽሑፍ ያስገቡ");
        return;
    }
    navigator.clipboard.writeText(input.value).then(() => {
        if (typeof showToast === "function") showToast("ተቀድቷል (Copied)!");
    });
}

function copyWithdrawPhone() {
    const input = document.getElementById("withdrawPhoneInput");
    if (!input || !input.value.trim()) {
        if (typeof showToast === "function") showToast("ስልክ ቁጥር ያስገቡ");
        return;
    }
    navigator.clipboard.writeText(input.value).then(() => {
        if (typeof showToast === "function") showToast("ስልክ ቁጥሩ ተቀድቷል!");
    });
}
