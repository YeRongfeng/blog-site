module.exports = {
  apps: [{
    name: "blog",
    script: "pnpm",
    args: "preview --host 0.0.0.0 --port 4321",
    cwd: "/workspace/projects/website/blog-site",
    env: {
      NODE_ENV: "production",
    },
  }],
};
