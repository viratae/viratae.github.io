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

const cdAbout = document.querySelector('#cdAbout');
const cdProjects = document.querySelector('#cdProjects');
const cdSkills = document.querySelector('#cdSkills');
const oldCommand = document.querySelector('#oldCommand');
const commandOutput = document.querySelector('#commandOutput');
const terminalCommand = document.querySelector('#terminalCommand');
function setCommand(command) {
  terminalCommand.textContent = command;
}
function clearCommand() {
    terminalCommand.textContent = "";
}
function setOldCommand(command) {
    oldCommand.textContent = command;
    commandOutput.textContent = "";
}
cdAbout.addEventListener('mouseenter', () => {
    setCommand("cd aboutMe")
});
cdAbout.addEventListener('mouseleave', () => {
    clearCommand();
});
cdAbout.addEventListener('click', () => {
    setOldCommand("cd aboutMe");
});

cdProjects.addEventListener('mouseenter', () => {
    setCommand("cd projects")
});
cdProjects.addEventListener('mouseleave', () => {
    clearCommand();
});
cdProjects.addEventListener('click', () => {
    setOldCommand("cd projects");
});

cdSkills.addEventListener('mouseenter', () => {
    setCommand("cd skills")
});
cdSkills.addEventListener('mouseleave', () => {
    clearCommand();
});
cdSkills.addEventListener('click', () => {
    setOldCommand("cd skills");
});