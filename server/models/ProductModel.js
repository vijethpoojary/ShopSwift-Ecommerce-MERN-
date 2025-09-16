const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            required: true,
        },
        brand: {
            type: String,
            required: true,
        },
        image: {
            type: String,
            required: true,
        },
        gender: {
            type: String,
            enum: ['Men', 'Women', 'Kids', 'Unisex'],
            required: true,
          }
          
    },
    {
        timestamps: true,
    }
);

const ProductModel = mongoose.model("Products", productSchema);
module.exports = ProductModel;
