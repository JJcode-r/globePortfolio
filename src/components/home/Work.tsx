import { PROJECTS } from '../../content/projects';
import { SCENES } from '../../content/site';
import DarkScreens from './DarkScreens';
import Screening from './Screening';

const screened = PROJECTS.filter((project) => SCENES[project.slug]);
const upcoming = PROJECTS.filter((project) => !SCENES[project.slug]);

const Work = () => (
  <section id="work" className="scroll-mt-0">
    <h2 className="sr-only">Live work</h2>
    {screened.map((project, i) => (
      <Screening
        key={project.slug}
        project={project}
        lines={SCENES[project.slug]}
        turn={i % 2 ? -1 : 1}
      />
    ))}

    <DarkScreens projects={upcoming} />
  </section>
);

export default Work;
