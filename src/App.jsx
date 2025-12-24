// import React from "react";
// import Child from "./components/Child";
// import Card from "./components/Card";
// import P1 from "./assets/images/p1.jpg";
// import P2 from "./assets/images/p2.jpg";
// // parent component

// const products = [
//   {
//     title: "Slider Shoes",
//     price: 16.74,
//     description: "",
//     discunt: 10,
//     image: P1,
//   },
//   {
//     title: "Casual Sneakers",
//     price: 53.59,
//     description: "",
//     discunt: 20,
//     image: P2,
//   },
//   // { title: "", price: "", description: "", discunt: 10, image: "" },
//   // { title: "", price: "", description: "", discunt: 10, image: "" },
//   // { title: "", price: "", description: "", discunt: 10, image: "" },
//   // { title: "", price: "", description: "", discunt: 10, image: "" },
// ];

// const count = 10;
// const num = 20;

// const App = () => {
//   let counter = "";
//   if (count > 0) {
//     counter = "Number is " + count;
//   } else {
//     counter = "Number is smaller than  " + count;
//   }

//   return (
//     <>
//       <div className="container">
//         {products.map((p) => (
//           <Card
//             title={p["title"]}
//             image={p["image"]}
//             price={p["price"]}
//             discount={p["discunt"]}
//           />
//         ))}
//       </div>

//       {counter}
//       <h1>{num}</h1>

//       {/* tenary */}
//       {5 > 0 ? "cout is " + count : "counst smaller than 0"}

//       {/* condition randering */}
//       {10 > 0 && <h1>Counter is grater than 0</h1>}
//     </>
//   );
// };

// export default App;

import React from "react";
import Children from "./components/Children";

const App = () => {
  return (
    <>
      {/* <Children title="..."/> */}

      <Children>
        <h1>This element pass to parent</h1>
      </Children>
    </>
  );
};

export default App;
