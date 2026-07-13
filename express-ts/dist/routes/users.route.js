import { Router } from "express";
import { getName, getProfile, loginPost } from "../controllers/userControllers.js";
const router = Router();
router.get('/profile', getProfile);
router.get('/profile/:name', getName);
router.post('/login', loginPost);
export default router;
//# sourceMappingURL=users.route.js.map