import Button from "../Button/Button";
import "./Header.css";

function Header() {

  function entrarSistema() {
    alert("Seja bem-vindo! Agora você pode acessar nossos serviços");
  }

  return (
    <header className="header">
      <h2>TechConnect</h2>

      <nav>
        <a href="#">Inicio</a>
        <a href="#">Serviços</a>
        <a href="#">Contatos</a>
      </nav>

      <Button
        texto="Entrar"
        acao={entrarSistema}
        classe="btn-entrar"
      />
    </header>
  );
}

export default Header;