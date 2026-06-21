import { useEffect, useState } from "react";
import "./App.css";

const Card = ({title}) => {
    const[hasLiked, setHasLiked] = useState(false);
    const[count, setCount] = useState(0);

    useEffect(() => {
      console.log(`${title} has been liked:${hasLiked}`);
    }, [hasLiked]);

    useEffect(() =>{
      console.log("Card rendered")
    } ,[]);
  return (
    <div className="card" onClick={()=> setCount(count +1)}>
      <h2>{title}  <br />  {count || null}</h2>
      <button onClick={()=> setHasLiked(!hasLiked)}>
        {hasLiked ? '❤️': '🤍'}
        </button>
    </div>
  )
};
const App = () => {
  return (
    <div className="card-container">
      
      <Card  title = {"Tom Holland"}/>
      <Card  title = {"Chris Wayne"}/>
      <Card  title = {"Tony Stark ,"}/>
    </div>
  );
};

export default App;
