const typingBox = document.getElementById("typingBox");
const log = document.getElementById("log");
const keyCount = document.getElementById("keyCount");
const threatLevel = document.getElementById("threatLevel");
const clearLogsBtn = document.getElementById("clearLogsBtn");
const resetCounterBtn = document.getElementById("resetCounterBtn");
const downloadBtn = document.getElementById("downloadBtn");
const passwordField = document.getElementById("passwordField");
const wpm = document.getElementById("wpm");
const clock =
document.getElementById("clock");

setInterval(() => {

    clock.textContent =
    new Date().toLocaleTimeString();

},1000);

let totalKeys = 0;
let startTime = null;
let evidenceLogs = [];

// MAIN TYPING AREA
typingBox.addEventListener("keydown", function(event){

    if(startTime === null){
        startTime = Date.now();
    }

    totalKeys++;

    keyCount.textContent = totalKeys;

    if(totalKeys < 20){
        threatLevel.innerHTML =
    '<span style="color:#00ff88">LOW</span>';
    }
    else if(totalKeys < 50){
        threatLevel.innerHTML =
    '<span style="color:#ffff00">MEDIUM</span>';
    }
    else{
        threatLevel.innerHTML =
    '<span style="color:#ff0000">HIGH</span>';
    }

    const elapsedMinutes =
    (Date.now() - startTime) / 60000;

    if(elapsedMinutes > 0){

        const wordsTyped =
        totalKeys / 5;

        const typingSpeed =
        Math.round(wordsTyped / elapsedMinutes);

        wpm.textContent =
        typingSpeed + " WPM";
    }

    let key = event.key;

    if(key === " "){
        key = "SPACE";
    }

    const timestamp =
    new Date().toLocaleTimeString();

    const logEntry =
    `[${timestamp}] Key Captured: ${key}`;

    evidenceLogs.push(logEntry);

    log.innerHTML += logEntry + "<br>";

    log.scrollTop = log.scrollHeight;

});

// PASSWORD FIELD
passwordField.addEventListener("keydown", function(event){

    const timestamp =
    new Date().toLocaleTimeString();

    let key = event.key;

    if(key === " "){
        key = "SPACE";
    }

    const logEntry =
    `[${timestamp}] PASSWORD FIELD: ${key}`;

    evidenceLogs.push(logEntry);

    log.innerHTML += logEntry + "<br>";

    log.scrollTop = log.scrollHeight;

});

// CLEAR LOGS
clearLogsBtn.addEventListener("click", function(){

    log.innerHTML = "";
    evidenceLogs = [];

});

// RESET COUNTER
resetCounterBtn.addEventListener("click", function(){

    totalKeys = 0;
    startTime = null;

    keyCount.textContent = "0";
    threatLevel.innerHTML = '<span style="color:#00ff88">LOW</span>';
    wpm.textContent = "0";

});

// DOWNLOAD EVIDENCE REPORT
downloadBtn.addEventListener("click", function(){

    const report =
    "=== CYBER SPY LAB EVIDENCE REPORT ===\n\n" +
    evidenceLogs.join("\n");

    const blob =
    new Blob([report], { type: "text/plain" });

    const link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "Evidence_Report.txt";

    link.click();

});