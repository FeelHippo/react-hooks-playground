import { createContext, useContext } from "react";
import { useLoaderData } from "react-router";
import { Button } from "./Button";
import { CodeBlock, dracula } from "react-code-blocks";
import "./Component.css";

const ThemeContext = createContext<null | string>(null);

export default function UseSubscribeContext() {
  const { title, description, reference } = useLoaderData();
  return (
    <ThemeContext value="dark">
      <UseSubscribeContextChild
        title={title}
        description={description}
        reference={reference}
      />
    </ThemeContext>
  );
}

export function UseSubscribeContextChild({
  title,
  description,
  reference,
}: {
  title: string;
  description: string;
  reference: string;
}) {
  const theme = useContext(ThemeContext);

  let snippet: string = `import { createContext, useContext } from 'react';

const ThemeContext = createContext(null);

export default function MyApp() {
  return (
    <ThemeContext value="dark">
      <Form />
    </ThemeContext>
  )
}

function Form() {
  const theme = useContext(ThemeContext); 
  // ${theme}`;

  return (
    <div id="component">
      <section>
        <a href={reference}>
          <h2>{title}</h2>
        </a>
        <h4>{description}</h4>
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
