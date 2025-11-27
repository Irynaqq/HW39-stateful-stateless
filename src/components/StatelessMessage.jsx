
function StatelessMessage({ title, description, accent }) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{description}</p>
      {accent && <p><strong>{accent}</strong></p>}
    </section>
  );
}

export default StatelessMessage;
