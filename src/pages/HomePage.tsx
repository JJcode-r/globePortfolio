import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import About from '../components/home/About';
import Code from '../components/home/Code';
import Contact, { type Audience } from '../components/home/Contact';
import Opening from '../components/home/Opening';
import SiteFooter from '../components/home/SiteFooter';
import Sky from '../components/home/Sky';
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
    <div className="relative isolate">
      <Sky />
      <SiteHeader onHire={() => contact('employer')} />
      <main>
        <Opening onHire={() => contact('employer')} onProject={() => contact('freelance')} />
        <Work />
        <Code />
        <About />
        <Contact audience={audience} onAudienceChange={setAudience} />
      </main>
      <SiteFooter />
    </div>
  );
};

export default HomePage;
