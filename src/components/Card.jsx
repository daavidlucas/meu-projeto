function Card({ titulo, descricao }) {
  return (
    <section className="card">
      <h2>{titulo}</h2>
      <p>{descricao}</p>
    </section>
  )
}

export default Card
