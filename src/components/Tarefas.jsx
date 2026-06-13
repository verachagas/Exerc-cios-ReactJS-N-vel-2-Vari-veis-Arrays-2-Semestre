import Card from "./Card";

function Tarefas() {
  const tarefas = [
    "Estudar React",
    "Fazer exercícios",
    "Praticar código",
  ];

  return (
    <Card titulo="Exercício 15">
      <h3>Minhas tarefas hoje:</h3>

      <p>1 - {tarefas[0]}</p>
      <p>2 - {tarefas[1]}</p>
      <p>3 - {tarefas[2]}</p>
    </Card>
  );
}

export default Tarefas;