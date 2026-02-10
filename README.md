# USV Simulation Application

This is an application for an unmanned drone boat restricted within a certain testing area. The vehicle is not allowed to leave the testing area. All commands will be ignored except the `depart` command is called first. Each command has it own function. The application have a suite of tests attached.

## Thought Processs

When writing the application I followed a certain thought process as seen in the diagram below.
![Drone Logic](image.png) You can view this file directly at [Excalidraw](https://excalidraw.com/#json=avM5mtR9pXk77ckiEoukw,AN1OKBrhyFRv4T2Sw6Okyg)

## Installation Process

The application is built in a simple way using TypeScript, `ts-node` and `ts-jest`, To install and run the application locally, run the following commands.

```
npm install

```

To run the simulation

```
npm run dev

```

To run the tests

```
npm run test
```
