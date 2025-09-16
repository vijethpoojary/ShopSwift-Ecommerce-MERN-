const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Product = require('../models/ProductModel.js');

const router = express.Router();


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); 
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname); 
    }
});

const upload = multer({ storage: storage });

router.post('/', upload.single('image'), async (req, res) => {
    try {
        const { name, price, description, category, brand, gender } = req.body;
        const imageUrl = req.file ? `/uploads/${req.file.filename}` : null; 

        const newProduct = new Product({
            name,
            price,
            description,
            category,
            brand,
            gender,
            image: imageUrl,  
        });

        await newProduct.save();
        res.status(201).json({ message: 'Product created successfully', product: newProduct });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

router.get('/suggestions', async (req, res) => {
    const { query } = req.query;
    try {
      const regex = new RegExp(query, 'i');
      const products = await Product.find({
        $or: [
          { name: regex },
          { category: regex },
          { brand: regex },
          { description: regex }
        ]
      }).limit(5); 
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });
  

router.put('/:id', upload.single('image'), async (request, response) => {
    try {
        const { name, price, description, category, brand, gender} = request.body;

        if (!name || !price || !description || !category || !brand || !gender) {
            return response.status(400).send({
                message: 'Send all required fields: name, price, description, category, brand, gender',
            });
        }

        const { id } = request.params;

        const updatedData = {
            name,
            price,
            description,
            category,
            brand,
            gender,
        };

        if (request.file) {
            updatedData.image = `/uploads/${request.file.filename}`;
        }

        const result = await Product.findByIdAndUpdate(id, updatedData, { new: true });

        if (!result) {
            return response.status(404).json({ message: 'Product Not Found' });
        }
        return response.status(200).send({ message: 'Product Updated Successfully', product: result });

    } catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
      const { search, category, gender } = req.query;
  
      let query = {};
  
      if (search) {
        const regex = new RegExp(search, 'i');
        query.$or = [
          { name: regex },
          { category: regex },
          { brand: regex },
          { description: regex }
        ];
      }
  
      if (category) {
        query.category = { $regex: new RegExp(`^${category}$`, 'i') };
      }
  
      if (gender) {
        query.gender = { $regex: new RegExp(`^${gender}$`, 'i') };
      }
  
      const products = await Product.find(query);
  
      return res.status(200).json({
        count: products.length,
        data: products
      });
  
    } catch (error) {
      console.log(error.message);
      res.status(500).send({ message: error.message });
    }
  });
  
  

router.get('/:id', async (request, response) => {
    try {
        const { id } = request.params;
        const product = await Product.findById(id);
        return response.status(200).json(product);

    } catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message });
    }
});

router.delete('/:id', async (request, response) => {
    try {
        const { id } = request.params;

        const product = await Product.findById(id);
        if (!product) {
            return response.status(404).json({ message: 'Product Not Found' });
        }

        const result = await Product.findByIdAndDelete(id);

        if (product.image) {
            const imagePath = path.join(__dirname, '..', product.image);
            fs.unlink(imagePath, (err) => {
                if (err) {
                    console.error("Error deleting image file:", err.message);
                } else {
                    console.log("Image file deleted:", imagePath);
                }
            });
        }

        return response.status(200).send({ message: 'Product deleted Successfully' });

    } catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message });
    }
});


  

module.exports = router;
