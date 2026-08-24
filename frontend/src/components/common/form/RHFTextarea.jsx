import { useFormContext } from "react-hook-form";

function RHFTextarea({
    name,
    label,
    rows = 4,
    rules = {},
}) {
    const {
        register,
        formState: { errors },
    } = useFormContext();

    return (
        <div className="mb-3">

            <label className="form-label">
                {label}
            </label>

            <textarea
                rows={rows}
                className={`form-control ${
                    errors[name] ? "is-invalid" : ""
                }`}
                {...register(name, rules)}
            />

            <div className="invalid-feedback">
                {errors[name]?.message}
            </div>

        </div>
    );
}

export default RHFTextarea;