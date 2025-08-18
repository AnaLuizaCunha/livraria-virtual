import { useNavigate } from "react-router-dom";
import type { Book } from "../../Types/Book";
import style from "./style.module.css";

interface BookByGenreProps {
  book: Book;
}

export default function BookByGenre({ book }: BookByGenreProps) {
  const navigate = useNavigate();
  return (
    <div
      className={style.book}
      onClick={() => navigate(`/detalhes/${book.id}`)}
    >
      <div className={style.bookCover}>
        <img src={book.capa} alt={`Capa do livro ${book.titulo}`} />
      </div>
      <div className={style.bookData}>
        <div className={style.bookDataText}>
          <p className={style.bookTitle}>{book.titulo}</p>
          <p className={style.bookAuthor}>{book.autor}</p>
        </div>
        <div className={style.bookPriceContainer}>
          <p>R$ {book.preco.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
