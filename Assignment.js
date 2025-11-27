//
const path = require('node:path');
const fs = require('node:fs');
const fsP = fs.promises;
/////////////////////////////////////////////////////
//1

const currentPath = () => {
  console.log({ File: __filename, Dir: __dirname });
};
currentPath();
///////////////////////////////////////////////////////
//2

const fileName = (thePath) => {
  return path.basename(thePath);
};
console.log(fileName('/user/files/report.pdf'));
/////////////////////////////////////////////////////
//3

const pathBuilder = (obj) => {
  return path.normalize(path.format(obj));
};
console.log(pathBuilder({ dir: '/folder', name: 'app', ext: '.js' }));
/////////////////////////////////////////////////////
//4

function extName(thePath) {
  return path.extname(thePath);
}
console.log(extName('/docs/readme.md'));
/////////////////////////////////////////////////////
//5

const getFileNameAndExt = (obj) => {
  obj = path.parse(obj);
  const { name, ext } = obj;
  return { Name: name, Ext: ext };
};
console.log(getFileNameAndExt('/home/app/main.js'));
///////////////////////////////////////////////////////
//6

const IsAbs = (thePath) => {
  return path.isAbsolute(thePath);
};
console.log(IsAbs('/home/ersu / file.txt'));
//////////////////////////////////////////////////////////
//7

const constructThePath = (...args) => {
  return path.join(...args);
};
console.log(constructThePath('src', 'components', 'App.js'));
///////////////////////////////////////////////////////////
//8

const resolvePath = (relativePath) => {
  return path.resolve(relativePath);
};
console.log(resolvePath('./index.js'));
////////////////////////////////////////////////////////////
//9

const joinPath = (firstPath, secondPath) => {
  return path.join(firstPath, secondPath);
};
console.log(joinPath('/folder1', 'folder2/file.txt'));
////////////////////////////////////////////////////////////
//10

const deleteFiles = async (fileName) => {
  try {
    await fsP.unlink(fileName);
    console.log(`The ${path.basename(fileName)} is deleted.`);
  } catch (err) {
    console.log('File not found or its already deleted');
  }
};

deleteFiles('file.txt');
///////////////////////////////////////////////////////////
//11

const makeFolder = (folderName) => {
  try {
    fs.mkdirSync(folderName);
    console.log('success');
  } catch (err) {
    console.log('Already exist');
  }
};
makeFolder('asd');
///////////////////////////////////////////////////////////
//12

const { EventEmitter } = require('events');
const event = new EventEmitter();
event.on('start', () => {
  console.log('Welcome event triggered!');
});
event.emit('start');
console.log(event.listeners('start'));
////////////////////////////////////////////////////////////////
//13
event.on('login', (username) => {
  console.log(`User logged in: ${username}`);
});
event.emit('login', 'Ahmed');
///////////////////////////////////////////////////////////////
//14
const readFile = (fileName) => {
  try {
    const data = fs.readFileSync(fileName, { encoding: 'utf-8' });
    console.log(data);
  } catch (err) {
    console.log('file not found');
  }
};
readFile('./notes.txt');
/////////////////////////////////////////////////////////////
//15
const writefile = async (data) => {
  try {
    const { path, content } = data;
    await fsP.writeFile(path, content, { encoding: 'utf-8' });
  } catch (e) {
    console.log('failed to create a file');
  }
};
writefile({
  path: './async.txt',
  content: 'Async save',
});
///////////////////////////////////////////////////////////
//16
const checkfile = (filename) => {
  return fs.existsSync(filename);
};
console.log(checkfile('notes.txt'));
////////////////////////////////////////////////////////
//17
const os = require('os');
function getSystemInfo() {
  const { platform, arch } = os;
  return {
    Platform: platform(),
    Arch: arch(),
  };
}
console.log(getSystemInfo());
