// Joins the files imported by src/css/style.css into one stylesheet, adds vendor prefixes,
// and minifies for production builds (`--env production`).
module.exports = (ctx) => ({
  plugins: [
    require('postcss-import'),
    require('autoprefixer'),
    ctx.env === 'production' ? require('cssnano') : false,
  ].filter(Boolean),
});
