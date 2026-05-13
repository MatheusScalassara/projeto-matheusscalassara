import Button from "../Button/Button";
import "./Footer.css";

function Footer() {

  function enviarMensagem() {
    alert("Mensagem enviada! Nossa equipe estará resolvendo seu problema");
  }

  return (
    <footer className="footer">

      <p>Clique aqui para enviar uma mensagem</p>

      <Button
        texto="Enviar Mensagem"
        acao={enviarMensagem}
        classe="btn-footer"
      />

    </footer>
  );
}

export default Footer;