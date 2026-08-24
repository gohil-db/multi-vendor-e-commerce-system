import Select from "react-select";

function CustomSelect({
    label,
    options = [],
    value,
    onChange,
    error,
    placeholder = "Select...",
}) {
    return (
        <div className="mb-3">
            <label className="form-label">{label}</label>

            <Select
                options={options}
                // value={value}
                // onChange={onChange}
                // placeholder={placeholder}
                // getOptionLabel={(option) => option.name}
                // getOptionValue={(option) => String(option.id)}
                // isClearable

                value={options.find(item => item.id === value) || null}
                onChange={(selected) => onChange(selected ? selected.id : null)}
                getOptionLabel={(option) => option.name}
                getOptionValue={(option) => String(option.id)}
                isClearable
            />

            {error && (
                <div className="text-danger mt-1">{error}</div>
            )}
        </div>
    );
}

export default CustomSelect;



