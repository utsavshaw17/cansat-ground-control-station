// ==========================================
// CANSAT GROUND CONTROL SOFTWARE
// DASHBOARD ENGINE
// ==========================================


// ---------- ELEMENTS ----------

const clock = document.getElementById("clock");

const liveGpsToggle =
document.getElementById("liveGpsToggle");

const missionTimer = document.getElementById("missionTimer");

const packetCounter = document.getElementById("packetCount");

const commandStatus = document.getElementById("commandStatus");

const startBtn = document.getElementById("startBtn");

const stopBtn = document.getElementById("stopBtn");

const syncBtn = document.getElementById("syncBtn");

const resetBtn = document.getElementById("resetBtn");


// ---------- VARIABLES ----------

let missionRunning = false;

let packet = 0;

let seconds = 0;

let telemetryInterval;


// ---------- LIVE CLOCK ----------

function updateClock(){

    const now = new Date();

    clock.textContent = now.toLocaleTimeString("en-GB");

}

setInterval(updateClock,1000);

updateClock();


// ---------- MISSION TIMER ----------

function updateMissionTimer(){

    if(!missionRunning) return;

    seconds++;

    let min = Math.floor(seconds/60);

    let sec = seconds%60;

    missionTimer.textContent =
        String(min).padStart(2,"0") +
        ":" +
        String(sec).padStart(2,"0");

}


// ---------- PACKETS ----------

function updatePackets(){

    if(!missionRunning) return;

    packet++;

    packetCounter.textContent = packet;

}


// ---------- START ----------

startBtn.addEventListener("click",()=>{

    if(missionRunning) return;

    missionRunning = true;

    commandStatus.textContent = "MISSION RUNNING";

    telemetryInterval = setInterval(()=>{

        updateMissionTimer();

        updatePackets();

        simulateTelemetry();

    },1000);

});


// ---------- STOP ----------

stopBtn.addEventListener("click",()=>{

    missionRunning = false;

    clearInterval(telemetryInterval);

    commandStatus.textContent = "MISSION STOPPED";

});
// ==========================================
// FLIGHT SIMULATOR
// ==========================================

const altitude = document.getElementById("altitude");
const pressure = document.getElementById("pressure");
const temperature = document.getElementById("temperature");
const battery = document.getElementById("battery");
const latitude = document.getElementById("latitude");
const longitude = document.getElementById("longitude");
const roll = document.getElementById("roll");
const pitch = document.getElementById("pitch");
const yaw = document.getElementById("yaw");
const descent = document.getElementById("descent");

const rollDisplay = document.getElementById("rollDisplay");
const pitchDisplay = document.getElementById("pitchDisplay");
const yawDisplay = document.getElementById("yawDisplay");

const errorCode = document.getElementById("errorCode");


// ==========================================
// INITIAL VALUES
// ==========================================

let currentAltitude = 0;
let currentPressure = 1013;
let currentTemperature = 27;
let currentBattery = 100;
let currentLatitude = 28.613900;
let currentLongitude = 77.209000;

let currentRoll = 0;
let currentPitch = 0;
let currentYaw = 0;

let currentDescent = 0;

let missionPhase = "LAUNCH";


// ==========================================
// RANDOM NUMBER
// ==========================================

function random(min,max){

    return Math.random()*(max-min)+min;

}


// ==========================================
// TELEMETRY
// ==========================================

function simulateTelemetry(){

    // ASCENT

    if(missionPhase==="LAUNCH"){

        currentAltitude+=random(15,28);

        currentPressure-=random(0.4,1);

        currentTemperature-=random(0.02,0.08);

        currentDescent=0;

        if(currentAltitude>1000){

            missionPhase="DESCENT";

        }

    }

    // DESCENT

    else{

        currentAltitude-=random(10,22);

        currentPressure+=random(0.5,1);

        currentTemperature+=random(0.02,0.06);

        currentDescent=random(8,10);

        if(currentAltitude<=0){
currentAltitude=0;

currentDescent=0;

missionPhase="LANDED";
        }

    }


    // BATTERY

    currentBattery-=0.015;

    if(currentBattery<0){

        currentBattery=0;

    }


    // GPS

   if(!liveGpsToggle.checked){

    currentLatitude+=random(-0.00005,0.00005);

    currentLongitude+=random(-0.00005,0.00005);

}


    // ORIENTATION

    currentRoll=random(-180,180);

    currentPitch=random(-90,90);

    currentYaw=random(0,360);


    // DISPLAY

    altitude.textContent=currentAltitude.toFixed(1)+" m";

    pressure.textContent=currentPressure.toFixed(1)+" hPa";

    temperature.textContent=currentTemperature.toFixed(1)+" °C";

    battery.textContent=currentBattery.toFixed(1)+" %";

    latitude.textContent=currentLatitude.toFixed(6);

    longitude.textContent=currentLongitude.toFixed(6);

    roll.textContent=currentRoll.toFixed(1)+"°";

    pitch.textContent=currentPitch.toFixed(1)+"°";

    yaw.textContent=currentYaw.toFixed(1)+"°";

    descent.textContent=currentDescent.toFixed(2)+" m/s";

    rollDisplay.textContent=currentRoll.toFixed(1)+"°";

    pitchDisplay.textContent=currentPitch.toFixed(1)+"°";

    yawDisplay.textContent=currentYaw.toFixed(1)+"°";

  document.getElementById("compass").style.transform =
`rotate(${currentYaw}deg)`;

document.getElementById("missionPhaseDisplay").textContent = missionPhase;
  
    updateErrorCode();

}
// ==========================================
// ERROR CODE SYSTEM
// ==========================================

