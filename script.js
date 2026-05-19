window.addEventListener("load", () => {

    const loadingScreen =
        document.getElementById("loadingScreen");

    setTimeout(() => {

        loadingScreen.style.opacity = "0";
        loadingScreen.style.visibility = "hidden";

    }, 2500);

});

// ================= LIVE CLOCK =================

function updateClock(){

    const clock =
        document.getElementById("clock");

    const date =
        document.getElementById("date");

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;

    clock.innerHTML =
        `${hours}:${minutes}`;

    const days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
    ];

    date.innerHTML =
        `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;

}

setInterval(updateClock, 1000);
updateClock();

// ================= RANDOM QUOTES =================

const quotes = [

    "Small progress is still progress.",
    "Rest is part of discipline.",
    "Even sleepy librarians finish their tasks eventually.",
    "One task at a time.",
    "Slow days are still meaningful."

];

function randomQuote(){

    const quoteText =
        document.getElementById("quoteText");

    const randomIndex =
        Math.floor(Math.random() * quotes.length);

    quoteText.innerHTML =
        `"${quotes[randomIndex]}"`;

}

randomQuote();

// ================= MODAL =================

const taskModal =
    document.getElementById("taskModal");

const addTaskBtn =
    document.getElementById("addTaskBtn");

const cancelTaskBtn =
    document.getElementById("cancelTaskBtn");

const saveTaskBtn =
    document.getElementById("saveTaskBtn");

const taskContainer =
    document.getElementById("taskContainer");

const doneContainer =
    document.getElementById("doneContainer");

let selectedTask = null;

// OPEN MODAL

addTaskBtn.addEventListener("click", () => {

    taskModal.classList.remove("hidden");

});

// CLOSE MODAL

cancelTaskBtn.addEventListener("click", () => {

    taskModal.classList.add("hidden");

});

// ================= DEADLINE STATUS =================

function getDeadlineStatus(deadline){

    const today = new Date();

    const dueDate = new Date(deadline);

    const diffTime =
        dueDate - today;

    const diffDays =
        Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if(diffDays <= 2){

        return {

            text: "Near Deadline",
            className: "near-deadline"

        };

    }

    else if(diffDays <= 5){

        return {

            text: "Medium Deadline",
            className: "medium-deadline"

        };

    }

    else{

        return {

            text: "Safe Deadline",
            className: "safe-deadline"

        };

    }

}

// ================= CREATE TASK CARD =================

function createTaskCard(title, desc, deadline){

    const status =
        getDeadlineStatus(deadline);

    const taskCard =
        document.createElement("div");

    taskCard.classList.add("task-card");

    taskCard.innerHTML = `

        <div class="task-left">

            <input type="checkbox" class="taskCheck">

            <div class="task-info">

                <h3>${title}</h3>

                <p>${desc}</p>

                <span>
                    Deadline: ${deadline}
                </span>

            </div>

        </div>

        <div class="task-right">

            <div class="task-status ${status.className}">
                ${status.text}
            </div>

            <div class="task-actions">

                <button class="edit-btn">
                    ✏
                </button>

                <button class="delete-btn">
                    🗑
                </button>

            </div>

        </div>

    `;

    return taskCard;

}

// ================= SAVE TASK =================

saveTaskBtn.addEventListener("click", () => {

    const title =
        document.getElementById("taskTitle").value;

    const desc =
        document.getElementById("taskDesc").value;

    const deadline =
        document.getElementById("taskDeadline").value;

    if(title === "" || desc === "" || deadline === ""){

        showPopup("Please complete all fields.");

        return;

    }

    // EDIT TASK

    if(selectedTask){

        selectedTask.querySelector("h3").innerText =
            title;

        selectedTask.querySelector("p").innerText =
            desc;

        selectedTask.querySelector("span").innerText =
            `Deadline: ${deadline}`;

        const status =
            getDeadlineStatus(deadline);

        const statusDiv =
            selectedTask.querySelector(".task-status");

        statusDiv.innerHTML =
            status.text;

        statusDiv.className =
            `task-status ${status.className}`;

        showPopup("Task updated ✦");

        selectedTask = null;

    }

    // ADD TASK

    else{

        const taskCard =
            createTaskCard(title, desc, deadline);

        taskContainer.appendChild(taskCard);

        showPopup("Task added successfully ✦");

    }

    // RESET

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
    document.getElementById("taskDeadline").value = "";

    taskModal.classList.add("hidden");

    updateProgress();
    saveTasks();

});

// ================= TASK EVENTS =================

document.addEventListener("click", (e) => {

    // EDIT BUTTON

    if(e.target.classList.contains("edit-btn")){

        selectedTask =
            e.target.closest(".task-card");

        const title =
            selectedTask.querySelector("h3").innerText;

        const desc =
            selectedTask.querySelector("p").innerText;

        const deadline =
            selectedTask
            .querySelector("span")
            .innerText
            .replace("Deadline: ", "");

        document.getElementById("taskTitle").value =
            title;

        document.getElementById("taskDesc").value =
            desc;

        document.getElementById("taskDeadline").value =
            deadline;

        taskModal.classList.remove("hidden");

    }

    // DELETE BUTTON

    if(e.target.classList.contains("delete-btn")){

        const taskCard =
            e.target.closest(".task-card");

        taskCard.remove();

        updateProgress();
        saveTasks();

        showPopup("Task deleted ✦");

    }

});

// ================= CHECKBOX =================

document.addEventListener("change", (e) => {

    if(e.target.classList.contains("taskCheck")){

        const taskCard =
            e.target.closest(".task-card");

        if(e.target.checked){

            doneContainer.appendChild(taskCard);

            showPopup("Task completed ✦");

        }

        else{

            taskContainer.appendChild(taskCard);

        }

        updateProgress();
        saveTasks();

    }

});

// ================= PROGRESS =================

function updateProgress(){

    const allTasks =
        document.querySelectorAll(".task-card").length;

    const doneTasks =
        document.querySelectorAll(
            "#doneContainer .task-card"
        ).length;

    const progressText =
        document.getElementById("progressText");

    const progressFill =
        document.querySelector(".progress-fill");

    if(allTasks === 0){

        progressText.innerHTML =
            "0% Completed";

        progressFill.style.width =
            "0%";

        return;

    }

    const percent =
        Math.round((doneTasks / allTasks) * 100);

    progressText.innerHTML =
        `${percent}% Completed`;

    progressFill.style.width =
        `${percent}%`;

}

// ================= POPUP =================

function showPopup(message){

    const popup =
        document.getElementById("customPopup");

    const popupText =
        document.getElementById("popupText");

    popupText.innerHTML = message;

    popup.classList.remove("hidden");

    setTimeout(() => {

        popup.classList.add("hidden");

    }, 2500);

}

// ================= SAVE TASKS =================

function saveTasks(){

    localStorage.setItem(
        "ruitasks",
        taskContainer.innerHTML
    );

    localStorage.setItem(
        "ruidone",
        doneContainer.innerHTML
    );

}

// ================= LOAD TASKS =================

window.addEventListener("DOMContentLoaded", () => {

    const savedTasks =
        localStorage.getItem("ruitasks");

    const savedDone =
        localStorage.getItem("ruidone");

    if(savedTasks){

        taskContainer.innerHTML =
            savedTasks;

    }

    if(savedDone){

        doneContainer.innerHTML =
            savedDone;

    }

    updateProgress();

});

// ================= ENTER SHORTCUT =================

document.addEventListener("keydown", (e) => {

    if(
        e.key === "Enter" &&
        !taskModal.classList.contains("hidden")
    ){

        saveTaskBtn.click();

    }

});

// ================= MUSIC PLAYER =================

const songs = [

    "assetsmusic/song1.mp3",
    "assetsmusic/song2.mp3",
    "assetsmusic/song3.mp3",
    "assetsmusic/song4.mp3",
    "assetsmusic/song5.mp3",
    "assetsmusic/song6.mp3",
    "assetsmusic/song7.mp3",
    "assetsmusic/song8.mp3",
    "assetsmusic/song9.mp3",
    "assetsmusic/song10.mp3"

];

let currentSong = 0;

const audioPlayer =
    document.getElementById("audioPlayer");

const songTitle =
    document.querySelector(".song-title");

const musicButtons =
    document.querySelectorAll(
        ".music-controls button"
    );

function loadSong(){

    audioPlayer.src =
        songs[currentSong];

    songTitle.innerHTML =
        songs[currentSong]
        .split("/")
        .pop();

}

loadSong();

// PLAY / PAUSE

musicButtons[1].addEventListener("click", () => {

    if(audioPlayer.paused){

        audioPlayer.play();

        musicButtons[1].innerHTML = "⏸";

    }

    else{

        audioPlayer.pause();

        musicButtons[1].innerHTML = "▶";

    }

});

// PREVIOUS

musicButtons[0].addEventListener("click", () => {

    currentSong--;

    if(currentSong < 0){

        currentSong = songs.length - 1;

    }

    loadSong();

    audioPlayer.play();
    musicButtons[1].innerHTML = "⏸";

});

// NEXT

musicButtons[2].addEventListener("click", () => {

    currentSong++;

    if(currentSong >= songs.length){

        currentSong = 0;

    }

    loadSong();

    audioPlayer.play();
    musicButtons[1].innerHTML = "⏸";

});

// AUTO NEXT

audioPlayer.addEventListener("ended", () => {

    currentSong++;

    if(currentSong >= songs.length){

        currentSong = 0;

    }

    loadSong();

    audioPlayer.play();

});