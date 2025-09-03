import React from "react";

export const Exersice05 = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="w-[300px] h-[200px] bg-sky-200 rounded-lg p-4">
        <div className="relative w-full h-full bg-sky-300 p-4 rounded">
          <p className="text-sky-800">Relative parent</p>

          <div className="absolute bottom-4 left-4 bg-sky-500 text-white px-3 py-2 rounded-md shadow-md">
            Absolute child
          </div>
        </div>
      </div>
    </div>
  );
};
