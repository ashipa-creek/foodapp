import { useEffect, useState } from "react";
import styles from './search.module.css';
const URL="https://api.spoonacular.com/recipes/complexSearch";
const API_KEY="d1fc780b5960418d8ca1da350a7ea129";
export default function Search({setFoodData}) {
  const [query, setQuery] = useState("Pizza");
  useEffect(()=>{
    async function fetchFood(){
     const res= await fetch(`${URL}?query=${query}`,
      {
        headers: {
          "x-api-key": API_KEY
        }
      });
      const data= await res.json();
      setFoodData(data.results);
    }
    fetchFood();
  },[query]);
  return (
    <div className={styles.searchContainer}>
      <input
        className={styles.input}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}
