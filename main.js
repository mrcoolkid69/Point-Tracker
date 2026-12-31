let playerCount = 0;
const players = [];
let gameTitle = "Point Tracker";
let sorted = false;
let pointValue = 1;


function Player(name) {
    this.name = name,
        this.id = playerCount,
        this.score = 0
}

function addPlayer() {
    const playerName = document.getElementById("playerName").value;
    document.getElementById("newPlayerBox").innerHTML = `<label>Player Name: <input class = "newPlayerInput" type = "text" id = "playerName" ></input></label>`;
    if (playerName == "") {
        return;
    }
    playerCount++;

    const playerData = new Player(playerName);
    console.log(`Added player ${players[playerCount]}`);
    players.push(playerData);

    loadPlayers();

}

function loadPlayers() {
    const playerList = document.getElementById("playerList");
    playerList.innerHTML = "";
    for (let i = 0; i < playerCount; i++) {
        if (players[i] == undefined) {
            continue;
        }
        playerList.innerHTML += `<li> ${players[i].name} <span class = "removePlayer" onclick = "removePlayer(${i})"> x</span></li>
        `;

    }



}

function removePlayer(id) {
    if (confirm("Are you sure you want to delete the Player \nThis action in irrevertible")) {
        delete players[id];
    }
    loadPlayers();

}

// 

function loadPlayerBoxes() {
    const playerBox = document.getElementById("playerContainer");
    let playerInfo
    playerBox.innerHTML = "";
    if(sorted){
         playerInfo = [...players].sort((a, b) => b.score - a.score);
    }else{
        playerInfo = players;
    }
     
    
    for (let i = 0; i < playerCount; i++) {
        if (playerInfo[i] == undefined) {
            continue; 
        }
        playerBox.innerHTML += `
        <div class="player">
            <h2>${playerInfo[i].name}</h2>
            <div class="score" id="player${playerInfo[i].id}-score">${playerInfo[i].score}</div>
            <div class="buttons">
                <button onclick = "increaseScore(${playerInfo[i].id})" class="increment" >+${pointValue}</button>
                <button onclick = "decreaseScore(${playerInfo[i].id})" class="decrement">-${pointValue}</button>
            </div>
        </div>
    ` 

    }
 
}

function increaseScore(id) {
    const scorePlayerId = document.getElementById(`player${id}-score`);
    const index = players.findIndex(u => u.id === id);

    players[index].score += pointValue;
    scorePlayerId.innerText = players[index].score;
    loadPlayerBoxes();
}

function decreaseScore(id) {
    const scorePlayerId = document.getElementById(`player${id}-score`);
    const index = players.findIndex(u => u.id === id);
    players[index].score -= pointValue;
    scorePlayerId.innerText = players[index].score;
    loadPlayerBoxes();
}


document.getElementById("settingsBtn").addEventListener("click", controlPanel);

function controlPanel() {
    document.getElementsByClassName("controlPanelBox")[0].style.display = "block";
    document.getElementsByClassName("black")[0].style.display = "block";
    console.log("clicked");
    document.getElementsByClassName("controlPanelBox")[0].innerHTML = `
    <h1 class = "controlPanelHead">Control Panel</h1>
    <br>
    <h2>Game Name</h2>
    <input id = "nameTitle" type = "text" class = "newPlayerInput" value = "${gameTitle}">
    <br>
    <h2>Player List</h2>
    <div class = "playerListBox">
        <ul id = "playerList"></ul>

    </div>
    <h2>Add Player</h2>
    <div id = "newPlayerBox">
        <label>Player Name: <input class = "newPlayerInput" type = "text" id = "playerName" ></input></label>
    </div>
    <button class = "newPlayerBtn" id = "newPlayer">Add Player</button>

    <h2>Point Value</h2>
    <input value = "${pointValue}" class = "newPlayerInput" id = "pointValueInput" type = "number">
    <br>
    <button class = "rankBtn" id = "rankBtn" onclick = "rankToggle()">Rank</button> 
   
   <button class = "closeBtn" onclick = "c()">Close</button>
     `;

    document.getElementById("newPlayer").addEventListener("click", addPlayer);

    loadPlayers();

}

function rankToggle(){
    const rankBtn = document.getElementById("rankBtn");
    if(sorted){
        rankBtn.style.backgroundColor = "red";
        sorted = false;
    }else{
        rankBtn.style.backgroundColor = "green";
        sorted = true;
    }
}

function c() {
    pointValue = document.getElementById("pointValueInput").valueAsNumber || 0;
    gameTitle = document.getElementById("nameTitle").value;
    document.getElementById("siteTitle").innerText = gameTitle;
    if (pointValue == NaN) {
        pointValue = 1;
    } else if (pointValue < 0) {
        pointValue = 0;
        alert("The point value cannot be less than 0");
        return;
    }
    console.log("closing");
    document.getElementsByClassName("controlPanelBox")[0].style.display = "none";
    document.getElementsByClassName("black")[0].style.display = "none";



    loadPlayerBoxes();
}

loadPlayerBoxes();

// Prevents unsaved stuff
/*
window.addEventListener('beforeunload', (e) => {
    e.preventDefault();

});

*/