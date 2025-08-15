import React from "react";

const Pizza = (props) => {
  return (
    <div>
      <h4>{props.name}</h4>
      <h5>{props.description}</h5>
    </div>
  );
};

export default Pizza;
