import { CardinalDirection, DroneBoat } from "./droneBoat";

export class DroneController extends DroneBoat {
  constructor() {
    super();
  }

  status() {
    console.log(
      `Current drone position: ${this.position.x}, ${this.position.y}, ${this.position.f}`,
    );
    return this.position;
  }

  depart(x: number, y: number, f: CardinalDirection) {
    this.position.x = x;
    this.position.y = y;
    this.position.f = f;
    if (!this.validateStaysWithinTestingArea()) {
      this.resetPosition();
    }
  }

  sail() {
    switch (this.position.f) {
      case CardinalDirection.NORTH:
        this.position.y += 1;
        if (!this.validateStaysWithinTestingArea()) {
          this.position.y -= 1;
        }
        break;
      case CardinalDirection.EAST:
        this.position.x += 1;
        if (!this.validateStaysWithinTestingArea()) {
          this.position.x -= 1;
        }
        break;
      case CardinalDirection.SOUTH:
        this.position.y -= 1;
        if (!this.validateStaysWithinTestingArea()) {
          this.position.y += 1;
        }
        break;
      case CardinalDirection.WEST:
        this.position.x -= 1;
        if (!this.validateStaysWithinTestingArea()) {
          this.position.x += 1;
        }
        break;
    }
  }

  port() {
    this.resetPosition();
  }
}
