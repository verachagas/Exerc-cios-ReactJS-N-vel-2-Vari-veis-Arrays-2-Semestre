import Card from "./Card";

function Linguagens() {
  const linguagens = ["JavaScript", "Python", "Java", "C#"];

  return (
    <Card titulo="Exercício 13">
      <p>Primeira linguagem: {linguagens[0]}</p>
      <p>Última linguagem: {linguagens[3]}</p>
    </Card>
  );
}

export default Linguagens;