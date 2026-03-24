window.onload = function(){
    console.log("link test");
    let url = "data/vocabularies.json";
    let xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function() {
    if (xhr.readyState === XMLHttpRequest.DONE && xhr.status === 200) {
        JSONParse(xhr.responseText)
    }
    };
    xhr.open("GET", url, true);
    xhr.send();

    document.querySelector("#btnCatOk").addEventListener("click", Disable);

    let btnNewGame = this.document.querySelector("#btnNew");
    btnNewGame.addEventListener("click", GameSetup);
    btnNewGame.disabled = true;

    let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let letter = alphabet.split("");
    console.log(letter);
    for(let i = 0; i < letter.length; i++){
        let letters = document.querySelector("#letters");
        letters.innerHTML += '<button class="letter">'+ letter[i] +"</button>"
    }
    let btnLetters = document.querySelectorAll(".letter");
    for(let i = 0; i < btnLetters.length; i++){
        btnLetters[i].addEventListener("click", letterClick);
        btnLetters[i].disabled = true;
    }
        
}

let word = "";
let VOCABULARIES = [];
let GuessCount = 6
function JSONParse(text){
    VOCABULARIES = JSON.parse(text);
    VOCABULARIES = VOCABULARIES.vocabularies;
    console.log(VOCABULARIES);
}

function Disable(evt){
    evt.target.disabled = true;
    document.querySelector("#fullCboCat").classList.add("hidden");
    document.querySelector("#selCategory").innerHTML = "<p>"+document.querySelector("#cboCat").value+"</p>";
    document.querySelector("#btnNew").disabled = false;
    let btnLetters = document.querySelectorAll(".letter");
    for(let i = 0; i < btnLetters.length; i++){
        btnLetters[i].disabled = false;
    }
}

function letterClick(evt){
    if(GuessCount <= 0)
        alert("You Lost :( Game Over")
    guessCounter = document.querySelector("#guessCount");
    let wordDiv = document.querySelector("#word");
    let letters = wordDiv.querySelectorAll("p");
    wordComplete = true;
        
    let selLetter = evt.target.innerHTML;
    console.log(selLetter, "clicked");
    evt.target.disabled =true;
    let wordPieces = word.split("");

    for (let i = 0; i < wordPieces.length; i++){
        if(wordPieces[i].toLowerCase() === selLetter.toLowerCase()){
            letters[i].innerHTML = selLetter;
        }
    }
    if (!wordPieces.includes(selLetter.toLowerCase())){
        GuessCount--;
        Draw()
        guessCounter.innerHTML = "<p>"+GuessCount.toString()+"</p>";
    }

    for(let i = 0; i < letters.length; i++){
        if(letters[i].innerHTML === ""){
            wordComplete = false;
            break;
        }
    }
    if(wordComplete === true)
        alert("You Won!!! Game Over")
    if(GuessCount <= 0)
        alert("You Lost :( Game Over")
}
function GameSetup(evt){
    Draw();
    let btn = evt.target;
    btn.disabled = true;
    let btnLetters = document.querySelectorAll(".letter");
    for(let i = 0; i < btnLetters.length; i++)
        btnLetters[i].disabled = false;

    let category = document.querySelector("#cboCat").value.toLowerCase();
    console.log(category);
    let selCat;
    for(let i = 0; i < VOCABULARIES.length; i++){
        if(VOCABULARIES[i].categoryName === category){
            selCat = VOCABULARIES[i].words;
            break;
        }
    }
    let words = selCat;
    let randomIndex = Math.floor(Math.random() * selCat.length);
    word = words[randomIndex];
    let wordPieces = word.split("");
    console.log(wordPieces);

    let wordDiv = document.querySelector("#word");
    wordDiv.innerHTML = "";
    for(let i = 0; i < wordPieces.length; i++)
        wordDiv.innerHTML += '<p></p>';

    let guessCounter = document.querySelector("#guessCount");
    guessCounter.innerHTML = "<p>"+GuessCount+"</p>";
}

function Draw(){
    let canvas = document.querySelector("#hangman");
    let context = canvas.getContext("2d");
    switch(GuessCount){
        case 6:
            context.lineWidth = 8; 
            context.beginPath();
            //x y
            context.moveTo(5, 0);
            context.lineTo(5, 225.5);
            context.moveTo(5, 2.5);
            context.lineTo(100, 2.5);
            context.lineTo(100, 25.5);
            context.moveTo(5, 25.5);
            context.lineTo(50, 2.5);
            context.stroke();
            break;

        case 5:
            context.lineWidth = 5;
            context.beginPath();
            context.arc(100, 35, 10, 0, Math.PI*2, true);
            context.closePath();
            context.stroke();
            break;
      
        case 4:
            context.beginPath();
            context.moveTo(100, 45.5);
            context.lineTo(100, 100.5);
            context.stroke();
            break;

        case 3:
            context.beginPath();
            context.moveTo(100, 60.5);
            context.lineTo(70, 70.5);
            context.stroke();
            break;

        case 2:
            context.beginPath();
            context.moveTo(100, 60.5);
            context.lineTo(130, 70.5);
            context.stroke();
            break;

        case 1:
            context.beginPath();
            context.moveTo(100, 100);
            context.lineTo(80, 125);
            context.stroke();
            break;

        case 0:
            context.beginPath();
            context.moveTo(100, 100);
            context.lineTo(125, 125);
            context.stroke();
        break;
    }
}

function ClearHangman(){
    let canvas = document.querySelector("#hangman");
    let context = canvas.getContext("2d");
}