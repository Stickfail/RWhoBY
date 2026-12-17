console.log("main.js loaded")

const topDiv = document.getElementById("top-div")
const leftDiv = document.getElementById("left-div")
const rightDiv = document.getElementById("right-div")

const gameImage = document.getElementById("gameImage")

var targetCharacter = ""

var characterList = [
    "yang", "weiss"
]
var asdcharacterList = [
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
}
FUCKASSObjectBuilder()

function selectImage() {
    let char = characterList[Math.floor(Math.random()*characterList.length)]
    let num = characterObject[char]
    console.log(char,num)
    gameImage.src=`assets/characters/${char}${num}.webp`
}

function cropduster() {

}