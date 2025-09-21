import styles from "./Synopsis.module.css";

export default function Synopsis() {
  return (
    <section id="sinopse" className={`section ${styles.surface}`}>
      <div className={`container ${styles.wrap}`}>
        <h2>Sinopse</h2>

        <div className={styles.synopsis}>
          <p>
            Após os eventos de Ultimato, Stephen Strange e Wong continuam suas
            pesquisas sobre a Joia do Tempo, mas uma nova ameaça multiversal
            obriga o Mago Supremo a buscar ajuda de Wanda. O destino de
            inúmeros mundos está em risco.
          </p>
        </div>

        <div id="cta" className={styles.actions}>
          <a className="btn" href="#local">Ver horários</a>
          <a className="btn secondary" href="#trailer">Assistir trailer</a>
        </div>
      </div>
    </section>
  );
}
