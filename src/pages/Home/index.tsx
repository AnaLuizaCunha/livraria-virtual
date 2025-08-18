import BookList from "../../components/BookList";
import banner from "../../assets/Banner.png";
import style from "./style.module.css";
import { useBooksContext } from "../../hooks/useBooksContext";

export default function Home() {
  const { books } = useBooksContext();
  const generos = [...new Set(books.map((book) => book.genero))];
  return (
    <>
      <div className={style.banner}>
        <p>
          <span>25% de desconto</span> nos livros do Paulo Coelho
        </p>
        <img
          src={banner}
          alt="Imagem de anuncio do desconto dos livros do Paulo Coelho"
        />
      </div>
      {generos.map((genero) => (
        <BookList key={genero} genero={genero} />
      ))}
    </>
  );
}
