const screenWidth = window.innerWidth;
const screenHeight = window.innerHeight;

const engine = Matter.Engine.create();
engine.gravity.y = 0;

const elements = document.querySelectorAll('.box');

const mouse = Matter.Mouse.create(document.body);
const mouseConstraint = Matter.MouseConstraint.create(engine, {mouse: mouse});

const r = elements [0].getBoundingClientRect().width / 2;

const spots = [];
for (let row = 0; row < 5; row++ ) {
    for (let i = 0; i <= row; i++) {
        spots.push({
            x: 800 + row * r * Math.sqrt(3),
            y: 400 + (i - row / 2) * r * 2
        });
    }
}

spots.push({ x: 300, y: 400 });

const items = [...elements].map((el, i) => {

    // const { width, height } = el.getBoundingClientRect();

    // const body = Matter.Bodies.rectangle(
    //     Math.random() * (screenWidth - width) + width / 2,
    //     100,
    //     width,
    //     height,
    //     {
    //         restitution: 0.6,
    //         angle: Math.PI / 4
    //     }
    // );


    const { width, height } = el.getBoundingClientRect();

    const body = Matter.Bodies.circle(spots[i].x, spots[i].y, width / 2, {
        restitution: 0.9
    });

    return { el, body, width, height };  

});

const walls = [
    Matter.Bodies.rectangle(screenWidth / 2, screenHeight + 50, screenWidth, 100,{isStatic: true}),
    Matter.Bodies.rectangle(screenWidth / 2, -50, screenWidth, 100,{isStatic: true}),
    Matter.Bodies.rectangle(-50, screenHeight/2, 100, screenHeight,{isStatic: true}),
    Matter.Bodies.rectangle(screenWidth + 50, screenHeight / 2, 100, screenHeight,{isStatic: true}), 
];


Matter.Composite.add(engine.world, items.map((i) => i.body));
Matter.Composite.add(engine.world, [mouseConstraint, ...walls]);

const runner = Matter.Runner.create();
Matter.Runner.run(runner, engine);

function update() {
    for (const { el, body, width, height } of items) {
        const x = body.position.x - width / 2;
        const y = body.position.y - height / 2;
        el.style.transform = `translate(${x}px, ${y}px) rotate(${body.angle}rad)`;
    }
    requestAnimationFrame(update);
}

update();

const sound = new Audio('sound.mp3');
const balls = new Set(items.map((i) => i.body));

Matter.Events.on(engine, 'collisionStart', function(event) {
    for (const pair of event.pairs) {
        const { bodyA, bodyB } = pair;

        if (!balls.has(bodyA) || !balls.has(bodyB)) continue;

        const speed = Math.hypot(
            bodyA.velocity.x - bodyB.velocity.x,
            bodyA.velocity.y - bodyB.velocity.y
        );
        if (speed < 20) continue;

        sound.cloneNode().play().catch(() => {});
    }
});

// DIFFERENT CODE

// Matter.Events.on(engine, 'collisionStart', function() {
//     sound.currentTime = 0;
//     sound.play().catch(() => {});
// });

// const { Engine, Runner, Bodies, Composite, Mouse, MouseConstraint } = Matter;

// const screenWidth = window.innerWidth;
// const screenHeight = window.innerHeight;


// const engine = Matter.Engine.create();
// engine.gravity.y = 0;

// const ballOptions = { restitution: 0.9, friction: 0, frictionAir: 0.015 };

// const spots = [
//     { x: 800, y: 400 },
//     { x: 844, y: 426},
//     { x: 888, y: 451 },
//     { x: 933, y: 477 }, 
//     { x: 977, y: 298 }, 
//     { x: 977, y: 451 }, 
//     { x: 933, y: 374 }, 
//     { x: 888, y: 400 }, 
//     { x: 844, y: 374 }, 
//     { x: 888, y: 349 }, 
//     { x: 933, y: 323 }, 
//     { x: 977, y: 502 },
//     { x: 977, y: 349 }, 
//     { x: 933, y: 426 }, 
//     { x: 977, y: 400 }, 
//     { x: 300, y: 400 }
// ];


// const items = [...document.querySelectorAll('.box')].map((el, i) => {

//     const { width, height } = el.getBoundingClientRect();
//     const body = Bodies.circle(spots[i].x, spots[i].y, width / 2, ballOptions);
//     return { el, body, width, height };  

//     // const body = Matter.Bodies.rectangle(
//     //     Math.random() * (screenWidth - width) + width / 2,
//     //     100,
//     //     width,
//     //     height,
//     //     {
//     //         restitution: 0.6,
//     //         angle: Math.PI / 4
//     //     }
//     // );


// });

// DIFFERENT CODE



// const item = [...document.querySelectorAll('.box')].map((el, i) => {
//     const { width, height } = el.getBoundingClientRect();
//     const body = Bodies.circle(spots[i].x, spots[i].y, width / 2, ballOptions);
//     return { el, body, width, height };
// });

// const walls = [
//     Matter.Bodies.rectangle(screenWidth / 2, screenHeight + 50, screenWidth, 100,{isStatic: true}),
//     Matter.Bodies.rectangle(screenWidth / 2, -50, screenWidth, 100,{isStatic: true}),
//     Matter.Bodies.rectangle(-50, screenHeight/2, 100, screenHeight,{isStatic: true}),
//     Matter.Bodies.rectangle(screenWidth + 50, screenHeight / 2, 100, screenHeight,{isStatic: true}), 
// ];

// const mouse = Matter.Mouse.create(document.body);
// const mouseConstraint = Matter.MouseConstraint.create(engine, {mouse: mouse});

// Composite.add(engine.world, item.map((item)  => item.body));

// Matter.Composite.add(engine.world, item.map((i) => i.body));
// Matter.Composite.add(engine.world, [mouseConstraint, ...walls]);

// const runner = Matter.Runner.create();
// Matter.Runner.run(runner, engine);

// function update() {
//     for (const { el, body, width, height } of item) {
//         const x = body.position.x - width / 2;
//         const y = body.position.y - height / 2;
//         el.style.transform = `translate(${x}px, ${y}px) rotate(${body.angle}rad)`;
//     }
//     requestAnimationFrame(update);
// }

// update();


// const sound = new Audio('poolballsoundeffect.mp3');

// Matter.Events.on(engine, 'collisionStart', function() {
//     sound.currentTime = 0;
//     sound.play().catch(() => {});
// });



