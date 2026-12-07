module.exports = {
  svgo: false,
  replaceAttrValues: {
    "#232426": "{ink}",
    "#fd6e4c": "{accent}",
  },
  template: (variables, { tpl }) => tpl`
${variables.imports};

const ${variables.componentName} = ({ ink, accent, ...props }) => (
  ${variables.jsx}
);

export default ${variables.componentName};
`,
};
