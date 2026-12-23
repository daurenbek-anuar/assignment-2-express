const express = require('express');
const controller = require('../controllers/skillController');
const validateId = require('../middleware/validateId');
const validateSkill = require('../middleware/validateSkill');

const router = express.Router();

router.get('/', controller.getSkills);
router.get('/:id', validateId, controller.getSkill);
router.post('/', validateSkill, controller.createSkill);
router.put('/:id', validateId, validateSkill, controller.updateSkill);
router.delete('/:id', validateId, controller.deleteSkill);

module.exports = router;
