import { useNavigate } from "react-router-dom";
import backHomeIcon from "../../assets/goBackIcon.png";
import style from "./style.module.css";

interface PageTitleProps {
  pageTitle?: string;
}

export default function BackHomeAndPageTitle({ pageTitle }: PageTitleProps) {
  const navigate = useNavigate();

  return (
    <div onClick={() => navigate("/")} className={style.backHomeAndPageTitle}>
      <img src={backHomeIcon} alt="" />
      <p>{pageTitle}</p>
    </div>
  );
}
