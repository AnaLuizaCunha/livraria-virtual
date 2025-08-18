import { useParams } from "react-router-dom";
import { useBooksContext } from "../../hooks/useBooksContext";
import BackHomeAndPageTitle from "../../components/BackHomeAndPageTitle";
import style from "./style.module.css";

export default function BookDetails() {
  const { bookId } = useParams();
  const { books } = useBooksContext();
  const book = books.find((book) => book.id === Number(bookId));
  if (!book) {
    return <h1>Livro nao encontrado</h1>;
  }
  return (
    <div className={style.pageDetails}>
      <BackHomeAndPageTitle pageTitle={"Detalhes do livro"} />
      <section className={style.section}>
        <div className={style.bookCover}>
          <img src={book.capa} alt={`Capa do livro ${book.capa}`} />
        </div>
        <div className={style.detailsText}>
          <div className={style.titleAndAuthor}>
            <p className={style.title}>{book.titulo}</p>
            <p className={style.author}>{book.autor}</p>
          </div>
          <div className={style.synopsisContainer}>
            <p className={style.synopsis}>Sinopse</p>
            <p className={style.synopsisText}>{book.sinopse}</p>
          </div>
        </div>
      </section>
      <div className={style.buttonContainer}>
        <div className={style.button}>
          <p>R$ {book.preco.toFixed(2)}</p>
          <p>Adicionar ao carrinho</p>
        </div>
      </div>
    </div>
  );
}
