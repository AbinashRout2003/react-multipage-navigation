import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";
 import Home from "./components/home";
 import About from "./components/about";
 import Contact from "./components/contact";
 import Layout from "./layout";

function App() {
  return (
    <>
    <Layout/>
    </>
  );
}

export default App;
