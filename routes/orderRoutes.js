const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// USER ROUTES
router.post("/place", protect, placeOrder);
router.get("/my", protect, getMyOrders);

// ADMIN ROUTES
router.get(
  "/all",
  protect,
  authorizeRoles("admin"),
  getAllOrders
);

module.exports = router;