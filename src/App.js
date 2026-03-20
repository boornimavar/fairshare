import { useState } from "react";
import "./App.css";

function Friends() {
  const [friend, setFriend] = useState(false);
  const [name, setName] = useState("");
  const [img, setImg] = useState("");
  const [friends, setFriends] = useState([]);
  let data = {
    name: name,
    img: img,
  };

  function add() {
    setFriends((prev) => [...prev, data]);
    setFriend(!friend);
    setName("");
    setImg("");
  }

  function close() {
    setFriend(!friend);
    setName("");
    setImg("");
  }

  return (
    <div>
      <button className="add" onClick={() => setFriend(!friend)}>
        Add Friend
      </button>

      {friend && (
        <div>
          <label>name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label>image</label>
          <input
            type="url"
            value={img}
            onChange={(e) => setImg(e.target.value)}
          />
          <button onClick={add}>Add</button>
          <button onClick={close}>Close</button>
        </div>
      )}

      {friends &&
        friends.map((f, index) => (
          <div key={index}>
            <p>{f.name}</p>
            {f.img && <img src={f.img} alt={f.name} />}
          </div>
        ))}
    </div>
  );
}

function split() {}

function App() {
  return (
    <div className="App">
      <Friends />
    </div>
  );
}

export default App;
