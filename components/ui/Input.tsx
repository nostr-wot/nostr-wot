import { forwardRef, type InputHTMLAttributes } from "react";
import { Field, type FieldProps } from "./Field";

type InputProps = FieldProps & InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, error, hint, ...props }, ref) {
    return (
      <Field {...props} label={label} error={error} hint={hint}>
        {(control) => <input {...props} {...control} ref={ref} />}
      </Field>
    );
  }
);

export default Input;
