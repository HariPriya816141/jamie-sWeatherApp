import React from "react";

const SearchBar = ({ value, onChange, onSearch, placeholder }) => {
  function submitHandler(e) {
    e.preventDefault();
    onSearch();
  }

  return (
    <form onSubmit={submitHandler} className="flex gap-3">
      <input
        type="text"
        className="flex-1 px-4 py-2 rounded-lg border-2 border-black outline-none"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button
        onClick={onSearch}
        className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
