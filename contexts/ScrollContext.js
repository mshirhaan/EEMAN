import React, { createContext, useContext, useState } from "react";

const ScrollContext = createContext();

export const ScrollProvider = ({ children }) => {
  const [autoScroll, setAutoScroll] = useState(false);

  const toggleAutoScroll = () => {
    setAutoScroll(!autoScroll);
  };

  return (
    <ScrollContext.Provider value={{ autoScroll, toggleAutoScroll }}>
      {children}
    </ScrollContext.Provider>
  );
};

export const useScroll = () => {
  return useContext(ScrollContext);
};
