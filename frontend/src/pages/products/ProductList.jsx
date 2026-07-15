import { useEffect } from "react";
import { getProducts } from "../../api/productApi";

import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../store/product/productSlice"

function ProductList(){
    const dispatch = useDispatch()
    const { products, loading, error } = useSelector((state)=>state.product)

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    if(loading) return <h3>Loading Data.....</h3>
    if(error) return <h3>Error loading Products</h3>

    return(
        <div className="container mt-4">
            <h2>Multi Vandor E-commerce Product List</h2>
            <div className="table-responsive">
                <table className="table table-striped table-hover">
                    <thead className="table-success">
                        <tr>
                            <td>ID</td>
                            <td>Name</td>
                            <td>Vendor</td>
                            <td>Category</td>
                            <td>Price</td>
                            <td>Stock</td>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            products.map(product => (
                                <tr key={product.id}>
                                    <td>{product.id}</td>
                                    <td>{product.name}</td>
                                    <td>{product.vendor?.name}</td>
                                    <td>{product.category?.name}</td>
                                    <td>{product.price}</td>
                                    <td>{product.stock}</td>
                                </tr>
                            ))
                        }
                    </tbody>

                </table>
            </div>
        </div>
    )


}

export default ProductList;