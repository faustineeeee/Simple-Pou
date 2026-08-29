let hunger = 0, cleanliness = 0, happiness = 0
let faceTimeout;
let hungerB = document.getElementById("hunger-bar");
let happiB = document.getElementById("happiness-bar");
let cleanB = document.getElementById("cleanness");

function setFace(face){
    clearTimeout(faceTimeout);
    document.getElementById('face').textContent = face;
    faceTimeout = setTimeout(() => document.getElementById('face').textContent = ':)',2000);
}

function updateBars() {
    hungerB.style.width = hunger + "%";
    happiB.style.width = happiness + "%";
    cleanB.style.width = cleanliness + "%";

    if (hunger === 100 && cleanliness === 100 && happiness === 100) {
        setFace(':)');
    }
}

function interactWithPou(action){
    if (action === 'food'){
        hunger = Math.min(hunger + 10, 100);
    } else if(action === 'clean'){
        cleanliness = Math.min(cleanliness + 10, 100)
        // setFace(':(');
    } else if (action === 'snack'){
        happiness = Math.min(happiness + 10, 100);
        // setFace(';(')
    }
    updateBars();
}