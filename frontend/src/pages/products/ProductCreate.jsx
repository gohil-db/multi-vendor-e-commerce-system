import { useState } from "react";
import Card from "../../components/common/card/Card";
import ProductForm from "./ProductForm";

function ProductCreate() {
    const [loading, setLoading] = useState(false)
    return (
        <>    
         <Card
            title="Create Product"
        >
           
                    <div className="container mt-2">              
                        <ProductForm />
                    </div>
            
        </Card>
    </>
    );
}
export default ProductCreate;