import Recipes from "@/components/recipes/Recipes";
import React from "react";

const RecipesPage = async () => {
  const res = await fetch("https://dummyjson.com/recipes");
  const data = await res.json();
  return (
    <div>
      <h2 className="text-cyan-300 text-center">All recipes here</h2>
      <p>Total recipes: {data.recipes.length}</p>

      <div className="grid grid-cols-3 gap-6">
        {data.recipes.map((recipe) => (
          <Recipes key={recipe.id} recipe={recipe}></Recipes>
        ))}
      </div>
    </div>
  );
};

export default RecipesPage;
