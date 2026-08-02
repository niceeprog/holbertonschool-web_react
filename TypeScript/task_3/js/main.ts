/// <reference path="./crud.d.ts" />

import { RowID, RowElement } from './interface';
import * as CRUD from './crud';

const main = async (): Promise<void> => {
  try {
    const row: RowElement = {
      firstName: 'Guillaume',
      lastName: 'Salva',
    };


    const newRowID: RowID = await CRUD.insertRow(row);
    console.log(`Row inserted with ID: ${newRowID}`);

    const updatedRow: RowElement = {
      ...row,
      age: 23,
    };

    await CRUD.updateRow(newRowID, updatedRow);
    console.log(`Updated row: ${newRowID}`);

    await CRUD.deleteRow(newRowID);
    console.log(`Deleted row: ${newRowID}`);
  } catch (error) {
    console.error('CRUD operation failed:', error);
  }
};

main();