import Card from "./Card";

function Valores() {
  const valores = [2, 4, 6];

  return (
    <Card titulo="Exercício 14">
      <p>Resultado: {valores[0] + valores[1] + valores[2]}</p>
    </Card>
  );
}

export default Valores;