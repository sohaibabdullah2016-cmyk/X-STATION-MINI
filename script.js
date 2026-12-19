// X STATION MINI - browser demo only

let accountPassword = "1234";
let friends = [];
let discInserted = false;
const totalStorage = 16;
let usedStorage = 0;
let demoCoins = 1000;
let purchasedGames = [];
let partyCreated = false;
let partyMembers = [];

// LOGIN AND NAVIGATION

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (username === "Sohaib" && password === accountPassword) {
    document.getElementById("login").hidden = true;
    document.getElementById("home").hidden = false;
    document.getElementById("profileName").textContent = username;
    showPage("dashboard");
  } else {
    document.getElementById("loginMessage").textContent =
      "Wrong username or password!";
  }
}

function logout() {
  stopRace();
  document.getElementById("home").hidden = true;
  document.getElementById("lockScreen").hidden = true;
  document.getElementById("login").hidden = false;
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}

function showPage(name) {
  document.querySelectorAll(".page").forEach(page => {
    page.hidden = true;
  });

  document.getElementById(name).hidden = false;

  if (name !== "games") {
    closeGame();
    exitRacing();
  }

  updateAchievements();
}

// X-O GAME

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameOver = false;

function playGame(gameName) {
  exitRacing();

  document.getElementById("gameScreen").hidden = false;
  document.getElementById("gameTitle").textContent =
    gameName + " - X-O demo";

  restartGame();

  document.getElementById("gameScreen").scrollIntoView({
    behavior:"smooth",
    block:"start"
  });
}

function makeMove(index) {
  if (board[index] !== "" || gameOver) return;

  board[index] = currentPlayer;

  document.querySelectorAll(".xo-cell")[index].textContent =
    currentPlayer;

  if (checkWinner()) {
    document.getElementById("gameStatus").textContent =
      "Player " + currentPlayer + " wins! 🏆";

    gameOver = true;
    return;
  }

  if (!board.includes("")) {
    document.getElementById("gameStatus").textContent =
      "It's a draw! 🤝";

    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  document.getElementById("gameStatus").textContent =
    "Turn: " + currentPlayer;
}

function checkWinner() {
  const wins = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];

  return wins.some(line =>
    line.every(i => board[i] === currentPlayer)
  );
}

function restartGame() {
  board = ["","","","","","","","",""];
  currentPlayer = "X";
  gameOver = false;

  document.querySelectorAll(".xo-cell").forEach(cell => {
    cell.textContent = "";
  });

  document.getElementById("gameStatus").textContent = "Turn: X";
}

function closeGame() {
  const el = document.getElementById("gameScreen");

  if (el) {
    el.hidden = true;
  }
}

// RACING GAME

const raceCanvas = document.getElementById("raceCanvas");
const raceCtx = raceCanvas.getContext("2d");

const lanes = [78,160,242];

let carLane = 1;
let obstacles = [];
let raceScore = 0;
let raceSpeed = 3;
let raceRunning = false;
let racePaused = false;
let raceFrameId = null;
let roadOffset = 0;
let obstacleTimer = 0;

function drawCar(x,y,color) {
  raceCtx.fillStyle = "#101820";

  raceCtx.fillRect(x-20,y+8,7,15);
  raceCtx.fillRect(x+13,y+8,7,15);
  raceCtx.fillRect(x-20,y+35,7,15);
  raceCtx.fillRect(x+13,y+35,7,15);

  raceCtx.fillStyle = color;
  raceCtx.fillRect(x-15,y,30,55);

  raceCtx.fillStyle = "#bdeaff";
  raceCtx.fillRect(x-10,y+8,20,13);

  raceCtx.fillStyle = "#fff";
  raceCtx.fillRect(x-10,y+45,6,5);
  raceCtx.fillRect(x+4,y+45,6,5);
}

function drawRace() {
  raceCtx.fillStyle = "#277b38";
  raceCtx.fillRect(0,0,320,500);

  raceCtx.fillStyle = "#444";
  raceCtx.fillRect(35,0,250,500);

  raceCtx.strokeStyle = "#fff";
  raceCtx.lineWidth = 4;
  raceCtx.setLineDash([25,25]);
  raceCtx.lineDashOffset = -roadOffset;

  raceCtx.beginPath();
  raceCtx.moveTo(118,0);
  raceCtx.lineTo(118,500);
  raceCtx.moveTo(202,0);
  raceCtx.lineTo(202,500);
  raceCtx.stroke();

  raceCtx.setLineDash([]);

  obstacles.forEach(o => {
    drawCar(lanes[o.lane],o.y,"#ff3030");
  });

  drawCar(
    lanes[carLane],
    420,
    document.getElementById("carColor").value
  );
}

function playRacing() {
  closeGame();

  document.getElementById("racingScreen").hidden = false;

  stopRace();

  raceScore = 0;
  obstacles = [];
  carLane = 1;

  document.getElementById("raceScore").textContent = "0";

  document.getElementById("raceMessage").textContent =
    "Choose your car and press Start!";

  drawRace();

  document.getElementById("racingScreen").scrollIntoView({
    behavior:"smooth",
    block:"start"
  });
}

