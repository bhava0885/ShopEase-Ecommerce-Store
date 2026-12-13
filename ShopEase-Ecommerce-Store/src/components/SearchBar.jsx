import { SearchIcon } from "./Icons.jsx";

// Controlled input: the value lives in the parent (Home) and comes in through props
function SearchBar({ value, onChange }) {
  return (
    <label className="search-bar">
      <SearchIcon />
      <input
        type="text"
        placeholder="Search products by title..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button type="button" className="clear-btn" onClick={() => onChange("")} aria-label="Clear search">×</button>
      )}
    </label>
  );
}

export default SearchBar;
