import React from "react";
import clsx from "clsx";

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({
  className = "",
  ...props
}) => {
  return (
    <input
      className={clsx(
        "w-full h-8 md:h-9 lg:h-10 text-sm md:text-base lg:text-xl rounded-lg bg-white/5 border border-white/10 px-2.5 md:px-4 text-white placeholder:text-white/40 outline-none focus:ring-1 focus:ring-[#8b7bff] ",
        className,
      )}
      {...props}
    />
  );
};

export default Input;