let payloadSeparated = false;
let emergencyParachute = false;

function updateErrorCode(){

    let d1 = (currentDescent >= 8 && currentDescent <= 10) ? 0 : 1;

    let d2 = 0; // GPS Available

    let d3 = payloadSeparated ? 0 : 1;

    let d4 = emergencyParachute ? 1 : 0;

    errorCode.textContent = `${d1}${d2}${d3}${d4}`;

}


// ==========================================
// MISSION CONTROL
// ==========================================

document
.getElementById("separationBtn")
.addEventListener("click",()=>{

    payloadSeparated = true;

    commandStatus.textContent =
    "PAYLOAD SEPARATED";

    updateErrorCode();

});


document
.getElementById("parachuteBtn")
.addEventListener("click",()=>{

    emergencyParachute = true;

    commandStatus.textContent =
    "PARACHUTE DEPLOYED";

    updateErrorCode();

});


document
.getElementById("redundantBtn")
.addEventListener("click",()=>{

    commandStatus.textContent =
    "REDUNDANT SYSTEM ACTIVATED";

});


// ==========================================
// LANDING
// ==========================================

setInterval(()=>{

    if(
        missionRunning &&
        missionPhase==="LANDED"
    ){

        commandStatus.textContent =
        "MISSION COMPLETED";

        missionRunning=false;

        clearInterval(telemetryInterval);

    }

},1000);
// ==========================================
// CHART.JS
// ==========================================

const chartOptions = {
    responsive: true,
    animation: false,
    plugins: {
        legend: {
            display: false
        }
    },
    scales: {
        x: {
            display: false
        },
        y: {
            ticks: {
                color: "white"
            },
            grid: {
                color: "#22324C"
            }
        }
    }
};

function createChart(id, label, color) {

    return new Chart(
        document.getElementById(id),
        {
            type: "line",

            data: {

                labels: [],

                datasets: [{

                    label: label,

                    data: [],

                    borderColor: color,

                    borderWidth: 2,

                    tension: 0.3,

                    fill: false

                }]
            },

            options: chartOptions
        }
    );

}

const altitudeGraph =
createChart(
"altitudeChart",
"Altitude",
"#00C8FF"
);

const pressureGraph =
createChart(
"pressureChart",
"Pressure",
"#FFC107"
);

const temperatureGraph =
createChart(
"temperatureChart",
"Temperature",
"#FF4D4D"
);

const batteryGraph =
createChart(
"batteryChart",
"Battery",
"#00FF88"
);

function updateGraph(chart,value){

    chart.data.labels.push("");

    chart.data.datasets[0].data.push(value);

    if(chart.data.labels.length>20){

        chart.data.labels.shift();

        chart.data.datasets[0].data.shift();

    }

    chart.update();

}

setInterval(()=>{

    if(!missionRunning) return;

    updateGraph(
        altitudeGraph,
        currentAltitude
    );

    updateGraph(
        pressureGraph,
        currentPressure
    );

    updateGraph(
        temperatureGraph,
        currentTemperature
    );

    updateGraph(
        batteryGraph,
        currentBattery
    );

},1000);
// ==========================================
// RESET BUTTON
// ==========================================

