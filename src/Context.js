import { createContext } from "react";
import Pokemon from "./models/Pokemon";

const AppContext = createContext(Array(6).fill(new Pokemon()));

export default AppContext;
