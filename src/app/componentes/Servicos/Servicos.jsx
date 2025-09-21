import styles from "./Servicos.module.css";

export default function Servicos() {
  return (
    <section id="destaques" className="section">
      {/* usa o container GLOBAL + wrap local */}
      <div className={`container ${styles.wrap}`}>
        <h2 className={styles.title}>Por que assistir no Cine Multiverso?</h2>
        <p className={styles.lead}>
          Conforto, qualidade de imagem e combos imperdíveis.
        </p>

        <div className={styles.features} role="list">
          <article className={styles.feature} role="listitem">
            <i aria-hidden="true">🍿</i>
            <h3>Combos</h3>
            <p>Pipoca + refri com desconto especial nas sessões noturnas.</p>
          </article>

          <article className={styles.feature} role="listitem">
            <i aria-hidden="true">🎥</i>
            <h3>Salas 3D/IMAX</h3>
            <p>Projeção a laser e som Dolby Atmos para máxima imersão.</p>
          </article>

          <article className={styles.feature} role="listitem">
            <i aria-hidden="true">💳</i>
            <h3>Pagamentos</h3>
            <p>Aceitamos cartões e Pix. Garanta seu ingresso online.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

