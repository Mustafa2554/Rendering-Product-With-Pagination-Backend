
import Product from '../models/Product.js';

export const getProducts = async (req, res) => {
    try {
        const { page, limit } = req.query
        const pro = await Product.find().limit(limit).skip(
            (page - 1) * limit
        )

        console.log(pro);

        const totalProducts = await Product.countDocuments();

        const totalPages = Math.ceil(totalProducts / limit);

        res.status(200).json({
            success: true,
            products: pro,
            pagination: {
                currentPage: page,
                limit: limit,
                totalProducts: totalProducts,
                totalPages: totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }

};
