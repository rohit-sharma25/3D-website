import { useLenis } from './hooks/useLenis';
import { SceneCanvas } from './components/canvas/SceneCanvas';
import { SceneManager } from './components/SceneManager';

function App() {
  // Initialize Lenis smooth scroll
  useLenis();

  return (
    <main className="min-h-screen bg-background selection:bg-primary/30 selection:text-white relative">
      {/* 3D Canvas Layer with aria-hidden since content is described in HTML */}
      <div aria-hidden="true">
        <SceneCanvas>
          <SceneManager />
        </SceneCanvas>
      </div>

      {/* DOM Content driving the scroll */}
      <div id="main-scroll-container" className="relative z-10 w-full">
        {/* Section 1: Hero */}
        <section className="h-screen w-full relative pointer-events-none" aria-label="Hero Section">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
            <h1 className="text-6xl font-bold text-white drop-shadow-lg" tabIndex={0}>WELCOME TO MY DIMENSION</h1>
          </div>
        </section>

        {/* Section 2: Digital Identity */}
        <section className="h-screen w-full relative pointer-events-none" aria-labelledby="identity-title">
          <div className="absolute top-1/4 left-10 md:left-20 pointer-events-auto max-w-md bg-black/50 p-6 rounded-lg backdrop-blur-sm border border-teal-500/30">
            <h2 id="identity-title" className="text-4xl font-bold text-teal-400 mb-4" tabIndex={0}>Digital Identity</h2>
            <p className="text-gray-300" tabIndex={0}>
              I am a creative developer operating at the intersection of design, engineering, and artificial intelligence.
              My identity is represented by the data streams that flow through my work.
            </p>
          </div>
        </section>

        {/* Section 3: AI Assistant */}
        <section className="h-screen w-full relative pointer-events-none" aria-labelledby="ai-title">
          <div className="absolute bottom-1/4 right-10 md:right-20 pointer-events-auto max-w-md text-right bg-black/50 p-6 rounded-lg backdrop-blur-sm border border-purple-500/30">
            <h2 id="ai-title" className="text-4xl font-bold text-purple-400 mb-4" tabIndex={0}>AI Driven</h2>
            <p className="text-gray-300" tabIndex={0}>
              Leveraging advanced language models to accelerate development, improve code quality,
              and explore new frontiers in human-computer interaction.
            </p>
          </div>
        </section>

        {/* Section 4: Skills Galaxy */}
        <section className="h-screen w-full relative pointer-events-none" aria-labelledby="skills-title">
          <div className="absolute top-1/4 left-10 md:left-20 pointer-events-auto max-w-md bg-black/50 p-6 rounded-lg backdrop-blur-sm border border-emerald-500/30">
            <h2 id="skills-title" className="text-4xl font-bold text-emerald-400 mb-4" tabIndex={0}>Skills Galaxy</h2>
            <p className="text-gray-300" tabIndex={0}>
              A vast network of interconnected technologies. From frontend frameworks to backend architecture,
              each node represents a tool mastered on my journey.
            </p>
          </div>
        </section>

        {/* Section 5: Projects Dimension */}
        <section className="h-screen w-full relative pointer-events-none flex items-end pb-32 justify-center" aria-labelledby="projects-title">
          <div className="pointer-events-auto text-center bg-black/50 p-6 rounded-lg backdrop-blur-sm border border-pink-500/30">
            <h2 id="projects-title" className="text-4xl font-bold text-pink-500 mb-4" tabIndex={0}>Projects Dimension</h2>
            <p className="text-gray-300" tabIndex={0}>
              Enter the portals to explore my past work.
            </p>
          </div>
        </section>

        {/* Section 6: Testimonials */}
        <section className="h-screen w-full relative pointer-events-none" aria-labelledby="testimonials-title">
          <div className="absolute top-1/4 right-10 md:right-20 pointer-events-auto max-w-md text-right bg-black/50 p-6 rounded-lg backdrop-blur-sm border border-white/30">
            <h2 id="testimonials-title" className="text-4xl font-bold text-white mb-4" tabIndex={0}>Testimonials</h2>
            <p className="text-gray-300" tabIndex={0}>
              Hear from those who have ventured into this dimension and witnessed the craft firsthand.
            </p>
          </div>
        </section>

        {/* Section 7: Contact Portal */}
        <section className="h-[150vh] w-full relative pointer-events-none flex flex-col items-center justify-end pb-32" aria-labelledby="contact-title">
          <div className="pointer-events-auto text-center bg-black/50 p-8 rounded-lg backdrop-blur-md border border-fuchsia-500/50 shadow-[0_0_30px_rgba(255,0,170,0.3)]">
            <h2 id="contact-title" className="text-5xl font-bold text-fuchsia-500 mb-6" tabIndex={0}>Initiate Contact</h2>
            <p className="text-xl text-gray-300 mb-8" tabIndex={0}>
              Ready to collaborate on the next big leap?
            </p>
            <button 
              className="px-8 py-4 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold rounded-full transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-fuchsia-300"
              aria-label="Send a message"
            >
              Open Transmission
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
