const Joi = require('joi');
const { sendError } = require('./responseFormatter');

const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      allowUnknown: true,
      stripUnknown: true
    });

    if (error) {
      const errorMessages = error.details.map((detail) => detail.message);
      return sendError(res, 'Validation failed', 422, errorMessages);
    }
    req[source] = value;
    next();
  };
};

module.exports = { validate };
