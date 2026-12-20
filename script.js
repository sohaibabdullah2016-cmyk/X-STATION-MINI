
let data = {
  username: "sohaib",
  password: "1989",
  coins: 1000,
  purchasedGames: [],
  friends: [],
  gifts: [],
  parties: [],
  discStatus: false,
  usedStorage: 0,
  carColor: "#168bff",
  theme: "dark",
  language: "en",
  volume: 50,
  quality: "Medium",
  galleryImage: ""
};

const translations = {
  en: {
    tagline: "Your Gaming World",
    welcomeBack: "Welcome Back",
    login: "Login",
    logout: "Logout",
    coins: "Coins",
    home: "Home",
    games: "Games",
    store: "Store",
    friends: "Friends",
    gifts: "Gifts",
    party: "Party",
    disc: "Disc",
    storage: "Storage",
    controller: "Controller",
    gallery: "Gallery",
    settings: "Settings",
    security: "Security",
    heroTitle: "Welcome to X STATION",
    heroText: "One console. More gaming possibilities.",
    gamesDescription: "Play your mini games.",
    storeDescription: "Explore the store.",
    friendsDescription: "Connect with friends.",
    openGames: "Open Games",
    openStore: "Open Store",
    openFriends: "Open Friends",
    myGames: "My Games",
    twoPlayers: "A two-player game.",
    threeLaneRace: "Race on a road with 3 lanes!",
    play: "Play",
    restart: "Restart",
    close: "Close",
    score: "Score",
    threeLanes: "Three-lane racing",
    carColor: "Car Color",
    startRace: "Start Race",
    storeTitle: "X STATION Store",
    storeIntro: "Buy games using your demo coins.",
    buy: "Buy",
    myPurchases: "My Purchases",
    friendPlaceholder: "Friend username",
    addFriend: "Add Friend",
    sendGift: "Send a Gift",
    send: "Send",
    giftHistory: "Gift History",
    partyPlaceholder: "Party name",
    createParty: "Create Party",
    discDrive: "Disc Drive",
    discDescription: "Insert or remove a disc.",
    insertDisc: "Insert Disc",
    ejectDisc: "Eject Disc",
    used: "Used",
    available: "Available",
    controllerDescription: "Custom X STATION controller.",
    galleryDescription: "Choose an image to save.",
    language: "Language",
    theme: "Theme",
    darkBlue: "Dark Blue",
    lightTheme: "Light",
    volume: "Volume",
    graphics: "Graphics Quality",
    changePasswordText: "Change your demo password.",
    newPasswordPlaceholder: "New password",
    changePassword: "Change Password",
    playerTurn: "Player {player}'s turn",
    playerWins: "Player {player} wins!",
    draw: "It's a draw!",
    wrongLogin: "Wrong username or password!",
    gameOwned: "You already own {name}!",
    noCoins: "Not enough coins!",
    purchased: "{name} purchased successfully!",
    enterFriend: "Enter a username.",
    noSelf: "You cannot add yourself.",
    alreadyFriend: "This friend is already added.",
    friendAdded: "Friend added!",
    enterParty: "Enter a party name.",
    partyCreated: "Party created in the demo!",
    giftSent: "Gift sent in the demo!",
    addFriendFirst: "Add this friend first.",
    enterGiftFriend: "Enter a friend's username.",
    discInserted: "A disc is inserted. 💿",
    noDisc: "No disc inserted.",
    raceStarted: "Race started!",
    gameOver: "Game Over! Score: {score}",
    chooseSmallImage: "Please choose an image smaller than 1 MB.",
    settingsSaved: "Settings saved!",
    shortPassword: "Password must be at least 4 characters.",
    passwordChanged: "Password changed successfully!",
    noPurchases: "No purchases yet."
  },

  ar: {
    tagline: "عالمك الخاص للألعاب",
    welcomeBack: "مرحباً بعودتك",
    login: "تسجيل الدخول",
    logout: "تسجيل الخروج",
    coins: "العملات",
    home: "الرئيسية",
    games: "الألعاب",
    store: "المتجر",
    friends: "الأصدقاء",
    gifts: "الهدايا",
    party: "الحفلة",
    disc: "القرص",
    storage: "التخزين",
    controller: "وحدة التحكم",
    gallery: "معرض الصور",
    settings: "الإعدادات",
    security: "الأمان",
    heroTitle: "مرحباً بك في X STATION",
    heroText: "جهاز واحد. إمكانيات ألعاب أكثر.",
    gamesDescription: "العب ألعابك المصغرة.",
    storeDescription: "اكتشف المتجر.",
    friendsDescription: "تواصل مع أصدقائك.",
    openGames: "افتح الألعاب",
    openStore: "افتح المتجر",
    openFriends: "افتح الأصدقاء",
    myGames: "ألعابي",
    twoPlayers: "لعبة لشخصين.",
    threeLaneRace: "تسابق على طريق به 3 مسارات!",
    play: "العب",
    restart: "إعادة اللعب",
    close: "إغلاق",
    score: "النقاط",
    threeLanes: "سباق بثلاثة مسارات",
    carColor: "لون السيارة",
    startRace: "ابدأ السباق",
    storeTitle: "متجر X STATION",
    storeIntro: "اشترِ الألعاب باستخدام عملاتك التجريبية.",
    buy: "شراء",
    myPurchases: "مشترياتي",
    friendPlaceholder: "اسم الصديق",
    addFriend: "إضافة صديق",
    sendGift: "إرسال هدية",
    send: "إرسال",
    giftHistory: "سجل الهدايا",
    partyPlaceholder: "اسم الحفلة",
    createParty: "إنشاء حفلة",
    discDrive: "مشغل الأقراص",
    discDescription: "أدخل القرص أو أخرجه.",
    insertDisc: "إدخال القرص",
    ejectDisc: "إخراج القرص",
    used: "المستخدم",
    available: "المتاح",
    controllerDescription: "وحدة تحكم X STATION مخصصة.",
    galleryDescription: "اختر صورة لحفظها.",
    language: "اللغة",
    theme: "المظهر",
    darkBlue: "أزرق غامق",
    lightTheme: "فاتح",
    volume: "الصوت",
    graphics: "جودة الرسومات",
    changePasswordText: "غيّر كلمة مرور الحساب التجريبي.",
    newPasswordPlaceholder: "كلمة المرور الجديدة",
    changePassword: "تغيير كلمة المرور",
    playerTurn: "دور اللاعب {player}",
    playerWins: "اللاعب {player} فاز!",
    draw: "تعادل!",
    wrongLogin: "اسم المستخدم أو كلمة المرور غير صحيحة!",
    gameOwned: "أنت تمتلك {name} بالفعل!",
    noCoins: "العملات غير كافية!",
    purchased: "تم شراء {name} بنجاح!",
    enterFriend: "اكتب اسم المستخدم.",
    noSelf: "لا يمكنك إضافة نفسك.",
    alreadyFriend: "هذا الصديق موجود بالفعل.",
    friendAdded: "تمت إضافة الصديق!",
    enterParty: "اكتب اسم الحفلة.",
    partyCreated: "تم إنشاء الحفلة في النسخة التجريبية!",
    giftSent: "تم إرسال الهدية في النسخة التجريبية!",
    addFriendFirst: "أضف هذا الصديق أولاً.",
    enterGiftFriend: "اكتب اسم الصديق.",
    discInserted: "يوجد قرص داخل الجهاز. 💿",
    noDisc: "لا يوجد قرص داخل الجهاز.",
    raceStarted: "بدأ السباق!",
    gameOver: "انتهت اللعبة! نقاطك: {score}",
    chooseSmallImage: "اختر صورة أصغر من 1 ميجابايت.",
    settingsSaved: "تم حفظ الإعدادات!",
    shortPassword: "كلمة المرور يجب أن تكون 4 أحرف على الأقل.",
    passwordChanged: "تم تغيير كلمة المرور بنجاح!",
    noPurchases: "لا توجد مشتريات حتى الآن."
  }
};

