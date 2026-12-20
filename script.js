
// X STATION MINI
// Browser demo with automatic saving

const SAVE_KEY = "xStationSavedData";

let data = {
  username: "Sohaib",
  password: "1234",
  coins: 1000,
  friends: [],
  purchasedGames: [],
  usedStorage: 0,
  installedDemo: false,
  discInserted: false,
  partyCreated: false,
  partyMembers: [],
  gifts: [],
  settings: {
    theme: "#168bff",
    volume: 70,
    quality: "High"
  },
  galleryImage: ""
};

let loggedIn = false;

// LOAD AND SAVE

function saveData() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
}

function loadData() {
  const saved = localStorage.getItem(SAVE_KEY);

  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      data = { ...data, ...parsed };
      data.settings = {
        theme: "#168bff",
        volume: 70,
        quality: "High",
        ...(parsed.settings || {})
      };
    } catch (error) {
      console.log("Could not load saved data.");
    }
  }

  applySettings();
  updateDashboard();
}

// LOGIN

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (username === data.username && password === data.password) {
    loggedIn = true;

    document.getElementById("login").hidden = true;
    document.getElementById("home").hidden = false;
    document.getElementById("profileName").textContent = data.username;
    document.getElementById("loginMessage").textContent = "";

    updateDashboard();
    showPage("dashboard");
  } else {
    document.getElementById("loginMessage").textContent =
      "Wrong username or password!";
  }
}

function logout() {
  // Do not delete saved data!
  loggedIn = false;

  document.getElementById("home").hidden = true;
  document.getElementById("login").hidden = false;
  document.getElementById("password").value = "";
  document.getElementById("loginMessage").textContent =
    "You have logged out. Your data is saved.";

  closeGame();
}

// NAVIGATION

function showPage(pageName) {
  document.querySelectorAll(".page").forEach(page => {
    page.hidden = true;
  });

  closeGame();

  const page = document.getElementById(pageName);
  if (page) page.hidden = false;

  updateDashboard();

  if (pageName === "store") updateStore();
  if (pageName === "friends") renderFriends();
  if (pageName === "gifts") updateFriendSelect("giftFriend");
  if (pageName === "party") updateParty();
  if (pageName === "disc") updateDisc();
  if (pageName === "storage") updateStorage();
  if (pageName === "gallery") updateGallery();
  if (pageName === "settings") loadSettings();
}

// DASHBOARD

function updateDashboard() {
  document.getElementById("coinCount").textContent = data.coins;
  document.getElementById("storeCoins").textContent = data.coins;
  document.getElementById("storageText").textContent =
    data.usedStorage + " / 16 TB";
  document.getElementById("friendCount").textContent =
    data.friends.length;
  document.getElementById("gameCount").textContent =
    data.purchasedGames.length;
}

// FRIENDS

function addFriend() {
  const input = document.getElementById("friendInput");
  const name = input.value.trim();

  if (!name) {
    alert("Enter a friend's name.");
    return;
  }

  if (name.toLowerCase() === data.username.toLowerCase()) {
    alert("You cannot add yourself!");
    return;
  }

  if (data.friends.some(friend =>
    friend.toLowerCase() === name.toLowerCase()
  )) {
    alert("This friend already exists!");
    return;
  }

  data.friends.push(name);
  input.value = "";

  saveData();
  renderFriends();
  updateDashboard();
}

function renderFriends() {
  const list = document.getElementById("friendsList");
  list.innerHTML = "";

  data.friends.forEach((friend, index) => {
    const li = document.createElement("li");
    li.textContent = friend + " ";

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.onclick = () => removeFriend(index);

    li.appendChild(removeButton);
    list.appendChild(li);
  });

  document.getElementById("friendAchievement").textContent =
    data.friends.length >= 3 ? "🏆 Friend Collector!" : "";

  updateFriendSelect("giftFriend");
  updateFriendSelect("partyFriend");
}

function removeFriend(index) {
  const removedFriend = data.friends[index];

  data.friends.splice(index, 1);
  data.partyMembers = data.partyMembers.filter(
    member => member !== removedFriend
  );

  saveData();
  renderFriends();
  updateParty();
  updateDashboard();
}

function updateFriendSelect(id) {
  const select = document.getElementById(id);
  if (!select) return;

  select.innerHTML = "";

  if (data.friends.length === 0) {
    const option = document.createElement("option");
    option.textContent = "Add friends first";
    option.value = "";
    select.appendChild(option);
    return;
  }

  data.friends.forEach(friend => {
    const option = document.createElement("option");
    option.value = friend;
    option.textContent = friend;
    select.appendChild(option);
  });
}

// STORE

function buyGame(name, price) {
  if (data.purchasedGames.includes(name)) {
    document.getElementById("storeMessage").textContent =
      "You already own this game!";
    return;
  }

  if (data.coins < price) {
    document.getElementById("storeMessage").textContent =
      "Not enough coins!";
    return;
  }

  data.coins -= price;
  data.purchasedGames.push(name);

  saveData();
  updateStore();
  updateDashboard();

  document.getElementById("storeMessage").textContent =
    "Purchase successful! " + name + " added to your library.";
}

