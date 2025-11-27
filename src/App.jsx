import "./index.css";

import StatefulCounter from "./components/StatefulCounter";
import StatelessMessage from "./components/StatelessMessage";
import ClassCounter from "./components/ClassCounter";

function App() {
  return (
    <div className="container">
      <div className="card">
        <h1>React: Stateful vs Stateless компоненти</h1>

        <section>
          <StatelessMessage
            title="Stateless компонент"
            description="Цей компонент не має власного стану. Він просто отримує дані через props та відображає їх."
            accent="Його зручно використовувати для відмалювання UI без логіки."
          />
        </section>

        <section>
          <StatefulCounter />
        </section>

        <section>
          <ClassCounter label="Класовий компонент з власним станом (опціональне завдання)" />
        </section>
      </div>
    </div>
  );
}

export default App;
