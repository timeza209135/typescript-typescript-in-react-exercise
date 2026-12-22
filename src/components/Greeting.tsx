import { useState } from "react";

type GreetingProps = {
  name: string;
  age: number;
};

const Greeting = (props: GreetingProps) => {
  const [count, setCount] = useState<number>(0);

  return (
    <div>
      <h1>
        Hello {props.name}, you are {props.age} years old 👋
      </h1>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
    </div>
  );
};

export default Greeting;
