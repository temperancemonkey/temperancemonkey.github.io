const button = document.querySelector('button');

const size = 3;
const letterH = confetti.shapeFromText({ text: 'H', scalar: size, color: '#bada55', fontFamily: 'Arial'});
const letterE = confetti.shapeFromText({ text: 'E', scalar: size, color: '#f02f33', fontFamily: 'Arial'});
const letterY = confetti.shapeFromText({ text: 'Y', scalar: size, color: '#f5f555', fontFamily: 'Arial'});

button.addEventListener('click', function() {

    confetti({

        shapes: [letterH, letterE, letterY],
        scalar: size,
        ticks: 1000,
        spread: 360,
        particleCount: 2000

    });
            
});

// button.addEventListener('click', function() {


//     confetti({

//         // these are called keys, the programmer of the libray defines the words we can use
//         // go to README on github in order to see library of words and what you can change
//         shapes: ['circle', 'square', 'star'],
//         colors: ['#bada55']
//     });

// });