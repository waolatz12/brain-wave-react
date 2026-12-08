import React, { useRef } from "react";
import Section from "./Section";
import { curve, heroBackground, robot } from "../assets";
import Button from "./Button";
import { BackgroundCircles, BottomLine, Gradient } from "./design/Hero";
import { heroIcons } from "../constants";
import { ScrollParallax } from "react-just-parallax";
import Generating from "./Generating";
import Notification from "./Notification";
import CompanyLogos from "./CompanyLogos";

const Hero = () => {
  const parallaxRef = useRef(null);
  return (
    <Section
      className="pt-20 sm:pt-24 lg:pt-28"
      crosses
      crossesOffset="lg:translate-y-[5.25rem]"
      id="hero"
    >
      <div className="brainwave-container relative isolate" ref={parallaxRef}>
        {/* Hero background */}
        <div className="absolute z-0 pointer-events-none top-0 left-1/2 -translate-x-1/2 w-full">
          <div className="relative w-full max-w-none">
            <img
              src={heroBackground}
              className="w-full"
              width={1440}
              height={1800}
              alt=""
            />
          </div>
          <BackgroundCircles />
        </div>

        {/* Hero content */}
        <div className="relative z-20 max-w-[62rem] mx-auto text-center mb-8 md:mb-12 lg:mb-16">
          <h1 className="h1 mb-6 text-center">
            Explore the possibilities&nbsp; of&nbsp;AI&nbsp;chatting with{" "}
            <span className="inline-block relative whitespace-nowrap">
              Brainwave{" "}
              <img
                src={curve}
                className="absolute top-full left-0 w-full max-w-full xl:-mt-2"
                width={624}
                height={28}
                alt=""
              />
            </span>
          </h1>

          <p className="body-1 max-w-3xl mx-auto mb-8 px-2 sm:px-0 text-center text-n-2">
            Unleash the power of AI within Brainwaves. Upgrade your productivity
            with Brainwaves, the open AI chat app.
          </p>

          <div className="flex justify-center mb-8">
            <Button href="#pricing" white className="min-w-[10rem]">
              Get Started
            </Button>
          </div>

          {/* Robot image */}
          <div className="relative z-10 max-w-[23rem] mx-auto md:max-w-5xl xl:mb-16">
            <div className="relative z-10 p-0.5 rounded-2xl bg-conic-gradient">
              <div className="relative bg-n-8 rounded-[1rem]">
                <div className="h-[1.4rem] bg-n-10 rounded-t-[0.9rem]" />

                <div className="aspect-[33/40] rounded-b-[0.9rem] overflow-hidden md:aspect-[680/490] lg:aspect-[1024/490]">
                  <img
                    src={robot}
                    className="w-full scale-[1.7] translate-y-[8%] md:scale-[1] md:-translate-y-[10%] lg:-translate-y-[23%]"
                    width={1024}
                    height={190}
                    alt="AI robot"
                  />
                  <Generating className="absolute left-4 right-4 bottom-5 md:left-1/2 md:right-auto md:bottom-8 md:w-[31rem] md:-translate-x-1/2" />

                  <ScrollParallax isAbsolutelyPositioned>
                    <ul className="hidden absolute -left-[5.5rem] bottom-[7.5rem] px-1 py-1 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl xl:flex">
                      {heroIcons.map((icon, index) => (
                        <li className="p-5" key={index}>
                          <img src={icon} width={24} height={24} alt="icon" />
                        </li>
                      ))}
                    </ul>
                  </ScrollParallax>

                  <ScrollParallax isAbsolutelyPositioned>
                    <Notification
                      className="hidden absolute -right-[5.5rem] bottom-[11rem] w-[18rem] xl:flex"
                      title="Code Generation"
                    />
                  </ScrollParallax>
                </div>
              </div>
              <Gradient />
            </div>
          </div>
        </div>
        <CompanyLogos className="hidden relative z-10 mt-12 lg:block" />
      </div>
    </Section>
  );
};

export default Hero;
