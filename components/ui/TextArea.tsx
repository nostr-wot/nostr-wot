import { forwardRef, type TextareaHTMLAttributes } from "react";
import { Field, type FieldProps } from "./Field";

type TextAreaProps = FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea({ label, error, hint, ...props }, ref) {
    return (
      <Field {...props} label={label} error={error} hint={hint} className={`resize-none ${props.className ?? ""}`}>
        {(control) => <textarea {...props} {...control} ref={ref} />}
      </Field>
    );
  }
);

export default TextArea;
