


const $padList = document.querySelectorAll(".pad");

console.log($padList);

function declencherSong(event) {    
    const clickedElement = event.currentTarget;
const soundType = clickedElement.getAttribute("data-son");

console.log(soundType)


    const soundName = "son" + "-" + soundType;

    console.log(soundName); 

    const audioElement = document.getElementById(soundName)

    audioElement.play();
}

$padList.forEach((pad) => {
    pad.addEventListener("click", declencherSong);
});