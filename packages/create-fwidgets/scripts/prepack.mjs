import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

function setValue(
	target,
	key,
	value)
{
	const path = key.split(".");
	const finalKey = path.pop();
	const parent = path.reduce((obj, key) => obj[key], target);

	parent[finalKey] = value;
}

const overrides = {
	"name": "{{ tmplr.pluginName | kebab-case }}",
	"dependencies.fwidgets": "latest",
	"figma-plugin.id": "{{ tmplr.pluginName | camelCase }}",
	"figma-plugin.name": "{{ tmplr.pluginName | Capital Case }}",
};

	// pull the package.json from the example plugin and then replace the id and
	// name keys with tokens.  this template file will be copied to the local
	// copy of the plugin package, during which tmplr will replace the tokens
	// with the user's input.
const pkg = JSON.parse(await readFile(join("../plugin", "package.json"), "utf8"));

Object.entries(overrides).forEach(([key, value]) => {
	setValue(pkg, key, value);
});

await writeFile(join(".tmplr", "package.json"), JSON.stringify(pkg, null, 2));
