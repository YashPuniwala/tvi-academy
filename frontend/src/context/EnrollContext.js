import { createContext, useContext } from "react";

export const EnrollContext = createContext({ openEnroll: () => undefined });

export const useEnroll = () => useContext(EnrollContext);
