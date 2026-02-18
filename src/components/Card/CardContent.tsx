import clsx from "clsx";
import React from "react";

const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className = "", ...props }) => {
  return <div className={clsx("w-full p-6", className)} {...props} />;
}

export default CardContent;