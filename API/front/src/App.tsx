import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import ListarChamados from "./pages/chamado/listar/ListarChamados";
import CadastrarChamado from "./pages/chamado/cadastrar/CadastrarChamado";
import AlterarChamado from "./pages/chamado/alterar/AlterarChamado";
import ChamadosResolvidos from "./pages/chamado/resolvidos/ChamadosResolvidos";
import ChamadosNaoResolvidos from "./pages/chamado/naoresolvidos/ChamadosNaoResolvidos";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <ul>
          <li><Link to="/">Listar</Link></li>
          <li><Link to="/pages/chamado/cadastrar">Cadastrar</Link></li>
          <li><Link to="/pages/chamado/alterar">Alterar</Link></li>
          <li><Link to="/pages/chamado/naoresolvidos">Não resolvidos</Link></li>
          <li><Link to="/pages/chamado/resolvidos">Resolvidos</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<ListarChamados />} />
        <Route path="/pages/chamado/listar" element={<ListarChamados />} />
        <Route path="/pages/chamado/cadastrar" element={<CadastrarChamado />} />
        <Route path="/pages/chamado/alterar" element={<AlterarChamado />} />
        <Route path="/pages/chamado/naoresolvidos" element={<ChamadosNaoResolvidos />} />
        <Route path="/pages/chamado/resolvidos" element={<ChamadosResolvidos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
