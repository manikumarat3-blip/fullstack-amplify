import React, { useEffect, useState } from "react";

function App() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://8f9csbzuk9.execute-api.ap-south-2.amazonaws.com/dev/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div>
      <h1>Product List</h1>

      {products.map(p => (
        <div key={p.id}>
          {p.name}
        </div>
      ))}

    </div>
  );
}

export default App;




