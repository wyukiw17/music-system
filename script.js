let songs = JSON.parse(localStorage.getItem("songs")) || [];
let history = JSON.parse(localStorage.getItem("history")) ||  [];

function saveData(){
    localStorage.setItem("songs",JSON.stringify(songs));
    localStorage.setItem("history",JSON.stringify(history));
}
function addSong() {
    const input = document.getElementById("songInput");
    const song = input.value;

    if (song === "") return;

    songs.push(song);

    saveData();

    input.value = "";

    displaySongs();
}

function displaySongs() {

    const list = document.getElementById("songList");

    list.innerHTML = "";

    songs.forEach((song, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${song}
            <button onclick="deleteSong(${index})">削除</button>
        `;

        list.appendChild(li);
    });
}

function deleteSong(index) {

    songs.splice(index, 1);

    saveData();

    displaySongs();
}

function randomSong() {

    if (songs.length === 0) {
        alert("曲がありません");
        return;
    }

    const randomIndex =
        Math.floor(Math.random() * songs.length);
        console.log(songs);
    const selectedSong =
        songs[randomIndex];

    document.getElementById("result").textContent =
        selectedSong;

    const player =
        document.getElementById("player");

    player.src = "music/sound1.mp3";
    player.src = "music/sound2.mp3";
    player.src = "music/sound3.mp3";
    player.src = "music/sound4.mp3";
    player.play();

    history.unshift(selectedSong);

    saveData();

    displayHistory();
}

function displayHistory() {

    const list =
        document.getElementById("historyList");

    list.innerHTML = "";

    history.forEach(song => {

        const li =
            document.createElement("li");

        li.textContent = song;

        list.appendChild(li);
    });
}

function clearHistory() {
    if(confirm("履歴を削除しますか？")){
        history = [];
    saveData();
    displayHistory();
    }
}


displaySongs();
displayHistory();
