
function changeColor(box) {
    const randomColor = `rgb(${Math.random() * 255}, ${Math.random() * 255},${Math.random() * 255})`;
    box.style.backgroundColor = randomColor;
}

const clickBox = document.getElementById('clickBox');
clickBox.addEventListener('click', function() {
    changeColor(clickBox);
});


const dbclickBox = document.getElementById('dbclickBox');
dbclickBox.addEventListener('dblclick', function() {
    changeColor(dbclickBox);
});

const mousedownBox = document.getElementById('mousedownBox');
mousedownBox.addEventListener('mousedown', function() {
    changeColor(mousedownBox);
});

const mouseOverBox = document.getElementById('mouseOverBox');
mouseOverBox.addEventListener('mouseover', function() {
    changeColor(mouseOverBox);
});

const mouseMoveBox = document.getElementById('mouseMoveBox');
mouseMoveBox.addEventListener('mousemove', function() {
    changeColor(mouseMoveBox);
});

const keydownBox = document.getElementById('keydownBox');
document.addEventListener('keydown', function() {
    changeColor(keydownBox);
});

const inputBox = document.getElementById('inputBox');
const inputField = document.getElementById('inputField');

inputField.addEventListener('input', function() {
    changeColor(inputBox);
});

const scrollBox = document.getElementById('scrollBox');
window.addEventListener('scroll', function() {
    changeColor(scrollBox);
});


const resizeBox = document.getElementById('resizeBox');
window.addEventListener('resize', function() {
    changeColor(resizeBox);
});

const loadBox = document.getElementById('loadBox');
window.addEventListener('load', function() {
    changeColor(loadBox);
});