function t(key, values = {}) {
  let text = translations[data.language][key] || key;

  Object.keys(values).forEach(name => {
    text = text.replace("{" + name + "}", values[name]);
  });

  return text;
}

function applyLanguage() {
  document.documentElement.lang = data.language;
  document.documentElement.dir = data.language === "ar" ? "rtl" : "ltr";
  document.body.dir = data.language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[data.language][key]) {
      element.textContent = t(key);
    }
  });

  document.querySelectorAll("[data-placeholder]").forEach(element => {
    const key = element.dataset.placeholder;
    element.placeholder = t(key);
  });

  document.getElementById("languageSelect").value = data.language;

  updateXOStatus();
  updateDisc();
  updateStore();
  updateRaceMessage();
}

function changeLanguage() {
  data.language = document.getElementById("languageSelect").value;
  saveData();
  applyLanguage();
}

function saveData() {
  localStorage.setItem("xStationSavedData", JSON.stringify(data));
}

function loadData() {
  const saved = localStorage.getItem("xStationSavedData");

  if (saved) {
    try {
      data = { ...data, ...JSON.parse(saved) };
    } catch (error) {
      console.log("Could not load saved data.");
    }
  }
}

loadData();

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (username === data.username && password === data.password) {
    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");

    refreshAll();
    showPage("home");
  } else {
    document.getElementById("loginMessage").textContent = t("wrongLogin");
  }
}

