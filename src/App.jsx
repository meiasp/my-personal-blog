import './App.css';

// App.jsx
import Nav from "./Nav";
function Section(){
  return(
    <section className="p-8">
    <h1 className="fixed bottom-4 left-4 text-[120px] text-transform: uppercase font-bold text-white">
      Re: Render
    </h1>
  </section>
  );
}

function App() {
  return (
    <>
    <Nav />
   <Section />
    </>
  );
}

export default App;