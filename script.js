
// ROTATE MECHANISM


// const spin = document.getElementById('myButton');
// const myContainer = document.querySelector('.container');

// let currentRotation = 0;

// spin.addEventListener('click', () => {
//     currentRotation += 90;

//     myContainer.style.rotate = `${currentRotation}deg`;
// });


// const myContainer = document.querySelector('.container');

// let currentRotation = 0;

// function rotate() {

//     currentRotation += 90;
//     myContainer.style.rotate = `${currentRotation}deg`;

// };


const toggle = document.querySelector('.header');

toggle.addEventListener('click', toggleBackground);

function toggleBackground() {

    const body = document.body;
    document.body.classList.toggle('dark');

}


// document.addEventListener('DOMContentLoaded', () => {

//     const myContainer = document.querySelector('.container');
//     const randomRotation = Math.random() * 360;
    
//     myContainer.style.transform = `rotate(${randomRotation}deg)`;

// });



// query selector allows you to select specific html element, must write '.eye' not just 'eye'

document.addEventListener('mousemove', (event) => {

    const box = document.querySelector('.container');

        const rect = box.getBoundingClientRect();
        const boxX = rect.left + rect.width / 2;
        const boxY = rect.top + rect.height / 2;

        const distance = Math.hypot(event.clientX - boxX, event.clientY - boxY);

        if (distance < rect.width / 2) return;

        const angle = Math.atan2(event.clientY - boxY, event.clientX - boxX);
        const degrees = angle * (180 / Math.PI);


        box.style.transform = `rotate(${degrees}deg)`;


});











