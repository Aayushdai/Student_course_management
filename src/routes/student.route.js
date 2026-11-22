import routes from 'express';
import {authenticateStudent} from '../middleware/auth.middleware.js';
import { register, login, getProfile } from '../controllers/student.controller.js';
import { registerStudentScheme } from '../validation.js/student.validation.js';
import { validate } from '../middleware/validate.middleware.js';
const router = routes.Router();

router.post('/register', validate(registerStudentScheme), register);
router.post('/login', login);
router.get('/profile', authenticateStudent, getProfile);

export default router;