/* ==========================
   IPCL PEN WORLD CUP 2026
========================== */

/* LOADING SCREEN */

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader = document.getElementById("loader");

        if(loader){

            loader.style.opacity = "0";

            setTimeout(() => {
                loader.style.display = "none";
            }, 700);

        }

    }, 2500);

});

/* ==========================
   COUNTDOWN
========================== */

function updateCountdown(){

    const countdown = document.getElementById("countdown");

    if(!countdown) return;

    const now = new Date();

    let target = new Date();

    target.setHours(13);
    target.setMinutes(30);
    target.setSeconds(0);
    target.setMilliseconds(0);

    if(now > target){
        target.setDate(target.getDate() + 1);
    }

    const diff = target - now;

    const hours = Math.floor(diff / 1000 / 60 / 60);
    const minutes = Math.floor(diff / 1000 / 60) % 60;
    const seconds = Math.floor(diff / 1000) % 60;

    countdown.innerHTML =
        `${hours}h ${minutes}m ${seconds}s`;

}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ==========================
   FLOATING CUP BUTTON
========================== */

const trophyButton = document.querySelector(".floating-cup");

if(trophyButton){

    trophyButton.addEventListener("click", () => {

        showNotification(
            "🏆 Brazil are the IPCL Pen World Cup 2026 Champions!"
        );

        launchConfetti();

    });

}

/* ==========================
   NOTIFICATION SYSTEM
========================== */

function showNotification(message){

    const note = document.createElement("div");

    note.innerText = message;

    note.style.position = "fixed";
    note.style.top = "20px";
    note.style.left = "50%";
    note.style.transform = "translateX(-50%)";
    note.style.background = "gold";
    note.style.color = "#000";
    note.style.padding = "15px 20px";
    note.style.borderRadius = "20px";
    note.style.fontWeight = "700";
    note.style.zIndex = "999999";

    document.body.appendChild(note);

    setTimeout(() => {
        note.remove();
    }, 3000);

}

/* ==========================
   CONFETTI EFFECT
========================== */

function launchConfetti(){

    for(let i=0;i<60;i++){

        const confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.left =
            Math.random() * window.innerWidth + "px";

        confetti.style.top = "-20px";

        confetti.style.width = "10px";
        confetti.style.height = "10px";

        confetti.style.background =
            ["gold","white","#00d4ff","#ff4d4d"]
            [Math.floor(Math.random()*4)];

        confetti.style.borderRadius = "50%";

        confetti.style.zIndex = "99999";

        document.body.appendChild(confetti);

        const duration =
            3000 + Math.random()*2000;

        confetti.animate([
            {
                transform:"translateY(0)"
            },
            {
                transform:
                `translateY(${window.innerHeight+100}px)
                 rotate(720deg)`
            }
        ],{
            duration:duration,
            easing:"linear"
        });

        setTimeout(()=>{
            confetti.remove();
        },duration);

    }

}

/* ==========================
   ACTIVE NAVIGATION
========================== */

const navLinks =
document.querySelectorAll(".bottom-nav a");

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.forEach(item=>{
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

/* ==========================
   SCROLL ANIMATIONS
========================== */

const cards =
document.querySelectorAll(".card,.stat-card");

const observer =
new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.animate([
                {
                    opacity:0,
                    transform:"translateY(30px)"
                },
                {
                    opacity:1,
                    transform:"translateY(0)"
                }
            ],{
                duration:700,
                fill:"forwards"
            });

        }

    });

},{
    threshold:0.15
});

cards.forEach(card=>{
    observer.observe(card);
});

/* ==========================
   SMOOTH FLOAT EFFECT
========================== */

const trophy =
document.querySelector(".hero-trophy");

if(trophy){

    document.addEventListener("mousemove",(e)=>{

        const x =
        (window.innerWidth/2 - e.clientX)/50;

        const y =
        (window.innerHeight/2 - e.clientY)/50;

        trophy.style.transform =
        `translate(${x}px,${y}px)`;

    });

}

/* ==========================
   CHAMPION MESSAGE
========================== */

setTimeout(()=>{

    showNotification(
    "🇧🇷 Brazil are the World Champions!"
    );

},4000);

/* ==========================
   INSTALL PWA MESSAGE
========================== */

window.addEventListener("beforeinstallprompt",(e)=>{

    e.preventDefault();

    showNotification(
        "📱 IPCL can be installed as an app"
    );

});

/* ==========================
   SERVICE WORKER
========================== */

if("serviceWorker" in navigator){

    window.addEventListener("load",()=>{

        navigator.serviceWorker
        .register("service-worker.js")
        .then(()=>{

            console.log(
                "Service Worker Registered"
            );

        });

    });

}
/* ==========================
   PROFILE PAGE
========================== */

const profileBtn = document.getElementById("profileBtn");

if(profileBtn){

    profileBtn.addEventListener("click",(e)=>{

        e.preventDefault();

        document.body.insertAdjacentHTML("beforeend",`

        <div id="profileModal">

            <div class="profile-card">

                <button id="closeProfile">✖</button>

                <div class="profile-avatar">
                    👤
                </div>

                <h2>Founder Profile</h2>

                <p>Name: Sethun Warnakulasooriya</p>

                <p>Organization: IPCL</p>

                <p>Role: Founder/CEO</p>

                <p>World Cup: 2026</p>

                <p>2026 Champion: 🇧🇷 Brazil</p>

            </div>

        </div>

        `);

        document
        .getElementById("closeProfile")
        .addEventListener("click",()=>{

            document
            .getElementById("profileModal")
            .remove();

        });

    });

}