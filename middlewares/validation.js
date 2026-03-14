const Joi = require('joi');

exports.userValidator = (req, res, next) => {
    const schema = Joi.object({
        firstName: Joi.string().pattern(/^[a-zA-Z]{3,}$/).required().messages({
            'any.required': "First Name is required",
            'string.empty': "First Name cannot be empty",
            'string.pattern.base': "First Name cannot contain digits or whitespace and must be minimum of 3 characters"
        }),
        lastName: Joi.string().pattern(/^[a-zA-Z]{3,}$/).required().messages({
            'any.required': "Last Name is required",
            'string.empty': "Last Name cannot be empty",
            'string.pattern.base': "Last Name cannot contain digits or whitespace and must be minimum of 3 characters"}),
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
        password: Joi.string().pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#?!@$%^&*-]).{8,}$/).required().messages({
            'any.required': "Password is required",
            'string.empty':"Password cannot be empty",
            'string.pattern.base': "Password must be minimum of 8 characters, contain at least one uppercase letter, one lowercase letter and one special character"
        })
    })


    // console.log(result.error.details[0].message);

    const { error } = schema.validate(req.body);
    // console.log(error.details[0])
    if (error) {
        res.status(400).json({
            message: error.details[0].message
        })
    }

    next();
}