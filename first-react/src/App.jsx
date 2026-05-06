import { useState } from "react";
import "./App.css";

function App() {
    const name = "Joey";
    return (
        <>
            <h1>Our network is struggling!</h1>
            <p>That's too bad</p>
            <Greet name={name} />
            <TalkAboutThem
                name={name}
                descriptions={["Tall", "Pleasant", "Handsome", "Slacking off"]}
            />
        </>
    );
}

function Greet({ name }) {
  const style = {
    textDecoration: "underline",
  };
    return <h2 style={style}>Hello {name}</h2>;
}

function TalkAboutThem({ name, descriptions = ["Happy"] }) {
    const [index, setIndex] = useState(0);
    const [desc, setDesc] = useState(descriptions[index]);
    return (
        <>
            <p style={{color: "green"}}>
                {name} is {desc}
            </p>
            <button className="myButton"
                onClick={() => {
                    const newIdx = (index + 1) % descriptions.length;
                    setIndex(newIdx);
                    setDesc(descriptions[newIdx]);
                }}
            >
                Click me
            </button>
        </>
    );
}

export default App;
 