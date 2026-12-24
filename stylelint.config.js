module.exports = {
  extends: ['stylelint-config-recommended'],
  plugins: ['stylelint-prettier', 'stylelint-order'],
  rules: {
    'at-rule-no-unknown': [true, {ignoreAtRules: ['config', 'custom-variant', 'plugin', 'theme', 'utility']}],
    'font-family-no-missing-generic-family-keyword': null,
    'nesting-selector-no-missing-scoping-root': [true, {ignoreAtRules: ['utility']}],
    'no-descending-specificity': null,
    'prettier/prettier': true,
  },
};
