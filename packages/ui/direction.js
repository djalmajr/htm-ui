// HTM UI/direction — lightweight direction context compatible with Preact.
import { createContext } from "preact";
import { useContext } from "preact/hooks";
import { html } from "htm/preact";

const DirectionContext = createContext("ltr");

export function DirectionProvider({ dir = "ltr", children }) {
  return html`<${DirectionContext.Provider} value=${dir}><div data-slot="direction-provider" dir=${dir}>${children}</div><//>`;
}

export function useDirection(localDir) {
  const contextDir = useContext(DirectionContext);
  return localDir || contextDir || "ltr";
}
