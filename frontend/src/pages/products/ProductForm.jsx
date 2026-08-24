import { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";

// import CustomInput from "../../components/common/input/CustomInput";
// import CustomSelect from "../../components/common/select/CustomSelect";
import RHFInput from "../../components/common/form/RHFInput";
import RHFSelect from "../../components/common/form/RHFSelect";
import RHFTextarea from "../../components/common/form/RHFTextarea";
import RHFFileUpload from "../../components/common/form/RHFFileUpload";
import useMaster from "../../hooks/useMaster";
import Loader from "../../components/common/Loader";

import {
    getProductMaster,
    createProduct,
} from "../../api/masterApi";

function ProductForm() {
const methods = useForm();
const {
    vendors,
    categories,
    brands,
} = useMaster();
const [loading, setLoading] = useState(false)
const [disable, setDisable] = useState(false)

    // const {
    //     register,
    //     handleSubmit,
    //     control,
    //     formState: { errors },
    // } = useForm();

    // const [master, setMaster] = useState({
    //     vendors: [],
    //     categories: [],
    //     brands: [],
    // });

    // useEffect(() => {
    //     loadMaster();
    // }, []);

    const loadMaster = async () => {

        const response = await getProductMaster();

        setMaster(response.data.data);

    };

//    const submit = async (data) => {
//     const formData = new FormData();
//     Object.keys(data).forEach((key) => {

//         if (key === "images") {

//             data.images.forEach((file) => {

//                 formData.append(
//                     "images[]",
//                     file
//                 );

//             });

//         } else {

//             formData.append(
//                 key,
//                 data[key]
//             );

//         }

//     });
//     await createProduct(formData);
//   };

const onSubmit = async (data) => {
    try {
        // setLoading(true)
        setDisable(true)
        const formData = new FormData();
        Object.keys(data).forEach((key) => {
            data.images?.forEach((image) => {
                formData.append(
                    "images[]",
                    image
                );
            });
            console.log("images",data.images); 
            if (key === "thumbnail") {
                // data.thumbnail?.forEach((file) => {
                //     formData.append("images[]", file);
                // });
                 formData.append("thumbnail", data.thumbnail);  
                console.log("thumbnail",data.thumbnail);  
            } else {
                formData.append(key, data[key]);
                
            }           
        });
       console.log("frmData", formData)
        const response = await createProduct(formData);
        console.log(response.data);
        setLoading(false)
    } catch (error) {
        setLoading(false)
        console.log(error.response.data);
    }
};

 return (
    <>
     {      
        loading
            ? <Loader />
            :
            <FormProvider {...methods}>
                <form onSubmit={methods.handleSubmit(onSubmit)}>
                <RHFInput
                        name="name"
                        label="Product Name"
                        required
                        rules={{
                            required: "Product Name is required",
                        }}
                    />
                    <RHFInput
                        name="price"
                        label="Price"
                        type="number"
                        required
                        rules={{
                            required: "Price is required",
                        }}
                    />
                    <RHFInput
                        name="stock"
                        label="Stock"
                        type="number"
                        required
                        rules={{
                            required: "Stock is required",
                            min: 0,
                        }}
                    />
                    <RHFSelect
                        name="brand_id"
                        label="Brand"
                        options={brands}
                        rules={{
                            required: "Please select category",
                        }}
                    />
                    <RHFSelect
                        name="category_id"
                        label="Category"
                        options={categories}
                        rules={{
                            required: "Please select category",
                        }}
                    />        
                    <RHFSelect
                        name="vendor_id"
                        label="Vendor"
                        options={vendors}
                    />                
                    <RHFTextarea  
                        name="short_description"
                        label="Short Description"
                        rules={{
                                    required: "Short Description is required",
                            }}
                    />
                    <RHFTextarea  
                        name="description"
                        label="Description"
                    />
                <RHFFileUpload
                        name="thumbnail"
                        label="Product Images"                
                    />
                <RHFFileUpload
                        name="images"
                        label="Gallery Images"
                        multiple
                    />
                    <RHFSelect
                        name="status"
                        label="Status"
                        options={[
                            { id: 1, name: "Active" },
                            { id: 0, name: "Inactive" },
                        ]}
                        rules={{
                            required: "Status is required",
                        }}
                    />
                    <button disabled={disable} type="submit" className="btn btn-primary" > Save </button>
                </form>
            </FormProvider>
    }
    </>
    );
}
export default ProductForm;