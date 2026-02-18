// components/form/FormSubmit.tsx

import { Button } from "../Button";
import Loader from "../Loader";
import type { FormSubmitProps } from "./form.types";

export const FormSubmit = ({ loading, label }: FormSubmitProps) => {
  const variant = loading ? "disabled" : "primary";
  return (
    <Button variant={variant} type="submit" disabled={loading}>
      {loading ? <Loader /> : label}
    </Button>
  );
};
