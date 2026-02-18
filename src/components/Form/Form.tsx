// components/form/Form.tsx

import clsx from "clsx";
import type { FormProps } from "./form.types";

export const Form = ({ onSubmit, className, children }: FormProps) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className={clsx("space-y-4", className)}
    >
      {children}
    </form>
  );
};
