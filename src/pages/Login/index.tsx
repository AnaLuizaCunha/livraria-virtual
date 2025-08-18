import style from "./style.module.css";
import loginPicture from "../../assets/loginPicture.png";
import loginLogo from "../../assets/logoLogin.png";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const userSchema = z.object({
  email: z
    .string()
    .nonempty("O campo e-mail precisa ser preenchido")
    .refine((value) => z.string().email().safeParse(value).success, {
      message: "Insira um e-mail válido",
    }),
  password: z
    .string()
    .nonempty("O campo senha precisa ser preenchido")
    .min(6, "A senha deve ter no minimo 6 caracteres"),
});

type User = z.infer<typeof userSchema>;

export default function Login() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<User>({
    resolver: zodResolver(userSchema),
  });

  async function signIn(data: User) {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log(data);
      navigate("/");
    } catch {
      setError("root", {
        message: "Erro ao fazer login",
      });
    }
  }
  return (
    <div className={style.loginPage}>
      <div className={style.loginPicture}>
        <img src={loginPicture} alt="Imagem de uma livraria física" />
      </div>
      <div className={style.login}>
        <div className={style.logoContainer}>
          <img src={loginLogo} alt="Logo da livraria" />
        </div>
        <div className={style.loginText}>
          <div className={style.welcome}>
            <p className={style.welcomeText}>Bem vindo(a)!</p>
            <p className={style.signInText}>Entre na sua conta</p>
          </div>
          <form className={style.form} onSubmit={handleSubmit(signIn)}>
            <div className={style.formInputs}>
              <div className={style.email}>
                <label htmlFor="email">E-mail</label>
                <input
                  id="email"
                  type="text"
                  placeholder="Digite aqui seu e-mail"
                  {...register("email")}
                />
                {errors.email && (
                  <span className={style.errorMessage}>
                    {errors.email.message}
                  </span>
                )}
              </div>
              <div className={style.password}>
                <label htmlFor="password">Senha</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Digite aqui sua senha "
                  {...register("password")}
                />
                {errors.password && (
                  <span className={style.errorMessage}>
                    {errors.password.message}
                  </span>
                )}
              </div>
            </div>
            <div className={style.buttons}>
              <button className={style.signInBtn} disabled={isSubmitting}>
                Entrar
              </button>
              {errors.root && <span>{errors.root.message}</span>}

              <button className={style.registerBtn}>Cadastre-se</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
