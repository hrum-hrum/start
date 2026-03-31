require('./test-module'); //Выполняет свой код до console.log(getName(person));
//import('./test-module.js'); //Выполняет свой код после console.log(getName(person));

const person = {
  name: 'Test',
  age: 30,
};

function getName(p) {
  return p.name;
}

console.log(getName(person));

//Глобальные пееменные
console.log(__dirname);
console.log(__filename);

//При запуске команды:  node index.js 123 456 789
console.log(process.argv); // получим результат в виде массива строк

console.log(process.argv[0]); //Путь к исполняемому файлу node 'C:\\Program Files\\nodejs\\node.exe'
console.log(process.argv[1]); //Путь к текущему файлу index.js 'C:\\NodejsServer\\Vue_2025\\Module3_Backend\\start\\index'
console.log(process.argv[2]); //123
console.log(process.argv[3]); //456
