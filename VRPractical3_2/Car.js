class Car {
  constructor(id, speed) {
    this.car = document.querySelector(id);
    this.speed = speed;
    this.driving = false;

    this.car.addEventListener("click", () => {
      if (this.driving == true) {
        this.driving = false;
      } else {
        this.driving = true;
      }
    });
  }

  drive() {
    if (this.driving) {
      const position = this.car.getAttribute("position");
      position.z += this.speed;

      if (position.z > 23) {
        position.z = -23;
      }

      this.car.setAttribute("position", position);
    }
  }
}