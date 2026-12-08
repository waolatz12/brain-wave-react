import Section from "./Section";
import Heading from "./Heading";
import Button from "./Button";
import { roadmap } from "../constants";
import { check2, grid, loading1, done, undone } from "../assets";

const Roadmap = () => {
  return (
    <Section id="roadmap" crosses>
      <div className="brainwave-container">
        <Heading
          className="text-center md:max-w-xl"
          title="What we're working on"
        />
        <div className="grid gap-6 md:grid-cols-2">
          {roadmap.map((item) => (
            <div
              key={item.id}
              className="relative min-h-[27rem] overflow-hidden rounded-3xl border border-n-1/10 bg-n-7 p-6 md:p-8"
            >
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-n-3">
                  <img
                    src={item.status === "done" ? done : undone}
                    width={20}
                    height={20}
                    alt=""
                  />
                  {item.status === "done" ? "Ready" : "In progress"}
                </div>
                <p className="tagline text-n-4">{item.date}</p>
              </div>
              <div className="relative mt-6 h-52 overflow-hidden rounded-2xl">
                <img
                  src={item.imageUrl}
                  className="h-full w-full object-cover"
                  alt={item.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-n-8/70 to-transparent" />
              </div>
              <h5 className="h5 mt-6 mb-3">{item.title}</h5>
              <p className="body-2 text-n-3">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button href="#signup">Join the beta</Button>
        </div>
      </div>
    </Section>
  );
};

export default Roadmap;