function updateStore() {
  document.getElementById("storeCoins").textContent = data.coins;

  const list = document.getElementById("purchasedList");
  list.innerHTML = "";

  data.purchasedGames.forEach(game => {
    const li = document.createElement("li");
    li.textContent = game;
    list.appendChild(li);
  });
}

// GIFTS

function sendGift() {
  const friend = document.getElementById("giftFriend").value;
  const amount = Number(document.getElementById("giftItem").value);
  const message = document.getElementById("giftMessage");

  if (!friend || !data.friends.includes(friend)) {
    message.textContent = "Choose a valid friend first.";
    return;
  }

  if (data.coins < amount) {
    message.textContent = "Not enough coins!";
    return;
  }

  data.coins -= amount;
  data.gifts.push({
    friend: friend,
    amount: amount,
    date: new Date().toLocaleDateString()
  });

  saveData();
  updateDashboard();

  message.textContent =
    "🎁 Demo gift of " + amount + " coins recorded for " + friend + "!";
}

// PARTY

function createParty() {
  data.partyCreated = true;
  data.partyMembers = [];

  saveData();
  updateParty();
}

function addPartyMember() {
  const friend = document.getElementById("partyFriend").value;

  if (!data.partyCreated) {
    alert("Create a party first!");
    return;
  }

  if (!friend || !data.friends.includes(friend)) {
    alert("Choose a friend first!");
    return;
  }

  if (data.partyMembers.includes(friend)) {
    alert("This friend is already in your party!");
    return;
  }

  data.partyMembers.push(friend);
  saveData();
  updateParty();
}

function endParty() {
  data.partyCreated = false;
  data.partyMembers = [];

  saveData();
  updateParty();
}

function updateParty() {
  document.getElementById("partyStatus").textContent =
    data.partyCreated ? "Your party is active!" : "No party created.";

  const list = document.getElementById("partyMembers");
  list.innerHTML = "";

  data.partyMembers.forEach(member => {
    const li = document.createElement("li");
    li.textContent = member;
    list.appendChild(li);
  });

  updateFriendSelect("partyFriend");
}

// DISC DRIVE

function insertDisc() {
  data.discInserted = true;
  saveData();
  updateDisc();
}

function ejectDisc() {
  data.discInserted = false;
  saveData();
  updateDisc();
}

function updateDisc() {
  document.getElementById("discStatus").textContent =
    data.discInserted
      ? "💿 Disc inserted successfully!"
      : "No disc inserted.";

  document.getElementById("discAchievement").textContent =
    data.discInserted ? "Disc Ready!" : "";
}

// STORAGE

function installDemo() {
  const message = document.getElementById("storageMessage");

  if (data.installedDemo) {
    message.textContent = "Demo game is already installed!";
    return;
  }

  if (data.usedStorage + 2 > 16) {
    message.textContent = "Not enough storage!";
    return;
  }

  data.usedStorage += 2;
  data.installedDemo = true;

  saveData();
  updateStorage();
  updateDashboard();

  message.textContent = "Demo game installed!";
}

function resetStorage() {
  data.usedStorage = 0;
  data.installedDemo = false;

  saveData();
  updateStorage();
  updateDashboard();

  document.getElementById("storageMessage").textContent =
    "Demo storage reset.";
}

function updateStorage() {
  document.getElementById("storageDetails").textContent =
    data.usedStorage + " TB used / 16 TB";

  document.getElementById("storageProgress").style.width =
    (data.usedStorage / 16 * 100) + "%";
}

// CONTROLLER

function controllerAction(action) {
  document.getElementById("controllerMessage").textContent =
    "Controller button pressed: " + action;
}

// GALLERY

function saveGalleryImage() {
  const file = document.getElementById("galleryFile").files[0];
  const message = document.getElementById("galleryMessage");

  if (!file) {
    message.textContent = "Choose an image first.";
    return;
  }

  if (!file.type.startsWith("image/")) {
    message.textContent = "Please choose an image file.";
    return;
  }

  if (file.size > 1000000) {
    message.textContent = "Choose an image smaller than 1 MB.";
    return;
  }

  const reader = new FileReader();

  reader.onload = function() {
    data.galleryImage = reader.result;
    saveData();
    updateGallery();
    message.textContent = "Image saved!";
  };

  reader.readAsDataURL(file);
}

function updateGallery() {
  const preview = document.getElementById("galleryPreview");
  preview.innerHTML = "";

  if (data.galleryImage) {
    const img = document.createElement("img");
    img.src = data.galleryImage;
    img.alt = "Saved gallery image";
    preview.appendChild(img);
  }
}

// SETTINGS

function saveSettings() {
  data.settings.theme =
    document.getElementById("themeColor").value;

  data.settings.volume =
    Number(document.getElementById("volume").value);

  data.settings.quality =
    document.getElementById("quality").value;

  saveData();
  applySettings();

  document.getElementById("volumeText").textContent =
    data.settings.volume + "%";

  document.getElementById("settingsMessage").textContent =
    "Settings saved!";
}

