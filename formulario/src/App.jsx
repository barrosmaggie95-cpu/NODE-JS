import cabeçalho from "./scr/cabeçalho";
function App() {
  return (
    <div>
      <Cabeçalho />
      <h1>Olá, Mundo!</h1>
    </div>
  );
}

function cabeçalho() {  
  return (
    <header>
      <h1>Meu sistema</h1>
      <p>Bem-vindo ao meu sistema</p>
    </header>
  );
}
export default cabeçalho;


