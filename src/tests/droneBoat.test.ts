import { DroneController } from "../droneController";
import { CardinalDirection, DroneBoat } from "../droneBoat";

describe("DRONEBOAT", () => {
  it("Should be an instance of DroneBoat", () => {
    const droneBoat = new DroneBoat();
    expect(droneBoat).toBeInstanceOf(DroneBoat);
  });

  it("Should have a testing area of 5m length and width", () => {
    const droneBoat = new DroneBoat();
    expect(droneBoat.getTestingArea()).toBe(-25);
  });
});

describe("DEPART", () => {
  it("Should not accept any command until depart is called", () => {
    const dronBoat = new DroneController();
    dronBoat.sail();
    dronBoat.port();
    dronBoat.starboard();
    dronBoat.status();
    expect(dronBoat.status()).toBeUndefined();
  });

  it("Should update drone position", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(2, -3, CardinalDirection.NORTH);
    expect(dronBoat.status()).toEqual({
      x: 2,
      y: -3,
      f: CardinalDirection.NORTH,
    });
  });

  it("Should not go outside the testing area", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(6, 3, CardinalDirection.NORTH);
    expect(dronBoat.status()).toBeUndefined();
  });

  it("Should not go outside the testing area", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(2, -6, CardinalDirection.NORTH);
    expect(dronBoat.status()).toBeUndefined();
  });

  it("Should not go outside the testing area", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(3, 1, CardinalDirection.NORTH);
    expect(dronBoat.status()).toBeUndefined();
  });
});

describe("SAIL", () => {
  it("Should move 1m forward from NORTH", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.NORTH);
    dronBoat.sail();
    expect(dronBoat.status()?.y).toBe(0);
  });

  it("Should move 1m forward from WEST", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.WEST);
    dronBoat.sail();
    expect(dronBoat.status()?.x).toBe(0);
  });

  it("Should move 1m forward from SOUTH", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.SOUTH);
    dronBoat.sail();
    expect(dronBoat.status()?.y).toBe(-2);
  });

  it("Should move 1m forward from EAST", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.EAST);
    dronBoat.sail();
    expect(dronBoat.status()?.x).toBe(2);
  });
});

describe("STATUS", () => {
  it("Should return the current position", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.NORTH);
    expect(dronBoat.status()).toEqual({
      x: 1,
      y: -1,
      f: CardinalDirection.NORTH,
    });
  });
});

describe("PORT", () => {
  it("Should rotate 90 degrees left from NORTH to WEST", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.NORTH);
    dronBoat.port();
    expect(dronBoat.status()?.f).toBe(CardinalDirection.WEST);
  });

  it("Should rotate 90 degrees left from WEST to SOUTH", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.WEST);
    dronBoat.port();
    expect(dronBoat.status()?.f).toBe(CardinalDirection.SOUTH);
  });

  it("Should rotate 90 degrees left from SOUTH to EAST", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.SOUTH);
    dronBoat.port();
    expect(dronBoat.status()?.f).toBe(CardinalDirection.EAST);
  });

  it("Should rotate 90 degrees left from EAST to NORTH", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.EAST);
    dronBoat.port();
    expect(dronBoat.status()?.f).toBe(CardinalDirection.NORTH);
  });
});

describe("STARBOARD", () => {
  it("Should rotate 90 degrees right from NORTH to EAST", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.NORTH);
    dronBoat.starboard();
    expect(dronBoat.status()?.f).toBe(CardinalDirection.EAST);
  });

  it("Should rotate 90 degrees right from EAST to SOUTH", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.EAST);
    dronBoat.starboard();
    expect(dronBoat.status()?.f).toBe(CardinalDirection.SOUTH);
  });

  it("Should rotate 90 degrees right from SOUTH to WEST", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.SOUTH);
    dronBoat.starboard();
    expect(dronBoat.status()?.f).toBe(CardinalDirection.WEST);
  });

  it("Should rotate 90 degrees right from WEST to NORTH", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(1, -1, CardinalDirection.WEST);
    dronBoat.starboard();
    expect(dronBoat.status()?.f).toBe(CardinalDirection.NORTH);
  });
});
