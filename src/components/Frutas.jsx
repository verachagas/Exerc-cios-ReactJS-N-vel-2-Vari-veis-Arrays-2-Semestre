import Card from "./Card";

function Frutas() {
  const frutas = ["Mexerica", "Banana", "Uva"];

  return (
    <Card titulo="Exercício 1">
      <p>Primeira fruta: {frutas[0]}</p>
    </Card>
  );
}

export default Frutas;