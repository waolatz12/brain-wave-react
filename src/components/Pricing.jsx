import Section from "./Section";
import Heading from "./Heading";
import Button from "./Button";
import { pricing } from "../constants";
import { check, smallSphere, stars } from "../assets";
import { LeftLine, RightLine } from "./design/Pricing";

const Pricing = () => {
  return (
    <Section id="pricing" crosses>
      <div className="brainwave-container relative z-2">
        <div className="hidden relative justify-center mb-10 lg:flex">
          <img
            src={smallSphere}
            className="relative z-10"
            width={255}
            height={255}
            alt=""
          />
          <div className="absolute top-1/2 left-1/2 w-[60rem] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <img
              src={stars}
              className="w-full"
              width={950}
              height={400}
              alt=""
            />
          </div>
        </div>

        <Heading
          className="text-center md:max-w-xl"
          title="Flexible plans for every team"
        />

        <div className="relative grid gap-6 lg:grid-cols-3">
          {pricing.map((plan) => {
            const featured = plan.title === "Premium";
            return (
              <div
                key={plan.id}
                className={`relative flex min-h-[39rem] flex-col rounded-[2rem] border p-8 ${featured ? "border-color-1/60 bg-n-7" : "border-n-1/10 bg-n-8"}`}
              >
                {featured && (
                  <p className="absolute right-7 top-7 rounded-full bg-color-1 px-3 py-1 text-[10px] font-bold uppercase text-n-8">
                    Popular
                  </p>
                )}
                <h4 className="h4 mb-3">{plan.title}</h4>
                <p className="body-2 min-h-12 text-n-3">{plan.description}</p>
                <div className="my-8 flex items-end">
                  {plan.price ? (
                    <>
                      <span className="mb-2 mr-2 text-n-3">$</span>
                      <span className="text-5xl font-semibold">
                        {plan.price}
                      </span>
                      <span className="mb-1 ml-2 text-n-4">/month</span>
                    </>
                  ) : (
                    <span className="text-4xl font-semibold">Custom</span>
                  )}
                </div>
                <ul className="mb-10 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-4 text-sm leading-6 text-n-2"
                    >
                      <img
                        src={check}
                        width={24}
                        height={24}
                        alt=""
                        className="mt-0.5"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  href="#signup"
                  white={featured}
                  className="mt-auto w-full"
                >
                  {plan.price ? "Get started" : "Contact us"}
                </Button>
              </div>
            );
          })}
          <LeftLine />
          <RightLine />
        </div>
      </div>
    </Section>
  );
};

export default Pricing;
