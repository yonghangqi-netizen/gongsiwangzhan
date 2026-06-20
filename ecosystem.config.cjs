module.exports = {
  apps: [
    {
      name: "lingpai-cms-api",
      cwd: __dirname,
      script: "api/server/index.js",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        ADMIN_JWT_SECRET: "qyh53012731"
      }
    }
  ]
};
