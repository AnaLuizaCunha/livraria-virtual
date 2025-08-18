import { useParams } from "react-router-dom";
import SearchInput from "../../components/SearchInput";
import { useBooksContext } from "../../hooks/useBooksContext";
import BookByGenre from "../../components/BookByGenre";
import style from "./style.module.css";
import BackHomeAndPageTitle from "../../components/BackHomeAndPageTitle";
import { useState } from "react";

export default function Genre() {
  const { genreName } = useParams();
  const { books } = useBooksContext();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBooks = books
    .filter((book) => book.genero === genreName)
    .filter((book) =>
      book.titulo.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <section className={style.section}>
      <SearchInput
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <BackHomeAndPageTitle pageTitle={genreName} />
      <div className={style.books}>
        {filteredBooks.map((book) => (
          <BookByGenre key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
