import estilos from "./Topo.module.css";

export default function Topo(){
    return(
        <nav className={estilos.nav} aria-label="Navegação principal">
            <div className={estilos.wrap}>
                <a className={estilos.brand} href="#topo"><i>🎬</i>Cine Multiverso</a>
                <div className={estilos.menu}>
                    <a href="#info">Filme</a>
                    <a href="#destaques">Serviços</a>
                    <a href="#local">Local</a>
                    <a href="#contato">Contato</a>
                    <a className={estilos.btn} href="#cta">Comprar ingresso</a>
                </div>
            </div>
        </nav>
    );
}