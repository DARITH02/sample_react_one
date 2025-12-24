import React from "react";

// child component
const Child = (props) => {
  const { name, age } = props;
  return (
    <div>
      <h1>Child</h1>
      <h2>My name is :{name}</h2>
      <h2>I'm {age} year old.</h2>
    </div>
  );
};

export default Child;
