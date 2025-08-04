"use client";

import { createContext, useState } from "react";

const CheckListContext = createContext();

export const CheckListProvider = ({ children }) => {
  const [checkList, setCheckList] = useState({});

  return (
    <CheckListContext.Provider value={{ checkList, setCheckList }}>
      {children}
    </CheckListContext.Provider>
  );
};

export default CheckListContext;
