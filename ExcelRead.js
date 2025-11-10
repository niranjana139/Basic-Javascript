const ExcelJS = require('exceljs');

//Install exceljs using command "npm install exceljs"
async function writeExcelFileTest(searchValue,replaceText,filePath) {
    // Create a new workbook and add a worksheet
    
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath)
    const worksheet = workbook.getWorksheet('LoginPage');
    const output = await readExcelFile(worksheet,searchValue);

    const cell = worksheet.getCell(output.row, output.col); // Get the cell at row 2, column 2 (B2)
    cell.value = replaceText; // Update the cell value
    await workbook.xlsx.writeFile(filePath);

}

async function readExcelFile(worksheet,searchValue) {
    let output = {row:-1, col:-1};
     worksheet.eachRow((row, rowNumber) => { 
        row.eachCell((cell, colNumber) => {
            //console.log(cell.value); -- To print all cell values
            if (cell.value === searchValue) {
               // console.log(`Row ${rowNumber} Cell ${colNumber} = ${cell.value}`);
                output.row = rowNumber;
                output.col = colNumber;
             
                
            }
        })
    })
    return output;
}

writeExcelFileTest("admin123","username","C:/Users/Netcom/Downloads/TestData.xlsx");