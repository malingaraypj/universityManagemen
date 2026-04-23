import { createContext } from "react";

export const counterContext = createContext({
  counter: 0,
  isVisible: true,
  increment: () => {},
  decrement: () => {},
  increaseBy: () => {},
  toggle: () => {},
});
