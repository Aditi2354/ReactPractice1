import React, { useContext, createContext } from "react";

const userContext = createContext();

const Context = () => {
  const userName = " Everyone what's going on";
  return (
    <userContext.Provider value={userName}>
      <Parent />
    </userContext.Provider>
  );
};
const Parent = () => {
  return <Child />;
};

const Child = () => {
  return <GrandChild />;
};

const GrandChild = () => {
  const userName = useContext(userContext);
  return <p>Hello, {userName}</p>;
};
export default Context;
