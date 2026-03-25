var express = require('express');
var router = express.Router();
const inventoriesController = require('../controllers/inventories');

/**
 * @swagger
 * /api/v1/inventories:
 *   get:
 *     summary: Get all inventories
 *     description: Retrieve all inventories with product details
 *     tags:
 *       - Inventories
 *     responses:
 *       200:
 *         description: Success
 *       500:
 *         description: Server error
 */
router.get('/', inventoriesController.getAllInventories);

/**
 * @swagger
 * /api/v1/inventories/{id}:
 *   get:
 *     summary: Get inventory by ID
 *     description: Retrieve a specific inventory by its ID with product details
 *     tags:
 *       - Inventories
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Inventory ID
 *     responses:
 *       200:
 *         description: Success
 *       404:
 *         description: Inventory not found
 *       500:
 *         description: Server error
 */
router.get('/:id', inventoriesController.getInventoryById);

/**
 * @swagger
 * /api/v1/inventories/product/{productId}:
 *   get:
 *     summary: Get inventory by product ID
 *     description: Retrieve inventory by product ID
 *     tags:
 *       - Inventories
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *         description: Product ID
 *     responses:
 *       200:
 *         description: Success
 *       404:
 *         description: Inventory not found
 *       500:
 *         description: Server error
 */
router.get('/product/:productId', inventoriesController.getInventoryByProductId);

/**
 * @swagger
 * /api/v1/inventories/add-stock:
 *   post:
 *     summary: Add stock
 *     description: Add quantity to product stock
 *     tags:
 *       - Inventories
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               product:
 *                 type: string
 *                 example: "507f1f77bcf86cd799439011"
 *               quantity:
 *                 type: number
 *                 example: 10
 *     responses:
 *       200:
 *         description: Stock added successfully
 *       400:
 *         description: Bad request
 *       404:
 *         description: Inventory not found
 *       500:
 *         description: Server error
 */
router.post('/add-stock', inventoriesController.addStock);

/**
 * @swagger
 * /api/v1/inventories/remove-stock:
 *   post:
 *     summary: Remove stock
 *     description: Decrease quantity from product stock
 *     tags:
 *       - Inventories
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               product:
 *                 type: string
 *                 example: "507f1f77bcf86cd799439011"
 *               quantity:
 *                 type: number
 *                 example: 5
 *     responses:
 *       200:
 *         description: Stock removed successfully
 *       400:
 *         description: Bad request or insufficient stock
 *       404:
 *         description: Inventory not found
 *       500:
 *         description: Server error
 */
router.post('/remove-stock', inventoriesController.removeStock);

/**
 * @swagger
 * /api/v1/inventories/reservation:
 *   post:
 *     summary: Reserve stock
 *     description: Reserve quantity from stock (stock decreases, reserved increases)
 *     tags:
 *       - Inventories
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               product:
 *                 type: string
 *                 example: "507f1f77bcf86cd799439011"
 *               quantity:
 *                 type: number
 *                 example: 5
 *     responses:
 *       200:
 *         description: Stock reserved successfully
 *       400:
 *         description: Bad request or insufficient stock
 *       404:
 *         description: Inventory not found
 *       500:
 *         description: Server error
 */
router.post('/reservation', inventoriesController.reservation);

/**
 * @swagger
 * /api/v1/inventories/sold:
 *   post:
 *     summary: Mark as sold
 *     description: Mark reserved items as sold (reserved decreases, soldCount increases)
 *     tags:
 *       - Inventories
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               product:
 *                 type: string
 *                 example: "507f1f77bcf86cd799439011"
 *               quantity:
 *                 type: number
 *                 example: 5
 *     responses:
 *       200:
 *         description: Items marked as sold successfully
 *       400:
 *         description: Bad request or insufficient reserved items
 *       404:
 *         description: Inventory not found
 *       500:
 *         description: Server error
 */
router.post('/sold', inventoriesController.sold);

module.exports = router;
