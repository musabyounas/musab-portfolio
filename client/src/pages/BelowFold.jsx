import About from '../sections/About';
import Skills from '../sections/Skills';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import Education from '../sections/Education';
import Certificates from '../sections/Certificates';
import Services from '../sections/Services';
import Testimonials from '../sections/Testimonials';
import Journey from '../sections/Journey';
import Contact from '../sections/Contact';
import Footer from '../components/Footer';

/** Every section below the hero. Lazy-loaded from Home.jsx. */
export default function BelowFold({ data }) {
  return (
    <>
      <About data={data} />
      <Skills data={data} />
      <Experience data={data} />
      <Projects data={data} />
      <Education data={data} />
      <Certificates data={data} />
      <Services data={data} />
      <Testimonials data={data} />
      <Journey data={data} />
      <Contact data={data} />
      <Footer profile={data.profile} />
    </>
  );
}