function logout() {
  saveData();
  closeGame();
  document.getElementById("app").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");
  document.getElementById("password").value = "";
}

function showPage(pageName) {
  closeGame();

  document.querySelectorAll(".page").forEach(page => {
    page.classList.add("hidden");
  });

  document.getElementById(pageName).classList.remove("hidden");

  if (pageName === "store") updateStore();
  if (pageName === "friends") updateFriends();
  if (pageName === "gifts") updateGifts();
  if (pageName === "party") updateParties();
  if (pageName === "disc") updateDisc();
  if (pageName === "storage") updateStorage();
  if (pageName === "gallery") updateGallery();
}

function refreshAll() {
  document.getElementById("coins").textContent = data.coins;
  document.getElementById("welcomeText").textContent =
    (data.language === "ar" ? "مرحباً، " : "Welcome, ") + data.username + "!";

  document.getElementById("languageSelect").value = data.language;
  document.getElementById("themeSelect").value = data.theme;
  document.getElementById("volume").value = data.volume;
  document.getElementById("quality").value = data.quality;

  applyTheme();
  applyLanguage();
  updateStore();
  updateFriends();
  updateGifts();
  updateParties();
  updateDisc();
  updateStorage();
  updateGallery();
}

// STORE

function buyGame(name, price) {
  const message = document.getElementById("storeMessage");

  if (data.purchasedGames.includes(name)) {
    message.textContent = t("gameOwned", { name });
    return;
  }

  if (data.coins < price) {
    message.textContent = t("noCoins");
    return;
  }

  data.coins -= price;
  data.purchasedGames.push(name);

  saveData();
  refreshAll();

  message.textContent = t("purchased", { name });
}

function updateStore() {
  const list = document.getElementById("purchasedGames");
  if (!list) return;

  list.innerHTML = "";

  if (data.purchasedGames.length === 0) {
    const item = document.createElement("li");
    item.textContent = t("noPurchases");
    list.appendChild(item);
  } else {
    data.purchasedGames.forEach(game => {
      const item = document.createElement("li");
      item.textContent = game;
      list.appendChild(item);
    });
  }
}

// FRIENDS

function addFriend() {
  const input = document.getElementById("friendName");
  const name = input.value.trim();
  const message = document.getElementById("friendMessage");

  if (!name) {
    message.textContent = t("enterFriend");
    return;
  }

  if (name === data.username) {
    message.textContent = t("noSelf");
    return;
  }

  if (data.friends.includes(name)) {
    message.textContent = t("alreadyFriend");
    return;
  }

  data.friends.push(name);
  input.value = "";
  saveData();
  updateFriends();
  message.textContent = t("friendAdded");
}

function updateFriends() {
  const list = document.getElementById("friendsList");
  if (!list) return;

  list.innerHTML = "";

  data.friends.forEach((friend, index) => {
    const item = document.createElement("li");
    item.textContent = friend + " ";

    const removeButton = document.createElement("button");
    removeButton.textContent = data.language === "ar" ? "حذف" : "Remove";

    removeButton.onclick = () => {
      data.friends.splice(index, 1);
      saveData();
      updateFriends();
    };

    item.appendChild(removeButton);
    list.appendChild(item);
  });
}

// GIFTS

function sendGift() {
  const friend = document.getElementById("giftFriend").value.trim();
  const gift = document.getElementById("giftItem").value;
  const message = document.getElementById("giftMessage");

  if (!friend) {
    message.textContent = t("enterGiftFriend");
    return;
  }

  if (!data.friends.includes(friend)) {
    message.textContent = t("addFriendFirst");
    return;
  }

  if (gift === "100 Coins") {
    if (data.coins < 100) {
      message.textContent = t("noCoins");
      return;
    }
    data.coins -= 100;
  }

  data.gifts.push("Sent " + gift + " to " + friend);
  saveData();
  refreshAll();
  message.textContent = t("giftSent");
}

function updateGifts() {
  const list = document.getElementById("giftHistory");
  if (!list) return;

  list.innerHTML = "";

  data.gifts.forEach(gift => {
    const item = document.createElement("li");
    item.textContent = gift;
    list.appendChild(item);
  });
}

