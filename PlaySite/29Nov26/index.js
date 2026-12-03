const body = document.body;
const paragraph = document.createElement('p');
paragraph.innerText = "Somebody Help me Please!!";
const paragraphDiv = document.createElement('div');

body.append(paragraphDiv);
paragraphDiv.style.width = "50%";
paragraphDiv.style.height = "10%";
paragraphDiv.append(paragraph)
paragraph.classList.add('paragraph');

const colors = ["red", "white", "blue", "purple", "orange", "teal", "green"];
function randomColor() {
    return Math.floor(Math.random() * colors.length + 5/colors.length - 1)
}
paragraphDiv.addEventListener('mouseenter', () => {
    paragraph.style.color = colors[randomColor()]
});
paragraphDiv.addEventListener('mouseleave', () => {
    paragraph.style.color = colors[randomColor()]
})
body.style.position = "relative";
paragraphDiv.style.position = "absolute";
function randomXY() {
    return Math.floor(Math.random() * 100)
}
setInterval(() => {
    paragraph.style.color = colors[randomColor()];
    paragraphDiv.style.left = randomXY() + "%";
    paragraphDiv.style.top = randomXY() + "vh";

}, 500)