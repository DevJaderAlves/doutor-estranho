import Topo from "./componentes/Topo/Topo";
import Hero from "./componentes/Hero/Hero";
import Info from "./componentes/Info/Info";
import Servicos from "./componentes/Servicos/Servicos";
import Synopsis from "./componentes/Synopsis/Synopsis";
import Localizacao from "./componentes/Localizacao/Localizacao";
import Contato from "./componentes/Contato/Contato";
import Rodape from "./componentes/Rodape/Rodape";
import Divider from "./componentes/Divider/Divider";

export default function Home() {
  return (
    <>
      <Topo/>
      <Hero/>
      <Info/>
      <Divider img="/img1.jpg" height={220} />
      <Servicos/>
      <Synopsis/>
      <Divider img="/img1.jpg" height={220} />
      <Localizacao/>
      <Contato/>
      <Rodape/>
    </>
  );
}
