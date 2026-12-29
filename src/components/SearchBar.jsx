import clearIcon from "../assets/close-icon.png"

export default function SearchBar({ value, onChange }) {

  function handleClearInput() {
    onChange('');
  }

  return (
    <div className="search-container">
      <input
        name="search"
        type="text"
        className={`inputSearch ${value ? 'active' : ''}`}
        placeholder="Busque por intérprete, música ou trecho"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            e.currentTarget.blur(); // tira o foco do input
          }
        }}
      />
      <button 
        type="button"
        className={`clearButton ${value ? 'active' : ''}`}
        onPointerDown={(e) => e.preventDefault()}
        onClick={handleClearInput}
      >
        <img src={clearIcon} alt='' />
      </button>
    </div>
  );
}