// PARTY

function createParty() {
  const input = document.getElementById("partyName");
  const name = input.value.trim();

  if (!name) {
    document.getElementById("partyMessage").textContent = t("enterParty");
    return;
  }

  data.parties.push(name);
  input.value = "";
  saveData();
  updateParties();

  document.getElementById("partyMessage").textContent = t("partyCreated");
}

function updateParties() {
  const list = document.getElementById("partyList");
  if (!list) return;

  list.innerHTML = "";

  data.parties.forEach(party => {
    const item = document.createElement("li");
    item.textContent = party;
    list.appendChild(item);
  });
}

// DISC

function insertDisc() {
  data.discStatus = true;
  saveData();
  updateDisc();
}

function ejectDisc() {
  data.discStatus = false;
  saveData();
  updateDisc();
}

function updateDisc() {
  const status = document.getElementById("discStatus");
  if (!status) return;

  status.textContent = data.discStatus
    ? t("discInserted")
    : t("noDisc");
}

// STORAGE

function updateStorage() {
  const used = document.getElementById("usedStorage");
  const free = document.getElementById("freeStorage");
  const fill = document.getElementById("storageFill");

  if (!used || !free || !fill) return;

  used.textContent = data.usedStorage;
  free.textContent = 16384 - data.usedStorage;

  fill.style.width = (data.usedStorage / 16384 * 100) + "%";
}

// X-O GAME

let xoBoard = ["", "", "", "", "", "", "", "", ""];
let xoPlayer = "X";
let xoFinished = false;

function openXO() {
  closeGame();
  document.getElementById("xoScreen").classList.remove("hidden");
  resetXO();
}

function updateXOStatus() {
  const status = document.getElementById("xoStatus");
  if (!status) return;

  if (!xoFinished) {
    status.textContent = t("playerTurn", { player: xoPlayer });
  }
}

function xoMove(index) {
  if (xoBoard[index] !== "" || xoFinished) return;

  xoBoard[index] = xoPlayer;

  document.querySelectorAll("#xoBoard button")[index].textContent = xoPlayer;

  const winningLines = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];

  const winner = winningLines.some(line =>
    line.every(position => xoBoard[position] === xoPlayer)
  );

  if (winner) {
    document.getElementById("xoStatus").textContent =
      t("playerWins", { player: xoPlayer });
    xoFinished = true;
    return;
  }

  if (xoBoard.every(cell => cell !== "")) {
    document.getElementById("xoStatus").textContent = t("draw");
    xoFinished = true;
    return;
  }

  xoPlayer = xoPlayer === "X" ? "O" : "X";
  updateXOStatus();
}

function resetXO() {
  xoBoard = ["", "", "", "", "", "", "", "", ""];
  xoPlayer = "X";
  xoFinished = false;

  document.querySelectorAll("#xoBoard button").forEach(button => {
    button.textContent = "";
  });

  updateXOStatus();
}

// THREE-LANE RACING GAME

let raceRunning = false;
let raceFrame = null;
let playerLane = 1;
let enemyLane = 0;
let enemyY = -100;
let raceScore = 0;
let roadOffset = 0;

function laneX(lane) {
  return 55 + lane * 95;
}

function openRacing() {
  closeGame();

  document.getElementById("racingScreen").classList.remove("hidden");
  document.getElementById("carColor").value = data.carColor;

  playerLane = 1;
  enemyLane = 0;
  enemyY = -100;
  raceScore = 0;
  roadOffset = 0;

  document.getElementById("raceScore").textContent = "0";
  document.getElementById("raceMessage").textContent = "";

  drawRace();
}

function changeCarColor() {
  data.carColor = document.getElementById("carColor").value;
  saveData();
  drawRace();
}

function moveCar(direction) {
  if (!document.getElementById("racingScreen").classList.contains("hidden")) {
    playerLane += direction;

    if (playerLane < 0) playerLane = 0;
    if (playerLane > 2) playerLane = 2;

    drawRace();
  }
}

function drawCar(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, 40, 65);

  ctx.fillStyle = "#9ddcff";
  ctx.fillRect(x + 7, y + 8, 26, 17);

  ctx.fillStyle = "#111111";
  ctx.fillRect(x - 5, y + 10, 6, 17);
  ctx.fillRect(x + 39, y + 10, 6, 17);
  ctx.fillRect(x - 5, y + 42, 6, 17);
  ctx.fillRect(x + 39, y + 42, 6, 17);
}

