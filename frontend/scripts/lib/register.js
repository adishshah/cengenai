/* Lets plain Node `require()` the project's own source (JSX, the "@/..."
   alias, CSS imports) so build scripts can reuse the real React components
   and data files. Uses only packages Create React App already installs
   (@babel/core + babel-preset-react-app) — no extra dependency. */
const fs = require("fs");
const path = require("path");
const Module = require("module");

const root = path.resolve(__dirname, "..", "..");
const src = path.join(root, "src");

process.env.NODE_ENV = process.env.NODE_ENV || "production"; // React build
process.env.BABEL_ENV = "production"; // non-dev JSX runtime (matches the production React build)

const babel = require("@babel/core");
const presetPath = require.resolve("babel-preset-react-app");

const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  if (request.startsWith("@/")) request = path.join(src, request.slice(2));
  return origResolve.call(this, request, ...rest);
};

for (const ext of [".css", ".png", ".jpg", ".jpeg", ".svg", ".webp"]) {
  require.extensions[ext] = (m, file) => {
    m.exports = ext === ".css" ? {} : `/${path.basename(file)}`;
  };
}

const compile = (m, filename) => {
  const out = babel.transformSync(fs.readFileSync(filename, "utf8"), {
    filename,
    babelrc: false,
    configFile: false,
    presets: [[presetPath, { runtime: "automatic" }]],
    sourceType: "unambiguous",
  });
  m._compile(out.code, filename);
};
const origJs = require.extensions[".js"];
require.extensions[".jsx"] = compile;
require.extensions[".js"] = (m, file) => (file.startsWith(src) ? compile(m, file) : origJs(m, file));

module.exports = { root, src };
