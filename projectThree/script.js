// let letters = ['M', 'A', 'N', 'S', 'L', 'A', 'U', 'G', 'H', 'T', 'E', 'R'];

// let letterIndex = 0;

// function addLetter() {

//     if (letterIndex >= letters.length) return;

//     const letter = document.createElement('span');
//     letter.textContent = letters[letterIndex];
//     document.body.append(letter);


//     letterIndex++;

// }



// const text = document.getElementById('text');

// document.addEventListener('mouseover', function(event) {

//     const rect = text.getBoundingClientRect();
//     const textX = rect.left + rect.width / 2;
//     const textY = rect.top + rect.height / 2;

//         const distance =  Math.hypot(event.clientX - textX, event.clientY - textY);

//     if (distance < 100) {
//         text.style.left = `${Math.random() * (window.innerWidth - rect.width)}px`;
//         text.style.top = `${Math.random() * (window.innerHeight - rect.height)}px`;
//     }

// });

// let textIndex = 0;

// function addText(event) {

//     const mouseX = event.clientX;
//     const mouseY = event.clientY;

//     const text = document.createElement('div');
//     text.textContent = (text[textIndex]);
//     text.style.left = `${mouseX - 50}px`;
//     text.style.top = `${mouseY - 50}px`;

//     document.body.append(text);

// }

// document.addEventListener('mousemove', addText);

// let text = [

//     'Do we understand how our experiences have been shaped by a digital paradigm, by languages we never see or acknowledge?',
//     'Why is it that algorithms do what they do? Why do they enable new kinds of expression, and how does this happen?',
//     'Since the languages we code affect the ways we think, at least computationally, we ought to think about the codes we language.',
//     'We may say most aptly that the Analytical Engine weaves algebraic patterns just as the Jacquard-loom weaves flowers and leaves.',
//     'Words contain values of sentiment which, if analyzed and computed, can be used to indicate literary qualities of a text.',
//     'In this way, Byron operates on the memory of the reader as much as Lovelace does with the memory of the machine.',
//     'The Machine is Color Blind',
//     'The Portrait of Jacquard - using 24,000 punch cards is basically a digitised image',
//     'If Humans Are Made Up of Stardust, Then What Are Computers?',
//     'I plant my sixty fingers in the hair of notions and brutally shake the drapery, the teeth, the bolts of the joints.',
//     'Miracly-provoking mechanomorphic fetishes',
//     'Irony is a playful way of accepting something. Mine is the irony of indifference. It is a "meta-irony".'

// ];



// let textIndex = 0;


// function addText(text) {


//     const div = document.createElement('div');
//     div.textContent = text;
//     document.body.append(div);

// }

// function addRandomText() {

//     if (text.length === 0) return;

//     const randomIndex = Math.floor(Math.random() * text.length);
//     addText(text[randomIndex]);
//     text.splice(randomIndex, 1);
// }


// addRandomText();

// document.body.addEventListener('click', addRandomText);





// function rotateText() {

//     document.querySelectorAll('div').forEach(div => {

//         div.style.transform = `rotate(${Math.random() * 260}deg)`;

//     });

// }
// window.addEventListener('resize', rotateText);


// function addBox() {

//     const boxOne = document.createElement('div');
//     const boxTwo = document.createElement('div');
//     const boxThree = document.createElement('div');
//     const boxFour = document.createElement('div');  

//     boxOne.style.position = 'absolute';
//     boxOne.style.display = 'flex';
//     boxOne.style.justifyContent = 'center';
//     boxOne.style.alignItems = 'center';
//     boxOne.style.textAlign = 'center';
//     boxOne.style.margin = '50px';
//     boxOne.style.padding = '50px';
//     boxOne.style.width = '400px';
//     boxOne.style.height = '400px';
//     boxOne.style.border = '2px blue solid';
//     boxOne.style.color = 'blue';
//     boxOne.textContent = 'The Machine is Colorblind';

