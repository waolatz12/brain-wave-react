import React from "react";
import ButtonSvg from "../assets/svg/ButtonSvg";

const Button = ({
  className = "",
  href,
  onClick,
  children,
  px = "px-7",
  white = false,
  type = "button",
}) => {
  const classes = `
    button relative items-center flex justify-center
    h-11 ${px} min-w-fit
    transition-colors
    ${white ? "text-n-1" : "text-n-8"}
    hover:text-color-1
    ${className}
  `;

  const content = (
    <>
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      <ButtonSvg white={white} />
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {content}
    </button>
  );
};

export default Button;
