const firstElementSchemes = [
    { bg: "#1d4ed8", color: "#ffffff" },
    { bg: "#fef08a", color: "#1f2937" },
    { bg: "", color: "" }
];

const secondElementSchemes = [
    { bg: "#0f766e", color: "#ffffff" },
    { bg: "#fecdd3", color: "#1f2937" },
    { bg: "", color: "" }
];

let firstStep = 0;
let secondStep = 0;

document.getElementById("education-info").addEventListener("click", function () {
    const element = document.getElementById("education-info");
    const scheme = firstElementSchemes[firstStep % firstElementSchemes.length];
    element.style.backgroundColor = scheme.bg;
    element.style.color = scheme.color;
    firstStep++;
});

document.querySelector(".hobbies-title").addEventListener("click", function () {
    const element = document.querySelector(".hobbies-title");
    const scheme = secondElementSchemes[secondStep % secondElementSchemes.length];
    element.style.backgroundColor = scheme.bg;
    element.style.color = scheme.color;
    secondStep++;
});

const IMG_SRC = "../img/vienna.jpg";
const SIZE_STEP = 50;
const MIN_WIDTH = 100;

function getLastImage() {
    const images = document.images;
    return images.length ? images[images.length - 1] : null;
}

document.getElementById("btn-add").addEventListener("click", function () {
    const img = document.createElement("img");
    img.src = IMG_SRC;
    img.alt = "Панорама Відня";
    img.width = 600;
    document.getElementById("gallery").appendChild(img);
});

document.getElementById("btn-grow").addEventListener("click", function () {
    const img = getLastImage();
    if (img) {
        img.width = img.width + SIZE_STEP;
    }
});

document.getElementById("btn-shrink").addEventListener("click", function () {
    const img = getLastImage();
    if (img) {
        img.width = Math.max(MIN_WIDTH, img.width - SIZE_STEP);
    }
});

document.getElementById("btn-delete").addEventListener("click", function () {
    const img = getLastImage();
    if (img) {
        img.remove();
    }
});