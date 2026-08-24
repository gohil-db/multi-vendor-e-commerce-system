import { Controller, useFormContext } from "react-hook-form";
import { useState } from "react";

function RHFFileUpload({
    name,
    label,
    multiple = false,
    accept = "image/*",
}) {
    const {
        control,
        formState: { errors },
    } = useFormContext();

    const [preview, setPreview] = useState([]);

    return (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="mb-3">

                    <label className="form-label">
                        {label}
                    </label>

                    <input
                        type="file"
                        className={`form-control ${
                            errors[name] ? "is-invalid" : ""
                        }`}
                        multiple={multiple}
                        accept={accept}
                        onChange={(e) => {
                             if (multiple) {
                                 const files = Array.from(e.target.files);
                                field.onChange(files);
                                setPreview(
                                    files.map(file => ({
                                        file,
                                        url: URL.createObjectURL(file),
                                    }))
                                );

                             }else{
                                 const file = e.target.files[0];
                                field.onChange(file);
                                if (file) {
                                    setPreview([
                                        {
                                            file,
                                            url: URL.createObjectURL(file),
                                        },
                                ]);
                             }
                             
                            }
                           
                        }}
                        

                        // onChange={(e) => {
                        //     const file = e.target.files[0];
                        //     field.onChange(file);
                        //     if (file) {
                        //         setPreview([
                        //             {
                        //                 file,
                        //                 url: URL.createObjectURL(file),
                        //             },
                        //         ]);
                        //     } else {
                        //         setPreview([]);
                        //     }
                        // }}
                    />

                    {errors[name] && (
                        <div className="invalid-feedback">
                            {errors[name]?.message}
                        </div>
                    )}

                    {preview.length > 0 && (
                        <div className="row mt-3">

                            {preview.map((image, index) => (

                                <div
                                    key={index}
                                    className="col-md-2 mb-3"
                                >

                                    <img
                                        src={image.url}
                                        alt=""
                                        className="img-fluid rounded border"
                                    />

                                </div>

                            ))}

                        </div>
                    )}

                </div>
            )}
        />
    );
}

export default RHFFileUpload;