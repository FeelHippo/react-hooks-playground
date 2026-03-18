import { useState } from "react";
import { useLoaderData } from "react-router";
import { Button } from "./Button";
import { CodeBlock, dracula } from "react-code-blocks";
import "./Component.css";

export function UseSetState() {
  const { title, description, reference } = useLoaderData();

  const [counter, setCounter] = useState(0);

  const handleIncrement = () => setCounter(counter + 1);

  const handleDecrement = () => setCounter(counter - 1);

  let snippet: string = `import { useState } from 'react';

function MyComponent() {
  const [age, setAge] = useState(${counter});
  // ...`;

  return (
    <div id="component">
      <section>
        <a href={reference}>
          <h2>{title}</h2>
        </a>
        <h4>{description}</h4>
      </section>
      <section>
        <Button onClick={handleDecrement}>-</Button>
        <span>{counter}</span>
        <Button onClick={handleIncrement}>+</Button>
      </section>
      <section>
        <CodeBlock
          language="typescript"
          text={snippet}
          theme={dracula}
          customStyle={{ textAlign: "start" }}
        />
      </section>
    </div>
  );
}
