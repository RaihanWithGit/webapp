function startMission() {
    
    document.querySelector(".container").innerHTML = `

    <h1>How are you feeling right now?</h1>

    <button onclick="chooseMood('Happy')">😊 Happy</button>
<button onclick="chooseMood('Excited')">💖 Excited</button>
<button onclick="chooseMood('Angry')">😠 Angry</button>
<button onclick="chooseMood('Bored')">🥱 Bored</button>
    <br><br>
    
    `;
}function chooseMood(mood){

    let message = "";

    if(mood === "Happy"){
        message = " Wonderful lets keep that forward.😊";
    }
    else if(mood === "Excited"){
        message = "I love your excitement! Let's continue.💖";
    }
    else if(mood === "Angry"){
        message = "I am also angry do you wanna fight with me come 1v1 ⚔️";
    }
    else if(mood === "Bored"){
        message = "GO Drink Water And Sleep This is NOT For You and You should skip it";
    }

    document.querySelector(".container").innerHTML = `
        <h1>${mood}</h1>

        <p>${message}</p>

        <h2>Are you currently single?</h2>

    <button onclick="nextPage()">Yes 💖</button>
    <button onclick="notSingle()">NO 🚷</button>
    <br><br>
    `;
}function notSingle(){

    document.querySelector(".container").innerHTML = `

        <h1>Thank You</h1>

        <p>
        Thank you for your honesty.This is not for you.

        <br><br>

        I really appreciate you trying this.

        <br><br>

        Wishing you lots of happiness and a wonderful day 😊
        </p>

    `;
}
function nextPage() {

document.querySelector(".container").innerHTML = `

<h1>Can we meet? ❤️</h1>

<button id="yesBtn" onclick="chooseDate()">💖 Yes</button>

<button id="noBtn">😅 No</button>

`;

const noBtn = document.getElementById("noBtn");

function moveButton(){

    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseenter", moveButton); // Desktop
noBtn.addEventListener("touchstart", moveButton); // Mobile

}function chooseDate() {

    document.querySelector(".container").innerHTML = `

        <h1>Choose date  </h1>

        <p>
            Pick a date when youre in campus
        </p>

        <input type="date" id="meetingDate">

        <br><br>

        <button onclick="chooseTime()">Next ➜</button>

    `;

    // Prevent selecting past dates
    const dateInput = document.getElementById("meetingDate");
    dateInput.min = new Date().toISOString().split("T")[0];

}

let selectedDate = "";

function chooseTime(){

    selectedDate = document.getElementById("meetingDate").value;

    if(selectedDate === ""){
        alert("Please choose a date ❤️");
        return;
    }

    document.querySelector(".container").innerHTML = `

        <h1>🕒 Choose a Time</h1>

        <p>Select a time that suits you.</p>

        <input type="time" id="meetingTime">

        <br><br>

        <button onclick="finish()">Finish ❤️</button>

    `;

}

function finish(){

    const selectedTime = document.getElementById("meetingTime").value;

    if(selectedTime === ""){
        alert("Please choose a time ❤️");
        return;
    }

    document.querySelector(".container").innerHTML = `

        <h1>🎉 Its so nice ❤️</h1>

        <p>

        Thank you for saying yes 😂

        <br><br>

        📅 <b>Date:</b> ${selectedDate}

        <br><br>

        🕒 <b>Time:</b> ${selectedTime}

        <br><br>

        I can't wait to see you❤️

        </p>
        <br>

        <button onclick="showQuote()">Final Message ➜</button>

    `;
 
    }

      function showQuote() {

    document.querySelector(".container").innerHTML = `

        <h1>Thank You</h1>

        <p class="quote">
        Dont believe everything its just a testing of this application 
        <br><br>
        I hope you enjoy it.And single is the best way to ejnjoy this fucking world.
        so be single my friend.
        </p>

        <h3>Love You</h3>
       <p> If you're curious about who made this, press <b>About</b>.
        </p>
        <button onclick="about()">About</button>


    `;

 }
 function about(){

    const music = document.getElementById("bgMusic");

    music.volume = 0.9;

    music.play();

    document.querySelector(".container").innerHTML = `

    <h1>👨‍💻 About This Project</h1>

    <p>

This isn't just another webpage it's a small project I built using HTML, CSS, and JavaScript
As someone who enjoys technology, I wanted to create something interactive instead of sending an ordinary message.
 So I challenged myself to build this little experience from scratch.
</p>
<h1>About the Creator</h1> 
<p1>
Hi, I'm Raihan.
I'm an IT student who enjoys learning web development and creating small projects that combine creativity with programming.
Thank you for taking the time to explore this little app. I hope it made you smile.
You can contract with me using whats app or Sent me an email.

 </p1>

    <button onclick="startMission()">Back</button>
    <button onclick="whatsapp()">Whats App</button>
    <button onclick="email()">Email</button>
    `;
}function whatsapp() {
    window.open("https://wa.me/8801732486194", "_blank");
}
function email() {
    window.location.href = "mailto:rayhanrram@gmail.com";
}