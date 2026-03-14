const Joi = require('joi');

exports.storeValidator = (req, res, next) => {
    const schema = Joi.object({
        storeName: Joi.string().pattern(/^[a-zA-Z]{3,}$/).required().messages({
            'any.required': "Store Name is required",
            'string.empty': "Store Name cannot be empty",
            'string.pattern.base': "Store Name cannot contain digits or whitespace and must be minimum of 3 characters"
        }),
        email: Joi.string().email().required().messages({
                    'any.required': "Email is required",
                    'string.empty': "Email cannot be empty",
                    'string.email': "Invalid Email format"
        }),
        phoneNumber: Joi.string().pattern(/^\d{11,15}$/).required().messages({
                    'any.required': "Phone Number is required",
                    'string.empty': "Phone Number must have a value",
                    "string.pattern.base": "Phone Number can only contain digits and must be minimum 11 digits or maximum 15 digits"
        }),
        address: Joi.string().min(15).required().messages({
            'any.required': "Phone Number is required",
                    'string.empty': "Phone Number must have a value"
        }),
        userId: Joi.string().required(),
    })
    const { error } = schema.validate(req.body);
    if (error) {
        res.status(400).json({
            message: error.details[0].message
        })
    }

    next();
}

exports.updateValidator = (req, res, next) => {
    const schema = Joi.object({
        storeName: Joi.string().pattern(/^[a-zA-Z]{3,}$/).required().messages({
            'any.required': "Store Name is required",
            'string.empty': "Store Name cannot be empty",
            'string.pattern.base': "Store Name cannot contain digits or whitespace and must be minimum of 3 characters"
        }),
        email: Joi.string().email().required().messages({
                    'any.required': "Email is required",
                    'string.empty': "Email cannot be empty",
                    'string.email': "Invalid Email format"
        }),
        phoneNumber: Joi.string().pattern(/^\d{11,15}$/).required().messages({
                    'any.required': "Phone Number is required",
                    'string.empty': "Phone Number must have a value",
                    "string.pattern.base": "Phone Number can only contain digits and must be minimum 11 digits or maximum 15 digits"
        }),
        address: Joi.string().min(15).required().messages({
            'any.required': "Phone Number is required",
                    'string.empty': "Phone Number must have a value"
        }),
    })
    const { error } = schema.validate(req.body);
    if (error) {
        res.status(400).json({
            message: error.details[0].message
        })
    }

    next();
}