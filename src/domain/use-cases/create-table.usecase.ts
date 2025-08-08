export interface CreateTableUseCase {
  execute: (options: ExeCreateTable) => string;
}

export interface ExeCreateTable {
  base: number;
  limit: number;
}

export class CreateTable implements CreateTableUseCase {
  // Method to create multiplication table
  execute({ base, limit }: ExeCreateTable) {
    let outputTable = "";

    for (let i = 1; i <= limit; i++) {
      outputTable += `${base} x ${i} = ${base * i}\n`;
    }

    return outputTable;
  }
}
