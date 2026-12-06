function Lista({ itens }) {
  return (
    <ul>
      {itens.map((item) => (
        // A key identifica cada item; aqui os textos não se repetem
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default Lista
