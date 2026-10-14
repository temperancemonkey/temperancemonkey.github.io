// adding a variable outside function runs it only once, inside allows it to be reused or in a loop

const pad = document.getElementById('pad');
let isDrawing = false;

pad.addEventListener('mousedown', function() {

    isDrawing = true;

});

document.addEventListener('mouseup', function() {
    
    isDrawing = false;

});

document.addEventListener('mousemove', function(event) {

    if (!isDrawing) return;

    const x = event.offsetX;
    const y = event.offsetY;

    const dot = document.createElement('div');
    dot.style.width = '6px';
    dot.style.height = '6px';
    dot.style.borderRadius = '50%';
    dot.style.backgroundColor = 'black';
    dot.style.position = 'absolute';

    dot.style.left = `${x - 3}px`;
    dot.style.top = `${y - 3}px`;

    dot.style.pointerEvents = 'none';

    pad.append(dot);


});
