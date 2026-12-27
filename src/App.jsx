import React, { useState } from "react";

import Loader from "./components/Loader";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
import Work from "./components/Work";
import EventOverlay from "./components/EventOverlay";
import Capabilities from "./components/Capabilities";
import Audience from "./components/Audience";
import Contact from "./components/Contact";
import Testimonials from "./components/Testimonials";

import "./styles/index.css";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <>
      {!loaded && (
        <Loader
          onDone={() => {
            console.log("LOADER FINISHED");
            setLoaded(true);
          }}
        />
      )}

      <Cursor />
      <Nav />

      <main>
        <span id="home" />
        <Hero loaded={loaded} />
        <span id="about" />
        <Manifesto />
        <Work onOpen={setSelected} />
        <Capabilities />
        <span id="audience" />
        <Audience />
        <Testimonials />
        <Contact />
      </main>

      {selected && (
        <EventOverlay
          event={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}