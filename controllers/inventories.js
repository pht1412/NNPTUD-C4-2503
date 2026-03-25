let inventoryModel = require('../schemas/inventories');
let productModel = require('../schemas/products');

module.exports = {
    // Get all inventories with product details
    getAllInventories: async (req, res) => {
        try {
            const inventories = await inventoryModel.find().populate({
                path: 'product',
                select: 'title price description images category'
            });
            res.status(200).send({
                success: true,
                data: inventories
            });
        } catch (error) {
            res.status(500).send({
                success: false,
                message: error.message
            });
        }
    },

    // Get inventory by ID with product details
    getInventoryById: async (req, res) => {
        try {
            const { id } = req.params;
            const inventory = await inventoryModel.findById(id).populate({
                path: 'product',
                select: 'title price description images category'
            });
            
            if (!inventory) {
                return res.status(404).send({
                    success: false,
                    message: "Inventory not found"
                });
            }
            
            res.status(200).send({
                success: true,
                data: inventory
            });
        } catch (error) {
            res.status(500).send({
                success: false,
                message: error.message
            });
        }
    },

    // Get inventory by product ID
    getInventoryByProductId: async (req, res) => {
        try {
            const { productId } = req.params;
            const inventory = await inventoryModel.findOne({ product: productId }).populate({
                path: 'product',
                select: 'title price description images category'
            });
            
            if (!inventory) {
                return res.status(404).send({
                    success: false,
                    message: "Inventory not found for this product"
                });
            }
            
            res.status(200).send({
                success: true,
                data: inventory
            });
        } catch (error) {
            res.status(500).send({
                success: false,
                message: error.message
            });
        }
    },

    // Create inventory (automatically called when product is created)
    createInventory: async (productId) => {
        try {
            const newInventory = new inventoryModel({
                product: productId,
                stock: 0,
                reserved: 0,
                soldCount: 0
            });
            await newInventory.save();
            return newInventory;
        } catch (error) {
            throw new Error(error.message);
        }
    },

    // Add stock
    addStock: async (req, res) => {
        try {
            const { product, quantity } = req.body;

            if (!product || quantity === undefined) {
                return res.status(400).send({
                    success: false,
                    message: "product and quantity are required"
                });
            }

            if (quantity < 0) {
                return res.status(400).send({
                    success: false,
                    message: "quantity must be positive"
                });
            }

            const inventory = await inventoryModel.findOne({ product });
            if (!inventory) {
                return res.status(404).send({
                    success: false,
                    message: "Inventory not found for this product"
                });
            }

            inventory.stock += parseInt(quantity);
            await inventory.save();

            const populatedInventory = await inventoryModel.findById(inventory._id).populate({
                path: 'product',
                select: 'title price description images category'
            });

            res.status(200).send({
                success: true,
                message: `Added ${quantity} items to stock`,
                data: populatedInventory
            });
        } catch (error) {
            res.status(500).send({
                success: false,
                message: error.message
            });
        }
    },

    // Remove stock
    removeStock: async (req, res) => {
        try {
            const { product, quantity } = req.body;

            if (!product || quantity === undefined) {
                return res.status(400).send({
                    success: false,
                    message: "product and quantity are required"
                });
            }

            if (quantity < 0) {
                return res.status(400).send({
                    success: false,
                    message: "quantity must be positive"
                });
            }

            const inventory = await inventoryModel.findOne({ product });
            if (!inventory) {
                return res.status(404).send({
                    success: false,
                    message: "Inventory not found for this product"
                });
            }

            if (inventory.stock < quantity) {
                return res.status(400).send({
                    success: false,
                    message: `Insufficient stock. Available: ${inventory.stock}, Requested: ${quantity}`
                });
            }

            inventory.stock -= parseInt(quantity);
            await inventory.save();

            const populatedInventory = await inventoryModel.findById(inventory._id).populate({
                path: 'product',
                select: 'title price description images category'
            });

            res.status(200).send({
                success: true,
                message: `Removed ${quantity} items from stock`,
                data: populatedInventory
            });
        } catch (error) {
            res.status(500).send({
                success: false,
                message: error.message
            });
        }
    },

    // Reserve stock
    reservation: async (req, res) => {
        try {
            const { product, quantity } = req.body;

            if (!product || quantity === undefined) {
                return res.status(400).send({
                    success: false,
                    message: "product and quantity are required"
                });
            }

            if (quantity < 0) {
                return res.status(400).send({
                    success: false,
                    message: "quantity must be positive"
                });
            }

            const inventory = await inventoryModel.findOne({ product });
            if (!inventory) {
                return res.status(404).send({
                    success: false,
                    message: "Inventory not found for this product"
                });
            }

            if (inventory.stock < quantity) {
                return res.status(400).send({
                    success: false,
                    message: `Insufficient stock for reservation. Available: ${inventory.stock}, Requested: ${quantity}`
                });
            }

            inventory.stock -= parseInt(quantity);
            inventory.reserved += parseInt(quantity);
            await inventory.save();

            const populatedInventory = await inventoryModel.findById(inventory._id).populate({
                path: 'product',
                select: 'title price description images category'
            });

            res.status(200).send({
                success: true,
                message: `Reserved ${quantity} items. Stock decreased, reserved increased`,
                data: populatedInventory
            });
        } catch (error) {
            res.status(500).send({
                success: false,
                message: error.message
            });
        }
    },

    // Mark as sold
    sold: async (req, res) => {
        try {
            const { product, quantity } = req.body;

            if (!product || quantity === undefined) {
                return res.status(400).send({
                    success: false,
                    message: "product and quantity are required"
                });
            }

            if (quantity < 0) {
                return res.status(400).send({
                    success: false,
                    message: "quantity must be positive"
                });
            }

            const inventory = await inventoryModel.findOne({ product });
            if (!inventory) {
                return res.status(404).send({
                    success: false,
                    message: "Inventory not found for this product"
                });
            }

            if (inventory.reserved < quantity) {
                return res.status(400).send({
                    success: false,
                    message: `Insufficient reserved items. Available: ${inventory.reserved}, Requested: ${quantity}`
                });
            }

            inventory.reserved -= parseInt(quantity);
            inventory.soldCount += parseInt(quantity);
            await inventory.save();

            const populatedInventory = await inventoryModel.findById(inventory._id).populate({
                path: 'product',
                select: 'title price description images category'
            });

            res.status(200).send({
                success: true,
                message: `Marked ${quantity} items as sold. Reserved decreased, soldCount increased`,
                data: populatedInventory
            });
        } catch (error) {
            res.status(500).send({
                success: false,
                message: error.message
            });
        }
    }
};
