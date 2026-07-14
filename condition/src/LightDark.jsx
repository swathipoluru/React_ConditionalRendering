import { Component } from "react";

class LightDark extends Component {
  constructor() {
    super(); // ✅ required
    this.state = {
      theme: false // false = light, true = dark
    };
  }

  change() {
    this.setState({ theme: !this.state.theme });
  }

  render() {
    const themeStyle = {
      backgroundColor: this.state.theme ? "black" : "white",
      color: this.state.theme ? "white" : "black",
      width: "100vw",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column"
    };

    return (
      <div style={themeStyle}>
        <h3>Current Mode: {this.state.theme ? "Dark" : "Light"}</h3>
        <button onClick={() => this.change()}>
          Switch to {this.state.theme ? "Light" : "Dark"} Mode
        </button>
      </div>
    );
  }
}

export default LightDark;
