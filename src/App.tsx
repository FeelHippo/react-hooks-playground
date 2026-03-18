import "./App.css";
import { Link } from "react-router";
import { Button } from "./components/Button";

function App() {
  return (
    <>
      <section id="center">
        {[
          "use-state",
          "use-reducer",
          "use-context",
          "use-ref",
          "use-effect",
          "use-memo",
          "use-callback",
        ].map((hook: string) => (
          <Link key={hook} to={`/${hook}`}>
            <Button>{hook}</Button>
          </Link>
        ))}
      </section>
    </>
  );
}

export default App;
