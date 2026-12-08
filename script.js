
const catalog = [
  // Platformers and runners
  ["Run 3","Platformer","🏃"],
  ["Geometry Dash","Platformer","🟦"],
  ["Doodle Jump","Arcade","🐸"],
  ["Vex 3","Platformer","🏃"],
  ["Vex 4","Platformer","🏃"],
  ["Vex 5","Platformer","🏃"],
  ["Vex 6","Platformer","🏃"],
  ["Vex 7","Platformer","🏃"],
  ["World's Hardest Game","Puzzle","💀"],
  ["Crossy Road","Arcade","🐔"],

  // Racing
  ["Moto X3M","Racing","🏍️"],
  ["Drift Hunters","Racing","🚗"],
  ["Madalin Stunt Cars 2","Racing","🏎️"],
  ["Drive Mad","Racing","🚙"],
  ["Eggy Car","Racing","🥚"],
  ["Hill Climb Racing","Racing","🚜"],
  ["Traffic Racer","Racing","🚘"],
  ["Tiny Racing","Racing","🏁"],
  ["Parking Fury","Racing","🅿️"],
  ["Polytrack","Racing","🏎️"],

  // Sports
  ["Retro Bowl","Sports","🏈"],
  ["Basketball Stars","Sports","🏀"],
  ["Soccer Random","Sports","⚽"],
  ["Football Bros","Sports","🏈"],
  ["1v1.LOL","Sports","🎯"],
  ["8 Ball Pool","Sports","🎱"],
  ["Baseball Bros","Sports","⚾"],
  ["Tennis Masters","Sports","🎾"],
  ["Football Legends","Sports","🏆"],
  ["Penalty Shooters 2","Sports","🥅"],

  // Arcade classics
  ["Pac-Man","Arcade","🟡"],
  ["Space Invaders","Arcade","👾"],
  ["Tetris","Puzzle","🧱"],
  ["Breakout","Arcade","🧱"],
  ["Pong","Arcade","🏓"],
  ["Asteroids","Arcade","☄️"],
  ["Galaga","Arcade","👾"],
  ["Frogger","Arcade","🐸"],
  ["Snake","Arcade","🐍"],
  ["Flappy Bird","Arcade","🐦"],

  // Puzzle
  ["2048","Puzzle","🔢"],
  ["Minesweeper","Puzzle","💣"],
  ["Sudoku","Puzzle","🔢"],
  ["Wordle","Puzzle","🔤"],
  ["Chess","Strategy","♟️"],
  ["Checkers","Strategy","🔴"],
  ["Mahjong","Puzzle","🀄"],
  ["Nonogram","Puzzle","🧩"],
  ["Mastermind","Puzzle","🧠"],
  ["Memory Match","Puzzle","🧠"],

  // Horror
  ["Five Nights at Freddy's","Horror","🐻"],
  ["Granny","Horror","👵"],
  ["Baldi's Basics","Horror","📏"],
  ["Slenderman","Horror","🌲"],
  ["The House","Horror","🏚️"],
  ["Eyes: The Horror Game","Horror","👁️"],
  ["Dark Deception","Horror","👻"],
  ["One Night at Flumpty's","Horror","🥚"],
  ["Scary Maze","Horror","😱"],
  ["Haunted House","Horror","🏚️"],

  // Action
  ["ZombsRoyale.io","Multiplayer","🧟"],
  ["Vampire Survivors","Action","🧛"],
  ["Superhot","Action","🔴"],
  ["Stickman Hook","Arcade","🪝"],
  ["Rooftop Snipers","Action","🎯"],
  ["Getaway Shootout","Action","🏃"],
  ["Duck Life","Sports","🦆"],
  ["Raft Wars","Action","🛶"],
  ["Ragdoll Archers","Action","🏹"],
  ["Space Battle","Action","🚀"],

  // Strategy and multiplayer
  ["Agar.io","Multiplayer","🔵"],
  ["Slither.io","Multiplayer","🐍"],
  ["Paper.io 2","Multiplayer","🟪"],
  ["Little Alchemy 2","Puzzle","⚗️"],
  ["Bloxd.io","Multiplayer","🧊"],
  ["Territorial.io","Strategy","🌎"],
  ["Cookie Clicker","Arcade","🍪"],
  ["Idle Breakout","Arcade","🧱"],
  ["Fireboy and Watergirl","Puzzle","🔥"],
  ["Battleship","Strategy","🚢"],

  // Casual
  ["Helix Jump","Arcade","🌀"],
  ["Happy Wheels","Arcade","🚲"],
  ["Paper Minecraft","Sandbox","⛏️"],
  ["World's Biggest Pac-Man","Arcade","🟡"],
  ["Duck Life 2","Sports","🦆"],
  ["Papa's Pizzeria","Simulation","🍕"],
  ["Papa's Burgeria","Simulation","🍔"],
  ["Papa's Freezeria","Simulation","🍦"],
  ["Draw Climber","Arcade","✏️"],
  ["Suika Game","Puzzle","🍉"],

  // ArcadeHub original concepts
  ["Pixel Dungeon","Adventure","🏰"],
  ["Space Battle II","Action","🚀"],
  ["Neon Runner","Arcade","⚡"],
  ["Tower Defense","Strategy","🏰"],
  ["Pixel Fishing","Casual","🎣"],
  ["Zombie Survival","Action","🧟"],
  ["Neon Platformer","Platformer","🟣"],
  ["Retro Racer","Racing","🏎️"],
  ["Card Battle","Strategy","🃏"],
  ["Tower Climber","Platformer","🗼"],

  // Additional games
  ["Slope","Arcade","🔴"],
  ["Snow Rider 3D","Racing","🏂"],
  ["Tunnel Rush","Arcade","🌈"],
  ["OvO","Platformer","⚪"],
  ["Big Tower Tiny Square","Platformer","🟦"],
  ["Friday Night Funkin'","Rhythm","🎤"],
  ["Jetpack Joyride","Arcade","🚀"],
  ["Cut the Rope","Puzzle","🍬"],
  ["Monkey Mart","Simulation","🐵"],
  ["Bloxorz","Puzzle","🧊"],

  ["Learn to Fly","Arcade","🐧"],
  ["Factory Balls","Puzzle","🎨"],
  ["Johnny Upgrade","Platformer","🦸"],
  ["Age of War","Strategy","⚔️"],
  ["Stick War","Strategy","🗡️"],
  ["G-Switch 3","Platformer","🔄"],
  ["Electron Dash","Arcade","⚡"],
  ["Tomb of the Mask","Arcade","💀"],
  ["Red Ball 4","Platformer","🔴"],
  ["Happy Glass","Puzzle","🥛"],

  ["Block Blast","Puzzle","🟦"],
  ["Ludo King","Board","🎲"],
  ["Solitaire","Card","🃏"],
  ["FreeCell","Card","♠️"],
  ["Smash Karts","Racing","🏎️"],
  ["Krunker","Action","🎯"],
  ["Hole.io","Arcade","⚫"],
  ["Capybara Clicker","Arcade","🦫"],
  ["Drift Boss","Racing","🏁"],
  ["Stickman Hook Challenge","Arcade","🪝"],

  // More original concepts
  ["Football Challenge","Sports","🏈"],
  ["Space Invaders Remix","Arcade","👾"],
  ["Neon Pong","Arcade","🏓"],
  ["Color Match","Puzzle","🎨"],
  ["Reaction Test","Arcade","⚡"],
  ["Word Scramble","Puzzle","🔤"],
  ["Number Merge","Puzzle","🔢"],
  ["Pixel Snake","Arcade","🐍"],
  ["Memory Challenge","Puzzle","🧠"],
  ["Maze Runner","Puzzle","🌀"],

  ["Astro Defender","Action","🚀"],
  ["Gem Collector","Arcade","💎"],
  ["Bubble Pop","Puzzle","🫧"],
  ["Mini Golf","Sports","⛳"],
  ["Target Practice","Arcade","🎯"],
  ["Color Switch","Arcade","🌈"],
  ["Basketball Challenge","Sports","🏀"],
  ["Rocket Launch","Arcade","🚀"],
  ["Pixel Adventure","Adventure","🗺️"],
  ["Ultimate Trivia","Puzzle","❓"],

  // Final ten
  ["Fireboy and Watergirl 2","Puzzle","🔥"],
  ["Papa's Taco Mia","Simulation","🌮"],
  ["Papa's Pancakeria","Simulation","🥞"],
  ["Papa's Donuteria","Simulation","🍩"],
  ["Plants vs. Zombies","Strategy","🌻"],
  ["Bloons Tower Defense 5","Strategy","🎈"],
  ["Angry Birds","Puzzle","🐦"],
  ["Monkey Go Happy","Puzzle","🐵"],
  ["Tiny Fishing 2","Casual","🎣"],
  ["Basketball Legends","Sports","🏀"]
];

