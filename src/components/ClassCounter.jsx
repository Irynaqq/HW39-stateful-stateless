import { Component } from 'react';

class ClassCounter extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
  }

  handleIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  handleReset = () => {
    this.setState({ count: 0 });
  };

  render() {
    const { label } = this.props;
    const { count } = this.state;

    return (
      <section>
        <h2>Class компонент</h2>
        {label && <p>{label}</p>}
        <p>Поточне значення: {count}</p>
        <button className="small" onClick={this.handleIncrement}>+1</button>
        <button onClick={this.handleReset}>Скинути</button>
      </section>
    );
  }
}

export default ClassCounter;
