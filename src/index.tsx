import "./index.css";
import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

console.log("index.tsx is executing");
const container = document.getElementById("root");
console.log("Root container:", container);
const root = createRoot(container!);
console.log("Rendering App...");
root.render(<App />);
console.log("Render called");