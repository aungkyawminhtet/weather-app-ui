import React from "react";
import { TypeAnimation } from "react-type-animation";

const Header = ({ children }: { children: React.ReactNode }) => {
  const text: string = children as string;
  return (
    <div className="text-center mt-5">
      <span className="font-bold font-mono text-3xl text-white text-wrap">
        <TypeAnimation
          sequence={[text, 1000, "How's the sky ", 1000]}
          speed={75}
          repeat={Infinity}
        />
      </span>
    </div>
  );
};

export default Header;
