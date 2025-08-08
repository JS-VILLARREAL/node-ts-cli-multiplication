import fs from "node:fs";

export interface SaveFileUseCase {
  execute: (options: ExeSaveFileOpt) => boolean;
}

export interface ExeSaveFileOpt {
  fileContent: string;
  destinationDir: string;
  fileName: string;
  base: number;
}
export class SaveFile {
  // Method to save file with given content, name, and destination
  execute({
    fileContent,
    fileName,
    destinationDir,
    base,
  }: ExeSaveFileOpt): boolean {
    try {
      fs.mkdirSync(destinationDir, { recursive: true });
      fs.writeFileSync(
        `${destinationDir}/${fileName}-${base}.txt`,
        fileContent
      );
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  }
}