function moveCar(direction) {
  if (!raceRunning || racePaused) return;

  carLane = Math.max(0,Math.min(2,carLane + direction));

  drawRace();
}

function startRacing() {
  stopRace();

  carLane = 1;
  obstacles = [];
  raceScore = 0;
  raceSpeed = 3;
  roadOffset = 0;
  obstacleTimer = 0;

  raceRunning = true;
  racePaused = false;

  document.getElementById("raceScore").textContent = "0";

  document.getElementById("raceMessage").textContent =
    "Race started! Avoid the red cars.";

  raceLoop();
}

function raceLoop() {
  if (!raceRunning || racePaused) return;

  roadOffset = (roadOffset + raceSpeed) % 50;

  obstacleTimer++;

  if (obstacleTimer > 65) {
    const lane = Math.floor(Math.random()*3);

    obstacles.push({
      lane,
      y:-60
    });

    obstacleTimer = 0;
  }

  obstacles.forEach(o => {
    o.y += raceSpeed;
  });

  obstacles = obstacles.filter(o => o.y < 510);

  for (const o of obstacles) {
    if (
      o.lane === carLane &&
      o.y + 55 > 420 &&
      o.y < 475
    ) {
      endRace();
      return;
    }
  }

  raceScore++;

  if (raceScore % 500 === 0) {
    raceSpeed += 0.5;
  }

  document.getElementById("raceScore").textContent =
    raceScore;

  drawRace();

  raceFrameId = requestAnimationFrame(raceLoop);
}

function endRace() {
  raceRunning = false;
  racePaused = false;

  if (raceFrameId !== null) {
    cancelAnimationFrame(raceFrameId);
  }

  raceFrameId = null;

  document.getElementById("raceMessage").textContent =
    "💥 Game Over! Final score: " + raceScore;

  drawRace();
}

function pauseRacing() {
  if (!raceRunning && !racePaused) return;

  if (!racePaused) {
    racePaused = true;

    if (raceFrameId !== null) {
      cancelAnimationFrame(raceFrameId);
    }

    raceFrameId = null;

    document.getElementById("raceMessage").textContent =
      "Game Paused";

  } else {
    racePaused = false;

    document.getElementById("raceMessage").textContent =
      "Race resumed!";

    raceLoop();
  }
}

function stopRace() {
  raceRunning = false;
  racePaused = false;

  if (raceFrameId !== null) {
    cancelAnimationFrame(raceFrameId);
  }

  raceFrameId = null;
}

function exitRacing() {
  stopRace();

  const el = document.getElementById("racingScreen");

  if (el) {
    el.hidden = true;
  }
}

document.addEventListener("keydown", event => {
  const visible =
    !document.getElementById("racingScreen").hidden;

  if (!visible) return;

  if (
    event.key === "ArrowLeft" ||
    event.key === "ArrowRight"
  ) {
    event.preventDefault();
  }

  if (event.key === "ArrowLeft") moveCar(-1);
  if (event.key === "ArrowRight") moveCar(1);
});

document.getElementById("carColor").addEventListener(
  "change",
  drawRace
);

// FRIENDS

function addFriend() {
  const input = document.getElementById("friendName");
  const name = input.value.trim();

  if (!name) {
    return alert("Enter a friend name!");
  }

  if (friends.includes(name)) {
    return alert("This friend already exists!");
  }

  friends.push(name);

  input.value = "";

  displayFriends();
  updateGiftFriends();
  updateAchievements();
}

function displayFriends() {
  const list = document.getElementById("friendsList");

  list.innerHTML = "";

  friends.forEach((friend,index) => {
    const li = document.createElement("li");

    li.append(document.createTextNode(friend + " "));

    const button = document.createElement("button");

    button.textContent = "Delete";

    button.onclick = () => {
      friends.splice(index,1);

      displayFriends();
      updateGiftFriends();
      updateAchievements();
    };

    li.appendChild(button);
    list.appendChild(li);
  });
}

function updateGiftFriends() {
  const select = document.getElementById("giftFriend");

  select.innerHTML =
    '<option value="">Choose a friend</option>';

  friends.forEach(friend => {
    const option = document.createElement("option");

    option.value = friend;
    option.textContent = friend;

    select.appendChild(option);
  });
}

function sendGift() {
  const game =
    document.getElementById("giftGame").value.trim();

  const friend =
    document.getElementById("giftFriend").value;

  document.getElementById("giftMessage").textContent =
    (!game || !friend)
      ? "Enter a game and choose a friend!"
      : "Demo gift prepared for " + friend +
        ". No real game was transferred.";

  if (game && friend) {
    document.getElementById("giftGame").value = "";
  }
}

// DISC AND STORAGE

function insertDisc() {
  discInserted = true;

  document.getElementById("discStatus").textContent =
    "💿 Disc inserted!";

  updateAchievements();
}

function ejectDisc() {
  discInserted = false;

  document.getElementById("discStatus").textContent =
    "No disc inserted";

  updateAchievements();
}

