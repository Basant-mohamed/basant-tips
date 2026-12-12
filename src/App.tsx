import "./App.css";
import Navbar from "./components/nav/Navbar";
import Footer from "./components/footer/Footer";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import CourseDetails from "./components/course/CourseDetails";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/courseDetails" element={<CourseDetails />} />
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
