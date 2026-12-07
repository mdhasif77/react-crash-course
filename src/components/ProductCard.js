export function ProductCard({
  product, 
  backgroundColor = "slategray",
  OnPurchase,
  ...restprops}) {

  return (
    <article
      style={{
        width: "100%",
        border: "1px solid white",
        borderRadius: "8px",
        padding: "16px",
        textAlign: "center",
        backgroundColor
      }}
    >
      <h2>{product.title}</h2>
      <img
        src={product.imageSrc}
        alt={product.title}
        {...restprops}
      />
      <p>Specification:</p>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>{product.specification[0]}</li>
        <li>{product.specification[1]}</li>
        <li>{product.specification[2]}</li>
      </ul>
      <button onClick={() => OnPurchase(product)}>
        Buy (From ${product.price})</button>
    </article>
  );
}
