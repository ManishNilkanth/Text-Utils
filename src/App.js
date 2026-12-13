import "./App.css";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";

function App() {
  const data = {
    about: "About Us",
    title: "Text Utils",
  };
  return (
    <>
      <Navbar navData={data} />
      <TextForm/>
    </>
  );
}

export default App;
