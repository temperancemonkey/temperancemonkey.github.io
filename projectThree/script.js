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

let text = [

    'Do we understand how our experiences have been shaped by a digital paradigm, by languages we never see or acknowledge?',
    'Why is it that algorithms do what they do? Why do they enable new kinds of expression, and how does this happen?',
    'Since the languages we code affect the ways we think, at least computationally, we ought to think about the codes we language.',
    'We may say most aptly that the Analytical Engine weaves algebraic patterns just as the Jacquard-loom weaves flowers and leaves.',
    'Words contain values of sentiment which, if analyzed and computed, can be used to indicate literary qualities of a text.',
    'The material context of weaving gave impetus for Lovelace to inscribe memory, thereby stepping beyond calculation into computation.',
    'In this way, Byron operates on the memory of the reader as much as Lovelace does with the memory of the machine.',
    'The Machine is Color Blind',
    'The Portrait of Jacquard - using 24,000 punch cards is basically a digitised image',
    'Sense & Body, General, Technology, Surveillance, Censorship, Data Collection, Data Organization, Computer Language, Large Machinery, Absurd Text, Experimental Type, Ironic Text, Graphic Design, Text in Protest, Steganography, Type Design, Code Language, Non-Traditional, Character, Motif, Logo, General, Geometric, Icon, Miscellaneous',
    'If Humans Are Made Up of Stardust, Then What Are Computers?',
    'I plant my sixty fingers in the hair of notions and brutally shake the drapery, the teeth, the bolts of the joints.',
    'Miracly-provoking mechanomorphic fetishes',
    'Irony is a playful way of accepting something. Mine is the irony of indifference. It is a "meta-irony".',
    'Foster-Bashed Ego in Prosthetic_Gods.pdf'

];



function addText(text) {


    const div = document.createElement('div');
    div.textContent = text;
    document.body.append(div);

    textIndex++;

}

function addRandomText() {

    const randomIndex = Math.floor(Math.random() * text.length);
    addText(text[randomIndex]);

}

document.body.addEventListener('click', addRandomText);



function changeColor() {
    const randomColor = `rgb(${Math.random() * 255}, ${Math.random() * 255},${Math.random() * 255})`;
    document.body.style.color = `${randomColor}`;
}

window.addEventListener('mousemove', function() {

    changeColor(document.body);

});







// const mouseOverBox = document.getElementById('mouseOverBox');
// mouseOverBox.addEventListener('mouseover', function() {
//     changeColor(mouseOverBox);
// });