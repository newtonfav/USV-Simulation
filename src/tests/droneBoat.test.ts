import { DroneController } from "../droneController";
import { CardinalDirection, DroneBoat } from "../droneBoat";

describe("DroneBoat", () => {
  it("Should be an instance of DroneBoat", () => {
    const droneBoat = new DroneBoat();
    expect(droneBoat).toBeInstanceOf(DroneBoat);
  });

  it("Should have a testing area of 5m length and width", () => {
    const droneBoat = new DroneBoat();
    expect(droneBoat.getTestingArea()).toBe(-25);
  });
});

describe("Depart", () => {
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
    expect(dronBoat.status()).toEqual({ x: 0, y: 0, f: null });
  });

  it("Should not go outside the testing area", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(2, -6, CardinalDirection.NORTH);
    expect(dronBoat.status()).toEqual({ x: 0, y: 0, f: null });
  });

  it("Should not go outside the testing area", () => {
    const dronBoat = new DroneController();
    dronBoat.depart(3, 1, CardinalDirection.NORTH);
    expect(dronBoat.status()).toEqual({ x: 0, y: 0, f: null });
  });
});
