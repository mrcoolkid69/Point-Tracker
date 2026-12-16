let playerCount = 0;
const players = [];

function Player(name) {
    this.name = name,
    this.id = playerCount;
    this.score = 0
}

function addPlayer() {
    playerCount++;
    const name = new Player(name);
}












document.getElementById("settingsBtn").addEventListener("click", controlPanel);

function controlPanel() {
    document.getElementsByClassName("controlPanelBox")[0].style.display = "block";
    document.getElementsByClassName("black")[0].style.display = "block";
    console.log("clicked");
    document.getElementsByClassName("controlPanelBox")[0].innerHTML = `
    <h1 class = "controlPanelHead">Control Panel</h1>
    <br>
    <h2>Player List</h2>
    <div class = "playerListBox">
        <ul id = "playerList">
            
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
             
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
        <li>Player One<span class = "removePlayer" id = "remove-1"> x</span></li>
        
        
        
    </div>
    <h2>Add Player</h2>
    <label>Player Name: <input class = "newPlayerInput" type = "text" id = "playerName"></input></label>
    <button class = "newPlayerBtn" id = "newPlayer">Add Player</button>

    
   <button class = "closeBtn" onclick = "c()">Close</button>
     `;




}

function c() {
    console.log("closing");
    document.getElementsByClassName("controlPanelBox")[0].style.display = "none";
    document.getElementsByClassName("black")[0].style.display = "none";
}


controlPanel()