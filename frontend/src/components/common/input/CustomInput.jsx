function CustomInput({
    label,
    error,
    required = false,
    ...props
}) {
    return (
        <div className="mb-3">
            <label className="form-label">
                {label}
                {required && (
                    <span className="text-danger">*</span>
                )}
            </label>
            <input
                className={`form-control ${
                    error ? "is-invalid" : ""
                }`}
                {...props}
            />
            {error && (
                <div className="invalid-feedback">
                    {error}
                </div>
            )}
        </div>
    );
}

export default CustomInput;


// function CustomInput1({
//     label,
//     error,
//     required = false,
//     ...props
// }){
//     return(
//         <div className="mb-3">
//             <label className="form-label">
//                 {label}
//                 {required && (
//                     <span className="text-danger">*</span>
//                 )}
//             </label>
//             <input
//             className={`form-control ${error ? "is-invalid":""}`}
//             {...props}            
//             />            
            
//         </div>
//     )
// }
// export default CustomInput1;