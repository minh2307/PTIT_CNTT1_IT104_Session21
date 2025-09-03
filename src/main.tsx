import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Exerice01 } from "./component/Exerice01";
import { Exerice02 } from "./component/Exerice02";
import { Exerice03 } from "./component/Exerice03";
import { Exersice04 } from "./component/Exersice04";
import { Exersice05 } from "./component/Exersice05";
import { Exersice06 } from "./component/Exersice06";
import { Exersice07 } from "./component/Exersice07";
import { Exersice08 } from "./component/Exersice08";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Exerice01></Exerice01>
    <Exerice02></Exerice02>
    <Exerice03></Exerice03>
    <Exersice04></Exersice04>
    <Exersice05></Exersice05>
    <Exersice06></Exersice06>
    <Exersice07></Exersice07>
    <Exersice08></Exersice08>
  </StrictMode>
);
