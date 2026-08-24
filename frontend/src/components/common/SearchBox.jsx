import { useState } from "react";

function SearchBox({ onSearch }) {
    const [keyword, setKeyword] = useState("");
    // const submit = (e) => {
    //     e.preventDefault();
    //     onSearch(keyword);
    // };



    const handleChange = (e) => {
        const value = e.target.value;
        setKeyword(value);

        // Refresh list when search is cleared
        if (value === "") {
            onSearch("");
        }
    };

    const submit = (e) => {
        e.preventDefault();
        onSearch(keyword);
    };

    return (
        <form className="row g-2 mb-3" onSubmit={submit} >
            <div className="col-md-4">
                <input 
                    type="search"
                    className="form-control"
                    placeholder="Search..."
                    value={keyword}
                     value={keyword}
                    onChange={handleChange}
                />
            </div>
            <div className="col-auto">
                <button className="btn btn-primary" >
                    Search
                </button>
            </div>
        </form>
   );
}

export default SearchBox;