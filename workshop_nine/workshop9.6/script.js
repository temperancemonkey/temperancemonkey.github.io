document.addEventListener('mousemove', function(event) {

    const hue = (event.clientX / window.innerWidth) * 360;
    const lightness = (event.clientY / window.innerHeight) * 100;

    document.body.style.backgroundColor = `hsl(${hue}, 100%, ${lightness}%)`;

});