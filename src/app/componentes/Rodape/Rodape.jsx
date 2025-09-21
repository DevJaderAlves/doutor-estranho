import styles from "./Rodape.module.css";

export default function Rodape() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.inner}`}>
        <small className={styles.copy}>
          © 2025 Cine Multiverso — Site fictício para portfólio.
        </small>

        <nav aria-label="Redes sociais" className={styles.social}>
          {/* troque os hrefs pelos seus links reais se quiser abrir em nova guia: target="_blank" rel="noopener" */}
          <a href="#">Instagram</a>
          <a href="#">YouTube</a>
          <a href="#">Facebook</a>
        </nav>
      </div>
    </footer>
  );
}
