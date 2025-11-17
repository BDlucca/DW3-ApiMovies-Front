import styles from "@/components/LoginContent/LoginContent.module.css";
import { useRouter } from "next/router";

const LoginContent = () => {
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    router.push("/home");
  };

  return (
    <div className={styles.loginContent}>
      <div className={styles.logo}>
        <img
          src="/images/login.jpg"
          className={styles.logoImg}
          alt="The Movies"
        />
      </div>

      <div className={styles.loginCard}>
        <div className={styles.loginCardHeader}>
          <h3>Faça seu login:</h3>
        </div>

        <div className={styles.loginCardBody}>
          <form className="formPrimary" onSubmit={handleLogin}>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Digite seu e-mail"
              className={`${styles.input} ${"inputPrimary"}`}
            />
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Digite sua senha"
              className={`${styles.input} ${"inputPrimary"}`}
            />
            <button type="submit" className={`${styles.input} ${"btnPrimary"}`}>
              Entrar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginContent;
