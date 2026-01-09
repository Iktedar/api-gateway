const jwt = require('jsonwebtoken');
const { env } = require('./config/env');
const setupAuth = (app, routes) => {
  app.use((req, res, next) => {
    const route = routes.find((r) => {
      return req.originalUrl.startsWith(r.url);
    });
    // If route is public → skip auth
    if (!route || !route.auth) {
      return next();
    }

    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: 'Missing token' });
    }

    try {
      const token = authHeader.split(' ')[1];
      console.log('process.env.JWT_SECRET', env.JWT_SECRET);
      const user = jwt.verify(token, env.JWT_SECRET);

      // Attach user to request
      req.user = user;

      next();
    } catch (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }
  });
};

module.exports = { setupAuth };

// const Keycloak = require('keycloak-connect');
// const session = require('express-session');

// const setupAuth = (app, routes) => {
//   var memoryStore = new session.MemoryStore();
//   var keycloak = new Keycloak({ store: memoryStore });

//   app.use(
//     session({
//       secret: '5Nu@1T^oInxZQf8OvbXPBSiNe7^!IF',
//       resave: false,
//       saveUninitialized: true,
//       store: memoryStore,
//     })
//   );

//   app.use(keycloak.middleware());

//   routes.forEach((r) => {
//     if (r.auth) {
//       app.use(r.url, keycloak.protect(), function (req, res, next) {
//         next();
//       });
//     }
//   });
// };

// exports.setupAuth = setupAuth;
