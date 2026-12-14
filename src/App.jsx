import Calendar from "./components/Calendar";
import Card from "./components/Card";
import Carousel from "./components/Carusel";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar/>
      <Carousel />
      <Calendar />
      <Card/>
      <Footer />
      
    </div>
  );
}

export default App;