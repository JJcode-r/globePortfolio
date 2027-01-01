import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import About from '../components/home/About';
import Capabilities from '../components/home/Capabilities';
import Code from '../components/home/Code';
import Contact, { type Audience } from '../components/home/Contact';
import Hero from '../components/home/Hero';
import Incident from '../components/home/Incident';
import SiteFooter from '../components/home/SiteFooter';
import SiteHeader from '../components/home/SiteHeader';
import Work from '../components/home/Work';

const HomePage = () => {
  const { hash, state } = useLocation();
  const [audience, setAudience] = useState<Audience>(state?.audience ?? 'employer');

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [hash]);

  const contact = (next: Audience) => {
    setAudience(next);
    document.getElementById('contact')?.scrollIntoView();
  };

  return (
    <>
      <SiteHeader onHire={() => contact('employer')} />
      <main>
        <Hero onHire={() => contact('employer')} onProject={() => contact('freelance')} />
        <Incident />
        <Work />
        <Code />
        <Capabilities />
        <About />
        <Contact audience={audience} onAudienceChange={setAudience} />
      </main>
      <SiteFooter />
    </>
  );
};

export default HomePage;
