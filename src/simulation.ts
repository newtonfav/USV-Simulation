import { DroneController } from "./droneController";
import { CardinalDirection } from "./droneBoat";

console.log("Starting simulation...\n");

const droneController = new DroneController();
droneController.status();
droneController.depart(2, 3, CardinalDirection.NORTH);
droneController.status();

// Invalid position
droneController.depart(6, 3, CardinalDirection.NORTH);
droneController.status();

console.log("\nSimulation finished");
