import Card from "./Card";

function Cores() {
  const cores = ["Cinza", "Laranja", "Verde"];

  return (
    <Card titulo="Exercício 8">
      <p>
        Minhas cores favoritas são:
        <br />
        {cores[0]}, {cores[1]} e {cores[2]}
      </p>
    </Card>
  );
}

export default Cores;