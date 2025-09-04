const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Employee = require('../models/Employee');

// GET /api/employees
router.get('/', auth, async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// GET /api/employees/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ msg: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Employee not found' });
    res.status(500).send('Server error');
  }
});

// POST /api/employees
router.post(
  '/',
  [
    auth,
    check('name', 'Name is required').not().isEmpty(),
    check('email', 'Include a valid email').isEmail(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { name, email, position, department, phone, address, salary, dateOfJoining } = req.body;
      let existing = await Employee.findOne({ email });
      if (existing) return res.status(400).json({ msg: 'Employee with this email already exists' });

      const employee = new Employee({ name, email, position, department, phone, address, salary, dateOfJoining });
      await employee.save();
      res.json(employee);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);

// PUT /api/employees/:id
router.put('/:id', auth, async (req, res) => {
  try {
    const updates = req.body;
    const emp = await Employee.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true });
    if (!emp) return res.status(404).json({ msg: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Employee not found' });
    res.status(500).send('Server error');
  }
});

// DELETE /api/employees/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ msg: 'Employee not found' });
    await emp.remove();
    res.json({ msg: 'Employee removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Employee not found' });
    res.status(500).send('Server error');
  }
});

module.exports = router;
