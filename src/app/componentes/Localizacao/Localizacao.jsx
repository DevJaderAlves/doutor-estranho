import styles from "./Localizacao.module.css";

export default function Localizacao() {
  return (
    <section id="local" className="section">
      <div className={`container ${styles.wrap}`}>
        <h2>Localização</h2>
        <p className={styles.lead}>
          Cine Multiverso — Av. Viamão, 2025 • Centro, Viamão/RS
        </p>

        <div>
            <iframe
            title="Mapa — Cine Multiverso"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.313269984445!2d-51.07679532380666!3d-30.08521323316934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95199ec01ca06bd9%3A0x47fa6ab896d1652e!2sRua%20Beco%20dos%20Soares%2C%20918%20-%20S%C3%A3o%20Lucas%2C%20Viam%C3%A3o%20-%20RS!5e0!3m2!1spt-BR!2sbr!4v1758403016253!5m2!1spt-BR!2sbr"
            style={{ width: "100%", height: "100%", border: 0 }}
            allowFullScreen
            />
        </div>

        <div className={styles.pill}>🕒 Sessões: 14:00 • 17:10 • 20:30</div>
      </div>
    </section>
  );
}
