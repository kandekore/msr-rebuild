const express = require('express');
const fs = require('fs');
const path = require('path');
const authenticate = require('../middleware/authenticate');

const router = express.Router();
const SETTINGS_PATH = path.join(__dirname, '../data/settings.json');

function readSettings() {
  return JSON.parse(fs.readFileSync(SETTINGS_PATH, 'utf8'));
}

function writeSettings(data) {
  fs.writeFileSync(SETTINGS_PATH, JSON.stringify(data, null, 2), 'utf8');
}

// Public — used by the React frontend to read current settings
router.get('/', (req, res) => {
  try {
    res.json(readSettings());
  } catch {
    res.status(500).json({ error: 'Could not read settings' });
  }
});

// Protected — admin only
router.put('/', authenticate, (req, res) => {
  try {
    const current = readSettings();
    const updated = { ...current, ...req.body };
    writeSettings(updated);
    res.json(updated);
  } catch {
    res.status(500).json({ error: 'Could not save settings' });
  }
});

module.exports = router;
