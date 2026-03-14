const storeModel = require('../models/store');
const user = require('../models/user')

exports.createStore = async (req, res) => {
    try {
        const { storeName, email, address, phoneNumber, userId } = req.body;

        const checkStore = await storeModel.findOne({ where: { storeName: storeName} });
        if ( checkStore) {
            return res.status(400).json({
                message:"Store Name already exists"
            })
        }

        const store = await storeModel.create({
            storeName,
            email, 
            address, 
            phoneNumber,
            userId
        });

        res.status(201).json({
            message: 'Store created successfully',
            data: store
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getAllStores = async (req, res) => {
    try {
        const store = await storeModel.findAll({
            include: {
                model: user,
                as: 'user',
                attributes: ['firstName', 'lastName', 'email']
            }
        });

        res.status(200).json({
            message: `All Stores found and the Total is: ${store.length}`,
            data: store
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getOneStore = async (req, res) => {
    try {
        const { id } = req.params;
    if (!id) {
        return res.status(200).json({
            message: 'store not found'
        })
    }

    const store = await storeModel.findByPk(id, {include: {
        model: user,
        as: 'user'
    }});
    if (!store) {
        return res.status(400).json({
            message: 'Store does not exist'
        })
    }

    res.status(200).json({
        message: 'Store Found',
        data: store
    })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.updateStore = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({
                message: 'Store not found'
            });
        }

        const store = await storeModel.update({
            storeName: req.body.storeName,
            email: req.body.email,
            address: req.body.address,
            phoneNumber: req.body.phoneNumber
            }, {
                where: {id}
            });

            res.status(200).json({
                message: 'Store Updated Successfully',
                data: store
            })
    } catch (error) {
       res.status(500).json({
            message: error.message
        }) 
    }
};

exports.deleteStore = async (req, res) => {
    try {
        const { id } = req.params;
    if (!id) {
        return res.status(400).json({
            message: 'Store not found'
        })
    }

    const store = await storeModel.destroy({
        where: {id}
    })

    res.status(200).json({
        message: 'User deleted successfully',
        data: store
    })
    } catch (error) {
        res.status(500).json({
            message: error.message
        }) 
    }
}