const time = document.querySelector('#time');
const place = document.querySelector('#place');

const image = document.querySelector('#image');

// called before functions in order to be used by multiple different functions
let cameraList;
let camera;

function nextCamera() {

    // assigning something to the variable
    // Math.floor rounds values down giving full numbers not numbers with commas
    // Math.random generates number between 0 and 1
    camera = cameraList[Math.floor(Math.random() * cameraList.length)];

}

// will show what is updated on the page

function updatePage() {
    // preset function getting a bunch of data from data set, spits out time based information
    time.textContent = new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York'});
    place.textContent = camera.name;
    // ? adds information to a url, after the ? you can put anything 
    image.src = `${camera.imageUrl}?nocache=${Math.random()}`;
}

// ansynchronous function, code that finishes later, javascript doesn't wait for it
async function start() {

    const response = await fetch('cameras.json');
    cameraList = await response.json();

    // setInterval, sets loop at certain time interval 
    nextCamera();
    updatePage();
    setInterval(updatePage, 1000);
    setInterval(nextCamera, 5000);

}

start();




