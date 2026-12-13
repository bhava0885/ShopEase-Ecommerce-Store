function SortFilter({ value, onChange }) {
  return (
    <select className="select" value={value} onChange={(event) => onChange(event.target.value)} aria-label="Sort products">
      <option value="default">Sort: Featured</option>
      <option value="low">Price: Low to High</option>
      <option value="high">Price: High to Low</option>
    </select>
  );
}

export default SortFilter;
