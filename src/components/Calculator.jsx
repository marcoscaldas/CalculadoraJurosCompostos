import { useState } from "react";
import ResultList from "./ResultList";
import "./Calculator.css";

export default function Calculator() {
  const [capital, setCapital] = useState("");
  const [juros, setJuros] = useState("");
  const [tempo, setTempo] = useState("");
  const [aporte, setAporte] = useState("");

  const [resultadoFinal, setResultadoFinal] = useState(null);
  const [evolucao, setEvolucao] = useState([]);

  function calcular() {
    const cap = parseFloat(capital);
    const jur = parseFloat(juros);
    const mes = parseInt(tempo);
    const ap = parseFloat(aporte) || 0;

    if (isNaN(cap) || isNaN(jur) || isNaN(mes) || cap <= 0 || jur < 0 || mes <= 0) {
      alert("Preencha os campos corretamente.");      
      return 
    }



    let montante = cap;
    let totalAportado = 0;
    const lista = [];

    for (let i = 1; i <= mes; i++) {
      montante += ap;
      totalAportado += ap;
      montante *= 1 + jur / 100;

      lista.push({
        mes: i,
        valor: montante.toFixed(2),
      });
    }

    const jurosGanhos = montante - cap - totalAportado;

    setResultadoFinal({
      valorFinal: montante.toFixed(2),
      totalInvestido: (cap + totalAportado).toFixed(2),
      jurosGanhos: jurosGanhos.toFixed(2),
    });

    setEvolucao(lista);
  }


  return (
    <div className="calculator-container">
      <h1>Calculadora de Juros Compostos</h1>

      <div className="input-group">
        <label>Valor Inicial (R$):</label>
        <input
          type="number"
          value={capital}
          onChange={(e) => setCapital(e.target.value)}
        />

        <label>Taxa de Juros (% ao mês):</label>
        <input
          type="number"
          value={juros}
          onChange={(e) => setJuros(e.target.value)}
        />

        <label>Tempo (meses):</label>
        <input
          type="number"
          value={tempo}
          onChange={(e) => setTempo(e.target.value)}
        />

        <label>Aporte Mensal (R$):</label>
        <input
          type="number"
          value={aporte}
          onChange={(e) => setAporte(e.target.value)}
        />

        <button onClick={calcular}>Calcular</button>
      </div>

      {resultadoFinal && typeof resultadoFinal === "object" && (
        <div className="resultado">
          <p>
            Valor Final: <strong>R$ {resultadoFinal.valorFinal}</strong>
          </p>
          <p>Total Investido: R$ {resultadoFinal.totalInvestido}</p>
          <p>Juros Ganhos: R$ {resultadoFinal.jurosGanhos}</p>
        </div>
      )}

      <h2 style={{ marginTop:50, textAlign: "center"}}>Evolução Mensal</h2>
      <ResultList dados={evolucao} />
    </div>
  );
}
