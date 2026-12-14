
const path = require('path');
const tailwindcss = require('tailwindcss');

// react-scripts 4 / webpack 4 cannot parse fast-xml-parser 4.5.4+ (nullish
// coalescing). That release line is what fixes GHSA-m7jm-9gc2-mpf2.
const reactScriptsDir = path.dirname(require.resolve('react-scripts/package.json'));

module.exports = {
  style: {
    postcss: {
      plugins: [
        tailwindcss,
        require('autoprefixer'),
      ],
    },
  },
  eslint: {
    enable: false,
  },
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.module.rules.unshift({
        test: /\.js$/,
        include: /[\\/]fast-xml-parser[\\/]/,
        use: {
          loader: require.resolve('babel-loader', { paths: [reactScriptsDir] }),
          options: {
            babelrc: false,
            configFile: false,
            plugins: [
              require.resolve('@babel/plugin-proposal-nullish-coalescing-operator'),
            ],
          },
        },
      });
      return webpackConfig;
    },
  },
};
