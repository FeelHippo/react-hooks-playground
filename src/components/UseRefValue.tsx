import { useRef } from "react";
import { useLoaderData } from "react-router";
import { Button } from "./Button";
import { CodeBlock, dracula } from "react-code-blocks";
import "./Component.css";

export function UseRefValue() {
  const { title, description, reference } = useLoaderData();

  let ref = useRef(0);

  function handleClick() {
    ref.current = ref.current + 1;
    alert("You clicked " + ref.current + " times!");
  }

  let snippet: string = `import { useRef } from 'react';

export default function Counter() {
  let ref = useRef(${ref.current});

  function handleClick() {
    ref.current = ref.current + 1;
    alert('You clicked ' + ref.current + ' times!');
  }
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
        <Button onClick={handleClick}>Click counter</Button>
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
