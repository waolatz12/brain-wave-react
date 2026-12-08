import React from "react";
import { check, brainwaveSymbol } from "../assets";
import Section from "./Section";
import { collabContent, collabText, collabApps } from "../constants";
import Button from "./Button";
import { RightCurve, LeftCurve } from "./design/Collaboration";

const Collaboration = () => {
  return (
    <Section crosses id="collaboration">
      <div className="brainwave-container lg:flex lg:items-center">
        <div className="max-w-[25rem]">
          <h2 className="h2 mb-4 md:mb-8">
            AI Chat App for Seamless Collaboration
          </h2>
          <ul className="max-w-[22rem] mb-10 md:mb-14">
            {collabContent.map((item) => (
              <li className="mb-3 py-3" key={item.id}>
                <div className="flex items-center">
                  <img src={check} width={24} height={24} alt="" />
                  <h6 className="body-2 ml-5">{item.title}</h6>
                </div>
                {item.text && (
                  <p className="body-2 mt-3 text-n-4">{item.text}</p>
                )}
              </li>
            ))}
          </ul>
          <Button href="#pricing">Try it now</Button>
        </div>

        <div className="mt-10 lg:ml-auto lg:mt-0 xl:w-[38rem]">
          <p className="body-2 mb-8 text-n-4 md:mb-12 lg:mb-24 lg:w-[22rem] lg:mx-auto">
            {collabText}
          </p>
          <div className="relative left-1/2 flex h-[17.5rem] w-[17.5rem] max-w-[80vw] aspect-square -translate-x-1/2 items-center justify-center rounded-full border border-n-6 sm:h-[22rem] sm:w-[22rem]">
            <div className="absolute h-[12.5rem] w-[12.5rem] rounded-full border border-n-6 sm:h-[15.5rem] sm:w-[15.5rem]" />
            <div className="z-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-conic-gradient p-0.5">
              <div className="flex h-full w-full items-center justify-center rounded-[0.95rem] bg-n-8">
                <img
                  src={brainwaveSymbol}
                  width={40}
                  height={40}
                  alt="Brainwave"
                />
              </div>
            </div>

            {collabApps.map((app, index) => {
              const angle =
                ((index * 360) / collabApps.length - 90) * (Math.PI / 180);
              const radius = 41;
              const left = 50 + Math.cos(angle) * radius;
              const top = 50 + Math.sin(angle) * radius;
              return (
                <div
                  key={app.id}
                  className="absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-n-1/10 bg-n-7 shadow-xl sm:h-14 sm:w-14"
                  style={{ left: `${left}%`, top: `${top}%` }}
                  title={app.title}
                >
                  <img
                    src={app.icon}
                    width={app.width}
                    height={app.height}
                    alt=""
                  />
                </div>
              );
            })}

            <LeftCurve />
            <RightCurve />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Collaboration;
