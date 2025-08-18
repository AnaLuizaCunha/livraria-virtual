import { useNavigate } from "react-router-dom";
import { useBooksContext } from "../../hooks/useBooksContext";
import style from "./style.module.css";

interface BookListProps {
  genero: string;
}

export default function BookList({ genero }: BookListProps) {
  const { books } = useBooksContext();
  const navigate = useNavigate();

  const filteredBooks = books.filter((book) => book.genero === genero);
  return (
    <section className={style.section}>
      <div className={style.bookListHeader}>
        <h2>{genero}</h2>
        <p onClick={() => navigate(`/genero/${genero}`)}>Ver mais</p>
      </div>
      <div className={style.bookListContainer}>
        {filteredBooks.slice(0, 4).map((book) => (
          <div
            onClick={() => navigate(`/detalhes/${book.id}`)}
            key={book.id}
            className={style.bookContainer}
          >
            <div className={style.bookCover}>
              <img
                src={book.capa}
                alt={`Imagem da capa do livro ${book.titulo}`}
              />
            </div>
            <div className={style.bookData}>
              <div className={style.titleAndAuthor}>
                <h4>{book.titulo}</h4>
                <p>{book.autor}</p>
              </div>
              <div className={style.price}>R$ {book.preco.toFixed(2)}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
