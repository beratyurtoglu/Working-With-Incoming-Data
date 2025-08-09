import "./App.css";
import Product from "./components/Product";
import products from "./database.json";

function App() {
  return (
    <>
      <div className="total">
        {products.map((product) => {
          return <Product product={product} key={product.id} />;
        })}
      </div>
    </>
  );
}

export default App;
