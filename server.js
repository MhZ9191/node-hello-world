const { argv } = process;

if (argv.length <= 2) {
  console.log(`Usage -> "${argv[0]}" ${argv[1]} <PAROLA/FRASE>`);
  console.log("OR\nUsage -> npm run (argvLen|start) <PAROLA/FRASE>");
} else {
  let output = "";
  for (let i = 2; i < argv.length; i++) {
    const currentWord = argv[i];
    for (let j = 0; j < currentWord.length; j++) {
      j % 2 === 0
        ? (output += currentWord[j].toUpperCase())
        : (output += currentWord[j].toLowerCase());
    }
    output += " ";
  }
  console.log(output);
}
