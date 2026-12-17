console.log("main.js loaded")

const topDiv = document.getElementById("top-div")
const leftDiv = document.getElementById("left-div")
const rightDiv = document.getElementById("right-div")

const gameImage = document.getElementById("gameImage")
const cropHolder = document.getElementById("cropshit")

const answerBox = document.getElementById("answer-field")

const resultBox = document.getElementById("result")

var targetCharacter = ""

var characterList = [
    "yang", "ruby", "weiss", "blake",
    "phyrra", "ren", "nora", "jaune"
    
]
var asdcharacterList = [ //just holding it for now so i don't have to retype it later. shit breaks if you have an empty character lol.
    "yang", "ruby", "weiss", "blake",
    "phyrra", "ren", "nora", "jaune"
]

var characterObject = {}

function makeImage() {
    selectImage()
    cropduster()
}

function checkImage(imageSrc, good, bad) {
    return new Promise((resolve, reject) => {
        var img = new Image();
        img.onload = () => {
            resolve(true);
        };
        img.onerror = () => {
            reject(false);
        };
        img.src = imageSrc;
    })
}

async function FUCKASSObjectBuilder() {
    console.log("building base")
    for (const character of characterList) {
        characterObject[character] = 0
        let i = 1
        let loop = true
        while (loop) {
            try {
                await checkImage(`assets/characters/${character}${i}.webp`)
                characterObject[character]++
                i++
                if (i > 5) { //failsafe
                    loop = false
                }
            } catch {
                loop = false
            }
        }
    };
    console.log(characterObject)
    selectImage()
    cropduster()
}
FUCKASSObjectBuilder()

var lastChar = ""
function selectImage() {
    console.log("Previous:",lastChar)
    let char = characterList[Math.floor(Math.random() * characterList.length)]
    if(char == lastChar){
        char = characterList[Math.floor(Math.random() * characterList.length)]
        if(char == lastChar){ //lol. Lmao even
        char = characterList[Math.floor(Math.random() * characterList.length)]
    }
    }
    let num = Math.floor(Math.random()*characterObject[char])+1
    console.log(char, num)
    gameImage.src = `assets/characters/${char}${num}.webp`
    lastChar = char
    console.log("Current: ",char,num)
}

function resizeImage(w, h, w2, h2) { //just making it seperate in case I want to fuck with it elsewhere
    console.log("resizing")
    cropHolder.style.width = w + "px"
    cropHolder.style.height = h + "px"

    gameImage.width = w2
    gameImage.height = "auto"

    console.log(gameImage.width,gameImage.height)
}

function changePosition(x, y) {
    gameImage.style.left = x + "px"
    gameImage.style.top = y + "px"
}

function cropduster() { //crops image, in theory
    console.log("starting crop")
    let newW = 300
    let newH = 350
    let x = gameImage.width*1.5// * (Math.random()+1)
    let y = gameImage.height*1.5// * (Math.random()+1)

    resizeImage(newW, newH, x, y)
    let newX = Math.floor(Math.random() * x)
    if (newX + newW > x) {
        newX = x - newW
    }
    let newY = Math.floor(Math.random() * y)
    if (newY + newH > y) {
        newY = y - newH
    }

    changePosition(-newX, -newY)

}

function reset(){
    //reset
        gameImage.width /= 1.5 //lol
        gameImage.height /= 1.5

        resultBox.innerText = ""
        acceptAnswers = true

        answerBox.value = ""
        cropHolder.style.border = "4px solid white"

        selectImage()
        cropduster()
}

var acceptAnswers = true

document.addEventListener("keydown",(e)=>{
    if(e.key == "Enter"){
        if(acceptAnswers){
        acceptAnswers = false
        //check if right
        if(answerBox.value == lastChar){
            console.log("yes")
            resultBox.innerText = "Congratulations."
            cropHolder.style.border = "4px solid green"
        }else{
            console.log("haha no fuck you")
            resultBox.innerText = "No it was " + lastChar
            cropHolder.style.border = "4px solid red"
        }
        //logic to show extra shit if you're wrong
    }else{
        reset()
    }
    }
})