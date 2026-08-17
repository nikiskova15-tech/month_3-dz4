

// GMAIL

const gmailInput = document.querySelector('#gmail_input');
const gmailButton = document.querySelector('#gmail_button');
const gmailResult  = document.querySelector('#gmail_result');

const regExp = /^\w{6,10}@gmail\.com$/;

gmailButton.onclick = () => {
    if (regExp.test(gmailInput.value)) {
        gmailResult.innerHTML = 'OK';
        gmailResult.style.color = 'green';
    } else {
        gmailResult.innerHTML = 'Error, please check your answer';
        gmailResult.style.color = 'red';
    }
}

// MOVING BLOCK

const sliderContainer = document.querySelector(".parent_block");
const movingBlock = sliderContainer.querySelector(".child_block");

let positionX = 0;
let positionY = 0;
const speed = 3;
let direction = "right";

const getRotationAngle = (prevX, prevY, newX, newY) => {
    const deltaX = newX - prevX;
    const deltaY = newY - prevY;
    return Math.atan2(deltaY, deltaX) * (180 / Math.PI);
};

const animateBlock = () => {
    const maxX = sliderContainer.clientWidth - movingBlock.offsetWidth;
    const maxY = sliderContainer.clientHeight - movingBlock.offsetHeight;

    const prevX = positionX;
    const prevY = positionY;

    switch (direction) {
        case "right":
            positionX += speed;
            if (positionX >= maxX) {
                positionX = maxX;
                direction = "down";
            }
            break;
        case "down":
            positionY += speed;
            if (positionY >= maxY) {
                positionY = maxY;
                direction = "left";
            }
            break;
        case "left":
            positionX -= speed;
            if (positionX <= 0) {
                positionX = 0;
                direction = "up";
            }
            break;
        case "up":
            positionY -= speed;
            if (positionY <= 0) {
                positionY = 0;
                direction = "right";
            }
            break;
    }

    const angle = getRotationAngle(prevX, prevY, positionX, positionY);

    movingBlock.style.left = `${positionX}px`;
    movingBlock.style.top = `${positionY}px`;
    movingBlock.style.transform = `rotate(${angle}deg)`;

    requestAnimationFrame(animateBlock);
};

animateBlock();

// TIMER

let secondsCont = document.querySelector('#seconds');
const startBtn = document.querySelector('#start');
const stopBtn = document.querySelector('#stop');
const resetBtn = document.querySelector('#reset');

let seconds = 0
let minutes = 0
let hours = 0
let interval = null;

const showTime = () => {
    secondsCont.textContent = String(hours).padStart(2, '0')  + " : " + String(minutes).padStart(2, '0') + " : "  + String(seconds).padStart(2, '0')
}

startBtn.onclick = () => {
    if (!interval) {
         interval = setInterval(() => {
            seconds++

            if  (seconds === 60) {
                minutes++
                seconds = 0
            }
            if (minutes === 60) {
                hours++
                minutes = 0
            }

            showTime()
        }, 1)
    }
}
stopBtn.onclick = () => {
    if (interval) {
        clearInterval(interval);
        interval = null;
    }
}
resetBtn.onclick = () => {
    clearInterval(interval);
    interval = null;
    seconds = 0;
    minutes = 0;
    hours = 0;
    showTime()
}

//CHARACTERS


const cardList = document.querySelector('.characters-list');
const defaultPhoto = '../images/default.png';


const xhr =  new XMLHttpRequest();
xhr.open('GET', '../data/characters.json');
xhr.setRequestHeader('Content-type', 'application/json');
xhr.send();

xhr.onload = () => {
    const data = JSON.parse(xhr.response)

    data.forEach((character) => {
        const card = document.createElement("div");
        card.setAttribute('class', 'character-card');

        card.innerHTML = `
           <div class="character-photo">
               <img src="${character.photo ? character.photo : defaultPhoto}" alt="${character.name}">
           </div>
           <div class="character-content">
               <h3>${character.name}</h3>
               <span>age: ${character.age}</span>
           </div>
           `
        cardList.appendChild(card);
    })
}

// JSON ANY

const xhr2 = new XMLHttpRequest();
xhr2.open('GET', '../data/quotes.json');
xhr2.setRequestHeader('content-type', 'application/json');
xhr2.send();
xhr2.onload = () => {
    const text = JSON.parse(xhr2.response)
    console.log(text)
    text.forEach((t) => {
        console.log(`Великий человек ${t.name} говорил " ${t.quote} "`)
    })
    console.log("auf🐺👆👆")
}