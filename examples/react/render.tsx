// Server-renders App to static HTML, the way an SSR framework would on first load.
import { renderToStaticMarkup } from "react-dom/server";
import App from "./App";

export const render = () => renderToStaticMarkup(<App />);
