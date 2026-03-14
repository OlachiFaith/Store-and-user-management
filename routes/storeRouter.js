const express = require('express');
const { createStore, getAllStores, getOneStore, updateStore, deleteStore } = require('../controllers/storeController');
const { storeValidator, updateValidator } = require('../middlewares/storeValidation');

const router = express.Router();


router.post('/stores',storeValidator ,createStore);
router.get('/stores', getAllStores);
router.get('/store/:id', getOneStore);
router.put('/update/:id', updateValidator, updateStore);
router.delete('/delete/:id', deleteStore)

module.exports = router;