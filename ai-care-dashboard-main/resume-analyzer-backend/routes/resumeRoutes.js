const router = require('express').Router();
const { getResumes, createResume, updateResume, deleteResume } = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');
router.use(protect);
router.route('/').get(getResumes).post(createResume);
router.route('/:id').put(updateResume).delete(deleteResume);
module.exports = router;
