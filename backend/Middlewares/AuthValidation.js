const Joi = require('joi');

const signedupValiation = (req, res, next) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(30).required(),
    password: Joi.string().min(4).max(100).required(),
    email: Joi.string().email().required()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({message: "bad request", error});
  }
  next();
};

// const loggedinValiation = (req, res, next) => {
//   const schema = Joi.object({
//     username: Joi.string().min(3).max(30).required(),
//     password: Joi.string().min(4).max(100).required()
//   });

//   const { error } = schema.validate(req.body);
//   if (error) {
//     return res.status(400).json({message: "bad request", error});
//   }
//   next();
// }

// Validation for login
const loggedinValiation = (req, res, next) => {
  const schema = Joi.object({
    password: Joi.string().min(4).max(100).required(),
    email: Joi.string().email().required()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: "bad request", error });
  }
  next();
};

module.exports = {
  signedupValiation,
  loggedinValiation
};