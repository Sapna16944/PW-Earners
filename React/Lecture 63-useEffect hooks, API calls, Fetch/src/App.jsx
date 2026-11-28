import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

import "./App.css";

function Timer() {
  useEffect(() => {
    const id = setInterval(() => {
      console.log("data...");
    }, 1000);

    return () => {
      console.log("timer clean up");
      clearInterval(id);
    };
  }, []);

  return (
    <div>
      <h2>Timer Component</h2>
    </div>
  );
}

function App() {
  const [productCount, setProductCount] = useState(0);
  const [product, setProduct] = useState([]);

  const [name, setName] = useState("");
  const [showTimer, setShowTimer] = useState("true");
  const [isLoading, setIsLoading] = useState("true");

  // case 1 - not used

  // useEffect(() => {
  //   fetch("https://dummyjson.com/products?limit=0")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       console.log(data);
  //       setProductCount(data.total);
  //       setProduct(data.products);
  //     });
  // });

  //case 2

  // useEffect(() => {
  //   fetch("https://dummyjson.com/products?limit=0")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       //console.log(data);
  //       //setProductCount(data.total);
  //       setProduct(data.products);
  //     });
  // }, []);

  //case 3

  useEffect(() => {
    async function getProducts() {
      // let response = await fetch("https://dummyjson.com/products?limit=0");
      // let data = await response.json();

      let {data}=await axios.get("https://dummyjson.com/products?limit=0");
      //console.log(response);

      console.log(data);
      setProductCount(data.total);
      setProduct(data.products);
      setIsLoading(false);
    }
    getProducts();

    return function () {
      console.log("cleanup function");
    };
  }, [name]);

  // if(isLoading){
  //   return <div className="loader"></div>
  // }

  return (
    <div>
      {showTimer && <Timer />}
      {/* <Timer/> */}
      <button onClick={() => setShowTimer((prev) => !prev)}>
        Toggle timer component
      </button>
      <br />
      Product - {productCount} <br />
      <input type="text" onInput={(e) => setName(e.target.value)} />
      <p>{name}</p>
      {/* <div className="loader"></div> */}
      <ul>
        {/* {product.map((p) => {
          return <li key={p.id}>{p.title}</li>;
        })} */}

        {isLoading ? (
          <div className="loader"></div>
        ) : (
          product.map((p) => {
            return <li key={p.id}>{p.title}</li>;
          })
        )}
      </ul>
    </div>
  );
}

export default App;
