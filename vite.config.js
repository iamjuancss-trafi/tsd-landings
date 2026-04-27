const path = require("path");
const { defineConfig } = require("vite");

module.exports = defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        shapermint_review: path.resolve(
          __dirname,
          "pages/shapermint-review/index.html"
        ),
        hairserum_lp1: path.resolve(
          __dirname,
          "pages/hairserum/bty-7459-lp1-lead-offershort-list-tox/index.html"
        ),
      },
    },
  },
});
