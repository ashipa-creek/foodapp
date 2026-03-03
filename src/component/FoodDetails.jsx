import { useEffect, useState } from "react";
import styles from './foodDetails.module.css'
import ItemList from "./ItemList";
export default function FoodDetails({ foodId }) {
  const [food, setFood] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const URL = `https://api.spoonacular.com/recipes/${foodId}/information`;
  const API_KEY="d1fc780b5960418d8ca1da350a7ea129";
  useEffect(() => {
    async function fetchFood() {
      const res = await fetch(`${URL}?apiKey=${API_KEY}`);
      const data = await res.json();
      setFood(data);
      setIsLoading(false);
    }
    fetchFood();
  }, [foodId]);
  return (
    <div>
      <div className={styles.recipeCard}>
        <h1 className={styles.recipeName}>{food.title}</h1>
        <img src={food.image} alt="" className={styles.recipeImage}/>
        <div className={styles.recipeDetails}>
          <span>
            <strong>⌚{food.readyInMinutes} Minutes</strong>
          </span>
          <span>👨‍👩‍👧‍👦Serves {food.servings}</span>
          <span><strong>{food.vegetarian ? "🥕 Vegetarian" : "🥩 Non-Vegetarian"}</strong></span>
          <span><strong>{food.vegan ? "🐮 Vegan" : ""}</strong></span>
        </div>
        <div>
          💲<span><strong>{food.pricePerServing / 100} Per Serving</strong></span>
        </div>
      </div>
        <h2>Ingredients</h2>
        <ItemList food={food} isLoading={isLoading}/>
        <h2>Instructions</h2>
        <div className={styles.recipeInstructions}>
          <ol>
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          food.analyzedInstructions[0].steps.map((step) => <li>{step.step}</li>)
        )}
        </ol>
      </div>
    </div>
  );
}
