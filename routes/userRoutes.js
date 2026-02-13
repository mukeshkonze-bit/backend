const router = require("express").Router();

const {
  getUsers,
  getUserById,
  addUser,
  updateUser,
  deleteUser
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

// ROUTES
router.get("/", protect, getUsers);
router.get("/:id", protect, getUserById); // ✅ New
router.post("/", protect, addUser);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);

module.exports = router;
