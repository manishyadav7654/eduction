import "./App.css";
import Navbar from "./mainfile/Navbar";
import Images from "./mainfile/Images";
import Programs from "./mainfile/Programs";
import Title from "./mainfile/Title";
import About from "./mainfile/About";
function App() {
  return (
    <div className="">
      <div className="fixed top-0 left-0 w-full z-50 bg-transparent">
        <Navbar ></Navbar>
      </div>
      <div className="">
        <Images></Images>
      </div>
      <div><Title title={'OUR PROGRAM'}  Head={'What We Offer'}></Title></div>
      <div ><Programs></Programs></div>
      <div><About></About></div>
      <div><Title title={'OUR PROGRAM'}  Head={'What We Offer'}></Title></div>
    </div>
  );
}

export default App;
