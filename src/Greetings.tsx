import React from "react";

// Define the shape of the component props
interface GreetingProps {
  name: string;
}

// Functional component with typed props
const Greeting = ({ name }: GreetingProps) => {
  return <div>Hello, {name}!</div>;
};
export default Greeting;
