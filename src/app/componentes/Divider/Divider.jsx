import styles from "./Divider.module.css";

export default function Divider({ img = "/poster-mid.jpg", height = 220, dark = true, alt = "" }) {
    return (
        <div
            className={`${styles.divider} ${dark ? styles.dark : ""}`}
            style={{ "--img": `url(${img})`, "--h": `${height}px` }}
            role="img"
            aria-label={alt}
        />
    );
}
