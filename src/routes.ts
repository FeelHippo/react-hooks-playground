import { createBrowserRouter } from "react-router";
import middleware from "./middleware";
import App from "./App";
import { UseSetState } from "./components/UseSetState";
import { UseDispatchReducer } from "./components/UseDispatchReducer";
import UseSubscribeContext from "./components/UseSubscribeContext";
import { UseRefValue } from "./components/UseRefValue";
import { UseEffectExternalSystem } from "./components/UseEffectExternalSystem";
import { UseMemoCalculation } from "./components/UseMemoCalculation";
import { UseCallbackDefinition } from "./components/UseCallbackDefinition";

// https://reactrouter.com/how-to/middleware#client-middleware
// Client middlewares will run on every client navigation, regardless of whether there are loaders to run
// https://reactrouter.com/start/data/route-object#loader
// Route loaders provide data to route components before they are rendered

export default createBrowserRouter([
  {
    id: "root",
    path: "/",
    Component: App,
  },
  {
    id: "useState",
    path: "/use-state",
    caseSensitive: true,
    Component: UseSetState,
    middleware: middleware,
    loader: async () => ({
      title: "useState",
      description:
        "A React Hook that lets you add a state variable to your component.",
      reference: "https://react.dev/reference/react/useState",
    }),
  },
  {
    id: "useReducer",
    path: "/use-reducer",
    caseSensitive: true,
    Component: UseDispatchReducer,
    middleware: middleware,
    loader: async () => ({
      title: "useReducer",
      description:
        "A React Hook that lets you add a reducer to your component.",
      reference: "https://react.dev/reference/react/useReducer",
    }),
  },
  {
    id: "useContext",
    path: "/use-context",
    caseSensitive: true,
    Component: UseSubscribeContext,
    middleware: middleware,
    loader: async () => ({
      title: "useContext",
      description:
        "A React Hook that lets you read and subscribe to context from your component.",
      reference: "https://react.dev/reference/react/useContext",
    }),
  },
  {
    id: "useRef",
    path: "/use-ref",
    caseSensitive: true,
    Component: UseRefValue,
    middleware: middleware,
    loader: async () => ({
      title: "useRef",
      description:
        "A React Hook that lets you reference a value that’s not needed for rendering.",
      reference: "https://react.dev/reference/react/useRef",
    }),
  },
  {
    id: "useEffect",
    path: "/use-effect",
    caseSensitive: true,
    Component: UseEffectExternalSystem,
    middleware: middleware,
    loader: async () => ({
      title: "useEffect",
      description:
        "A React Hook that lets you synchronize a component with an external system.",
      reference: "https://react.dev/reference/react/useEffect",
    }),
  },
  {
    id: "useMemo",
    path: "/use-memo",
    caseSensitive: true,
    Component: UseMemoCalculation,
    middleware: middleware,
    loader: async () => ({
      title: "useMemo",
      description:
        "A React Hook that lets you cache the result of a calculation between re-renders.",
      reference: "https://react.dev/reference/react/useMemo",
    }),
  },
  {
    id: "useCallback",
    path: "/use-callback",
    caseSensitive: true,
    Component: UseCallbackDefinition,
    middleware: middleware,
    loader: async () => ({
      title: "useCallback",
      description:
        "A React Hook that lets you cache a function definition between re-renders.",
      reference: "https://react.dev/reference/react/useCallback",
    }),
  },
]);
