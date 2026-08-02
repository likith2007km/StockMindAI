import SearchBar from "./SearchBar";

function Hero() {
  return (
    <section className="hero">

      <h2>AI Powered Stock Intelligence</h2>

      <p>
        Search any stock and get AI-powered insights,
        live charts and market news.
      </p>

      <SearchBar />

    </section>
  );
}

export default Hero;