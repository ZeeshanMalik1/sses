import React from "react";
import "../styles/WellcomePage.css";
import DotGrid from "./DotGrid";
import SplitText from "./SplitText";
import Nav from './Nav';
import Carousel from './Carousel';

function WellcomePage() {
  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };
  return (
    <div>
    {/* <Nav/> */}
      <section className="hero">
        <div className="text-section" style={{ zIndex: "10" , position:"absolute"}}>
          <SplitText
            text="Wellcome To SESS!"
            className="text-[2rem] font-bold text-center"
            delay={100}
            tag="h1"
            duration={1}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.4}
            rootMargin="-20px"
            textAlign="center"
            onLetterAnimationComplete={handleAnimationComplete}
          />
          <SplitText
            text="Software Engineering student Society"
            className="text-[2rem] font-bold text-center"
            delay={100}
            tag="h4"
            duration={1}
            ease="power3.out"
            splitType="words"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.4}
            rootMargin="-20px"
            textAlign="center"
            onLetterAnimationComplete={handleAnimationComplete}
          />
          <SplitText
            text="The Software Engineering Student Society (SESS) is a dynamic student-led organization that aims to empower future software engineers through collaborative learning, professional development, and innovative events. We foster a culture of creativity, leadership, and community, giving students the platform to explore real-world tech, enhance their skills, and build meaningful connections within the industry."
            className="text-[2rem] font-bold text-center"
            delay={100}
            tag="p"
            duration={1}
            ease="power3.out"
            splitType="lines"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.4}
            rootMargin="-20px"
            textAlign="center"
            onLetterAnimationComplete={handleAnimationComplete}
          />
          
        </div>
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            overflow: "hidden",
          }}
        >
          <DotGrid
            dotSize={4}
            gap={15}
            baseColor="#1c398e"
            activeColor="#1c398e"
            proximity={120}
            shockRadius={250}
            shockStrength={7}
            resistance={750}
            returnDuration={1.5}
          />
        </div>
      </section>
      <section className="carousel-section" style={{}}>
        <Carousel />
      </section>
    </div>
  );
}

export default WellcomePage;
