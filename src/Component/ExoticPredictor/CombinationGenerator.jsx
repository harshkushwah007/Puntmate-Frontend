import React from "react";
import RaceCard from "../Cards/RaceCard";

const CombinationGenerator = () => {
  const repeatCount = 4;

  return (
    <div className="bg-[#1d1d1d] p-4 sm:p-6 rounded-xl w-full mx-auto">
      <h3 className="text-lg sm:text-xl font-semibold mb-2">
        Combination Generator
      </h3>
      <p className="text-xs sm:text-sm font-extralight text-gray-300 mb-4">
        Get random exotic bet combinations filtered by recent frequency
      </p>

      <div className="flex justify-center">
        <div className="bg-[#1D1D1D] p-4 sm:p-6 rounded-lg w-full max-w-md">
          <form className="space-y-4 w-full text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <label className="text-white">Bet Type:</label>
              <select
                className="bg-[#3F3F3F] text-center w-full sm:w-28 py-2 rounded-lg text-white"
                name="bet-type"
                id="bet-type"
              >
                <option value="quinella">Quinella</option>
                <option value="trifecta">Trifecta</option>
                <option value="first-four">First Four</option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <label className="text-white">
                Min. races since last occurrence:
              </label>
              <input
                className="bg-[#3F3F3F] text-center w-full sm:w-28 py-2 rounded-lg text-white"
                type="number"
                value="50"
                readOnly
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <label className="text-white">No. of combinations:</label>
              <input
                className="bg-[#3F3F3F] text-center w-full sm:w-28 py-2 rounded-lg text-white"
                type="number"
                value="4"
                readOnly
              />
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="bg-white px-10 sm:px-20 py-2 text-black rounded-lg text-xs sm:text-sm font-semibold hover:bg-gray-200"
              >
                Generate
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="relative p-4 bg-[#1D1D1D] pt-0 rounded-b-xl">
          <button
            onClick={() => {
              const container = document.getElementById("racecard-scroll");
              container.scrollBy({ left: -300, behavior: "smooth" });
            }}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/40 p-2 rounded-full text-white sm:hidden"
          >
            &#10094;
          </button>

          <button
            onClick={() => {
              const container = document.getElementById("racecard-scroll");
              container.scrollBy({ left: 300, behavior: "smooth" });
            }}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/40 p-2 rounded-full text-white sm:hidden"
          >
            &#10095;
          </button>
          <div
            id="racecard-scroll"
            className="flex gap-4 overflow-x-auto scroll-smooth sm:grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 sm:overflow-visible"
          >
            {[...Array(repeatCount)].map((_, index) => (
              <div key={index} className="flex-shrink-0 w-72 sm:w-full">
                <RaceCard key={index} />
              </div>
            ))}
          </div>
        </div>

    </div>
  );
};

export default CombinationGenerator;
