const userModel = require('../models/user.js');
const Store = require('../models/store.js')

exports.createUser = async (req, res) => {
    try {
        // Extract required fields from the request body
        const { lastName, email, password, firstName, phoneNumber } = req.body;
        // create the user data in the database
        const user = await userModel.create({
            firstName,
            password,
            phoneNumber,
            email: email.toLowerCase(),
            lastName
        });
        // Send A success response
        res.status(201).json({
            message: 'User created successfully',
            data: user
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await userModel.findAll({
            include: {
                model: Store, 
                as:'stores'}
        });

        res.status(200).json({
            message: `All users found and the Total is: ${users.length}`,
            data: users
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getOneUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await userModel.findByPk(id);
        if (!user) {
           return res.status(400).json({
            message: 'User not found'
           }) 
        }
        res.status(200).json({
            message: `user with Id: ${id} found`,
            data: user
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.updateUser = async(req, res) => {
    try {
        const { id } = req.params;

if (!id ) {
            return res.status(400).json({ error: 'User does not exist' });
        }

    const user = await userModel.update({
        lastName: req.body.lastName, 
        email: req.body.email, 
        password: req.body.password, 
        firstName: req.body.firstName, 
        phoneNumber: req.body.phoneNumber
    }, {
        where: { id }
    });

    res.status(200).json({
        message: 'User updated successfully'
    })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.deleteUser = async(req, res) => {
    try {
        const { id } = req.params;

    if (!id) {
            return res.status(400).json({ error: 'Player does not exist' });
        }

    const user = await userModel.destroy({
        where: {id}
    })

    res.status(200).json({
        message: 'User deleted successfully'
    })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}