function loadSettings() {
  document.getElementById("themeColor").value =
    data.settings.theme;

  document.getElementById("volume").value =
    data.settings.volume;

  document.getElementById("quality").value =
    data.settings.quality;

  document.getElementById("volumeText").textContent =
    data.settings.volume + "%";
}

function applySettings() {
  document.documentElement.style.setProperty(
    "--light-color",
    data.settings.theme
  );
}

// SECURITY

function changePassword() {
  const newPassword =
    document.getElementById("newPassword").value.trim();

  const message =
    document.getElementById("securityMessage");

  if (newPassword.length < 4) {
    message.textContent =
      "Password must be at least 4 characters.";
    return;
  }

  data.password = newPassword;
  saveData();

  document.getElementById("newPassword").value = "";
  message.textContent = "Password saved successfully!";
}

// X-O GAME

let xoBoard = ["", "", "", "", "", "", "", "", ""];
let xoTurn = "X";
let xoFinished = false;

function openXO() {
  closeGame();
  document.getElementById("xoScreen").hidden = false;
  resetXO();
}

function xoMove(index) {
  if (xoBoard[index] !== "" || xoFinished) return;

  xoBoard[index] = xoTurn;

  const cells = document.querySelectorAll(".xo-cell");
  cells[index].textContent = xoTurn;

  if (checkWinner()) {
    document.getElementById("xoMessage").textContent =
      "🏆 Player " + xoTurn + " wins!";
    xoFinished = true;
    return;
  }

  if (xoBoard.every(cell => cell !== "")) {
    document.getElementById("xoMessage").textContent =
      "It's a draw!";
    xoFinished = true;
    return;
  }

  xoTurn = xoTurn === "X" ? "O" : "X";

  document.getElementById("xoMessage").textContent =
    "Player " + xoTurn + "'s turn";
}

function checkWinner() {
  const wins = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];

  return wins.some(line =>
    line.every(index => xoBoard[index] === xoTurn)
  );
}

function resetXO() {
  xoBoard = ["", "", "", "", "", "", "", "", ""];
  xoTurn = "X";
  xoFinished = false;

  document.querySelectorAll(".xo-cell").forEach(cell => {
    cell.textContent = "";
  });

  document.getElementById("xoMessage").textContent =
    "Player X's turn";
}

// RACING GAME

let raceRunning = false;
let raceFrame = null;
let carX = 130;
let enemyX = 100;
let enemyY = -100;
let raceScore = 0;
let carDirection = 0;

const canvas = document.getElementById("raceCanvas");
const ctx = canvas.getContext("2d");

function drawRace() {
  ctx.clearRect(0, 0, 300, 420);

  ctx.fillStyle = "#24733b";
  ctx.fillRect(0, 0, 300, 420);

  ctx.fillStyle = "#444";
  ctx.fillRect(45, 0, 210, 420);

  ctx.strokeStyle = "white";
  ctx.lineWidth = 4;
  ctx.setLineDash([25, 20]);
  ctx.beginPath();
  ctx.moveTo(150, 0);
  ctx.lineTo(150, 420);
  ctx.stroke();
  ctx.setLineDash([]);

  // Player car
  ctx.fillStyle = "#168bff";
  ctx.fillRect(carX, 335, 40, 65);

  ctx.fillStyle = "white";
  ctx.fillRect(carX + 8, 343, 24, 15);

  // Enemy car
  ctx.fillStyle = "#e34b5b";
  ctx.fillRect(enemyX, enemyY, 40, 65);

  ctx.fillStyle = "white";
  ctx.fillRect(enemyX + 8, enemyY + 8, 24, 15);
}

function openRacing() {
  closeGame();
  document.getElementById("racingScreen").hidden = false;
  drawRace();
}

function moveCar(direction) {
  carDirection = direction;
}

function stopCar() {
  carDirection = 0;
}

function startRace() {
  stopRace();

  carX = 130;
  enemyX = 100;
  enemyY = -100;
  raceScore = 0;
  raceRunning = true;

  document.getElementById("raceScore").textContent = "Score: 0";

  raceLoop();
}

function raceLoop() {
  if (!raceRunning) return;

  carX += carDirection * 5;
  carX = Math.max(50, Math.min(210, carX));

  enemyY += 4;

  if (enemyY > 430) {
    enemyY = -80;
    enemyX = Math.random() > 0.5 ? 75 : 185;
    raceScore += 1;

    document.getElementById("raceScore").textContent =
      "Score: " + raceScore;
  }

  const collision =
    carX < enemyX + 40 &&
    carX + 40 > enemyX &&
    335 < enemyY + 65 &&
    400 > enemyY;

  drawRace();

  if (collision) {
    raceRunning = false;
    document.getElementById("raceScore").textContent =
      "Game Over! Score: " + raceScore;
    return;
  }

  raceFrame = requestAnimationFrame(raceLoop);
}

function stopRace() {
  raceRunning = false;
  carDirection = 0;

  if (raceFrame) {
    cancelAnimationFrame(raceFrame);
  }
}

function closeGame() {
  document.getElementById("xoScreen").hidden = true;
  document.getElementById("racingScreen").hidden = true;
  stopRace();
}

// STARTUP

loadData();