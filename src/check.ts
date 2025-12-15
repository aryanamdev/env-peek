export const checkEnv = async (path?: string) => {  

    const p = path || "./.env";
    const file = Bun.file(p);

    const text = await file.text();

    const lines = text.split("\n")

    const emptyVars = {}

    for(let line of lines){
        const trimmed = line.trim()

        if(!trimmed && trimmed.startsWith("#")) continue

        const equalIndex = trimmed.indexOf("=")

        if(equalIndex===-1) continue

        const key = trimmed.slice(0, equalIndex).trim()
        const value = trimmed.slice(equalIndex + 1).trim()


        if(value===""){
            emptyVars[key] = "Empty value"
        }

    }
    return {emptyVars, path: p}
    console.log(emptyVars)
  } 
