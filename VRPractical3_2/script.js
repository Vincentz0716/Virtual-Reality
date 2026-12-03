window.addEventListener("DOMContentLoaded", function() {
  const scene = document.querySelector("a-scene");
  const rockets = [];
  const ufos = [];
  const cars = [
    new Car("#truck-blue", 0.12),
    new Car("#truck-red", 0.10),
    new Car("#truck-gold", 0.14)
  ];

  for (let i = 0; i < 100; i++) {
    const x = Math.random() * 40 - 20;
    const z = Math.random() * 40 - 20;
    const y = Math.random() * 3.5 - 4;
    rockets.push(new Rocket(scene, x, y, z));
  }

  for (let i = 0; i < 20; i++) {
    const x = Math.random() * 40 - 20;
    const z = Math.random() * 40 - 20;
    const y = Math.random() * 15 + 10;
    ufos.push(new UFO(scene, x, y, z));
  }

  function animate() {
    for (let rocket of rockets) {
      rocket.launch();
    }

    for (let ufo of ufos) {
      ufo.invade();
    }

    for (let car of cars) {
      car.drive();
    }

    requestAnimationFrame(animate);
  }

  animate();
});
