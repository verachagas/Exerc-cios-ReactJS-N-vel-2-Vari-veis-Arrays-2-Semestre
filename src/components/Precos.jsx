import Card from "./Card";

function Precos() {
  const precos = [15, 25, 30];

  return (
    <Card titulo="Exercício 7">
      <p>Preço do produto 1: R${precos[0]}</p>
      <p>Preço do produto 2: R${precos[1]}</p>
    </Card>
  );
}

export default Precos;