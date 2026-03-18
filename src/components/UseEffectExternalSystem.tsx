import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { CodeBlock, dracula } from "react-code-blocks";
import "./Component.css";

export function UseEffectExternalSystem() {
  const { title, description, reference } = useLoaderData();

  const [serverUrl, _setServerUrl] = useState("https://localhost:1234");

  useEffect(() => {
    const socket = new WebSocket(serverUrl);

    // Listen for errors
    socket.addEventListener("error", (e) => {
      alert("Could not connect to socket: " + e.bubbles);
      return;
    });

    // Connection opened
    socket.addEventListener("open", () => {
      const message = "Connection established.";
      socket.send(message);
      alert(message);
    });

    // Listen for messages
    socket.addEventListener("message", (event) => {
      alert("Message from server: " + event.data);
    });
    return () => {
      socket.close();
    };
  }, [serverUrl]);

  let snippet: string = `import { useState, useEffect } from 'react';

function SocketIO({ socketId }) {
  const [serverUrl, setServerUrl] =
    useState('https://localhost:1234');

  useEffect(() => {
    const socket =
      new WebSocket(serverUrl);

    // Connection opened
    socket.addEventListener("open", () => {
      const message = "Connection established";
      socket.send(message);
      alert(message);
    });

    // Listen for messages
    socket.addEventListener("message", (event) => {
      alert("Message from server " + event.data);
    });
    return () => {
      socket.close();
    };
  }, [serverUrl, socketId]);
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
