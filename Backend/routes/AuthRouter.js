const router = require("express").Router();
const { login, signup,getAllUsers} = require("../controllers/AuthController");
const { protect, authorizeRoles } = require("../Middlewares/AuthMiddleware");
const User = require("../models/user");

router.post("/signup", signup);
router.post("/login", login);

router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ user });
  } catch (error) {
     return res.status(500).json({ message: 'Internal server error' });
  }
});


router.get(
  '/admin/users',protect,authorizeRoles('admin'),getAllUsers);
module.exports = router;
