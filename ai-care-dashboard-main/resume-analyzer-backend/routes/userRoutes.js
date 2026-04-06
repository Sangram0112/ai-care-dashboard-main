const router = require('express').Router();
const { getUsers, getUser, updateUser, deleteUser } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
router.use(protect);
router.route('/').get(authorize('superadmin', 'admin'), getUsers);
router.route('/:id').get(getUser).put(updateUser).delete(authorize('superadmin'), deleteUser);
module.exports = router;
