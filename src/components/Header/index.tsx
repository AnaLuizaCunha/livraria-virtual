import style from "./style.module.css";
import logo from "../../assets/Logo.png";
import userIcon from "../../assets/user-icon.png";
import cartIcon from "../../assets/cart-icon.png";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  function handleClick() {
    navigate("/");
  }
  return (
    <header className={style.header}>
      <div onClick={handleClick} className={style.logo}>
        <img src={logo} alt="Logo da livraria" />
      </div>
      <div className={style.headerIcons}>
        <div className={style.userIcon}>
          <img src={userIcon} alt="Icone de usuario" />
        </div>
        <div className={style.cartIcon}>
          <img src={cartIcon} alt="Icone de carrinho" />
        </div>
      </div>
    </header>
  );
}
