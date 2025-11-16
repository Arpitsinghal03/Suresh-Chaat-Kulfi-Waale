import React from 'react';
import Hero from './components/Hero.jsx';
import StoryTimeline from './components/StoryTimeline.jsx';
import Partners from './components/Partners.jsx';
import Menu from './components/Menu.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="App">
      <Hero />
      <StoryTimeline />
      <Partners />
      <Menu />
      <Footer />
    </div>
  );
}

export default App;
