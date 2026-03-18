import { useReducer } from "react";
import { useLoaderData } from "react-router";
import { Button } from "./Button";
import { CodeBlock, dracula } from "react-code-blocks";
import "./Component.css";

function reducer(state: { age: number }, action: { type: string }) {
  if (action.type === "decremented_age") {
    return {
      age: state.age - 1,
    };
  } else if (action.type === "incremented_age") {
    return {
      age: state.age + 1,
    };
  }
  throw Error("Unknown action.");
}

export function UseDispatchReducer() {
  const { title, description, reference } = useLoaderData();

  const [state, dispatch] = useReducer(reducer, { age: 41 });

  let snippet: string = `import { useReducer } from 'react';

function reducer(state, action) {
  if (action.type === "decremented_age") {
    return {
      age: state.age - 1,
    };
  }
  else if (action.type === "incremented_age") {
    return {
      age: state.age + 1,
    };
  }
  throw Error("Unknown action.");
}

export default function Counter() {
  const [state, dispatch] = 
    useReducer(reducer, { age: ${state.age} });`;

  return (
    <div id="component">
      <section>
        <a href={reference}>
          <h2>{title}</h2>
        </a>
        <h4>{description}</h4>
      </section>
      <section>
        <Button
          onClick={() => {
            dispatch({ type: "decremented_age" });
          }}
        >
          -
        </Button>
        <span>{state.age}</span>
        <Button
          onClick={() => {
            dispatch({ type: "incremented_age" });
          }}
        >
          +
        </Button>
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
