const router = require('express').Router();
const { register, login } = require('../controllers/authController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');
const pool = require('../config/db');
const bcrypt = require('bcrypt');

router.post('/auth/register', register);
router.post('/auth/login', login);

router.get('/user/profile', verifyToken, async (req, res) => {
  const user = await pool.query('SELECT id, full_name, email, role, eco_points FROM users WHERE id = $1', [req.user.id]);
  res.json(user.rows[0]);
});

router.get('/facilities', async (req, res) => {
  const result = await pool.query('SELECT * FROM facilities');
  res.json(result.rows);
});

router.post('/classify', verifyToken, async (req, res) => {
  const { category, confidence } = req.body;
  const result = await pool.query(
    'INSERT INTO classifications (user_id, waste_category, confidence, recommendation) VALUES ($1, $2, $3, $4) RETURNING *',
    [req.user.id, category, confidence, "Rinse and recycle."]
  );
  res.json(result.rows[0]);
});

router.get('/classify/history', verifyToken, async (req, res) => {
  const result = await pool.query('SELECT * FROM classifications WHERE user_id = $1 ORDER BY created_at DESC', [req.user.id]);
  res.json(result.rows);
});

router.post('/requests', verifyToken, async (req, res) => {
  const { waste_type, pickup_address, contact_number, preferred_date, facility_id } = req.body;
  const result = await pool.query(
    `INSERT INTO collection_requests (user_id, facility_id, waste_type, pickup_address, contact_number, preferred_date) 
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [req.user.id, facility_id || null, waste_type, pickup_address, contact_number, preferred_date]
  );
  res.json(result.rows[0]);
});

router.get('/requests', verifyToken, async (req, res) => {
  const result = await pool.query(
    `SELECT r.*, f.name as facility_name FROM collection_requests r 
     LEFT JOIN facilities f ON r.facility_id = f.id 
     WHERE r.user_id = $1 ORDER BY r.requested_at DESC`, [req.user.id]
  );
  res.json(result.rows);
});

router.get('/admin/stats', verifyToken, isAdmin, async (req, res) => {
  const users = await pool.query('SELECT COUNT(*) FROM users');
  const classifications = await pool.query('SELECT COUNT(*) FROM classifications');
  const requests = await pool.query("SELECT COUNT(*) FROM collection_requests WHERE status = 'pending'");
  const facilities = await pool.query('SELECT COUNT(*) FROM facilities');
  res.json({
    totalUsers: users.rows[0].count, 
    totalClassifications: classifications.rows[0].count,
    pendingRequests: requests.rows[0].count, 
    totalFacilities: facilities.rows[0].count
  });
});

router.get('/admin/users', verifyToken, isAdmin, async (req, res) => {
  const result = await pool.query('SELECT id, full_name, email, role, eco_points FROM users ORDER BY created_at DESC');
  res.json(result.rows);
});

router.get('/admin/requests', verifyToken, isAdmin, async (req, res) => {
  const result = await pool.query(
    `SELECT r.*, u.full_name as user_name FROM collection_requests r 
     JOIN users u ON r.user_id = u.id ORDER BY r.requested_at DESC`
  );
  res.json(result.rows);
});

router.put('/admin/requests/:id', verifyToken, isAdmin, async (req, res) => {
  await pool.query('UPDATE collection_requests SET status = $1 WHERE id = $2', [req.body.status, req.params.id]);
  res.json({ message: "Updated" });
});

router.post('/admin/setup', async (req, res) => {
  try {
    const hashed = await bcrypt.hash('admin123', 10);
    await pool.query(
      `INSERT INTO users (full_name, email, password_hash, role) 
       VALUES ('Admin', 'admin@recycle.ai', $1, 'admin') 
       ON CONFLICT (email) DO NOTHING`, [hashed]
    );
    res.json({ message: "Admin created (admin@recycle.ai / admin123)" });
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  }
});

module.exports = router;