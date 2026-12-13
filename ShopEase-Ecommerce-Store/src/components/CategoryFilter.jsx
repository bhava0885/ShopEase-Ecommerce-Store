// Dropdown filled with categories fetched from the API
function CategoryFilter({ categories, value, onChange }) {
  return (
    <select className="select" value={value} onChange={(event) => onChange(event.target.value)} aria-label="Filter by category">
      <option value="all">All Categories</option>
      {categories.map((category) => (
        <option key={category} value={category}>{category}</option>
      ))}
    </select>
  );
}

export default CategoryFilter;
