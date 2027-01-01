// jsdom doesn't provide these, React Router 7 needs them when it is loaded
const { TextDecoder, TextEncoder } = require('util');

Object.assign(global, {
  TextDecoder,
  TextEncoder,
  IS_REACT_ACT_ENVIRONMENT: true,
});
