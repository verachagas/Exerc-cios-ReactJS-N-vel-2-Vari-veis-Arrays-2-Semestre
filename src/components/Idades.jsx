import Card from "./Card";

function Idades() {
  const idades = [13, 47, 50];

  return (
    <Card titulo="Exercício 9">
      <p>A soma das duas primeiras idades é: {idades[0] + idades[1]}</p>
    </Card>
  );
}

export default Idades;