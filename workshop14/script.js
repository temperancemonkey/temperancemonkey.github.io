const engine = Matter.Engine.create();

// responsible for the math that drives the engine
const render = Matter.render.create({

    element: document.body,
    engine: engine, 
    option: {
        width: window.innerWidth,
        height: window.innerHeight,
        wireframes: false,
        background: 'white'
    }

});


const w = window.innerWidth;
const h = window.innerHeight;

const box = Matter.Bodies.rectangle(w / 2, 0, 80, 80, {

    angle: 0.5, 
    restitution: 1, 
    render: {fillStyle: 'blue'}

});

const ground = Matter.Bodies.rectangle(w/2, h-30, w, 60, {

    isStatic: true,
    render: { fillStyle: 'black'}

});

Matter.Composite.add(engine.world, [box, ground]);

Matter.Render.run(render);
Matter.Runner.run(Matter.Runner.create(), engine);



