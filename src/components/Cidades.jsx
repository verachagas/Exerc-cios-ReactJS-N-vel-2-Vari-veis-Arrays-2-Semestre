import Card from "./Card";

function Cidades() {
  const cidades = ["São Paulo", "Rio", "Olinda"];

  return (
    <Card titulo="Exercício 6">
      <p>Minha cidade favorita é {cidades[1]}</p>
    </Card>
  );
}

export default Cidades;