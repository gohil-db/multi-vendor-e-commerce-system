import { Controller, useFormContext } from "react-hook-form";
import CustomSelect from "../select/CustomSelect";

function RHFSelect({
    name,
    label,
    options = [],
    rules = {},
    placeholder = "Select...",
}) {
    const {
        control,
        formState: { errors },
    } = useFormContext();

    return (
        <Controller
            name={name}
            control={control}
            rules={rules}
            render={({ field }) => (
                <CustomSelect
                    label={label}
                    options={options}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder={placeholder}
                    error={errors[name]?.message}
                />
            )}
        />
    );
}

export default RHFSelect;