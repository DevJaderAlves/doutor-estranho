
import styles from "./Hero.module.css";

export default function Hero(){
  return (
    <header id="top" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.kicker}>Em cartaz</span>
        <h1 className={styles.title}>Doutor Estranho 2</h1>
        <p className={styles.subtitle}>
          no Multiverso da Loucura — experiência imersiva com salas 3D e som Atmos.
        </p>
        <div className={styles.cta}>
          <a className={styles.btn} href="#cta">Comprar ingresso</a>
          <a className="btn secondary" href="#sinopse">Ver sinopse</a>
        </div>
      </div>
    </header>
  );
}