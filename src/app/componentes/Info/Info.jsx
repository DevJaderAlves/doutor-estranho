import styles from "./Info.module.css";

export default function Info(){
  return (
    <section id="info" className="section">
      <div className={`container ${styles.wrap}`}>
        <h2>Informações sobre o filme</h2>
        <p className={styles.lead}>Principais créditos, duração e classificação indicativa.</p>

        <div className={`card ${styles.table}`}>
          <div><b>Elenco</b> Benedict Cumberbatch, Chiwetel Ejiofor, Elizabeth Olsen</div>
          <div><b>Direção</b> Sam Raimi</div>
          <div><b>Roteiro</b> Michael Waldron, Scott Derrickson</div>
          <div><b>Duração</b> 2h 06min</div>
          <div><b>Classificação</b> 12 anos</div>
          <div><b>Título original</b> Doctor Strange in the Multiverse of Madness</div>
        </div>

        <div className={styles.cast}>
          {/* troque as imagens pelos seus arquivos */}
          <figure className="card"><img src="/elenco1.jpg" alt="Benedict" /><figcaption>Benedict Cumberbatch</figcaption></figure>
          <figure className="card"><img src="/elenco2.jpg" alt="Chiwetel" /><figcaption>Chiwetel Ejiofor</figcaption></figure>
          <figure className="card"><img src="/elenco3.jpg" alt="Elizabeth" /><figcaption>Elizabeth Olsen</figcaption></figure>
        </div>
      </div>
    </section>
  );
}
