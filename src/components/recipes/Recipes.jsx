import Image from "next/image";
import Link from "next/link";
import React from "react";

const Recipes = ({recipe}) => {
    const {name, ingredients, image} = recipe;
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
       <Image src={image} height="200" alt="food image" width="300"></Image>
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {name}
          <div className="badge badge-secondary">hot</div>
        </h2>
        <div>
            {ingredients.map((data, index)=><li key={index}>{data}</li>)}
        </div>
        <div className="card-actions justify-end">
          <Link href={`/recipes/${recipe.id}`}>
          
        Show Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Recipes;
