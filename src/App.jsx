import Calculator from "./components/Calculator";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div >
      < Navbar />

      <main className="conteudo">
     
      <Calculator />     

      </main>

       <Footer />
    </div>
  );
}
