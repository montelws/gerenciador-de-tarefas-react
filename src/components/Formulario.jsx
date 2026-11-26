import { useState } from "react";

function Formulario({ adicionarTarefa }) {
  const [texto, setTexto] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (texto.trim() === "") return;

    adicionarTarefa(texto);
    setTexto("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Digite uma tarefa..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button type="submit">
        Adicionar
      </button>
    </form>
  );
}

export default Formulario;