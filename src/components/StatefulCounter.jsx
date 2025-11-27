import { useState } from 'react';

function StatefulCounter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCount((prev) => prev - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <section>
      <h2>Stateful компонент: лічильник</h2>
      <p>Поточне значення: {count}</p>
      <button className="small" onClick={handleIncrement}>+1</button>
      <button className="small" onClick={handleDecrement}>-1</button>
      <button onClick={handleReset}>Скинути</button>
    </section>
  );
}

export default StatefulCounter;
