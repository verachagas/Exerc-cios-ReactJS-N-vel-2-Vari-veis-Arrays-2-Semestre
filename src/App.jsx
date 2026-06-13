import "./App.css";

import Frutas from "./components/Frutas";
import DuasFrutas from "./components/DuasFrutas";
import Numeros from "./components/Numeros";
import SomaNumeros from "./components/SomaNumeros";
import Nomes from "./components/Nomes";
import Cidades from "./components/Cidades";
import Precos from "./components/Precos";
import Cores from "./components/Cores";
import Idades from "./components/Idades";
import Jogos from "./components/Jogos";
import Comidas from "./components/Comidas";
import Filmes from "./components/Filmes";
import Linguagens from "./components/Linguagens";
import Valores from "./components/Valores";
import Tarefas from "./components/Tarefas";

function App() {
  return (
    <>
      <h1 className="titulo">Exercícios ReactJS - Arrays</h1>

      <div className="container">
        <Frutas />
        <DuasFrutas />
        <Numeros />
        <SomaNumeros />
        <Nomes />
        <Cidades />
        <Precos />
        <Cores />
        <Idades />
        <Jogos />
        <Comidas />
        <Filmes />
        <Linguagens />
        <Valores />
        <Tarefas />
      </div>
    </>
  );
}

export default App;