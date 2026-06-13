import Card from "./Card";

function Nomes() {
  const nomes = ["Vera", "Natalia", "Felipe"];

  return (
    <Card titulo="Exercício 5">
      <p>Aluno 1: {nomes[0]}</p>
      <p>Aluno 2: {nomes[1]}</p>
      <p>Aluno 3: {nomes[2]}</p>
    </Card>
  );
}

export default Nomes;