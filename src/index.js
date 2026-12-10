import ReactDOM from "react-dom/client";
import App from "./App";

window.addEventListener('resize', () => {
    document.body.style.minWidth = '100vw';
    document.body.style.maxWidth = '100vw';
    void document.body.offsetHeight;
    document.body.style.minWidth = '';
    document.body.style.maxWidth = '';
  });
  
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);