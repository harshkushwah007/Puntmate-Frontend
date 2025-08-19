import React, { useState } from "react";
import ResultInput from "../ResultSection/ResultInput";
import Entries from "../Cards/Entries";
import ResultExpandable from "../ResultSection/ResultExpandable";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../CustomDatePicker.css";
import { PiCalendarDotsBold } from "react-icons/pi";

const MyTickets = () => {
  const [date, setDate] = useState(null);
  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    date: "",
    firstRace: "",
    lastRace: "",
    amount: "",
    payout: "",
    betType: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted", formData);
  };

  return (
    <div className="bg-[#1E1E1E] text-white min-h-screen px-4 md:px-8 py-10 font-poppins">
      <h2 className="text-2xl md:text-3xl font-semibold mb-4">My Tickets</h2>
      <p className="text-base md:text-lg mb-8">Enter your ticket’s details -</p>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl w-full">
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
          <label
            htmlFor="date"
            className="w-full md:w-40 text-base md:text-lg font-medium"
          >
            Date :
          </label>

          <div className="relative w-full md:w-[44%]">
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="bg-[#464646] text-[#c8c8c8] w-full text-sm px-4 py-3 rounded-xl flex items-center gap-2"
            >
              <PiCalendarDotsBold />
              {date ? date.toDateString() : "Date"}
            </button>

            {open && (
              <div className="absolute top-full left-0 mt-2 z-50 shadow-lg">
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
        </div>
        <div className="flex flex-col md:flex-row md:items-center gap-2">
          <label className="w-full md:w-40 text-base md:text-lg font-medium">
            Race no. range :
          </label>
          <div className="flex flex-col sm:flex-row w-full md:max-w-[45%]">
            <ResultInput
              placeholder="First Game No."
              type="number"
              width="w-full sm:w-1/2"
              name="firstRace"
              onChange={handleChange}
            />
            <ResultInput
              placeholder="Last Game No."
              type="number"
              width="w-full sm:w-1/2"
              name="lastRace"
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
          <label
            htmlFor="amount"
            className="w-full md:w-40 text-base md:text-lg font-medium"
          >
            Amount spent :
          </label>
          <ResultInput
            placeholder="$ 500.63"
            type="number"
            width="w-full md:w-[44%]"
            name="amount"
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
          <label
            htmlFor="payout"
            className="w-full md:w-40 text-base md:text-lg font-medium"
          >
            Payout % :
          </label>
          <ResultInput
            placeholder="45.36 %"
            type="number"
            width="w-full md:w-[44%]"
            name="payout"
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
          <label
            htmlFor="betType"
            className="w-full md:w-40 text-base md:text-lg font-medium"
          >
            Bet Type :
          </label>
          <select
            className="bg-[#464646] w-full md:w-[44%] py-3 rounded-lg text-sm text-center"
            name="bet-type"
            id="bet-type"
          >
            <option value="quinella">Quinella</option>
            <option value="trifecta">Trifecta</option>
            <option value="first-four">First Four</option>
          </select>
        </div>
      </form>

      <div className="mt-10 w-full max-w-4xl">
        <h5 className="text-lg md:text-xl font-semibold mb-2">
          Select your entries
        </h5>
        <Entries />
      </div>

      <div className="w-full">
        <h3 className="text-lg md:text-xl font-semibold p-4">Results:</h3>
        <ResultExpandable />
      </div>
    </div>
  );
};

export default MyTickets;
