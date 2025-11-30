const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./backend/models/Product');
const connectDB = require('./backend/config/db');

dotenv.config({ path: './backend/.env' });

const products = [
    {
        name: 'Classic White T-Shirt',
        description: 'A comfortable and stylish white t-shirt made from 100% cotton.',
        price: 25,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Men',
        sizes: ['S', 'M', 'L', 'XL'],
        stock: 50,
    },
    {
        name: 'Denim Jacket',
        description: 'A classic denim jacket that goes with everything.',
        price: 80,
        image: 'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Men',
        sizes: ['M', 'L', 'XL'],
        stock: 30,
    },
    {
        name: 'Summer Floral Dress',
        description: 'A beautiful floral dress perfect for summer days.',
        price: 60,
        image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Women',
        sizes: ['S', 'M', 'L'],
        stock: 40,
    },
    {
        name: 'Kids Hoodie',
        description: 'Warm and cozy hoodie for kids.',
        price: 35,
        image: 'https://images.unsplash.com/photo-1519241047957-be31d7379a5d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Kids',
        sizes: ['S', 'M', 'L'],
        stock: 60,
    },
    {
        name: 'Black Jeans',
        description: 'Stylish black jeans with a slim fit.',
        price: 50,
        image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Men',
        sizes: ['30', '32', '34', '36'],
        stock: 45,
    },
    {
        name: 'Leather Jacket',
        description: 'Premium leather jacket for a bold look.',
        price: 150,
        image: 'https://images.unsplash.com/photo-1551028919-ac7bcb7d7162?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Women',
        sizes: ['S', 'M', 'L'],
        stock: 20,
    },
    {
        name: 'Running Shoes',
        description: 'Lightweight running shoes for daily workouts.',
        price: 90,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Men',
        sizes: ['8', '9', '10', '11'],
        stock: 35,
    },
    {
        name: 'Casual Shirt',
        description: 'A casual shirt suitable for office and outings.',
        price: 40,
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Men',
        sizes: ['M', 'L', 'XL'],
        stock: 55,
    },
    {
        name: 'Winter Coat',
        description: 'Keep yourself warm with this thick winter coat.',
        price: 120,
        image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Women',
        sizes: ['S', 'M', 'L', 'XL'],
        stock: 25,
    },
    {
        name: 'Kids T-Shirt',
        description: 'Colorful t-shirt for kids.',
        price: 20,
        image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Kids',
        sizes: ['S', 'M', 'L'],
        stock: 70,
    },
    {
        name: 'Scarf',
        description: 'Soft and warm scarf.',
        price: 15,
        image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Women',
        sizes: ['One Size'],
        stock: 100,
    },
    {
        name: 'Beanie',
        description: 'Woolen beanie for winter.',
        price: 12,
        image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Men',
        sizes: ['One Size'],
        stock: 80,
    },
    {
        name: 'Shorts',
        description: 'Comfortable shorts for summer.',
        price: 30,
        image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Men',
        sizes: ['M', 'L', 'XL'],
        stock: 60,
    },
    {
        name: 'Skirt',
        description: 'Elegant skirt for formal occasions.',
        price: 45,
        image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Women',
        sizes: ['S', 'M', 'L'],
        stock: 40,
    },
    {
        name: 'Kids Jeans',
        description: 'Durable jeans for active kids.',
        price: 35,
        image: 'https://images.unsplash.com/photo-1519238263496-636027da1dc4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Kids',
        sizes: ['S', 'M', 'L'],
        stock: 50,
    },
    {
        name: 'Sweater',
        description: 'Cozy sweater for chilly evenings.',
        price: 55,
        image: 'https://images.unsplash.com/photo-1620799140408-ed5341cd2431?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Women',
        sizes: ['S', 'M', 'L'],
        stock: 35,
    },
    {
        name: 'Polo Shirt',
        description: 'Classic polo shirt.',
        price: 35,
        image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Men',
        sizes: ['M', 'L', 'XL'],
        stock: 60,
    },
    {
        name: 'Blouse',
        description: 'Stylish blouse for work.',
        price: 40,
        image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Women',
        sizes: ['S', 'M', 'L'],
        stock: 45,
    },
    {
        name: 'Kids Jacket',
        description: 'Warm jacket for kids.',
        price: 45,
        image: 'https://images.unsplash.com/photo-1604467794349-0b74285de7e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Kids',
        sizes: ['S', 'M', 'L'],
        stock: 40,
    },
    {
        name: 'Socks',
        description: 'Comfortable cotton socks.',
        price: 5,
        image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        category: 'Men',
        sizes: ['One Size'],
        stock: 200,
    },
];

const importData = async () => {
    try {
        await connectDB();

        await Product.deleteMany();

        await Product.insertMany(products);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
