
function Breadcrumb({ items = [] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={`${item}-${index}`}>
          {index > 0 && (
            <span className="breadcrumb-separator">/</span>
          )}

          <span
            className={
              index === items.length - 1
                ? "breadcrumb-current"
                : "breadcrumb-item"
            }
          >
            {item}
          </span>
        </span>
      ))}
    </nav>
  );
}

export default Breadcrumb;
