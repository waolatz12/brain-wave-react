import Section from "./Section";
import Heading from "./Heading";
import { brainwaveServices, brainwaveServicesIcons } from "../constants";
import {
  service1,
  service2,
  service3,
  check,
  brainwaveWhiteSymbol,
  play,
} from "../assets";
import {
  Gradient,
  PhotChatMessage,
  VideoChatMessage,
  VideoBar,
} from "./design/Services";

const Services = () => {
  return (
    <Section id="how-to-use" crosses>
      <div className="brainwave-container">
        <Heading
          className="text-center md:max-w-xl lg:max-w-3xl"
          title="Generative AI made for creators"
        />

        <div className="relative grid gap-5 lg:grid-cols-2">
          <div className="relative min-h-[38rem] border border-n-1/10 rounded-3xl overflow-hidden">
            <div className="absolute inset-0">
              <img
                src={service1}
                className="h-full w-full object-cover"
                alt="AI image generation"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-n-8/20 via-n-8/10 to-n-8" />
            <div className="absolute left-6 right-6 bottom-7 md:left-10 md:right-auto md:max-w-[22rem]">
              <h4 className="h4 mb-4">Smartest AI</h4>
              <p className="body-2 mb-7 text-n-3">
                Brainwave unlocks the potential of AI-powered applications.
                Transform ideas into polished work in seconds.
              </p>
              <ul className="flex flex-wrap gap-3">
                {brainwaveServices.map((service, index) => (
                  <li
                    key={service}
                    className="flex items-center gap-2 rounded-full border border-n-1/10 bg-n-8/80 px-4 py-2 text-xs text-n-2 backdrop-blur"
                  >
                    <img
                      src={brainwaveServicesIcons[index]}
                      width={20}
                      height={20}
                      alt=""
                    />
                    {service}
                  </li>
                ))}
              </ul>
            </div>
            <Gradient />
          </div>

          <div className="grid gap-5">
            <div className="relative min-h-[18.5rem] border border-n-1/10 rounded-3xl overflow-hidden">
              <img
                src={service2}
                className="absolute inset-0 h-full w-full object-cover"
                alt="Photo editing with AI"
              />
              <PhotChatMessage />
              <Gradient />
            </div>

            <div className="relative min-h-[18.5rem] border border-n-1/10 rounded-3xl overflow-hidden">
              <img
                src={service3}
                className="absolute inset-0 h-full w-full object-cover"
                alt="AI video generation"
              />
              <VideoChatMessage />
              <VideoBar />
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-n-1/10 bg-n-7/50 px-6 py-5">
          {["Photo generating", "Photo enhance", "Seamless Integration"].map(
            (feature) => (
              <div
                key={feature}
                className="flex items-center gap-2 text-sm text-n-2"
              >
                <img src={check} width={20} height={20} alt="" />
                {feature}
              </div>
            ),
          )}
        </div>
      </div>
    </Section>
  );
};

export default Services;