//     boxTwo.style.position = 'absolute';
//     boxTwo.style.display = 'flex';
//     boxTwo.style.justifyContent = 'center';
//     boxTwo.style.alignItems = 'center';
//     boxTwo.style.textAlign = 'center';
//     boxTwo.style.margin = '50px';
//     boxTwo.style.padding = '50px';
//     boxTwo.style.width = '400px';
//     boxTwo.style.height = '400px';
//     boxTwo.style.border = '2px red solid';
//     boxTwo.style.color = 'red';
//     boxTwo.textContent = 'Do we understand how our experiences have been shaped by a digital paradigm, by languages we never see or acknowledge?';

//     boxThree.style.position = 'absolute';
//     boxThree.style.display = 'flex';
//     boxThree.style.justifyContent = 'center';
//     boxThree.style.alignItems = 'center';
//     boxThree.style.textAlign = 'center';
//     boxThree.style.margin = '50px';
//     boxThree.style.padding = '50px';
//     boxThree.style.width = '400px';
//     boxThree.style.height = '400px';
//     boxThree.style.border = '2px pink solid';
//     boxThree.style.color = 'pink';
//     boxThree.textContent = 'If Humans Are Made Up of Stardust, Then What Are Computers?';

//     boxFour.style.position = 'absolute';
//     boxFour.style.display = 'flex';
//     boxFour.style.justifyContent = 'center';
//     boxFour.style.alignItems = 'center';
//     boxFour.style.textAlign = 'center';
//     boxFour.style.margin = '50px';
//     boxFour.style.padding = '50px';
//     boxFour.style.width = '400px';
//     boxFour.style.height = '400px';
//     boxFour.style.border = '2px green solid';
//     boxFour.style.color = 'green';
//     boxFour.textContent = 'Technical creativity might after all not be so different from artistic creativity';

//     document.body.append(boxOne, boxTwo, boxThree, boxFour);

// }

// addBox();

// document.addEventListener('DOMContentLoaded', () => {

//     const box = document.querySelectorAll('div');

//     box.forEach(box => {

//         const randomRotation = Math.random() * 360;
//         box.style.transform = `rotate(${randomRotation}deg)`;

//     });

// });





// function addStar(event) {
//     const mouseX = event.pageX;
//     const mouseY = event.pageY;

//     const randomColor = `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`;
//     const randomRotation = Math.random() * 360;

//     const star = document.createElement('div');
//     star.textContent = '★';
//     star.style.fontSize = '25px';
//     star.style.lineHeight = '1';
//     star.style.color = randomColor;
//     star.style.position = 'absolute';
//     star.style.left = `${mouseX}px`; // pageX and pageY include the scroll, so the stars stay in place when the page scrolls. clientX and clientY would put them in the wrong spot.
//     star.style.top = `${mouseY}px`;
//     star.style.transform = `translate(-50%, -50%) rotate(${randomRotation}deg)`; // translate moves the star back by half its size so it's centered on the cursor, rotate spins it.
//     star.style.pointerEvents = 'none'; // lets clicks go through the star to the links underneath.
//     star.style.userSelect = 'none'; // stops the star from being selected (the blue box) when you click fast.
//     star.style.webkitUserSelect = 'none'; // the same for Safari.

//     document.body.append(star);

// }

// document.addEventListener('click', addStar);

let stamps = ['/stamps/001.png', '/stamps/002.png', '/stamps/003.png'];

function addStamp(event) {

    const mouseX = event.pageX;
    const mouseY = event.pageY;
    const randomRotation = Math.random() * 360;
    const stampIndex = Math.floor(Math.random() * stamps.length);

    const stamp = document.createElement('img');
    // stamp.src = stampIndex;

    stamp.src = stamps[stampIndex];
    stamp.style.width = '250px';
    stamp.style.height = 'auto';
    stamp.style.position = 'absolute';
    stamp.style.left = `${mouseX}px`; 
    stamp.style.top = `${mouseY}px`;
    stamp.style.transform = `translate(-50%, -50%) rotate(${randomRotation}deg)`; 
    stamp.style.pointerEvents = 'none'; 
    stamp.style.userSelect = 'none';


    document.body.append(stamp);

}

document.addEventListener('click', addStamp);



// function addRandomText() {

//     if (text.length === 0) return;

//     const randomIndex = Math.floor(Math.random() * text.length);
//     addText(text[randomIndex]);
//     text.splice(randomIndex, 1);
// }


// addRandomText();

// document.body.addEventListener('click', addRandomText);








