const nameText = "Susee Karthika";
const taglineText = "Machine Learning | AI | Image Processing | Data Augmentation";

let i = 0;
let j = 0;

function typeName() {
    if (i < nameText.length) {
        document.getElementById("name").innerHTML += nameText.charAt(i);
        i++;
        setTimeout(typeName, 100);
    } else {
        setTimeout(typeTagline, 500);
    }
}

function typeTagline() {
    if (j < taglineText.length) {
        document.getElementById("tagline").innerHTML += taglineText.charAt(j);
        j++;
        setTimeout(typeTagline, 50);
    }
}

window.onload = typeName;
