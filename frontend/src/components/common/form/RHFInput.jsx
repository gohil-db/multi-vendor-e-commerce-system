import { useFormContext } from "react-hook-form";
import CustomInput from "../input/CustomInput";

function RHFInput({
    name,
    label,
    rules = {},
    required = false,
    ...props
}) {
    const {
        register,
        formState: { errors },
    } = useFormContext();

    return (
        <CustomInput
            label={label}
            required={required}
            error={errors[name]?.message}
            {...register(name, rules)}
            {...props}
        />
    );
}

export default RHFInput;