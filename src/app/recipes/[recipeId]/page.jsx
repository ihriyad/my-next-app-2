import React from "react";

const RecipeDetailsPage = async ({ params }) => {
  const { recipeId } = await params;
  const res = await fetch(`https://dummyjson.com/recipes/${recipeId}`);
  const data = await res.json();
  //   console.log("this is details", data);
  const { name, instructions } = data;
  return (
    <div>
      <h2 className="text-center text-4xl text-yellow-200">Details:</h2>
      <h2>{name}</h2>
      <div>
        {instructions.map((text, index) => (
          <li key={index}>{text}</li>
        ))}
      </div>
    </div>
  );
};

export default RecipeDetailsPage;
