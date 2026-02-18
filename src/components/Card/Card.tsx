import clsx from "clsx";
import React from "react";

const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className = "", ...props }) => {
  return (
    <div
      className={clsx(
        "bg-[#2d2938] rounded-2xl shadow-2xl border border-white/5",
        className,
      )}
      {...props}
    />
  );
};

export default Card;