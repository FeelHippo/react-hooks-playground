import { useCallback, useState } from "react";
import { useLoaderData } from "react-router";
import { Button } from "./Button";
import { CodeBlock, dracula } from "react-code-blocks";
import "./Component.css";

export function UseCallbackDefinition() {
  const { title, description, reference } = useLoaderData();

  const [clicks, setClicks] = useState(0);

  const handleData = useCallback(
    (title: string, description: string, reference: string) => {
      fetch(
        `localhost:3000?title=${title}&description=${description}&reference=${reference}`,
      );
    },
    [title, description, reference],
  );

  let snippet: string = `import { useCallback } from 'react';

function ProductPage({ productId, referrer, theme }) {
  const handleSubmit = useCallback((orderDetails) => {
    post('/product/' + productId + '/buy', {
      referrer,
      orderDetails,
    });
  }, [productId, referrer]);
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
        <div>{clicks} clicks</div>
        <Button onClick={() => setClicks(clicks + 1)}>+</Button>
        <div>{handleData.prototype}</div>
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
