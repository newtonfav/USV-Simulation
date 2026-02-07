import { DroneController } from "./droneController";
import { CardinalDirection } from "./droneBoat";

console.log("Starting simulation...\n");

const droneController = new DroneController();

// Test 1
console.log("TEST 1");
droneController.depart(0, 0, CardinalDirection.SOUTH);
droneController.sail();
droneController.status();
droneController.resetPosition();

// Test 2
console.log("\nTEST 2");
droneController.depart(0, 0, CardinalDirection.NORTH);
droneController.port();
droneController.status();
droneController.resetPosition();

//Test 3
console.log("\nTEST 3");
droneController.depart(1, 2, CardinalDirection.EAST);
droneController.sail();
droneController.sail();
droneController.port();
droneController.sail();
droneController.status();
droneController.resetPosition();

console.log("\nSimulation finished!");
