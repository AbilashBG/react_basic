import axios from "axios";
import { useEffect, useState } from "react";

const Products = () => {

    const [products, setProducts] = useState(null);

    useEffect(() => {
        axios.get("https://fakestoreapi.com/products")
            .then(res => {
                console.log(res.data);
                setProducts(res.data)
            })
            .catch(err => {
                console.error(err);
            });
    }, [])

    console.log("products", products);

    return (
        <div>
             <ul>
                {products && products.map((product, index) => (
                    <li key={index}>{product?.title}</li>
                ))}
            </ul>
        </div>
    )
}

export default Products