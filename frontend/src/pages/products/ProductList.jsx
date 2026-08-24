import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import Card from "../../components/common/Card";
import Loader from "../../components/common/Loader";
import SearchBox from "../../components/common/SearchBox";
import DataTable from "../../components/common/DataTable";
import Pagination from "../../components/common/Pagination";
import { fetchProducts } from "../../features/product/productSlice";

function ProductList() {

    const dispatch = useDispatch();
    const {
        products,
        loading,
        meta,
        links,
    } = useSelector((state) => state.product);
    const [search, setSearch] = useState("");
    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = (page = 1, keyword = search) => {
        dispatch(fetchProducts({
            page,
            search: keyword,
        }));
    };

    const handleSearch = (keyword) => {
        setSearch(keyword);
        loadProducts(1, keyword);
    };

    const columns = [
        {
            key: "id",
            title: "#",
        },
        {
            key: "thumbnail",
            title: "Image",
            render: (row) => (
                <img
                    src={row.thumbnail}
                    alt={row.name}
                    width="35"
                    className="rounded"
                />

            ),
        },
        {
            key: "name",
            title: "Product",
        },
        {
            key: "vendor",
            title: "Vendor",
            render: (row) => row.vendor?.name,
        },
        {
            key: "category",
            title: "Category",
            render: (row) => row.category?.name,
        },
        {
            key: "brand",
            title: "Brand",
            render: (row) => row.brand?.name,
        },
        {
            key: "price",
            title: "Price",
            render: (row) => `₹ ${row.price}`,
        },
        {
            key: "stock",
            title: "Stock",
        },
        {
            key: "status",
            title: "Status",
            render: (row) => (
                row.status == 2
                    ? <span className="badge bg-success">Active</span>
                    : <span className="badge bg-secondary">Draft</span>

            ),
        },

    ];

    return (
        <>    
        <Card
            title="Products List"
        >

            <SearchBox
                onSearch={handleSearch}
            />

            {
                loading
                    ? <Loader />
                    :
                    <>
                        <DataTable
                            columns={columns}
                            data={products}
                        />

                        <Pagination
                            meta={meta}
                            links={links}
                            onPage={loadProducts}
                        />
                    </>
            }

        </Card>
        </>
    );

}

export default ProductList;