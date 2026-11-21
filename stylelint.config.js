export default {
  // extends: ['argot-css/stylelint-default'],
  extends: ['stylelint-config-standard'],
  plugins: ['stylelint-value-no-unknown-custom-properties'],
  rules: {
    'alpha-value-notation': 'number',
    'custom-property-empty-line-before': null,
    'custom-property-pattern': [
      '^([a-z_][a-z0-9]*)(-[a-z0-9]+)*$',
      {
        message: (name) =>
          `Expected custom property name "${name}" to be kebab-case`,
      },
    ],
    'import-notation': 'string',
    'csstools/value-no-unknown-custom-properties': [
      true,
      {
        importFrom: ['src/styles/primitives.css', 'src/styles/semantics.css'],
        message: (name, prop) =>
          `Undefined custom property "${name}" inside declaration "${prop}"`,
      },
    ],
  },
};
