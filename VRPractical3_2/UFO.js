function rnd(min, max) { return Math.random() * (max - min) + min; }

class UFO {
  constructor(scene, x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.speed = rnd(0.01, 0.04);
    this.obj = document.createElement("a-entity");

    //  Saucer 
    let saucer = document.createElement("a-cylinder");
    saucer.setAttribute("radius", "0.8");
    saucer.setAttribute("height", "0.15");
    saucer.setAttribute("color", "silver");
    this.obj.append(saucer);

    //  Rim 
    let rim = document.createElement("a-cylinder");
    rim.setAttribute("radius", "1");
    rim.setAttribute("height", "0.03");
    rim.setAttribute("color", "#444");
    this.obj.append(rim);

    //  Dome
    let dome = document.createElement("a-sphere");
    dome.setAttribute("position", "0 0.2 0");
    dome.setAttribute("radius", "0.4");
    dome.setAttribute("scale", "1 0.5 1");
    dome.setAttribute("color", "lightblue");
    dome.setAttribute("opacity", "0.7");
    this.obj.append(dome);

    // Alien 
    let alien = document.createElement("a-sphere");
    alien.setAttribute("position", "0 0.2 0");
    alien.setAttribute("radius", "0.12");
    alien.setAttribute("color", "lightgreen");
    this.obj.append(alien);

    let core = document.createElement("a-cylinder");
    core.setAttribute("position", "0 -0.12 0");
    core.setAttribute("radius", "0.3");
    core.setAttribute("height", "0.1");
    core.setAttribute("color", "#9900cc");
    this.obj.append(core);


    this.obj.setAttribute("position", { x: x, y: y, z: z });
    scene.append(this.obj);
  }

  invade() {
    if (this.y > 0.2) {
      this.y -= this.speed;
      this.obj.setAttribute("position", { x: this.x, y: this.y, z: this.z });
    }
  }
}
