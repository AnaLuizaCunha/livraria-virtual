import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import { BooksProvider } from "./stores/booksContext";

export default function RootLayout() {
  return (
    <>
      <BooksProvider>
        <Header />
        <main>
          <Outlet />
        </main>
      </BooksProvider>
    </>
  );
}