function drawRace() {
  const canvas = document.getElementById("raceCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  // Background
  ctx.fillStyle = "#287b36";
  ctx.fillRect(0, 0, 300, 420);

  // Road with three lanes
  ctx.fillStyle = "#333333";
  ctx.fillRect(30, 0, 240, 420);

  // Road edges
  ctx.fillStyle = "#eeeeee";
  ctx.fillRect(30, 0, 5, 420);
  ctx.fillRect(265, 0, 5, 420);

  // Lane separators
  ctx.fillStyle = "#ffffff";

  for (let y = -60; y < 420; y += 90) {
    ctx.fillRect(110, y + roadOffset, 4, 45);
    ctx.fillRect(190, y + roadOffset, 4, 45);
  }

  // Enemy car
  drawCar(ctx, laneX(enemyLane), enemyY, "#ff3333");

  // Player car
  drawCar(ctx, laneX(playerLane), 330, data.carColor);
}

function startRace() {
  if (raceRunning) return;

  raceRunning = true;
  playerLane = 1;
  enemyLane = Math.floor(Math.random() * 3);
  enemyY = -100;
  raceScore = 0;
  roadOffset = 0;

  document.getElementById("raceScore").textContent = "0";
  document.getElementById("raceMessage").textContent = t("raceStarted");

  raceLoop();
}

function raceLoop() {
  if (!raceRunning) return;

  enemyY += 5;
  roadOffset = (roadOffset + 5) % 90;

  // Enemy reaches the bottom
  if (enemyY > 420) {
    enemyY = -80;
    enemyLane = Math.floor(Math.random() * 3);

    raceScore += 10;
    document.getElementById("raceScore").textContent = raceScore;
  }

  // Collision: same lane and overlapping cars
  const sameLane = playerLane === enemyLane;
  const hit = sameLane && enemyY + 65 > 330 && enemyY < 395;

  if (hit) {
    raceRunning = false;
    document.getElementById("raceMessage").textContent =
      t("gameOver", { score: raceScore });
    drawRace();
    return;
  }

  drawRace();
  raceFrame = requestAnimationFrame(raceLoop);
}

function updateRaceMessage() {
  // Keep the current race result visible when changing language.
  const message = document.getElementById("raceMessage");
  if (!message) return;

  if (raceRunning) {
    message.textContent = t("raceStarted");
  }
}

function closeGame() {
  raceRunning = false;

  if (raceFrame) {
    cancelAnimationFrame(raceFrame);
    raceFrame = null;
  }

  const xo = document.getElementById("xoScreen");
  const racing = document.getElementById("racingScreen");

  if (xo) xo.classList.add("hidden");
  if (racing) racing.classList.add("hidden");
}

// KEYBOARD CONTROLS FOR RACING

document.addEventListener("keydown", function(event) {
  if (document.getElementById("racingScreen").classList.contains("hidden")) {
    return;
  }

  if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
    moveCar(-1);
  }

  if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
    moveCar(1);
  }
});

// GALLERY

function saveGalleryImage() {
  const input = document.getElementById("galleryImage");
  const file = input.files[0];

  if (!file) return;

  if (file.size > 1024 * 1024) {
    alert(t("chooseSmallImage"));
    input.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function(event) {
    data.galleryImage = event.target.result;
    saveData();
    updateGallery();
  };

  reader.readAsDataURL(file);
}

function updateGallery() {
  const preview = document.getElementById("galleryPreview");
  if (!preview) return;

  preview.innerHTML = "";

  if (data.galleryImage) {
    const image = document.createElement("img");
    image.src = data.galleryImage;
    image.alt = "Gallery image";
    preview.appendChild(image);
  }
}

// SETTINGS

function changeTheme() {
  data.theme = document.getElementById("themeSelect").value;
  applyTheme();
  saveData();
}

function applyTheme() {
  document.body.classList.toggle("light-theme", data.theme === "light");
}

function saveSettings() {
  data.volume = Number(document.getElementById("volume").value);
  data.quality = document.getElementById("quality").value;

  saveData();

  document.getElementById("settingsMessage").textContent =
    t("settingsSaved");
}

// SECURITY

function changePassword() {
  const newPassword = document.getElementById("newPassword").value;
  const message = document.getElementById("securityMessage");

  if (newPassword.length < 4) {
    message.textContent = t("shortPassword");
    return;
  }

  data.password = newPassword;
  document.getElementById("newPassword").value = "";

  saveData();
  message.textContent = t("passwordChanged");
}

// INITIAL SETTINGS

document.getElementById("languageSelect").value = data.language;
applyTheme();
applyLanguage();
