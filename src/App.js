import { useState } from "react";
import "./App.css";

function App() {
  const [friends, setFriends] = useState([]);

  return (
    <div className="App">
      <Top setFriends={setFriends} />
      <Friends friends={friends} setFriends={setFriends} />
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
    isOpen: false,
    balance: 0,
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

function Friends({ friends, setFriends }) {
  function toggle(index) {
    setFriends((prev) =>
      prev.map((f, i) => (i === index ? { ...f, isOpen: !f.isOpen } : f)),
    );
  }
  return (
    <div>
      {friends &&
        friends.map((f, index) => (
          <div key={index}>
            <p>{f.name}</p>
            <p>
              {f.balance > 0 && `${f.name} owes you $${f.balance}`}
              {f.balance < 0 && `You owe ${f.name} $${Math.abs(f.balance)}`}
              {f.balance === 0 && `You and ${f.name} are even`}
            </p>
            {f.img && <img src={f.img} alt={f.name} />}
            <button onClick={() => toggle(index)}>
              {f.isOpen ? "close" : "select"}
            </button>

            {f.isOpen && (
              <Split friend={f} index={index} setFriends={setFriends} />
            )}
          </div>
        ))}
    </div>
  );
}

function Split({ pickedf, setFriends, index }) {
  const [payer, setPayer] = useState("You");
  const [bill, setBill] = useState(0);
  const [expense1, setExpense1] = useState(0);
  const [expense2, setExpense2] = useState(0);

  function splitBill() {
    let balance;

    if (payer === "You") {
      balance = expense2;
    } else {
      balance = -expense1;
    }

    setFriends((prev) =>
      prev.map((f, i) => (i === index ? { ...f, balance, isOpen: false } : f)),
    );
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
