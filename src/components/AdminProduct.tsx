import React, { useState } from 'react';
import axios from 'axios';
import "../css/AdminProduct.css";
// Interface to type the product data
interface Product {
    name: string;
    category: string;
    price: number;
    description: string;
}

const AdminProduct: React.FC = () => {
    // State variables for form input values and status
    const [product, setProduct] = useState<Product>({
        name: '',
        category: '',
        price: 0,
        description: '',
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string>('');

    // Handle form input changes
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProduct({
            ...product,
            [name]: value,
        });
    };

    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); // Prevent form from reloading the page
        setLoading(true);

        try {
            // Send POST request to your backend API to insert the product
            const response = await axios.post('http://localhost:5000/api/products', product);

            // Check if product was inserted successfully
            if (response.status === 201) {
                setMessage(`Product added successfully! Product ID: ${response.data.productId}`);
                // Reset form fields
                setProduct({
                    name: '',
                    category: '',
                    price: 0,
                    description: '',
                });
            }
        } catch (error) {
            setMessage('Error inserting product. Please try again.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="product-form-container">
            <h2>Add New Product</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Product Name:</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={product.name}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="category">Category:</label>
                    <input
                        type="text"
                        id="category"
                        name="category"
                        value={product.category}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="price">Price:</label>
                    <input
                        type="number"
                        id="price"
                        name="price"
                        value={product.price}
                        onChange={handleInputChange}
                        required
                        min="0"
                        step="0.01"
                    />
                </div>

                <div>
                    <label htmlFor="description">Description:</label>
                    <textarea
                        id="description"
                        name="description"
                        value={product.description}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div>
                    <button type="submit" disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit Product'}
                    </button>
                </div>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
};

export default AdminProduct;
