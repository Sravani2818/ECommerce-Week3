import React, { useState, useEffect } from "react";
import "../App.css";
import Listout from "./Listout.jsx";
import ProductTemplate from "./ProductTemplate.jsx";

function Content() {
  const [fetchData, setFetchData] = useState(null);

  useEffect(() => {
    fetching();
  }, []);

  function fetching() {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((json) => setFetchData(json));
  }

  return (
    <div className="content common">
      {fetchData === null ? (
        <ProductTemplate />
      ) : (
        <Listout fd={fetchData} />
      )}
    </div>
  );
}

export default Content;
