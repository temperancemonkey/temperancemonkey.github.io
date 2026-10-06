// CHANGE IMAGE 

const images = [
    '/items/001.png',
    '/items/002.png',
    '/items/003.png',
    '/items/004.png',
    '/items/005.png',
    '/items/006.png',
    '/items/007.png',
    '/items/008.png',
    '/items/009.png',
    '/items/010.png',
    '/items/011.png',
    '/items/012.png',
    '/items/013.png',
    '/items/014.png'
];

// PREPENDING IMAGE TO HTML


const image = document.createElement('img');
document.body.prepend(image);


// RANDOM IMAGE ON RESIZE

function changeImg(box) {

    const randomIndex = Math.floor(Math.random() * images.length);
    image.src = images[randomIndex];

}

const imgBox = document.getElementById('imgBox');
window.addEventListener('resize', function() {

    changeImg(imgBox);

});


// CHANGE COLOR BACKGROUND

function changeColor() {
    const randomColor = `rgb(${Math.random() * 255}, ${Math.random() * 255},${Math.random() * 255})`;
    document.body.style.backgroundColor = randomColor;
}


window.addEventListener('resize', function() {
    changeColor(document);
});