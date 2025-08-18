import { useContext } from "react";
import { BooksContext, type BooksContextData } from "../stores/context";

export function useBooksContext(): BooksContextData {
  const context = useContext(BooksContext);
  if (context === null) {
    throw new Error("erro");
  }
  return context;
}
