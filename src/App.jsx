import React from "react";
import { createRoot } from "react-dom/client";
import Pizza from "./Pizza";

const App = () => {
  return (
    <>
      <h1>Pizza List</h1>
      <Pizza name="Pizza 1" description="description 1" />
      <Pizza name="Pizza 2" description="description 2" />
    </>
  );
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
