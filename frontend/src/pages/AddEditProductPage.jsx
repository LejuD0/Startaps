import React, { useState, useEffect } from "react";
import Layout from "../component/Layout";
import ApiService from "../service/ApiService";
import { useNavigate, useParams } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

const PUBLIC_BASE_URL = "https://durably-unacknowledged-monet.ngrok-free.dev";


const AddEditProductPage = () => {
  const { productId } = useParams(); // без аргумента
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState(""); // только URL
  const [isEditing, setIsEditing] = useState(false);
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesData = await ApiService.getAllCategory();
        setCategories(categoriesData.categories);
      } catch (error) {
        showMessage(
            error.response?.data?.message ||
            "Error Getting all Categories: " + error
        );
      }
    };

    const fetchProductById = async () => {
      if (productId) {
        setIsEditing(true);
        try {
          const productData = await ApiService.getProductById(productId);
          if (productData.status === 200) {
            const p = productData.product;
            setName(p.name);
            setSku(p.sku);
            setPrice(p.price);
            setStockQuantity(p.stockQuantity);
            setCategoryId(p.categoryId);
            setDescription(p.description || "");
            setImageUrl(p.imageUrl || "");
          } else {
            showMessage(productData.message);
          }
        } catch (error) {
          showMessage(
              error.response?.data?.message ||
              "Error Getting a Product by Id: " + error
          );
        }
      }
    };

    fetchCategories();
    if (productId) fetchProductById();
  }, [productId]);

  // показать сообщение
  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => {
      setMessage("");
    }, 4000);
  };

  // просто берём URL из инпута
  const handleImageChange = (e) => {
    setImageUrl(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("sku", sku);
    formData.append("price", price);
    formData.append("stockQuantity", stockQuantity);
    formData.append("categoryId", categoryId);
    formData.append("description", description || "");
    formData.append("imageUrl", imageUrl || ""); // 👈 отправляем URL на бэкенд

    try {
      if (isEditing) {
        formData.append("productId", productId);
        await ApiService.updateProduct(formData);
        showMessage("Product successfully updated");
      } else {
        await ApiService.addProduct(formData);
        showMessage("Product successfully Saved 🤩");
      }
      navigate("/product");
    } catch (error) {
      showMessage(
          error.response?.data?.message || "Error Saving a Product: " + error
      );
    }
  };

  return (
      <Layout>
        {message && <div className="message">{message}</div>}

        <div className="product-form-page">
          <h1>{isEditing ? "Edit Product" : "Add Product"}</h1>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Product Name</label>
              <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
              />
            </div>

            <div className="form-group">
              <label>Sku</label>
              <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  required
              />
            </div>

            <div className="form-group">
              <label>Stock Quantity</label>
              <input
                  type="number"
                  value={stockQuantity}
                  onChange={(e) => setStockQuantity(e.target.value)}
                  required
              />
            </div>

            <div className="form-group">
              <label>Price</label>
              <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  required
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Product Image URL</label>
              <input
                  type="text"
                  value={imageUrl}
                  onChange={handleImageChange}
                  placeholder="https://example.com/image.jpg"
              />

              {imageUrl && (
                  <img src={imageUrl} alt="preview" className="image-preview" />
              )}
            </div>

            {/* QR-код показываем только при редактировании, когда есть productId */}
            {isEditing && productId && (
                <div className="product-qr" style={{ marginTop: "16px" }}>
                  <QRCodeCanvas
                      value={`${PUBLIC_BASE_URL}/asset/${productId}`}
                      size={96}
                  />
                </div>
            )}


            <button type="submit">
              {isEditing ? "Edit Product" : "Add Product"}
            </button>
          </form>
        </div>
      </Layout>
  );
};

export default AddEditProductPage;
