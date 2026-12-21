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

    player.src = `music/sound${randomIndex + 1}.mp3`;
    player.play().catch(error => {
        console.log("再生エラー:", error);
    });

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

// 人感センサーが反応したときの処理
function sensorDetected() {
    document.getElementById("sensorStatus").textContent =
        "人を検知しました！";

    randomSong();
}

let lastMotionCount = null;

async function checkSensor() {
    try {
        const res = await fetch("/motion");
        if (!res.ok) return;

        const data = await res.json();

        if (lastMotionCount !== null &&
            data.count > lastMotionCount) {
            sensorDetected();
        }

        lastMotionCount = data.count;
    } catch (error) {
        console.log("通信エラー");
    }
}

setInterval(checkSensor, 1000);
checkSensor();
