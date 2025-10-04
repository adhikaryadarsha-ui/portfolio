import About from "./components/About/About"
import Service from "./components/Service/Service";
import Hero from "./components/Hero/Hero"
import Navbar from "./components/Navbar/Navbar"
import Title from "./components/Title/Title"
import Portfolio from "./components/Portfolio/Portfolio";
import Contact from "./components/Contact/Contact"
import Footer from "./components/Footer/Footer";

function App() {


  return (
    <>
      <Navbar />
      <Hero />
      <div className="container">
        <Title title="About me" />
        <About />
        <Title title="My Services" />
        <Service />
        <Title title="My latest work" />
        <Portfolio />
        <Title title="Get in touch" />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App
