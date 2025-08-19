import React from "react";

const Entries = () => {
  return (
    <div>
      <div className="flex flex-col gap-1 py-4">
        {[1, 2, 3, 4].map((round) => (
          <div
            key={round}
            className="flex flex-col sm:flex-row sm:justify-around sm:items-center bg-[#565656] p-2 w-full "
          >
            <p className="text-white font-medium text-sm sm:text-base text-center sm:text-left mb-2 sm:mb-0">
              {round} {round === 1 ? "st" : round === 2 ? "nd" : round === 3 ? "rd" : "th"}
            </p>
            <div className="flex flex-wrap justify-center gap-1 sm:gap-2 text-[10px] sm:text-sm">
              <span className="px-2 py-1 bg-red-700 text-white">1</span>
              <span className="px-2 py-1 bg-black text-white">2</span>
              <span className="px-2 py-1 border border-white text-white">3</span>
              <span className="px-2 py-1 bg-blue-800 text-white">4</span>
              <span className="px-2 py-1 bg-green-500 text-white">5</span>
              <span className="px-2 py-1 bg-green-900 text-white">6</span>
              <span className="px-2 py-1 bg-blue-400 text-white">7</span>
              <span className="px-2 py-1 bg-pink-400 text-white">8</span>
              <span className="px-2 py-1 bg-green-700 text-white">9</span>
              <span className="px-2 py-1 bg-red-500 text-white">10</span>
              <span className="px-2 py-1 bg-orange-500 text-white">11</span>
              <span className="px-2 py-1 bg-blue-300 text-white">12</span>
            </div>
          </div>
        ))}

        <div className="flex justify-center items-center mt-4">
          <button
            type="submit"
            className="bg-white px-10 sm:px-20 py-2 text-black rounded-lg text-xs sm:text-sm font-semibold hover:bg-gray-200 transition"
          >
            Analyse
          </button>
        </div>
      </div>
    </div>
  );
};

export default Entries;
