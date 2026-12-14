import * as _ from 'lodash';
import * as fs from 'fs';
import * as path from 'path';
import * as crypto from "crypto";
import * as uuid from "uuid";

// Keep uploaded names inside the destination folder.
function safeLeafName(fileName: string | null | undefined): string {
  const leaf = path.basename(String(fileName ?? '')).replace(/\0/g, '');
  if (!leaf || leaf === '.' || leaf === '..') {
    return uuid.v4();
  }
  return leaf;
}

const ALGORITHM     = 'sha256'
const ENCODING      = 'base64'
type HashDataInput  = string | NodeJS.ReadableStream | Buffer;

export {
  getFileHash,
  saveFileToFolder,
  deleteFile,
  saveBufferAsFile,
  streamToBuffer,
}



function streamToBuffer(stream)  : Promise<Buffer> {
  return new Promise((resolve, reject) => {
      const chunks = [];
      stream.on('data', (chunk) => chunks.push(chunk) );
      stream.on('end', () => resolve(Buffer.concat(chunks)));
      stream.on('error', (err) => reject(err));
  });
}

async function getFileHash(input: HashDataInput) : Promise<string>{
  if(_.isString(input))
    return crypto.createHash(ALGORITHM).update(<string>input).digest(ENCODING);

  if(Buffer.isBuffer(input))
    return crypto.createHash(ALGORITHM).update(<Buffer>input).digest(ENCODING);

  return getHashFromStream(<NodeJS.ReadableStream>input);
}

async function saveBufferAsFile(buffer: Buffer, folderPath, fileName = null) : Promise<string>{

  return new Promise((resolve, reject) => {
    const destinationPath = path.join(folderPath, safeLeafName(fileName));
    fs.writeFile(destinationPath, buffer, (err) => {
      if (err) {
        console.error('Error when saving buffer as file:' + destinationPath);
        reject(err);

      } else {
        resolve(destinationPath)
      }
    });
  });
}


async function saveFileToFolder(filePath, folderPath, fileName = null) : Promise<string>{
  return new Promise((resolve, reject) => {
    
    const name            = path.basename(filePath);
    const destinationPath = path.join(folderPath, safeLeafName(fileName ?? name));
    const readStream      = fs.createReadStream(filePath);
    const writeStream     = fs.createWriteStream(destinationPath);

    readStream.on('error', reject);
    writeStream.on('error', reject);

    writeStream.on('finish', () => {
      resolve(destinationPath);
    });

    readStream.pipe(writeStream);
  });
}

async function getHashFromStream(input: any): Promise<string> {

  return new Promise((resolve, reject) => {
    try {
      const hash = crypto.createHash(ALGORITHM);

      input.on('error', (err)   => reject(err));
      input.on('data',  (chunk) => hash.update(chunk));
      input.on('end',   ()      => resolve(hash.digest(ENCODING)));

    } catch (e) {
      reject(e);
    }
  });
}

async function deleteFile(filePath) : Promise<void>{
  
  return new Promise((resolve, reject) => {
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error('Error when deleting file:' + filePath);
        reject(err);

      } else {
        resolve()
      }
    });
  });
}

