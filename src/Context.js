import { createContext } from "react";
import Pokemon from "./models/Pokemon";

const initialTeam = Array(6).fill(null).map(() => new Pokemon("", ["", ""]));
const AppContext = createContext(initialTeam);

export default AppContext;
