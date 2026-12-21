
const words = [
    "Software Engineering Student",
    "Web Developer",
    "Future Software Engineer"
];

let index = 0;

const textElement = document.querySelector("#changing-text");

function changeText() {


    textElement.style.opacity = 0;
    textElement.style.transform = "translateY(10px)";

    setTimeout(() => {

        // Passer au texte suivant
        index = (index + 1) % words.length;


        textElement.textContent = words[index];


        textElement.style.opacity = 1;
        textElement.style.transform = "translateY(0)";

    }, 500);
}


textElement.textContent = words[index];


setInterval(changeText, 3000);
