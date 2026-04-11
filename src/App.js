import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Header />
      <main className="container mt-4">
        <h1>Добро пожаловать в TechStore!</h1>
        <p>Здесь будет контент страницы...</p>
      </main>
      <Footer />
    </div>
  );
}

export default App;