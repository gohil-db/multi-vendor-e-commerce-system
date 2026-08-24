import ProductForm from "./ProductForm";
import Card from "../../components/common/card/Card";

function ProductCreate() {
    return (
        <>    
        <Card
            title="Edit Product"
        >
        <div className="container mt-2">             
            <ProductForm />
        </div>
        </Card>
    </>
    );
}

export default ProductCreate;