import { useState } from "react";
import Card from "../Card/Card";
import Button from "../Button/Button";
import "./Main.css";

function Main() {

  const [destaque, setDestaque] = useState(false);

  function mostrarDestaque() {
    setDestaque(!destaque);
  }

  return (
    <main className="main">

      <h1>Bem-vindo à TechConnect</h1>

      <div className={destaque ? "cards destaque" : "cards"}>

        <Card
          titulo="Desenvolvimento Web"
          descricao="Criação de sites modernos e responsivos."
        />

        <Card
          titulo="Aplicativos Mobile"
          descricao="Aplicativos Android e iOS personalizados."
        />

        <Card
          titulo="Banco de Dados"
          descricao="Gerenciamento e otimização de dados."
        />

      </div>

      <Button
        texto="Mostrar Destaque"
        acao={mostrarDestaque}
        classe="btn-destaque"
      />

    </main>
  );
}

export default Main;