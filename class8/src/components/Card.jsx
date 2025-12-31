import React, { useState } from "react";

const Card = (props) => {
  console.log(props);

  return (
    <div className="relative max-w-xs w-full p-6 border rounded-lg shadow-sm bg-white" id={props.id}>



      <div className="flex flex-col items-center">
        <img
          className="w-24 h-24 mb-6 rounded-full object-cover"
          src={props.image}
          alt={props.username}
        />

        <h5 className="mb-0.5 text-xl font-semibold tracking-tight text-zinc-900">
          {props.username}
        </h5>

        <span className="text-sm text-gray-500">
          {props.role}
        </span>

        <div className="flex mt-4 gap-4">
          <button className="inline-flex items-center text-white bg-blue-600 hover:bg-blue-700 rounded-md text-sm px-4 py-2.5 cursor-pointer">
            Follow me
          </button>

          <button className="inline-flex items-center text-red-700 bg-red-200 hover:bg-red-300 rounded-md text-sm px-4 py-2.5 cursor-pointer"
            onClick={() => {
              props.funDeleteElm(props.id)
            }}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
