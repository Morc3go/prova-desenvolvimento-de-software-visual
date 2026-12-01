import { useEffect, useState } from "react";
import axios from "axios";
import { Chamado } from "../../../models/Chamado";

function AlterarChamado() {
  const [chamados, setChamados] = useState<Chamado[]>([]);

  useEffect(() => {
    carregar();
  }, []);

  function carregar() {
    axios
      .get<Chamado[]>("http://localhost:5000/api/chamado/listar")
      .then((resposta) => {
        setChamados(resposta.data);
      });
  }

  function alterar(id: number) {
    axios
      .patch(`http://localhost:5000/api/chamado/alterar/${id}`)
      .then(() => {
        carregar();
      });
  }

  return (
    <div>
      <h1>Alterar Chamado</h1>
      <table border={1}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Descrição</th>
            <th>Criado em</th>
            <th>Status</th>
            <th>Alterar</th>
          </tr>
        </thead>
        <tbody>
          {chamados.map((chamado) => (
            <tr key={chamado.id}>
              <td>{chamado.id}</td>
              <td>{chamado.descricao}</td>
              <td>{chamado.criadoEm}</td>
              <td>{chamado.status}</td>
              <td>
                <button onClick={() => alterar(chamado.id!)}>
                  Alterar status
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AlterarChamado;
