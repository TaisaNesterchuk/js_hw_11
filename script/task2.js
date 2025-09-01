document.write('<h1>Задача 2</h1>')
document.write('<h2>Дано інформацію про прибуток К магазинів протягом тижня. Знайти: </h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   const profits = [
    [500, 1500, 900, 200, 700, 2000, 1700],  
    [1000, 1100, 1050, 980, 1200, 1300, 1250], 
    [190, 150, 2100, 2050, 2200, 2300, 2250], 
    [800, 950, 1000, 190, 1100, 1200, 1150],   
    [900, 1600, 1700, 1550, 1750, 1850, 1900] 
   ]

   document.write("<table border='1' cellspacing='0' cellpadding='5'>")

   for (let rowIndex = 0; rowIndex < profits.length; rowIndex++) {
      document.write("<tr>")
   for (let colIndex = 0; colIndex < profits[rowIndex].length; colIndex++) {
      document.write(`<td width='50' height='50' align='center'>${profits[rowIndex][colIndex]}</td>`)
   }
      document.write("</tr>")
   }

   document.write("</table>")
   //===========================================================================

   document.write('<h2>1) загальний прибуток кожного магазину за тиждень;</h2>') 
   const totalProfit = profits.flat().reduce((prevValue, elem)=> prevValue + elem)
   document.write(`<p>totalProfit = ${totalProfit}</p>`)
   // ============================

   document.write('<h2>2) загальний прибуток усіх магазинів по дням (загальний прибуток усіх магазинів за понеділок, за вівторок, і т.д.);</h2>') 
   
   let profitShops = new Array(7).fill(0)
   
   for (let shopIndex = 0; shopIndex < profits.length; shopIndex++) {
      for (let dayIndex = 0; dayIndex < profits[shopIndex].length; dayIndex++) {
         profitShops[dayIndex] += profits[shopIndex][dayIndex]
      } 
   }
   document.write(`<p>Прибуток усіх магазинів по дням: ${profitShops.join(', ')}</p>`)
   // =============================

   document.write('<h2>3) загальний прибуток за робочі дні;</h2>') 

   let totalProfitWorkDay = 0

   for (let shopIndex = 0; shopIndex < profits.length; shopIndex++) {
      for (let dayIndex = 0; dayIndex < 5; dayIndex++) {
         totalProfitWorkDay += profits[shopIndex][dayIndex]
      } 
   }
   document.write(`<p>totalProfitWorkDay = ${totalProfitWorkDay}</p>`)
   // =============================

   document.write('<h2>4) загальний прибуток за вихідні дні;</h2>') 
   
   let totalProfitWeekends = 0

   for (let shopIndex = 0; shopIndex < profits.length; shopIndex++) {
      for (let dayIndex = 5; dayIndex <= 6; dayIndex++) {
         totalProfitWeekends += profits[shopIndex][dayIndex]
      } 
   }
   document.write(`<p>totalProfitWeekends = ${totalProfitWeekends}</p>`)
   // =============================

   document.write('<h2>5) максимальний прибуток за середу;</h2>') 

   let max = -Infinity

    for (let shopIndex = 0; shopIndex < profits.length; shopIndex++) {
      if(profits[shopIndex][2] > max) 
         max = profits[shopIndex][2]
   }
   document.write(`<p>Максимальний прибуток за середу: ${max}</p>`)
   // ==============================

   document.write('<h2>6) сформувати загальний список (одновимірний масив) зі значенням, які що більші за 200;</h1>') 

   const profitsOver200 = profits.flat().filter((elem) => elem > 200 )
   document.write(`<p>profitsOver200 = ${profitsOver200.join(', ')}</p>`)
   // ============================

   document.write('<h2>7) відсортувати кожен тиждень за зростанням;</h2>') 

   const profitsSort = profits.map((profit) => profit.sort((a, b) => a - b))

   document.write("<table border='1' cellspacing='0' cellpadding='5'>")

   for (let rowIndex = 0; rowIndex < profitsSort.length; rowIndex++) {
      document.write("<tr>")
   for (let colIndex = 0; colIndex < profitsSort[rowIndex].length; colIndex++) {
      document.write(`<td width='50' height='50' align='center'>${profitsSort[rowIndex][colIndex]}</td>`)
   }
      document.write("</tr>")
   }
   document.write("</table>")
   // ===========================

   document.write('<h2>8) відсортувати тижні (рядки) за спаданням максимального елементи у цьому тижні (рядку), тобто при порівнянні рядків потрібно порівнювати максимальні елементи у кожному з цих рядків;</h2>') 

   const profitsSortMax = [...profits].sort((a, b) => Math.max(...b) - Math.max(...a))

   document.write("<table border='1' cellspacing='0' cellpadding='5'>")

   for (let rowIndex = 0; rowIndex < profitsSortMax.length; rowIndex++) {
      document.write("<tr>")
   for (let colIndex = 0; colIndex < profitsSortMax[rowIndex].length; colIndex++) {
      document.write(`<td width='50' height='50' align='center'>${profitsSortMax[rowIndex][colIndex]}</td>`)
   }
      document.write("</tr>")
   }
   document.write("</table>")
   // ===========================

   document.write('<h2>9) упорядкувати тижні (рядки) за спаданням суми елементів у рядку (тобто при порівнянні двох рядків треба знайти суму кожного з рядків і порівнювати ці суми, на основі цих сум буде зрозуміло, який з елементів повинен іти раніше).</h2>') 

   const profitsSortSum = [...profits].sort((a, b) => a.reduce((acc, el) => acc + el) - b.reduce((acc, el) => acc + el))


   document.write("<table border='1' cellspacing='0' cellpadding='5'>")

   for (let rowIndex = 0; rowIndex < profitsSortSum.length; rowIndex++) {
      document.write("<tr>")
   for (let colIndex = 0; colIndex < profitsSortSum[rowIndex].length; colIndex++) {
      document.write(`<td width='50' height='50' align='center'>${profitsSortSum[rowIndex][colIndex]}</td>`)
   }
      document.write("</tr>")
   }
   document.write("</table>")

}


