import React, { useState } from "react";
import ResultInput from "./ResultInput";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../CustomDatePicker.css";
import { PiCalendarDotsBold } from "react-icons/pi";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import ResultExpandable from "./ResultExpandable";
import { resultData } from "./data";

const ResultSection = () => {
  const [date, setDate] = useState(null);
  const [open, setOpen] = useState(false);
  const [expandedRow, setExpandedRow] = useState(null);

  // const columns = ["Date", "Game", "", "Entries"];

//   const resultData = [
//   {
//     id: 1,
//     date: "01/01/25",
//     game: "Game 816",
//     entries: [12, 9, 5, 4],
//     win: "$6.89",
//     place: "$1.26",
//     positions: [
//       { label: "1st", number: 12 },
//       { label: "2nd", number: 9 },
//       { label: "3rd", number: 5 },
//       { label: "4th", number: 4 },
//     ],
//     exotic: {
//       Quinella: [12, 9],
//       Exacta: [12, 9],
//       Trifecta: [12, 9, 5],
//       FirstFour: [12, 9, 5, 4],
//     },
//     dividends: {
//       Quinella: "$4.36",
//       Exacta: "$7.56",
//       Trifecta: "$28.42",
//       FirstFour: "$65.23",
//     },
//   },
//   {
//     id: 2,
//     date: "01/01/25",
//     game: "Game 815",
//     entries: [5, 3, 6, 1],
//     win: "$3.52",
//     place: "$1.12",
//     positions: [
//       { label: "1st", number: 5 },
//       { label: "2nd", number: 3 },
//       { label: "3rd", number: 6 },
//       { label: "4th", number: 1 },
//     ],
//     exotic: {
//       Quinella: [5, 3],
//       Exacta: [5, 3],
//       Trifecta: [5, 3, 6],
//       FirstFour: [5, 3, 6, 1],
//     },
//     dividends: {
//       Quinella: "$3.12",
//       Exacta: "$6.23",
//       Trifecta: "$22.41",
//       FirstFour: "$48.09",
//     },
//   },
// ];


  const data = [
    {
      date: "01/01/25",
      game: "Game 01",
      entries: [12, 9, 5, 4],
      details: "Expanded result: 23, 45, 67, 89",
    },
    {
      date: "01/01/25",
      game: "Game 02",
      entries: [7, 8, 3, 1],
      details: "Expanded result: 11, 22, 33, 44",
    },
    {
      date: "01/01/25",
      game: "Game 03",
      entries: [5, 9, 1, 0],
      details: "Expanded result: 55, 66, 77, 88",
    },
    {
      date: "01/01/25",
      game: "Game 01",
      entries: [12, 9, 5, 4],
      details: "Expanded result: 23, 45, 67, 89",
    },
    {
      date: "01/01/25",
      game: "Game 02",
      entries: [7, 8, 3, 1],
      details: "Expanded result: 11, 22, 33, 44",
    },
    {
      date: "01/01/25",
      game: "Game 03",
      entries: [5, 9, 1, 0],
      details: "Expanded result: 55, 66, 77, 88",
    },
    {
      date: "01/01/25",
      game: "Game 01",
      entries: [12, 9, 5, 4],
      details: "Expanded result: 23, 45, 67, 89",
    },
    {
      date: "01/01/25",
      game: "Game 02",
      entries: [7, 8, 3, 1],
      details: "Expanded result: 11, 22, 33, 44",
    },
    {
      date: "01/01/25",
      game: "Game 03",
      entries: [5, 9, 1, 0],
      details: "Expanded result: 55, 66, 77, 88",
    },
  ];
  const expandableData = [
    {
      title: "Position",
      data: [
        { label: "1st", value: "12" },
        { label: "2nd", value: "9" },
        { label: "3rd", value: "5" },
        { label: "4th", value: "4" },
      ],
    },
    {
      title: "Win / Place",
      data: [
        { label: "Win", value: "$6.89" },
        { label: "Place", value: "$2.03" },
      ],
    },
    {
      title: "Exotic Results",
      data: [
        { label: "Quinella", value: "$1.26", icons: ["green", "9"] },
        { label: "Exacta", value: "$2.03", icons: ["12", "green"] },
        { label: "Trifecta", value: "$2.03", icons: ["green", "5"] },
        {
          label: "First Four",
          value: "$2.03",
          icons: ["12", "green", "5", "4"],
        },
      ],
    },
  ];

  const preparedData = [];

  data.forEach((item, index) => {
    const isExpanded = expandedRow === index;
    preparedData.push([
      item.date,
      item.game,
      "",
      <div className="flex gap-1 justify-center items-center flex-wrap sm:flex-nowrap">
        {item.entries.map((num, idx) => (
          <span
            key={idx}
            className={`px-2 py-1 text-xs font-semibold ${
              idx === 0
                ? "bg-[#39A4ED]"
                : idx === 1
                ? "bg-[#19862F]"
                : idx === 2
                ? "bg-[#FDF000]"
                : "bg-[#134080]"
            }`}
          >
            {num}
          </span>
        ))}
        <button
          onClick={() =>
            setExpandedRow((prev) => (prev === index ? null : index))
          }
          className="ml-3"
        >
          {isExpanded ? <FaAngleUp /> : <FaAngleDown />}
        </button>
      </div>,
    ]);

    if (isExpanded) {
      preparedData.push([
        "",
        "",
        "",
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 text-white bg-[#1F1F1F] rounded-xl">
          {expandableData.map((section, sectionIdx) => (
            <div
              key={sectionIdx}
              className="bg-[#2E2E2E] p-4 rounded-2xl shadow-sm border border-[#3f3f3f]"
            >
              <h4 className="text-sm font-semibold mb-2 text-gray-200">
                {section.title}
              </h4>
              <div className="space-y-1">
                {section.data.map((entry, entryIdx) => (
                  <div
                    key={entryIdx}
                    className="flex justify-between text-xs text-gray-300"
                  >
                    <span>{entry.label}</span>
                    <span>{entry.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>,
      ]);
    }
  });

  return (
    <div className="flex flex-col bg-[#262626] px-4 sm:px-8 py-4 my-4 rounded font-poppins w-full">
      <div className="flex flex-col sm:flex-row sm:justify-between gap-4 w-full">
        <h3 className="text-xl font-semibold text-white">Results:</h3>
        <div className="flex flex-wrap gap-3 items-center">
          <ResultInput placeholder={"First Game No."} width="w-[130px]" />
          <ResultInput placeholder={"Last Game No."} width="w-[130px] " />
          <ResultInput
            placeholder={"Search by combinations"}
            width="w-[220px]"
            showSearchIcon={true}
          />
          <div className="relative inline-block">
            <button
              onClick={() => setOpen(!open)}
              className="bg-[#464646] text-[#c8c8c8] text-sm px-3 py-3 rounded-xl flex items-center gap-2"
            >
              <PiCalendarDotsBold />
              {date ? date.toDateString() : "Date"}
            </button>
            {open && (
              <div className="absolute top-full right-0 mt-2 z-50 shadow-lg max-w-[180px]">
                <DatePicker
                  selected={date}
                  onChange={(date) => {
                    setDate(date);
                    setOpen(false);
                  }}
                  inline
                />
              </div>
            )}
          </div>
          <button className="bg-white text-black px-4 py-3 text-sm rounded-xl">
            Search
          </button>
        </div>
      </div>

      <label className="inline-flex items-center cursor-pointer font-light relative ml-auto mt-5 text-sm">
        <input
          type="checkbox"
          className="peer appearance-none w-5 h-5 border border-white rounded bg-transparent checked:bg-transparent checked:border-white"
        />
        <span className="absolute left-[4px] text-white text-md hidden peer-checked:inline">
          ✓
        </span>
        <span className="ml-3 text-white">Show results from all races till date</span>
      </label>

      <div className="mt-4 rounded overflow-x-auto">
        <ResultExpandable resultData={resultData} />
      </div>
    </div>
  );
};

export default ResultSection;
