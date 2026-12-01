import { useEffect, useState } from "react";
import axios from "axios";
import { Chamado } from "../../../models/Chamado";

function ChamadosNaoResolvidos() {
  const [chamados, setChamados] = useState<Chamado[]>([]);

  useEffect(() => {
    carregar();
  }, []);

  function carregar() {
    axios
      .get<Chamado[]>("http://localhost:5000/api/chamado/naoresolvidos")
      .then((resposta) => {
        setChamados(resposta.data);
      });
  }

  return (
    <div>
      <h1>Chamados Não Resolvidos</h1>
      <table border={1}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Descrição</th>
            <th>Criado em</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {chamados.map((chamado) => (
            <tr key={chamado.id}>
              <td>{chamado.id}</td>
              <td>{chamado.descricao}</td>
              <td>{chamado.criadoEm}</td>
              <td>{chamado.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ChamadosNaoResolvidos;
