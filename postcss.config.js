// Joins the files imported by src/css/style.css into one stylesheet, adds vendor prefixes,
// and minifies for production builds (`--env production`).
module.exports = (ctx) => ({
  plugins: [
    require('postcss-import'),
    require('autoprefixer'),
    // Declaration sorting is off: it can move a shorthand (e.g. `animation`) after a longhand it resets
    // (e.g. `animation-timeline`), which breaks the hero's scroll animation.
    ctx.env === 'production' ? require('cssnano')({ preset: ['default', { cssDeclarationSorter: false }] }) : false,
  ].filter(Boolean),
});
