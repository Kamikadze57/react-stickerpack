import "./App.css";
import { Component } from "react";
import Choiсe from "./Components/Choice/Choice";
import StickerList from "./Components/StickerList/StickerList";

class App extends Component {
  state = {
    chosenElement: null,
  };
  choseElement = (event) => {
    const item = event.target.closest("li");
    this.setState({ chosenElement: item.dataset.info }, () => {
      console.log(this.state.chosenElement);
    });
  };
  render() {
    return (
      <div className="app">
        <Choiсe info={this.state.chosenElement} />
        <StickerList method={this.choseElement} />
      </div>
    );
  }
}

export default App;
