export enum CardinalDirection {
  NORTH = "NORTH",
  EAST = "EAST",
  SOUTH = "SOUTH",
  WEST = "WEST",
}

interface IDronePosition {
  x: number;
  y: number;
  f: CardinalDirection | null;
}

export class DroneBoat {
  private maxY = 5;
  private maxX = 5;
  protected position: IDronePosition = {
    x: 0,
    y: 0,
    f: null,
  };

  validateStaysWithinTestingArea() {
    if (this.position.x < 0 || this.position.x >= this.maxX) {
      console.log("Drone is not allowed to leave testing area");
      return false;
    }
    if (this.position.y > 0 || this.position.y <= -this.maxY) {
      console.log("Drone is not allowed to leave testing area");
      return false;
    }
    return true;
  }

  validateFirstCommand() {
    if (this.position.f === null) {
      console.log("Invalid first command");
      return false;
    }
    return true;
  }

  getTestingArea() {
    return this.maxY * this.maxX;
  }

  resetPosition() {
    this.position.x = 0;
    this.position.y = 0;
    this.position.f = null;
  }
}
