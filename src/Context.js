import { createContext } from "react";
import Pokemon from "./models/Pokemon";

// Creates a context with an initial empty array for the team
const AppContext = createContext([]);

export default AppContext;
