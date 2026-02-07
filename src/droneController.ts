import { CardinalDirection, DroneBoat } from "./droneBoat";

export class DroneController extends DroneBoat {
  constructor() {
    super();
  }

  status() {
    if (!this.validateFirstCommand()) {
      return;
    }
    console.log(
      `Current drone position: ${this.position.x}, ${this.position.y * -1}, ${this.position.f}`,
    );
    return this.position;
  }

  depart(x: number, y: number, f: CardinalDirection) {
    this.position.x = x;
    this.position.y = y * -1; // Invert y axis internalley
    this.position.f = f;
    if (!this.validateStaysWithinTestingArea()) {
      this.resetPosition();
    }
  }

  sail() {
    if (!this.validateFirstCommand()) {
      return;
    }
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
    if (!this.validateFirstCommand()) {
      return;
    }
    switch (this.position.f) {
      case CardinalDirection.NORTH:
        this.position.f = CardinalDirection.WEST;
        break;
      case CardinalDirection.WEST:
        this.position.f = CardinalDirection.SOUTH;
        break;
      case CardinalDirection.SOUTH:
        this.position.f = CardinalDirection.EAST;
        break;
      case CardinalDirection.EAST:
        this.position.f = CardinalDirection.NORTH;
        break;
    }
  }

  starboard() {
    if (!this.validateFirstCommand()) {
      return;
    }
    switch (this.position.f) {
      case CardinalDirection.NORTH:
        this.position.f = CardinalDirection.EAST;
        break;
      case CardinalDirection.EAST:
        this.position.f = CardinalDirection.SOUTH;
        break;
      case CardinalDirection.SOUTH:
        this.position.f = CardinalDirection.WEST;
        break;
      case CardinalDirection.WEST:
        this.position.f = CardinalDirection.NORTH;
        break;
    }
  }
}