function updateStorage() {
  const free = totalStorage - usedStorage;

  document.getElementById("storageText").textContent =
    "Used: " + usedStorage.toFixed(1) +
    " TB / Free: " + free.toFixed(1) + " TB";

  document.getElementById("storageProgress").style.width =
    (usedStorage / totalStorage * 100) + "%";
}

function addGameStorage() {
  if (usedStorage + 0.5 <= totalStorage) {
    usedStorage += 0.5;
    updateStorage();
  } else {
    alert("Storage is full!");
  }
}

function resetStorage() {
  usedStorage = 0;
  updateStorage();
}

// SETTINGS AND SECURITY

function saveSettings() {
  document.documentElement.style.setProperty(
    "--light-color",
    document.getElementById("systemColor").value
  );

  document.getElementById("settingsMessage").textContent =
    "Settings saved for this demo.";
}

function changePassword() {
  const value =
    document.getElementById("newPassword").value;

  if (value.length < 4) {
    document.getElementById("securityMessage").textContent =
      "Password must be at least 4 characters.";

    return;
  }

  accountPassword = value;

  document.getElementById("newPassword").value = "";

  document.getElementById("securityMessage").textContent =
    "Demo password changed until page reload.";
}

function lockAccount() {
  stopRace();

  document.getElementById("home").hidden = true;
  document.getElementById("lockScreen").hidden = false;
}

function unlockAccount() {
  if (
    document.getElementById("unlockPassword").value ===
    accountPassword
  ) {
    document.getElementById("lockScreen").hidden = true;
    document.getElementById("home").hidden = false;

    showPage("dashboard");

    document.getElementById("unlockPassword").value = "";

  } else {
    document.getElementById("unlockMessage").textContent =
      "Wrong password!";
  }
}

// PROFILE AND ACHIEVEMENTS

function saveProfile() {
  const name =
    document.getElementById("newProfileName").value.trim();

  if (!name) {
    return alert("Enter a name!");
  }

  document.getElementById("profileName").textContent = name;

  document.getElementById("newProfileName").value = "";
}

function updateAchievements() {
  const f =
    document.getElementById("friendAchievement");

  const d =
    document.getElementById("discAchievement");

  f.textContent = friends.length
    ? "👥 Social Player - UNLOCKED"
    : "👥 Social Player - LOCKED";

  f.className = friends.length ? "unlocked" : "";

  d.textContent = discInserted
    ? "💿 Disc Master - UNLOCKED"
    : "💿 Disc Master - LOCKED";

  d.className = discInserted ? "unlocked" : "";
}

// STORE

function buyGame(game,price) {
  const message =
    document.getElementById("storeMessage");

  if (purchasedGames.includes(game)) {
    message.textContent =
      "You already own this demo item!";

    return;
  }

  if (demoCoins < price) {
    message.textContent = "Not enough demo coins!";
    return;
  }

  demoCoins -= price;
  purchasedGames.push(game);

  document.getElementById("coinBalance").textContent =
    demoCoins;

  message.textContent =
    game + " purchased in the demo store.";
}

// PARTY

function createParty() {
  const name =
    document.getElementById("partyName").value.trim();

  if (!name) {
    document.getElementById("partyMessage").textContent =
      "Enter a party name!";

    return;
  }

  partyCreated = true;
  partyMembers = [];

  document.getElementById("partyMessage").textContent =
    name + " created (demo only).";

  displayPartyMembers();
}

function addPartyMember() {
  if (!partyCreated) {
    return alert("Create a party first!");
  }

  const friend = friends.find(name =>
    !partyMembers.includes(name)
  );

  if (!friend) {
    return alert(
      "No available friends. Add a friend first!"
    );
  }

  partyMembers.push(friend);

  displayPartyMembers();
}

function displayPartyMembers() {
  const list =
    document.getElementById("partyMembers");

  list.innerHTML = "";

  partyMembers.forEach(name => {
    const li = document.createElement("li");

    li.textContent = name;

    list.appendChild(li);
  });
}

// CONTROLLER

document.getElementById("sensitivity").addEventListener(
  "input",
  function() {
    document.getElementById("sensitivityValue").textContent =
      this.value;
  }
);

function saveController() {
  document.getElementById("controllerMessage").textContent =
    "Sensitivity: " +
    document.getElementById("sensitivity").value +
    " | Vibration: " +
    document.getElementById("vibration").value +
    " (demo setting)";
}

// GALLERY

document.getElementById("galleryFile").addEventListener(
  "change",
  function() {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file.");

      this.value = "";

      return;
    }

    const url = URL.createObjectURL(file);

    const preview =
      document.getElementById("galleryPreview");

    preview.innerHTML = "";

    const img = document.createElement("img");

    img.src = url;
    img.alt = "Gallery preview";

    preview.appendChild(img);
  }
);

// POWER

function restartSystem() {
  stopRace();

  showPage("dashboard");

  document.getElementById("powerMessage").textContent =
    "X STATION demo restarted.";
}

function sleepSystem() {
  stopRace();

  document.getElementById("powerMessage").textContent =
    "Sleep mode simulated.";
}

function wakeSystem() {
  document.getElementById("powerMessage").textContent =
    "X STATION demo is awake!";
}

// INITIALIZE

updateStorage();
updateAchievements();
drawRace();