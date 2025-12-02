// src/pages/AssetPage.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const PUBLIC_BASE_URL = "https://durably-unacknowledged-monet.ngrok-free.dev";
const API_BASE_URL = `${PUBLIC_BASE_URL}/api`;

function AssetPage() {
    const { productId } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const load = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/public/products/${productId}`);

                if (!res.ok) {
                    console.error("Bad response", res.status);
                    setError("Error loading product");
                    return;
                }

                const data = await res.json();
                setProduct(data.product);
            } catch (e) {
                console.error("Ошибка загрузки продукта", e);
                setError("Error loading product");
            } finally {
                setLoading(false);
            }
        };

        load();
    }, [productId]);

    if (loading) return <div style={{ padding: 16 }}>Loading...</div>;
    if (error) return <div style={{ padding: 16 }}>{error}</div>;
    if (!product) return <div style={{ padding: 16 }}>Product not found</div>;

    return (
        <div style={{ padding: 16 }}>
            <h2>Asset info</h2>

            <h3>Main</h3>
            <p><strong>Name:</strong> {product.name}</p>
            <p><strong>SKU:</strong> {product.sku}</p>
            <p><strong>Category:</strong> {product.categoryName}</p>
            <p><strong>Description:</strong> {product.description}</p>
            <p><strong>Price:</strong> {product.price}</p>
            <p><strong>Stock:</strong> {product.stockQuantity}</p>

            <h3>Supplier</h3>
            <p><strong>Name:</strong> {product.supplierName || "—"}</p>
            <p><strong>Contacts:</strong> {product.supplierContactInfo || "—"}</p>
            <p><strong>Address:</strong> {product.supplierAddress || "—"}</p>
        </div>
    );
}

export default AssetPage;


