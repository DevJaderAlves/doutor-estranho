import styles from "./Contato.module.css";

export default function Contato() {
  return (
    <section id="contato" className={`section ${styles.surface}`}>
      <div className={`container ${styles.wrap}`}>
        <h2>Contato</h2>
        <p className={styles.lead}>Fale com a bilheteria ou chame no WhatsApp.</p>

        <div className={styles.grid}>
          <div className={`card ${styles.card}`}>
            <h3>Bilheteria</h3>
            <p><b>Telefone:</b> (51) 3333-2025</p>
            <p><b>E-mail:</b> ingressos@cinemultiverso.com</p>
          </div>

          <div className={`card ${styles.card}`}>
            <h3>WhatsApp</h3>
            <p><b>Número:</b> (51) 9 9999-0000</p>
            {/* link fake; troque pelo seu wa.me quando quiser */}
            <a className={`btn ${styles.whats}`} href="#">
              Chamar no Whats
            </a>
          </div>

          <div className={`card ${styles.card}`}>
            <h3>Horário de atendimento</h3>
            <p>Seg–Dom: 10h às 22h</p>
            <p>Feriados: 12h às 22h</p>
          </div>
        </div>
      </div>
    </section>
  );
}
