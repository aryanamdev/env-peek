#!/usr/bin/env bun
import meow from "meow";
import { checkEnv } from "./check";
import { generateDocs } from "./docs";

const cli = meow(`
  Usage
    $ envpeek check [file]
    

  Examples
    $ envpeek check
    $ envpeek check .env
`, {
  importMeta: import.meta
});

const command = cli.input[0];

if (!command) {
  cli.showHelp();
}

switch (command) {
  
  case "check": {
    const filePath = cli.input[1];

    try {
      const result = await checkEnv(filePath);

      if (Object.entries(result.emptyVars).length === 0) {
        console.log(`✅ ${result.path} looks good. No empty variables found.`);
      } else {
        console.log(`⚠ Found empty environment variables in ${result.path}:\n`);
        Object.entries(result.emptyVars).forEach(([key, value]) => {
          console.log(`  - ${key}: ${value}`);
        });
        process.exitCode = 1;
      }
    } catch (err: any) {
      console.error(`❌ ${err.message}`);
      process.exit(1);
    }

    break;
  }

  case "docs" : {
    const filePath = cli.input[1];
    const {emptyVars, path} = await checkEnv(filePath);

    
    try {
      generateDocs(emptyVars)
        console.log(`✅ Generated variable file at ENV_VARS.md`);
      
    } catch (error) {
      console.error(`❌ ${err.message}`);
      process.exit(1);
      
    }

    break
  }

  default:
    console.error(`Unknown command: ${command}`);
    cli.showHelp();
}
