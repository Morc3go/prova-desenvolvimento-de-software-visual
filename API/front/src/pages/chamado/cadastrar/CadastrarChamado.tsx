import { useState } from "react";
import axios from "axios";
import { Chamado } from "../../../models/Chamado";

function CadastrarChamado() {
  const [descricao, setDescricao] = useState("");

  function cadastrar(e: React.FormEvent) {
    e.preventDefault();

    const chamado: Chamado = {
      descricao: descricao,
      status: "Aberto",
    };

    axios
      .post("http://localhost:5000/api/chamado/cadastrar", chamado)
      .then(() => {
        alert("Chamado cadastrado!");
        setDescricao("");
      });
  }

  return (
    <div>
      <h1>Cadastrar Chamado</h1>
      <form onSubmit={cadastrar}>
        <label>Descrição:</label>
        <input
          type="text"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}

export default CadastrarChamado;
