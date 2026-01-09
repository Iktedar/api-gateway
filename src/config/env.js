// import dotenv from 'dotenv';
const dotenv = require('dotenv');
dotenv.config();

exports.env = {
  PORT: process.env.PORT || 3000,
  JWT_SECRET: process.env.JWT_SECRET || 'gateway-secret',
};
