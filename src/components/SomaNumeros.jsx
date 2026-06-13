import Card from "./Card";

function SomaNumeros() {
  const numeros = [11, 10, 25];

  return (
    <Card titulo="Exercício 4">
      <p>Resultado da soma: {numeros[0] + numeros[1] + numeros[2]}</p>
    </Card>
  );
}

export default SomaNumeros;