import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import CustomInput from "../../components/common/input/CustomInput";
import CustomSelect from "../../components/common/select/CustomSelect";

import {
    getProductMaster,
    createProduct,
} from "../../api/productApi";

function ProductForm() {

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm();

    const [master, setMaster] = useState({
        vendors: [],
        categories: [],
        brands: [],
    });

    useEffect(() => {
        loadMaster();
    }, []);

    const loadMaster = async () => {

        const response = await getProductMaster();

        setMaster(response.data.data);

    };

    const submit = async (data) => {

        const payload = {

            ...data,

            vendor_id: data.vendor_id?.id,

            category_id: data.category_id?.id,

            brand_id: data.brand_id?.id,

        };

        console.log(payload);

        await createProduct(payload);

        alert("Product Created");

    };

    return (

        <form onSubmit={handleSubmit(submit)}>

            <div className="row">

                <div className="col-md-6">

                    <Controller
                        control={control}
                        name="vendor_id"
                        rules={{
                            required: "Vendor is required",
                        }}
                        render={({ field }) => (
                            <CustomSelect
                                label="Vendor"
                                options={master.vendors}
                                value={field.value}
                                onChange={field.onChange}
                                error={errors.vendor_id?.message}
                            />
                        )}
                    />

                </div>

                <div className="col-md-6">

                    <Controller
                        control={control}
                        name="category_id"
                        rules={{
                            required: "Category is required",
                        }}
                        render={({ field }) => (
                            <CustomSelect
                                label="Category"
                                options={master.categories}
                                value={field.value}
                                onChange={field.onChange}
                                error={errors.category_id?.message}
                            />
                        )}
                    />

                </div>

                <div className="col-md-6">

                    <Controller
                        control={control}
                        name="brand_id"
                        render={({ field }) => (
                            <CustomSelect
                                label="Brand"
                                options={master.brands}
                                value={field.value}
                                onChange={field.onChange}
                                error={errors.brand_id?.message}
                            />
                        )}
                    />

                </div>

                <div className="col-md-6">

                    <CustomInput
                        label="Product Name"
                        required
                        error={errors.name?.message}
                        {...register("name", {
                            required: "Product Name is required",
                        })}
                    />

                </div>

                <div className="col-md-6">

                    <CustomInput
                        type="number"
                        label="Price"
                        required
                        error={errors.price?.message}
                        {...register("price", {
                            required: "Price is required",
                        })}
                    />

                </div>

            </div>

            <button className="btn btn-primary">
                Save Product
            </button>

        </form>

    );
}

export default ProductForm;