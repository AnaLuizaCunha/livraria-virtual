import { createContext } from "react";
import type { Book } from "../Types/Book";

export interface BooksContextData {
  books: Book[];
}

export const BooksContext = createContext<BooksContextData | null>(null);
