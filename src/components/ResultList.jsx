import "./ResultList.css";

export default function ResultList({ dados }) {
  return (

    <ul className="lista">

      {dados.map((item) => (

        <li key={item.mes}>
          Mês {item.mes}: <strong>R$ {item.valor}</strong>
        </li>
        
      ))}

    </ul>

  );
}
