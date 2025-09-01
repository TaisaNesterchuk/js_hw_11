document.write('<h1>Задача 1</h1>')
document.write('<h2>Знайти суми елементів у вказаній області (зафарбована область охоплює відповідну половину рядків і стовпців)</h2>')   
document.write('<hr>')

if (confirm('Почати тестування?')) {

   let arr = [
      [8, 2, 5, 1], 
      [6, 2, 7, 9], 
      [3, 1, 3, 7], 
      [5, 5, 9, 4]
   ]
   document.write("<table border='1' cellspacing='0' cellpadding='5'>")

   for (let rowIndex = 0; rowIndex < arr.length; rowIndex++) {
      document.write("<tr>")
   for (let colIndex = 0; colIndex < arr[rowIndex].length; colIndex++) {
      document.write(`<td width='50' height='50' align='center'>${arr[rowIndex][colIndex]}</td>`)
   }
      document.write("</tr>")
   }

   document.write("</table>")
   // =====================================================================================
   document.write('<h1>1) номери рядків від 0 до половини, стовпці від 0 до половини</h1>') 
   document.write('<img src="1.png" alt="Зразок" style="width: 180px; height: auto">')

   let sum1 = 0
   for (let rowIndex = 0; rowIndex < arr.length/2; rowIndex++) {
      for (let colIndex = 0; colIndex < arr[rowIndex].length/2; colIndex++) {
         sum1 += arr[rowIndex][colIndex]
      }
   }
   document.write(`<p>Сума: ${sum1}</p>`) 
   // ====================

   document.write('<h1>2) номери рядків від 0 до половини, стовпці від половини до кінця</h1>') 
   document.write('<img src="2.png" alt="Зразок" style="width: 180px; height: auto">')

   let sum2 = 0

   for (let rowIndex = 0; rowIndex < arr.length/2; rowIndex++) {
      for (let colIndex = arr.length/2; colIndex < arr.length; colIndex++) {
         sum2 += arr[rowIndex][colIndex]
      }
   }
   document.write(`<p>Сума: ${sum2}</p>`) 
   // ====================
   document.write('<h1>3)номери рядків (від половини до кінця, стовпці від 0 до половини</h1>')
   document.write('<img src="3.png" alt="Зразок" style="width: 180px; height: auto">')

   let sum3 = 0

   for (let rowIndex = arr.length/2; rowIndex < arr.length; rowIndex++) {
      for (let colIndex = 0; colIndex < arr.length/2; colIndex++) {
         sum3 += arr[rowIndex][colIndex]
      }
   }
   document.write(`<p>Сума: ${sum3}</p>`)
   // =====================
   document.write('<h1>4) номери рядків від половини до кінця , стовпці від половини до кінця</h1>')  
   document.write('<img src="4.png" alt="Зразок" style="width: 180px; height: auto">')

   let sum4 = 0

   for (let rowIndex = arr.length/2; rowIndex < arr.length; rowIndex++) {
      for (let colIndex = arr.length/2; colIndex < arr.length; colIndex++) {
         sum4 += arr[rowIndex][colIndex]
      }
   }
   document.write(`<p>Сума: ${sum4}</p>`)
   // ======================
   document.write('<h1>5) Суму парних рядків</h1>')  
      
   let sum5 = 0

   for (let rowIndex = 0; rowIndex < arr.length; rowIndex++) {
      if((rowIndex + 1) % 2 === 0)
      for (let colIndex = 0; colIndex < arr.length; colIndex++) {
         sum5 += arr[rowIndex][colIndex]
      }
   }
   document.write(`<p>Сума: ${sum5}</p>`)
   // ======================
   document.write('<h1>6) Суму непарних стовпців</h1>') 
   
   let sum6 = 0

   for (let rowIndex = 0; rowIndex < arr.length; rowIndex++) {
      for (let colIndex = 0; colIndex < arr.length; colIndex++) {
         if((colIndex + 1) % 2 !== 0)
         sum6 += arr[rowIndex][colIndex]
      }
   }
   document.write(`<p>Сума: ${sum6}</p>`)
   // ======================
   document.write('<h1>7) У парних рядках – непарні стовпці, у непарних – парні.</h1>')   
   
   let sum7 = 0

   for (let rowIndex = 0; rowIndex < arr.length; rowIndex++) {
      if((rowIndex + 1) % 2 !== 0) {
         for (let colIndex = 0; colIndex < arr.length; colIndex++) {
            if((colIndex + 1) % 2 === 0)
            sum7 += arr[rowIndex][colIndex]
            }
      } else {
         for (let colIndex = 0; colIndex < arr.length; colIndex++) {
            if((colIndex + 1) % 2 !== 0)
            sum7 += arr[rowIndex][colIndex]
            }
      }
   }
   document.write(`<p>Сума: ${sum7}</p>`)
}
