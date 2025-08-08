// This file contains the server application logic

import { CreateTable } from "../domain/use-cases/create-table.usecase";
import { SaveFile } from "../domain/use-cases/save-file.usecase";

export interface RunOptions {
  base: number;
  limit: number;
  showTable: boolean;
  destinationDir: string;
  fileName: string;
}

// This class handles the server application logic
export class ServerApp {
  static run({ base, limit, showTable, destinationDir, fileName }: RunOptions) {
    console.log("Server running...\n");

    // Create multiplication table
    const table = new CreateTable().execute({ base, limit });
    // Save multiplication table to file
    const wasCreated = new SaveFile().execute({
      fileContent: table,
      destinationDir,
      fileName,
      base,
    });

    showTable ? console.log(table) : console.log("Table created!");
    wasCreated
      ? console.log("File created!!")
      : console.error("File wasn't created!");
  }
}
