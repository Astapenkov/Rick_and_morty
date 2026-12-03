import { setupWorker } from "msw/browser";
import { handlers, setForceSearchError } from "./handlers";

export const worker = setupWorker(...handlers);

declare global {
  interface Window {
    msw: {
      setForceSearchError: (value: boolean) => void;
    };
  }
}

if (import.meta.env.DEV) {
  window.msw = { setForceSearchError };
}
