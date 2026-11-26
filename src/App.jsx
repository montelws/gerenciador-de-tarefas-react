import { useState, useEffect } from "react";
import Formulario from "./components/Formulario";
import Lista from "./components/Lista";
import "./App.css";
import Cronometro from "./components/Cronometro";

function App() {
  const [tarefas, setTarefas] = useState([]);

  // Adicionar tarefa
  function adicionarTarefa(texto) {
    const novaTarefa = {
      id: Date.now(),
      texto: texto,
      concluida: false,
    };

    setTarefas((prev) => [...prev, novaTarefa]);
  }

  // Concluir tarefa
  function concluirTarefa(id) {
    setTarefas((prev) =>
      prev.map((tarefa) =>
        tarefa.id === id
          ? { ...tarefa, concluida: !tarefa.concluida }
          : tarefa
      )
    );
  }

  // Remover tarefa
  function removerTarefa(id) {
    setTarefas((prev) =>
      prev.filter((tarefa) => tarefa.id !== id)
    );
  }

  // Contar tarefas pendentes
  const pendentes = tarefas.filter(
    (tarefa) => !tarefa.concluida
  ).length;

  // Atualizar título da página
  useEffect(() => {
    document.title = `${pendentes} tarefas pendentes`;
  }, [pendentes]);

  return (
    <div className="container">
      <h1>Gerenciador de Tarefas</h1>

      <p>Você possui {pendentes} tarefa(s) pendente(s).</p>

      <Formulario adicionarTarefa={adicionarTarefa} />

      <Lista
        tarefas={tarefas}
        concluirTarefa={concluirTarefa}
        removerTarefa={removerTarefa}
      />
      <Cronometro />
    </div>
  );
}

export default App;