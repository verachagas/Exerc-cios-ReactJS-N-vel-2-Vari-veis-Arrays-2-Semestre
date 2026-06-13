import Card from "./Card";

function Numeros() {
  const numeros = [20, 30, 40];

  return (
    <Card titulo="Exercício 3">
      <p>Primeiro número: {numeros[0]}</p>
      <p>Segundo número: {numeros[1]}</p>
    </Card>
  );
}

export default Numeros;

