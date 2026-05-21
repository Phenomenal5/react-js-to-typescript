import React, { Component } from 'react';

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
        <button onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;