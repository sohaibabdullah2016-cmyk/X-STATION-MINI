let accountPassword = "1234";

let friends = [];
let discInserted = false;

let totalStorage = 16;
let usedStorage = 0;

let demoCoins = 1000;
let purchasedGames = [];

let partyCreated = false;
let partyMembers = [];

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;

// LOGIN

function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "Sohaib" && password === accountPassword) {
        document.getElementById("login").style.display = "none";
        document.getElementById("home").style.display = "block";

        document.getElementById("profileName").textContent = username;

        showPage("dashboard");
    } else {
        document.getElementById("loginMessage").textContent =
            "Wrong username or password!";
    }
}

function logout() {
    document.getElementById("home").style.display = "none";
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("login").style.display = "block";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

// NAVIGATION

function showPage(name) {
    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

    document.getElementById(name).style.display = "block";

    if (name !== "games") {
        closeGame();
    }

    updateAchievements();
}

// GAMES

function playGame(gameName) {
    showPage("games");

    document.getElementById("gameScreen").style.display = "block";
    document.getElementById("gameTitle").textContent = gameName;

    restartGame();

    document.getElementById("gameScreen").scrollIntoView({
        behavior: "smooth"
    });
}

function makeMove(index) {
    if (board[index] !== "" || gameOver) {
        return;
    }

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
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    return wins.some(combo => {
        return combo.every(index => {
            return board[index] === currentPlayer;
        });
    });
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;

    document.querySelectorAll(".xo-cell").forEach(cell => {
        cell.textContent = "";
    });

    document.getElementById("gameStatus").textContent =
        "Turn: X";
}

function closeGame() {
    let screen = document.getElementById("gameScreen");

    if (screen) {
        screen.style.display = "none";
    }
}

// FRIENDS

function addFriend() {
    let input = document.getElementById("friendName");
    let name = input.value.trim();

    if (name === "") {
        alert("Enter a friend name!");
        return;
    }

    if (friends.includes(name)) {
        alert("This friend already exists!");
        return;
    }

    friends.push(name);

    input.value = "";

    displayFriends();
    updateGiftFriends();
    updateAchievements();
}

function displayFriends() {
    let list = document.getElementById("friendsList");

    list.innerHTML = "";

    friends.forEach((friend, index) => {
        let li = document.createElement("li");

        li.textContent = friend + " ";

        let button = document.createElement("button");

        button.textContent = "Delete";

        button.onclick = function() {
            friends.splice(index, 1);
            displayFriends();
            updateGiftFriends();
            updateAchievements();
        };

        li.appendChild(button);
        list.appendChild(li);
    });
}

function updateGiftFriends() {
    let select = document.getElementById("giftFriend");

    select.innerHTML = '<option value="">Choose a friend</option>';

    friends.forEach(friend => {
        let option = document.createElement("option");

        option.value = friend;
        option.textContent = friend;

        select.appendChild(option);
    });
}

// GIFTS

function sendGift() {
    let game = document.getElementById("giftGame").value.trim();
    let friend = document.getElementById("giftFriend").value;

    if (game === "" || friend === "") {
        document.getElementById("giftMessage").textContent =
            "Enter a game and choose a friend!";
        return;
    }

    document.getElementById("giftMessage").textContent =
        "Demo gift prepared for " + friend + "!";

    document.getElementById("giftGame").value = "";
}

// DISC DRIVE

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

// STORAGE

function updateStorage() {
    let free = totalStorage - usedStorage;

    document.getElementById("storageText").textContent =
        "Used: " + usedStorage + " TB / Free: " + free + " TB";

    let percentage = (usedStorage / totalStorage) * 100;

    document.getElementById("storageProgress").style.width =
        percentage + "%";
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

// SETTINGS

function saveSettings() {
    let color = document.getElementById("systemColor").value;

    document.documentElement.style.setProperty(
        "--light-color",
        color
    );

    document.getElementById("settingsMessage").textContent =
        "Settings saved!";
}

// SECURITY

function changePassword() {
    let newPassword = document.getElementById("newPassword").value;

    if (newPassword.length < 4) {
        document.getElementById("securityMessage").textContent =
            "Password must be at least 4 characters!";
        return;
    }

    accountPassword = newPassword;

    document.getElementById("newPassword").value = "";

    document.getElementById("securityMessage").textContent =
        "Password changed!";
}

function lockAccount() {
    document.getElementById("home").style.display = "none";
    document.getElementById("lockScreen").style.display = "block";
}

function unlockAccount() {
    let password = document.getElementById("unlockPassword").value;

    if (password === accountPassword) {
        document.getElementById("lockScreen").style.display = "none";
        document.getElementById("home").style.display = "block";

        showPage("dashboard");
    } else {
        document.getElementById("unlockMessage").textContent =
            "Wrong password!";
    }
}

// PROFILE

function saveProfile() {
    let name = document.getElementById("newProfileName").value.trim();

    if (name === "") {
        alert("Enter a name!");
        return;
    }

    document.getElementById("profileName").textContent = name;
    document.getElementById("newProfileName").value = "";
}

// ACHIEVEMENTS

function updateAchievements() {
    let friendAchievement =
        document.getElementById("friendAchievement");

    let discAchievement =
        document.getElementById("discAchievement");

    if (friends.length > 0) {
        friendAchievement.textContent =
            "👥 Social Player - UNLOCKED";

        friendAchievement.className = "unlocked";
    } else {
        friendAchievement.textContent =
            "👥 Social Player - LOCKED";

        friendAchievement.className = "";
    }

    if (discInserted) {
        discAchievement.textContent =
            "💿 Disc Master - UNLOCKED";

        discAchievement.className = "unlocked";
    } else {
        discAchievement.textContent =
            "💿 Disc Master - LOCKED";

        discAchievement.className = "";
    }
}

// STORE

function buyGame(game, price) {
    if (purchasedGames.includes(game)) {
        document.getElementById("storeMessage").textContent =
            "You already own this game!";
        return;
    }

    if (demoCoins < price) {
        document.getElementById("storeMessage").textContent =
            "Not enough coins!";
        return;
    }

    demoCoins -= price;
    purchasedGames.push(game);

    document.getElementById("coinBalance").textContent =
        demoCoins;

    document.getElementById("storeMessage").textContent =
        game + " purchased in the demo!";
}

// PARTY

function createParty() {
    let name = document.getElementById("partyName").value.trim();

    if (name === "") {
        document.getElementById("partyMessage").textContent =
            "Enter a party name!";
        return;
    }

    partyCreated = true;
    partyMembers = [];

    document.getElementById("partyMessage").textContent =
        name + " created!";

    displayPartyMembers();
}

function addPartyMember() {
    if (!partyCreated) {
        alert("Create a party first!");
        return;
    }

    let friend = friends.find(name => !partyMembers.includes(name));

    if (!friend) {
        alert("No available friends!");
        return;
    }

    partyMembers.push(friend);

    displayPartyMembers();
}

function displayPartyMembers() {
    let list = document.getElementById("partyMembers");

    list.innerHTML = "";

    partyMembers.forEach(friend => {
        let li = document.createElement("li");

        li.textContent = friend;

        list.appendChild(li);
    });
}

// CONTROLLER

document.getElementById("sensitivity").addEventListener("input", function() {
    document.getElementById("sensitivityValue").textContent =
        this.value;
});

function saveController() {
    let sensitivity = document.getElementById("sensitivity").value;
    let vibration = document.getElementById("vibration").value;

    document.getElementById("controllerMessage").textContent =
        "Sensitivity: " + sensitivity +
        " | Vibration: " + vibration;
}

// GALLERY

document.getElementById("galleryFile").addEventListener("change", function() {
    let file = this.files[0];

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please choose an image!");
        return;
    }

    let imageURL = URL.createObjectURL(file);

    document.getElementById("galleryPreview").innerHTML =
        '<img src="' + imageURL + '" alt="Gallery image">';
});

// POWER

function restartSystem() {
    document.getElementById("powerMessage").textContent =
        "X STATION restarted!";

    showPage("dashboard");
}

function sleepSystem() {
    document.getElementById("powerMessage").textContent =
        "X STATION is in Sleep Mode.";
}

function wakeSystem() {
    document.getElementById("powerMessage").textContent =
        "X STATION is awake!";
}

// STARTUP

updateStorage();
updateAchievements();