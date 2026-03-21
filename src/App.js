import { useState } from "react";
import "./App.css";

function App() {
  const [friends, setFriends] = useState([]);
  const [pick, setPick] = useState("select");
  const [update, setUpdate] = useState(null);
  return (
    <div className="App">
      <Top setFriends={setFriends} />
      <Friends
        friends={friends}
        setFriends={setFriends}
        pick={pick}
        setPick={setPick}
        update={update}
        setUpdate={setUpdate}
      />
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

function Friends({ friends, pick, setPick, update }) {
  function choose() {
    if (pick === "select") setPick("close");
    if (pick === "close") setPick("select");
  }
  return (
    <div>
      {friends &&
        friends.map((f, index) => (
          <div key={index}>
            <p>{f.name}</p>
            {f.img && <img src={f.img} alt={f.name} />}
            <button onClick={choose}>{pick}</button>
            {update && <p>{update}</p>}
            {pick !== "select" && <Split pick={pick} pickedf={f.name} />}
          </div>
        ))}
    </div>
  );
}

function Split({ pickedf, update, setUpdate }) {
  const [payer, setPayer] = useState("You");
  const [bill, setBill] = useState(0);
  const [expense1, setExpense1] = useState(0);
  const [expense2, setExpense2] = useState(0);

  function splitBill() {
    if (payer === "you") {
      setUpdate(`${pickedf} owe you ${expense2}`);
    } else {
      setUpdate(`${payer} owe ${pickedf} ${expense1}`);
    }
  }

  return (
    <div className="bill">
      <label htmlFor="bill">bill value</label>
      <input
        type="number"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />
      <label htmlFor="my expense">my expense</label>
      <input
        value={expense1}
        type="number"
        onChange={(e) => setExpense1(Number(e.target.value))}
      />
      <label htmlFor="friend expense">friend expense</label>
      <input
        value={expense2}
        type="number"
        onChange={(e) => setExpense2(Number(e.target.value))}
      />
      <label htmlFor="biller">who is paying</label>
      <select onChange={(e) => setPayer(e.target.value)}>
        <option value={payer}>{payer} </option>
        <option value={pickedf}>{pickedf} </option>
      </select>
      <button onClick={splitBill}>split</button>
    </div>
  );
}

export default App;
