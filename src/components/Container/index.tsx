import type React from "react";
import type { IContainerProps } from "./Container.types";
import clsx from "clsx";

const Container: React.FC<IContainerProps> = ({
  children,
  className,
  ...rest
}) => {
  return (
    <div
      className={clsx("container w-full h-screen bg-[#eff3f4] p-2 md:p-2 lg:p-3 xl:p-4", className)}
      {...rest}
    >
      {children}
    </div>
  );
};

export default Container;