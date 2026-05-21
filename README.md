# Building React Apps with TypeScript

## Checkpoint Objective

The goal of this checkpoint is to convert simple React JavaScript components into TypeScript components. TypeScript helps make React code safer by allowing us to describe the expected types for props, state, and methods.

In this project, two components were converted:

- `Greeting` was converted from a JavaScript functional component to a TypeScript component.
- `Counter` was converted from a JavaScript class component to a TypeScript component.

## Steps Followed

### 1. Created TypeScript Component Files

The JavaScript components were rewritten using the `.tsx` file extension because the files contain both TypeScript and JSX.

The converted files are:

- `app/src/Greetings.tsx`
- `app/src/Counter.tsx`

### 2. Converted the Greeting Component

The original `Greeting` component received a `name` prop, but JavaScript did not define what type `name` should be.

To convert it to TypeScript, an interface called `GreetingProps` was created. This interface describes the props that the component expects.

```tsx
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
```

### Explanation

- `interface GreetingProps` defines the expected props for the component.
- `name: string` means the `name` prop must be a string.
- `({ name }: GreetingProps)` tells TypeScript that the component receives props that match the `GreetingProps` interface.
- The component returns a simple greeting message using JSX.

### 3. Converted the Counter Component

The original `Counter` component used state to store the count value. In TypeScript, the state also needs a type so that TypeScript can check that the component is using the correct data.

An interface called `CounterState` was created to describe the component state.

```tsx
import React, { Component } from "react";

// Define the shape of the component state
interface CounterState {
  count: number; // count must be a number
}

// Class component with typed state
class Counter extends Component<{}, CounterState> {
  // Initialize state with correct type
  state: CounterState = {
    count: 0,
  };

  // Method to increase count
  increment = (): void => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>

        {/* Call increment method when button is clicked */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
```

### Explanation

- `interface CounterState` defines the type of the component state.
- `count: number` means the `count` value must always be a number.
- `Component<{}, CounterState>` tells TypeScript that this class component has no props and has a state that follows the `CounterState` interface.
- `state: CounterState` makes sure the initial state follows the correct structure.
- `increment = (): void =>` means the method does not return any value.
- `this.setState()` updates the count whenever the button is clicked.

## What Was Learned

Through this checkpoint, I learned how to:

- Use `.tsx` files for React components written with TypeScript.
- Create interfaces to type component props.
- Create interfaces to type component state.
- Type a functional component using props.
- Type a class component using state.
- Use TypeScript to make React components easier to understand and less likely to contain type-related errors.

## How to Run the Project

Open a terminal inside the `app` folder and run:

```bash
npm install
npm run dev
```

Then open the local development URL shown in the terminal.
