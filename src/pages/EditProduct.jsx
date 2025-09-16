import React, { useEffect, useState } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import "../ProductStyles/EditProduct.css"; 

const EditProduct = () => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [brand, setBrand] = useState('');
    const [gender, setGender] = useState('');
    const [image, setImage] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        setLoading(true);
        axios.get(`http://localhost:3001/products/${id}`)
            .then((response) => {
                setName(response.data.name);
                setPrice(response.data.price);
                setDescription(response.data.description);
                setCategory(response.data.category);
                setBrand(response.data.brand);
                setGender(response.data.gender);
                setPreviewImage(`http://localhost:3001${response.data.image}`);
                setLoading(false);
            })
            .catch((error) => {
                setLoading(false);
                alert('An error happened, Please check console');
                console.log(error);
            });
    }, [id]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        setPreviewImage(URL.createObjectURL(file)); 
    };

    const handleEditProduct = async () => {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('price', price);
        formData.append('description', description);
        formData.append('category', category);
        formData.append('brand', brand);
        formData.append('gender', gender);
        if (image) {
            formData.append('image', image);
        }

        setLoading(true);
        try {
            await axios.put(`http://localhost:3001/products/${id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            setLoading(false);
            navigate('/productHome');
        } catch (error) {
            setLoading(false);
            alert('An error happened. Please check console');
            console.log(error);
        }
    };

    return (
        <div className="edit-product-container">
            <BackButton />
            <h1>Edit Product</h1>
            {loading ? <Spinner /> : ""}
            <div className="edit-product-card">
                <div className="input-group">
                    <label>Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="input-group">
                    <label>Price</label>
                    <input type="number" value={price} onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))} />
                </div>
                <div className="input-group">
                    <label>Description</label>
                    <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div className="input-group">
                    <label>Category</label>
                    <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} />
                </div>
                <div className="input-group">
                    <label>Brand</label>
                    <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} />
                </div>
                <div className="input-group">
                    <label>Gender</label>
                    <input type="text" value={gender} onChange={(e) => setGender(e.target.value)} />
                </div>
                <div className="input-group">
                    <label>Product Image</label>
                    {previewImage && <img src={previewImage} alt="Preview" className="product-preview" />}
                    <input type="file" accept="image/*" onChange={handleImageChange} />
                </div>
                <button className="save-button" onClick={handleEditProduct}>Save</button>
            </div>
        </div>
    );
};

export default EditProduct;
