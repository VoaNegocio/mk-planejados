import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Differentials } from './components/sections/Differentials';
import { Projects } from './components/sections/Projects';

function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-white selection:bg-brand-gold selection:text-white">
      <Header />
      <main>
        <Hero />
        <Differentials />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}

export default App;
