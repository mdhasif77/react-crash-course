import {ProductList} from "./components/ProductList";
import {ProductCard} from "./components/ProductCard";
import "./App.css";

function App() {
    const products = [{
      title: "iPhone 15 Pro",
      imageSrc: "images/iphone.png",
      specification: [
        "A17 Pro chip with 6-core GPU",
        "3x or 5x Telephoto camera",
        "Up to 29 hours video playback",
      ],
      price: 999,
    },
  {
      title: "Aipods Pro 2",
      imageSrc: "images/airpods.png",
      specification: [
        "Noise cancellation",
        "Spatial audio",
        "Up to 5 hours battery life",
      ],
      price: 249,
    },
  {
      title: "Apple Watch 9",
      imageSrc: "images/apple-watch.png",
      specification: [
        "S9 SiP with 2-core CPU and 4-core GPU",
        "Up to 50% faster than Series 8",
        "Up to 18 hours battery life",
      ],
      price: 399,
    }];

  function handlePurchase(product){
    alert(`You clicked on ${product.title} with price $${product.price}`);
}

    return (
    <div className="App">
      <ProductList>
        <ProductCard 
        width="96px" 
        height="96px" 
        backgroundColor="darkolivegreen" 
        product={products[0]} 
        OnPurchase={handlePurchase} 
        />
        <ProductCard 
        width="64px" 
        height="64px" 
        product={products[1]} 
        OnPurchase={handlePurchase} 
        />
        <ProductCard 
        width="128px" 
        height="128px" 
        backgroundColor="peru" 
        product={products[2]} 
        OnPurchase={handlePurchase} 
        />
      </ProductList>
    </div>
  );
}

export default App;
