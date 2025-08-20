import './App.css';
import Header from './components/Header';
import Cartao from './components/Cartao';
import Footer from './components/Footer';
import './Cartao.module.css';
import './Header.module.css';
import './Footer.module.css'

function App() {
  return (
    <div className='App'>
         <Header />
         <Cartao 
           nome="Douglas Ferreira "
           foto="https://placehold.co/150"
           prof="Mestre em ser mestre em mestrado "
         />
         <Footer data="17 de agosto de 2025"/>
    </div>
  );
}

export default App;
