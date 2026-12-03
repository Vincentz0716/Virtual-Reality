class StreetLamp {
  constructor(id) {
    this.lamp = document.querySelector(id);
    this.bulb = this.lamp.querySelector("a-box");
    this.isOn = true;

    this.lamp.addEventListener("click", () => {
  if (this.isOn == true) {
  this.isOn = false;
} else {
  this.isOn = true;
}

      if (this.isOn) {
        this.bulb.setAttribute("color", "#e6ca8a");
      } else {
        this.bulb.setAttribute("color", "#48535b");
      }
    });
  }
}

window.addEventListener("DOMContentLoaded", () => {
  new StreetLamp("#lamp-1");
  new StreetLamp("#lamp-2");
  new StreetLamp("#lamp-3");
  new StreetLamp("#lamp-4");
});