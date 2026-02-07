import { DroneController } from "./droneController";
import { CardinalDirection } from "./droneBoat";

console.log("Starting simulation...\n");

const droneController = new DroneController();
droneController.depart(0, 0, CardinalDirection.SOUTH);
droneController.sail();
droneController.status();

console.log("\nSimulation finished!");
