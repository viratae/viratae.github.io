const text = "Hi, I'm Emily";
const typedText = document.querySelector("#typed-text");

let index = 0;

function type() {
    if (index < text.length) {
        typedText.textContent += text[index];
        index++;

        setTimeout(type, 150);
    }
}
setTimeout(() => {
    type();
}, 0)