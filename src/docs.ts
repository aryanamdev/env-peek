export const generateDocs = async (obj) => {
  let md = `# Environment Variables\n\n`;
  md += `| Key | Required |\n`;
  md += `|-----|----------|\n`;

  Object.entries(obj).forEach(([key, value]) => {
    md += `| ${key} | ${value} |\n`;
  }) 

  await Bun.write("ENV_VARS.md", md);
};