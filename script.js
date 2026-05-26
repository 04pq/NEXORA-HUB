const cpuText = document.querySelectorAll(".stat-card h1")[0];
const ramText = document.querySelectorAll(".stat-card h1")[1];

function updateStats(){

    let cpu = Math.floor(Math.random() * 40) + 20;
    let ram = Math.floor(Math.random() * 30) + 40;

    cpuText.innerText = cpu + "%";
    ramText.innerText = ram + "%";

}

setInterval(updateStats,1500);

const launchBtn = document.querySelector("header button");

launchBtn.addEventListener("click",()=>{

    launchBtn.innerText = "BOOSTED ⚡";

    launchBtn.style.boxShadow = "0 0 40px #00ffe0";

    document.body.style.background = "#02030a";

});

const links = document.querySelectorAll("nav a");
const content = document.getElementById("content-area");

links.forEach(link=>{

    link.addEventListener("click",()=>{

        document.querySelector(".active").classList.remove("active");

        link.classList.add("active");

        const text = link.innerText.trim();

        if(text.includes("Gaming")){

            content.innerHTML = `
            
            <div class="card big clickable" onclick="openTool('Gaming Boost')">
                <div>
                    <h2>Gaming Boost</h2>
                    <p>Optimize your PC for maximum FPS.</p>
                </div>

                <i class="fa-solid fa-gamepad"></i>
            </div>

            <div class="card clickable" onclick="openTool('GPU Mode')">
                <i class="fa-solid fa-microchip"></i>
                <h3>GPU Mode</h3>
            </div>

            <div class="card clickable" onclick="openTool('Cooling System')">
                <i class="fa-solid fa-fan"></i>
                <h3>Cooling</h3>
            </div>

            `;

        }

        else if(text.includes("Boost")){

            content.innerHTML = `
            
            <div class="card clickable" onclick="openTool('Ultra Boost')">
                <i class="fa-solid fa-bolt"></i>
                <h3>Ultra Boost</h3>
            </div>

            <div class="card clickable" onclick="openTool('RAM Cleaner')">
                <i class="fa-solid fa-memory"></i>
                <h3>RAM Cleaner</h3>
            </div>

            <div class="card clickable" onclick="openTool('Turbo Mode')">
                <i class="fa-solid fa-fire"></i>
                <h3>Turbo Mode</h3>
            </div>

            `;

        }

        else if(text.includes("Focus")){

            content.innerHTML = `
            
            <div class="card clickable" onclick="openTool('Deep Focus')">
                <i class="fa-solid fa-brain"></i>
                <h3>Deep Focus</h3>
            </div>

            <div class="card clickable" onclick="openTool('Silence Mode')">
                <i class="fa-solid fa-volume-xmark"></i>
                <h3>Silence Mode</h3>
            </div>

            `;

        }

        else if(text.includes("Settings")){

            content.innerHTML = `
            
            <div class="card clickable" onclick="openTool('System Settings')">
                <i class="fa-solid fa-gear"></i>
                <h3>System Settings</h3>
            </div>

            <div class="card clickable" onclick="openTool('Account')">
                <i class="fa-solid fa-user"></i>
                <h3>Account</h3>
            </div>

            `;

        }

        else{

            content.innerHTML = `
            
            <div class="card big clickable" onclick="openTool('Gaming Mode')">

                <div>
                    <h2>Gaming Mode</h2>
                    <p>Disable background services and unleash max performance.</p>
                </div>

                <i class="fa-solid fa-rocket"></i>

            </div>

            <div class="card clickable" onclick="openTool('Cleaner')">
                <i class="fa-solid fa-broom"></i>
                <h3>Cleaner</h3>
            </div>

            <div class="card clickable" onclick="openTool('Focus Mode')">
                <i class="fa-solid fa-moon"></i>
                <h3>Focus</h3>
            </div>

            <div class="card clickable" onclick="openTool('Protection')">
                <i class="fa-solid fa-shield"></i>
                <h3>Protection</h3>
            </div>

            `;
        }

    });

});

const modal = document.getElementById("toolModal");
const modalTitle = document.getElementById("modalTitle");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const terminal = document.getElementById("terminal");

function openTool(tool){

    modal.classList.add("active");

    modalTitle.innerText = tool;

    progressFill.style.width = "0%";

    terminal.innerHTML = "";

    let progress = 0;

    let logs = [];

    if(tool.includes("Gaming")){

        logs = [

            "> detecting game processes...",
            "> enabling high performance mode...",
            "> optimizing GPU usage...",
            "> reducing background apps...",
            "> boosting FPS engine...",
            "> gaming mode activated 🎮"

        ];

    }

    else if(tool.includes("Cleaner")){

        logs = [

            "> scanning junk files...",
            "> cleaning temp folder...",
            "> removing cache...",
            "> optimizing storage...",
            "> cleaner completed 🧹"

        ];

    }

    else if(tool.includes("Focus")){

        logs = [

            "> muting distractions...",
            "> enabling focus protocol...",
            "> reducing notifications...",
            "> activating deep focus...",
            "> focus mode enabled 🧠"

        ];

    }

    else if(tool.includes("Protection")){

        logs = [

            "> checking security status...",
            "> scanning suspicious activity...",
            "> enabling protection layers...",
            "> firewall boosted...",
            "> protection enabled 🛡️"

        ];

    }

    else{

        logs = [

            "> initializing system...",
            "> processing request...",
            "> optimizing performance...",
            "> operation completed ⚡"

        ];

    }

    let logIndex = 0;

    const interval = setInterval(()=>{

        progress += 20;

        progressFill.style.width = progress + "%";

        progressText.innerText = progress + "% Completed";

        if(logIndex < logs.length){

            terminal.innerHTML += `<p>${logs[logIndex]}</p>`;

            terminal.scrollTop = terminal.scrollHeight;

            logIndex++;

        }

        if(progress >= 100){

            clearInterval(interval);

        }

    },700);

}

function closeModal(){

    modal.classList.remove("active");

}