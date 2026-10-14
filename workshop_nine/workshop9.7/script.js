function addBox(event) {

    //client = viewport

    const mouseX = event.clientX;
    const mouseY = event.clientY;

    const randomColor = `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`;

    const box = document.createElement('div');
    box.style.width = '100px';
    box.style.height = '100px';
    box.style.borderRadius = '50%';
    box.style.backgroundColor = randomColor;
    box.style.position = 'absolute';
    box.style.left = `${mouseX - 50}px`;
    box.style.top = `${mouseY - 50}px`;

    document.body.append(box);

}

document.addEventListener('mousemove', addBox);