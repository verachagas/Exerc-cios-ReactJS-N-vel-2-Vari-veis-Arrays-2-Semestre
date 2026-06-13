import Card from "./Card";

function Filmes() {
  const filmes = ["Menina de Ouro", "O Código da Vince", "A viagem de Chihiro", "Sobrenatural"];

  return (
    <Card titulo="Exercício 12">
      <p>Quantidade de filmes: {filmes.length}</p>
    </Card>
  );
}

export default Filmes;