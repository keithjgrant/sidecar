import { colorContrast } from 'argot-css/stylelint';

export default {
  // extends: ['argot-css/stylelint-default'],
  extends: ['stylelint-config-standard'],
  plugins: ['stylelint-value-no-unknown-custom-properties', colorContrast],
  rules: {
    'alpha-value-notation': 'number',
    'argot/color-contrast': true,
    'csstools/value-no-unknown-custom-properties': [
      true,
      {
        importFrom: ['src/styles/primitives.css', 'src/styles/semantics.css'],
        message: (name, prop) =>
          `Undefined custom property "${name}" inside declaration "${prop}"`,
      },
    ],
    'custom-property-empty-line-before': null,
    'custom-property-pattern': [
      '^([a-z_][a-z0-9]*)(--?[a-z0-9]+)*$',
      {
        message: (name) =>
          `Expected custom property name "${name}" to be kebab-case`,
      },
    ],
    'import-notation': 'string',
    'selector-class-pattern': [
      '^([a-z][a-z0-9]*)([-_]{1,2}[a-z0-9]+)*$',
      {
        message: (selector) =>
          `Expected class selector "${selector}" to match BEM standards`,
      },
    ],
    'no-invalid-position-at-import-rule': null,
  },
};
