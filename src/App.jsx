import { useState } from "react";
import { Plane , Trash2 , Mountain, Waves, Building2 } from "lucide-react";
const data = [
  { id: 1, description: "charger", quantity: 1, packed: false },
  { id: 2, description: "shirt", quantity: 4, packed: false },
];

function App() {
  const [items, setItems] = useState(data);

  function handelAdditem(item) {
    setItems([...items, item]);
  }

  function handeldeleteitem(id){
    setItems(items.filter((item) => id !== item.id) )

  }

  function handelToggelitem(id){
setItems(items.map((item) => item.id === id ? {...item , packed : !item.packed} : item ))
  }

  function resetitems (){
    const confirmed = window.confirm("Are You Sure About Reset The List ? ")

    if(confirmed) setItems([]);
  }
  return (
    <div className="app">
      <Header />
      <Places />
      <Form onAddItem={handelAdditem}
       />
      <PackingList items={items}
      onDeleteItem={handeldeleteitem} 
      onTaggelItem={handelToggelitem}
      onResetItem={resetitems} />
      <Stats items={items}/>
    </div>
  );
}
function Header() {
  return(
    
   
     <h1>
      <Plane className="plane" size={44} /> Far away
    </h1>
  );
}
const places = [
  { id: 1, name: "mountains", Icon: Mountain, color: "mountains" },
  { id: 2, name: "beach", Icon: Waves, color: "beach" },
  { id: 3, name: "city", Icon: Building2, color: "city" },
];

function Places() {
  return (
    <div className="places">
      {places.map(({ id, name, Icon, color }) => (
        <div className={`place ${color}`} key={id}>
          <Icon size={26} /> {name}
        </div>
      ))}
    </div>
  );
}

function Form({ onAddItem }) {
  const [description, setdescription] = useState("");
  const [quantity, setquantity] = useState(1);

  //sumbit new item to list 
  function handelSumbititem(e) {
    e.preventDefault();
    if (!description.trim()) return;
    const newitem = {
      id: Date.now(),
      description: description.trim(),
      quantity: quantity,
      packed: false,
    };

    onAddItem(newitem);

    //make the input and select quantity empty 
    setdescription("");
    setquantity(1);
  }
  return (
    <form onSubmit={handelSumbititem}>
      <h1>What We Need For This Trip? </h1>
      <input
        type="text"
        value={description}
        onChange={(e) => setdescription(e.target.value)}
        placeholder="item ..."
      />
      <select
        value={quantity}
        onChange={(e) => setquantity(Number(e.target.value))}
      >
        {Array.from({ length: 15 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <button>ADD</button>
    </form>
  );
}
function PackingList({ items , onDeleteItem ,onTaggelItem , onResetItem }) {
  const [sortby , setsortby ] = useState("input")
  let sortitem ;
  if(sortby === "input") sortitem = items;
  if(sortby === "description") sortitem = items.slice().sort((a , b)=> a.description.localeCompare(b.description))
  if(sortby === "packed") sortitem = items.slice().sort((a , b)=> Number(a.packed) - Number(b.packed))

  return (
    <div >
      <ul>
        {sortitem.map((item) =>
           <Item item={item} key={item.id}   
           onDeleteItem={onDeleteItem} 
           onTaggelItem={onTaggelItem}
          />)} 
      </ul>
      <div  className="actions">

      <button onClick={onResetItem}>Clear List</button>
      <select value={sortby} onChange={(e) => setsortby((e.target.value))}>
        <option value="input" >Sort by input order</option>
        <option value="description">Sort by description</option>
        <option value="packed">Sort by packed status</option>
      </select>
      </div>
    </div>
  );
}

function Item({ item ,onDeleteItem ,onTaggelItem}) {
  return (
    <li>
<input type="checkbox"  checked={item.packed} onChange={()=>onTaggelItem(item.id)} />
<span className={item.packed ? "packed" : ""}>
      {item.quantity} {item.description}
</span>
<button onClick={() => onDeleteItem(item.id)} aria-label="Delete item">
  <Trash2 size={20} />
</button>
    </li>
  );
}

function Stats({items}) {
  const numpacked = items.filter((e) => e.packed).length
  const percent = Math.round((numpacked / items.length) * 100);
  if (percent === 100) return <p className="stats">You are ready to go ✈️</p> 
  return(
    <div className="stats">
      
      
      {
        (!items.length) ? <p>Start adding items to your packing list 🧳</p> :
        (<p>You have {items.length} items on your list, and you already packed {numpacked} ({percent}%)</p>)
      }
    </div>
  )
}
export default App;