const gameLinks = {
  "Run 3": "https://www.coolmathgames.com/0-run-3",
  "2048": "https://play2048.co/",
  "Chess": "https://www.chess.com/play",
  "Wordle": "https://www.nytimes.com/games/wordle/index.html",
  "Five Nights at Freddy's":
    "https://store.steampowered.com/app/319510/Five_Nights_at_Freddys/",
  "Retro Bowl": "https://www.retrobowl.com/",
  "Moto X3M": "https://www.coolmathgames.com/0-moto-x3m"
};

const originalConcepts = new Set([
  "Pixel Dungeon", "Space Battle II", "Neon Runner",
  "Tower Defense", "Pixel Fishing", "Zombie Survival",
  "Neon Platformer", "Retro Racer", "Card Battle",
  "Tower Climber", "Football Challenge", "Space Invaders Remix",
  "Neon Pong", "Color Match", "Reaction Test",
  "Word Scramble", "Number Merge", "Pixel Snake",
  "Memory Challenge", "Maze Runner", "Astro Defender",
  "Gem Collector", "Bubble Pop", "Mini Golf",
  "Target Practice", "Basketball Challenge", "Rocket Launch",
  "Pixel Adventure", "Ultimate Trivia"
]);

const gameList = document.getElementById("gameList");
const favoriteList = document.getElementById("favoriteList");
const search = document.getElementById("search");
const emptyState = document.getElementById("emptyState");
const favoriteEmpty = document.getElementById("favoriteEmpty");

