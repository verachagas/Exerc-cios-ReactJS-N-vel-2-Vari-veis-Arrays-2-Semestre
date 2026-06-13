import Card from "./Card";

function Comidas() {
  const comidas = ["Torta Holandesa", "Guacamole", "Sushi"];

  return (
    <Card titulo="Exercício 11">
      <p>Hoje eu quero comer {comidas[0]}</p>
    </Card>
  );
}

export default Comidas;