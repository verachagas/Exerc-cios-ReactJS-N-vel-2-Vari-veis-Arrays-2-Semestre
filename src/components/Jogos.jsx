import Card from "./Card";

function Jogos() {
  const jogos = ["Pac-Man", "Fruit Ninja", "Snake Game"];

  return (
    <Card titulo="Exercício 10">
      <p>Meu jogo favorito é {jogos[2]}</p>
    </Card>
  );
}

export default Jogos;