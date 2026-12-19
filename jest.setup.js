/* eslint-env jest */
import 'react-native-gesture-handler/jestSetup';

// Reanimated's own mock loads the real module, which fails to initialize without
// the native runtime; use a minimal manual mock of the API surface we rely on.
jest.mock('react-native-reanimated', () => {
  const { View } = require('react-native');
  const passthrough = (value) => value;
  const Easing = {
    bezier: () => passthrough,
    in: passthrough,
    out: passthrough,
    inOut: passthrough,
    cubic: passthrough,
    linear: passthrough,
  };
  // Chainable stand-in for layout-animation builders (FadeInUp.duration(...), etc.).
  const animationBuilder = new Proxy(function () {}, {
    get: () => () => animationBuilder,
    apply: () => animationBuilder,
  });
  return {
    __esModule: true,
    default: { View, createAnimatedComponent: (component) => component },
    View,
    useSharedValue: (initial) => ({ value: initial }),
    useAnimatedStyle: () => ({}),
    withTiming: (toValue) => toValue,
    Easing,
    FadeIn: animationBuilder,
    FadeInUp: animationBuilder,
    FadeInDown: animationBuilder,
    FadeOut: animationBuilder,
    FadeOutUp: animationBuilder,
    LinearTransition: animationBuilder,
  };
});

jest.mock('react-native-keyboard-controller', () =>
  require('react-native-keyboard-controller/jest'),
);
