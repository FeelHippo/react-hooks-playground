import { useMemo, useState } from "react";
import { useLoaderData } from "react-router";
import { Button } from "./Button";
import { CodeBlock, dracula } from "react-code-blocks";
import "./Component.css";

const formatData = (
  _title: string,
  _description: string,
  _reference: string,
): string =>
  `See how this will not change, as it does not depend on useState ${new Date().toISOString()}`;

export function UseMemoCalculation() {
  const { title, description, reference } = useLoaderData();

  const [clicks, setClicks] = useState(0);

  const visibleTodos = useMemo(
    () => formatData(title, description, reference),
    [title, description, reference],
  );

  let snippet: string = `import { useMemo } from 'react';

function TodoList({ todos, tab }) {
  const visibleTodos = useMemo(
    () => filterTodos(todos, tab),
    [todos, tab]
  );
  // ...
}`;

  return (
    <div id="component">
      <section>
        <a href={reference}>
          <h2>{title}</h2>
        </a>
        <h4>{description}</h4>
      </section>
      <section>
        <div>{clicks} clicks</div>
        <Button onClick={() => setClicks(clicks + 1)}>+</Button>
        <div>{visibleTodos}</div>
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
