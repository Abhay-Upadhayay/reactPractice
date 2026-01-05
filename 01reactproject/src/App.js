import FunctionalComp from "./Components/FunctionalComp";
import { ClassComp1} from "./Components/ClassComp";
import Click from "./Components/Click";
import Counter from "./Components/Counter";

function App() {
  return (
    <div>
      <h1>Hello world</h1>
      <FunctionalComp></FunctionalComp>
      {/* <ClassComp></ClassComp> */}
      <ClassComp1></ClassComp1>
      <Click></Click>
      <Counter></Counter>
    </div>
  );
}

export default App;