resetBtn.addEventListener("click",()=>{

    missionRunning=false;

    clearInterval(telemetryInterval);

    packet=0;
    seconds=0;

    missionPhase="LAUNCH";

    currentAltitude=0;
    currentPressure=1013;
    currentTemperature=27;
    currentBattery=100;
    currentLatitude=28.613900;
    currentLongitude=77.209000;

    currentRoll=0;
    currentPitch=0;
    currentYaw=0;
    currentDescent=0;

    payloadSeparated=false;
    emergencyParachute=false;

    missionTimer.textContent="00:00";
    packetCounter.textContent="0";

    altitude.textContent="0 m";
    pressure.textContent="1013 hPa";
    temperature.textContent="27 °C";
    battery.textContent="100 %";

    latitude.textContent="28.613900";
    longitude.textContent="77.209000";

    roll.textContent="0°";
    pitch.textContent="0°";
    yaw.textContent="0°";

    descent.textContent="0 m/s";

    rollDisplay.textContent="0°";
    pitchDisplay.textContent="0°";
    yawDisplay.textContent="0°";

    commandStatus.textContent="READY";

    errorCode.textContent="0000";

    altitudeGraph.data.labels=[];
    altitudeGraph.data.datasets[0].data=[];

    pressureGraph.data.labels=[];
    pressureGraph.data.datasets[0].data=[];

    temperatureGraph.data.labels=[];
    temperatureGraph.data.datasets[0].data=[];

    batteryGraph.data.labels=[];
    batteryGraph.data.datasets[0].data=[];

    altitudeGraph.update();
    pressureGraph.update();
    temperatureGraph.update();
    batteryGraph.update();

});
// ==========================================
// EXPORT CSV
// ==========================================

document.getElementById("csvBtn").addEventListener("click", () => {

    const csvData = [
        ["Parameter", "Value"],
        ["Mission Time", missionTimer.textContent],
        ["Packets", packetCounter.textContent],
        ["Altitude", altitude.textContent],
        ["Pressure", pressure.textContent],
        ["Temperature", temperature.textContent],
        ["Battery", battery.textContent],
        ["Latitude", latitude.textContent],
        ["Longitude", longitude.textContent],
        ["Roll", roll.textContent],
        ["Pitch", pitch.textContent],
        ["Yaw", yaw.textContent],
        ["Descent Rate", descent.textContent],
        ["Command Status", commandStatus.textContent],
        ["Error Code", errorCode.textContent]
    ];

    let csvContent = csvData
        .map(row => row.join(","))
        .join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "CanSat_Telemetry.csv";

    document.body.appendChild(a);

    a.click();

    document.body.removeChild(a);

    URL.revokeObjectURL(url);

});
// ==========================================
// EXPORT GRAPH
// ==========================================

document.getElementById("graphBtn").addEventListener("click", () => {

    const link = document.createElement("a");

    link.download = "Altitude_Graph.png";

    link.href = altitudeGraph.toBase64Image();

    link.click();

});
// ==========================================
// LEAFLET GPS MAP
// ==========================================

const map = L.map('mapContainer').setView([currentLatitude, currentLongitude], 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const marker = L.marker([currentLatitude, currentLongitude]).addTo(map);
let flightPath = L.polyline(
    [[currentLatitude, currentLongitude]],
    {
        color: "#00C8FF",
        weight: 4
    }
).addTo(map);
function updateMap(){

    const position = [
        currentLatitude,
        currentLongitude
    ];

    marker.setLatLng(position);

    flightPath.addLatLng(position);

    map.setView(position);

}

// Update map every second
setInterval(() => {

    updateMap();

}, 1000);
// ==========================================
// CAMERA
// ==========================================

const camera =
document.getElementById("camera");

const cameraBtn =
document.getElementById("cameraBtn");

const cameraStatus =
document.getElementById("cameraStatus");

let stream = null;

cameraBtn.addEventListener("click", async ()=>{

    if(stream){

        stream.getTracks().forEach(track=>track.stop());

        stream=null;

        camera.style.display="none";

        cameraStatus.textContent="Camera Offline";

        cameraBtn.textContent="Start Camera";

        return;

    }

    try{

        stream =
        await navigator.mediaDevices.getUserMedia({

            video:true

        });

        camera.srcObject=stream;

        camera.style.display="block";

        cameraStatus.textContent="Camera Online";

        cameraBtn.textContent="Stop Camera";

    }

    catch(err){

        cameraStatus.textContent=
        "Camera Permission Denied";

    }

});
// ==========================================
// SYNC PC TIME
// ==========================================

syncBtn.addEventListener("click", () => {

    const now = new Date();

    missionTimer.textContent =
        now.getHours().toString().padStart(2,"0") +
        ":" +
        now.getMinutes().toString().padStart(2,"0");

    commandStatus.textContent = "PC TIME SYNCED";

});
// ==========================================
// LIVE GPS
// ==========================================

if(navigator.geolocation){

    navigator.geolocation.watchPosition(

        function(position){

            if(liveGpsToggle.checked){

                currentLatitude =
                position.coords.latitude;

                currentLongitude =
                position.coords.longitude;

                latitude.textContent =
                currentLatitude.toFixed(6);

                longitude.textContent =
                currentLongitude.toFixed(6);

                updateMap();

            }

        },

        function(error){

            console.log(error);

        },

        {

            enableHighAccuracy:true,

            maximumAge:1000,

            timeout:5000

        }

    );

}