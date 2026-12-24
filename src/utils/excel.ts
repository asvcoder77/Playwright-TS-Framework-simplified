import { Workbook } from 'exceljs';

/** Reads a worksheet into one object per row, keyed by the header row. */
export async function readSheet(file: string, sheetName: string): Promise<Record<string, string>[]> {
    const workbook = new Workbook();
    await workbook.xlsx.readFile(file);

    const sheet = workbook.getWorksheet(sheetName);
    if (!sheet) throw new Error(`Worksheet "${sheetName}" not found in ${file}.`);

    const headers: string[] = [];
    sheet.getRow(1).eachCell((cell, column) => { headers[column] = cell.text.trim(); });

    const rows: Record<string, string>[] = [];
    sheet.eachRow((row, rowNumber) => {
        if (rowNumber === 1) return;
        const record: Record<string, string> = {};
        headers.forEach((header, column) => { record[header] = row.getCell(column).text; });
        if (Object.values(record).some(Boolean)) rows.push(record);
    });
    return rows;
}
