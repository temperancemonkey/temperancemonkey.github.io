// console.log('1: before');

// setTimeout(() => {
//     console.log('2: inside the timeout');
// }, 2000);


// console.log('3: after');


// const result = fetch('');
// console.log(result);




// async function findISS() {
// // if you want to build a function that waits, must add async

//     const response = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
//     const data = await response.json();

//     // logging information

//     console.log(data);
//     console.log(data.latitude);
//     console.log(data.longitude);

// }

// // running the function, don't need a paramenter just need to name the function

// findISS()

const info = document.querySelector('#info');
const latitude = document.querySelector('#latitude');
const longitude = document.querySelector('#longitude');
const country = document.querySelector('#country');

async function findISS() {

    const response = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
    const data = await response.json();

    latitude.textContent = `Latitude ${data.latitude}`;
    longitude.textContent = `Longitude ${data.longitude}`;

    const left = (data.longitude + 180) / 360 * 80;
    info.style.left = `${left}%`;

    const placeResponse = await fetch(`https://api.wheretheiss.at/v1/coordinates/${data.latitude},${data.longitude}`);
    const place = await placeResponse.json();

    if (place.country_code === '??') {
        country.textContent = 'Above the ocean :O'
        document.body.style.backgroundColor = 'lightblue';
    } else {
        country.textContent = `Above ${place.country_code}`;
    }

}

findISS();
setInterval(findISS, 5000);