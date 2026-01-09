const ROUTES = [
  {
    url: '/auth',
    auth: false,
    creditCheck: false,
    rateLimit: {
      windowMs: 60 * 1000,
      max: 5,
    },
    proxy: {
      target: 'http://auth:4001', // here auth is docker dns name
      changeOrigin: true,
      pathRewrite: {
        [`^/auth`]: '/auth',
      },
    },
  },
  {
    url: '/users',
    auth: true,
    creditCheck: false,
    proxy: {
      target: 'http://users:4002', //here users is docker dns name
      changeOrigin: true,
      pathRewrite: {
        [`^/users`]: '/users',
      },
    },
  },
];

exports.ROUTES = ROUTES;
