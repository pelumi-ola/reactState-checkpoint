import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: "John Doe",
        bio: "I am a passionate React developer who enjoys building web applications.",
        imgSrc:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
        profession: "Software Developer",
      },
      shows: false,
      timeSinceMounted: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMounted: prevState.timeSinceMounted + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { Person, shows, timeSinceMounted } = this.state;

    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h1>React State & Lifecycle Checkpoint</h1>

        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        <h3>Component mounted since: {timeSinceMounted} seconds</h3>

        {shows && (
          <div
            style={{
              marginTop: "20px",
              border: "1px solid #ccc",
              padding: "20px",
              borderRadius: "10px",
              width: "300px",
              margin: "20px auto",
            }}
          >
            <img
              src={Person.imgSrc}
              alt={Person.fullName}
              style={{
                width: "200px",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <h2>{Person.fullName}</h2>
            <p>
              <strong>Profession:</strong> {Person.profession}
            </p>
            <p>{Person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
