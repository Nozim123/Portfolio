import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={rydeRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <img src="/images/dononetuz.jpg" alt="Dononet.uz App Interface" />
            </div>
            <div className="text-content">
              <h2>
                A platform called Dononet.uz is a unified view of X, Twitter, Instagram, Telegram, and other platforms <br /> <br /> <a  href="https://www.dononet.uz">Dononet.uz</a>
              </h2>
              <p className="text-white-50 md:text-xl">
                An app built with Vite, TypeScript, React, & TailwindCSS, shadcn-ui for a fast, responsive, and user-friendly experience.
              </p>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={libraryRef}>
              <div className="image-wrapper bg-[#FFEFDB]">
                <img
                  src="/images/mahallaxizmatlari.jpg"
                  alt="Job worker is a platform for finding various services"
                />
              </div>
              <h2>This is a full-stack project called Mahlla Services, where users can find services that are convenient for them, such as Electrician, Plumber, Carpenter, Furniture Maker, etc. You can also post ads for extra work or workers <br /> <br /> <a href="https://mahalla-sigma.vercel.app/">Mahalla Xizamtlari</a></h2>
            </div>

            <div className="project" ref={ycDirectoryRef}>
              <div className="image-wrapper bg-[#FFE7EB]">
                <img src="/images/Samarkand Mall.jpg" alt="Samarkand Mall" />
              </div>
              <h2>Samarkand Mall is an additional shopping center that combines all the malls in Uzbekistan in one place, all operating in real time.<br /> <br /> <a href="https://samarkand-mall-navigator.vercel.app/">Samarkand Mall</a></h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
