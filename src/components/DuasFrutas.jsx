import Card from "./Card";

function DuasFrutas() {
  const frutas = ["Mexerica", "Banana", "Uva"];

  return (
    <Card titulo="Exercício 2">
      <p>Eu gosto de {frutas[1]} e {frutas[2]}</p>
    </Card>
  );
}

export default DuasFrutas;