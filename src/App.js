import React, { useCallback, useMemo, useState } from "react";
import "./App.css";

const ChildComponent = React.memo(() => {
  console.log("render childcomponent");
  return (
    <>
      <h1>Child Component</h1>
    </>
  );
});

const products = [
  { id: 1, name: "Product 1", price: 10 },
  { id: 2, name: "Product 2", price: 20 },
  { id: 3, name: "Product 3", price: 30 },
];


const ChildComponent2 = React.memo(({ handleClick }) => {
  console.log("render childcomponent2");
  return (
    <>
      <h1>Child Component 2</h1>
      <button onClick={handleClick}>Click Me</button>
    </>
  )
});

function App() {
  const [count, setCount] = useState(0);

  /* 
  Cú pháp useMemo() được sử dụng để ghi nhớ giá trị tính toán của một biến, giúp tránh việc tính toán lại giá trị đó khi không cần thiết.
  useMemo(
  () => {
    // logic tính toán giá trị
  },
  [dependencies] // mảng dependencies để xác định khi nào giá trị cần được tính toán lại
  )
  */

  const totalPrice = useMemo(() => {
    console.log("calculating total price");
    return products.reduce((total, product) => total + product.price, 0);
  }, []);

  console.log("total price: ", totalPrice);

  const handleClick = useCallback(() => {
    console.log("clicked!");
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <h1>Count: {count}</h1>
      <ChildComponent />
      <ChildComponent2 handleClick={handleClick} />
    </>
  );
}

export default App;