let category = "All";
let searchText = "";
let favorites = loadFavorites();

function loadFavorites() {
  try {
    return JSON.parse(
      localStorage.getItem("arcadehub-v2-favorites")
    ) || [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem(
    "arcadehub-v2-favorites",
    JSON.stringify(favorites)
  );
}

const games = catalog.map(([name, category, emoji], index) => ({
  id: "arcade-" + (index + 1),
  name,
  category,
  emoji,
  url: gameLinks[name] || "",
  original: originalConcepts.has(name)
}));

function notify(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }

  saveFavorites();
  render();
}

function createCard(game) {
  const card = document.createElement("article");
  card.className = "game-card";

  const art = document.createElement("div");
  art.className = "game-art";
  art.textContent = game.emoji;

  const heart = document.createElement("button");
  heart.className = "favorite-button";
  heart.textContent = favorites.includes(game.id) ? "♥" : "♡";
  heart.classList.toggle("saved", favorites.includes(game.id));
  heart.setAttribute("aria-label", "Favorite " + game.name);
  heart.addEventListener("click", () => toggleFavorite(game.id));

  const info = document.createElement("div");
  info.className = "game-info";

  const title = document.createElement("h3");
  title.textContent = game.name;

  const description = document.createElement("p");
  description.textContent = game.category;

  const tag = document.createElement("span");
  tag.className = "game-tag";
  tag.textContent = game.original
    ? "ARCADEHUB CONCEPT"
    : game.url ? "OFFICIAL LINK" : "LINK NOT CONFIGURED";

  const actions = document.createElement("div");
  actions.className = "game-actions";

  const play = document.createElement("button");
  play.className = "game-button";

  if (game.url) {
    play.textContent = "Visit game ↗";
    play.addEventListener("click", () => {
      window.open(game.url, "_blank", "noopener,noreferrer");
    });
  } else {
    play.textContent = game.original ? "Coming soon" : "Unavailable";
    play.disabled = true;
  }

  actions.appendChild(play);
  info.append(title, description, tag, actions);
  card.append(art, heart, info);

  return card;
}

function render() {
  const matching = games.filter(game => {
    const matchesCategory =
      category === "All" || game.category === category;

    const matchesSearch = (
      game.name + " " + game.category
    ).toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  gameList.replaceChildren();
  matching.forEach(game => {
    gameList.appendChild(createCard(game));
  });

  emptyState.hidden = matching.length !== 0;

  const saved = games.filter(game => favorites.includes(game.id));

  favoriteList.replaceChildren();
  saved.forEach(game => {
    favoriteList.appendChild(createCard(game));
  });

  favoriteEmpty.hidden = saved.length !== 0;

  document.getElementById("favoriteCount").textContent =
    favorites.length;

  document.getElementById("gameCount").textContent =
    games.length;

  document.getElementById("resultCount").textContent =
    matching.length + " games";
}

search.addEventListener("input", event => {
  searchText = event.target.value.toLowerCase().trim();
  render();
});

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  category = button.dataset.category;

  document.querySelectorAll(".filter").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  render();
});

async function shareArcadeHub() {
  const shareData = {
    title: "ArcadeHub",
    text: "Check out ArcadeHub, a collection of games!",
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") {
        notify("Sharing wasn't available.");
      }
    }
  } else if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(shareData.url);
      notify("Website link copied!");
    } catch {
      notify("Unable to copy the link.");
    }
  } else {
    notify("Open your browser's share menu to share this page.");
  }
}

document.getElementById("shareButton")
  .addEventListener("click", shareArcadeHub);

document.getElementById("communityShare")
  .addEventListener("click", shareArcadeHub);

render();

console.log("ArcadeHub loaded:", games.length, "catalog entries");
