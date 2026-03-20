import { useState } from "react";
import "./App.css";

function App() {
  const [friends, setFriends] = useState([]);
  return (
    <div className="App">
      <Top setFriends={setFriends} />
      <Friends friends={friends} setFriends={setFriends} />
      <Split />
    </div>
  );
}

function Top({ setFriends }) {
  const [friend, setFriend] = useState(false);
  const [name, setName] = useState("");
  const [img, setImg] = useState("");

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
    </div>
  );
}

function Friends({ friends }) {
  return (
    <div>
      {friends &&
        friends.map((f, index) => (
          <div key={index}>
            <p>{f.name}</p>
            {f.img && <img src={f.img} alt={f.name} />}
            <button>select</button>
          </div>
        ))}
    </div>
  );
}

function Split() {
  return (
    <div className="bill">
      <label htmlFor="bill">bill value</label>
      <input type="number" />
      <label htmlFor="my expense">my expense</label>
      <input type="number" />
      <label htmlFor="friend expense">friend expense</label>
      <input type="number" />
      <label htmlFor="biller">who is paying</label>
      <select>
        <option>you</option>
        <option>friend</option>
      </select>
    </div>
  );
}

export default App;
