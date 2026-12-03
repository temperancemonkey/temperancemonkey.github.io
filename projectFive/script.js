// const engine = Matter.Engine.create();

// // STEP 3: The renderer draws the engine's world into a <canvas>.
// // Docs: https://brm.io/matter-js/docs/
// const render = Matter.Render.create({
//     element: document.body,          // where to put the canvas
//     engine: engine,                  // which engine to draw
//     options: {
//         width: window.innerWidth,
//         height: window.innerHeight,
//         wireframes: false,           // filled shapes, not outlines
//         background: 'white'
//     }
// });

// // STEP 4: The bodies. x and y are the CENTER of a shape.
// const w = window.innerWidth;
// const h = window.innerHeight;

// // rectangle(x, y, width, height, options)

// const circle1 = Matter.Bodies.circle(500, 500, 50, {
//     angle: 0.5,                      // tilt, in radians
//     restitution: 0.6,                // bounciness, 0 to 1
//     render: { 
//         fillStyle: 'white',
//         strokeStyle: 'black',
//         lineWidth: '100'
//      }
// });

// const circle2 = Matter.Bodies.circle(500, 500, 50, {
//     angle: 0.5,                      // tilt, in radians
//     restitution: 0.6,                // bounciness, 0 to 1
//     render: { 
//         fillStyle: 'white',
//         strokeStyle: 'maroon',
//         lineWidth: '100'
//      }
// });

// const circle3 = Matter.Bodies.circle(500, 500, 50, {
//     angle: 0.5,                      // tilt, in radians
//     restitution: 0.6,                // bounciness, 0 to 1
//     render: { 
//         fillStyle: 'white',
//         strokeStyle: 'green',
//         lineWidth: '100'
//      }
// });

// const circle4 = Matter.Bodies.circle(500, 500, 50, {
//     angle: 0.5,                      // tilt, in radians
//     restitution: 0.6,                // bounciness, 0 to 1
//     render: { 
//         fillStyle: 'white',
//         strokeStyle: 'orange',
//         lineWidth: '100'
//      }
// });

// const circle5 = Matter.Bodies.circle(500, 500, 50, {
//     angle: 0.5,                      // tilt, in radians
//     restitution: 0.6,                // bounciness, 0 to 1
//     render: { 
//         fillStyle: 'white',
//         strokeStyle: 'purple',
//         lineWidth: '100'
//      }
// });

// const circle6 = Matter.Bodies.circle(500, 500, 50, {
//     angle: 0.5,                      // tilt, in radians
//     restitution: 0.6,                // bounciness, 0 to 1
//     render: { 
//         fillStyle: 'white',
//         strokeStyle: 'red',
//         lineWidth: '100'
//      }
// });

// const circle7 = Matter.Bodies.circle(500, 500, 50, {
//     angle: 0.5,                      // tilt, in radians
//     restitution: 0.6,                // bounciness, 0 to 1
//     render: { 
//         fillStyle: 'white',
//         strokeStyle: 'blue',
//         lineWidth: '100'
//      }
// });

// const circle8 = Matter.Bodies.circle(500, 500, 50, {
//     angle: 0.5,                      // tilt, in radians
//     restitution: 0.6,                // bounciness, 0 to 1
//     render: { 
//         fillStyle: 'white',
//         strokeStyle: 'gold',
//         lineWidth: '100'
//      }
// });


// const ground = Matter.Bodies.rectangle(w / 2, h - 30, w, 60, {
//     isStatic: true,                  // never moves
//     render: { fillStyle: 'grey' }
// });

// // STEP 5: Add the bodies to the world and start.
// Matter.Composite.add(engine.world, [circle1, circle2, circle3, circle4, circle5, circle6, circle7, circle8, ground]);
// Matter.Render.run(render);                            // start drawing
// Matter.Runner.run(Matter.Runner.create(), engine);    // start the physics


const screenWidth = window.innerWidth;
const screenHeight = window.innerHeight;

const engine = Matter.Engine.create();

const elements = document.querySelectorAll('.box');



const items = [...elements].map((el) => {

    const { width, height } = el.getBoundingClientRect();

    const body = Matter.Bodies.rectangle(
        Math.random() * (screenWidth - width) + width / 2,
        100,
        width,
        height,
        {
            restitution: 0.6,
            angle: Math.PI / 4
        }
    );

    return { el, body, width, height };  

    // const boxBody = Matter.Bodies.rectangle(screenWidth / 2, 100, 150, 205,{
    //     restitution: 0.6,
    //     angle: Math.PI / 4
    // });

    // return { el, boxBody, width, height };

});


const walls = [
    Matter.Bodies.rectangle(screenWidth / 2, screenHeight + 50, screenWidth, 100,{isStatic: true}),
    Matter.Bodies.rectangle(screenWidth / 2, -50, screenWidth, 100,{isStatic: true}),
    Matter.Bodies.rectangle(-50, screenHeight/2, 100, screenHeight,{isStatic: true}),
    Matter.Bodies.rectangle(screenWidth + 50, screenHeight / 2, 100, screenHeight,{isStatic: true}), 
];

const mouse = Matter.Mouse.create(document.body);
const mouseConstraint = Matter.MouseConstraint.create(engine, {mouse: mouse});

Matter.Composite.add(engine.world, items.map((i) => i.body));
Matter.Composite.add(engine.world, [mouseConstraint, ...walls]);
// Matter.Composite.add(engine.world, [boxBody, mouseConstraint]);
// Matter.Composite.add(engine.world, walls);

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

// function update() {
//     const x = boxBody.position.x - 75;
//     const y = boxBody.position.y - 102.5;
//     box.style.transform = `translate(${x}px, ${y}px) rotate(${boxBody.angle}rad)`;
            
//     // Tells the browser to run update again before the next frame, so it loops forever.
// requestAnimationFrame(update);

// }

// update();
// // setInterval(update, 16);
