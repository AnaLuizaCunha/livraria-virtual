import axios from "axios";
import { useEffect, useState } from "react";
import type { Book } from "../Types/Book";

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);

  const url = "http://localhost:3001/livros";

  useEffect(() => {
    axios
      .get(url)
      .then((response) => setBooks(response.data))
      .catch((error) => console.error("Algo deu erro: " + error));
  }, []);
  return { books };
}
