import { type ReactNode } from "react";
import { useBooks } from "../hooks/useBooks";
import { BooksContext } from "./context";

export function BooksProvider({ children }: { children: ReactNode }) {
  const { books } = useBooks();
  return (
    <BooksContext.Provider value={{ books }}>{children}</BooksContext.Provider>
  );
}
