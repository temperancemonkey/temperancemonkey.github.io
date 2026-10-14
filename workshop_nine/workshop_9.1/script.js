const textBox = document.getElementById('textBox');

textBox.addEventListener('click', function(event) {

    console.log('clientX', event.clientX);
    console.log('pageX', event.pageX);
    console.log('screenX', event.screenX);
    console.log('offsetX', event.offsetX);

});








