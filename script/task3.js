document.write('<h1>Задача 3</h1>')
document.write('<h2>Морський бій. Випадковим чином на двовимірному полі розміром 6*6 розташовується 5 кораблів. Користувач стріляє вказуючи координати. Гра продовжується поки не потоплено усі кораблі або у користувача не закінчаться снаряди.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   let ammo = 20
   let ships = []

   while (ships.length < 5) {
      let row = Math.floor(Math.random() * 6) + 1
      let col = Math.floor(Math.random() * 6) + 1

      let exists = ships.some(ship => ship[0] === row && ship[1] === col)

      if (!exists) {
         ships.push([row, col])
      }
   }
   
   //==========================================================
   alert (`На ігровому полі розміщено 5 кораблів. У вас є ${ammo} партонів для того щоб їх потопити.`)

   while(ammo > 0 && ships.length > 0) {
      let coords = prompt('Введіть без пробілу координати пострілу(від 1-го до 6-ти):')

      let position = Array.from(coords, Number)
      
      if (ships.some(ship => ship[0] === position[0] && ship[1] === position[1])) {
         ammo--
         ships = ships.filter(ship => !(ship[0] === position[0] && ship[1] === position[1]))
         alert (`Ви потопили корабель! Залишилось ще ${ships.length} кораблів і ${ammo} патронів`)
      } else {
         ammo--
         alert (`Ви не вгадали координати корабля! Залишилось ще ${ammo} патронів`)
      }
   }

   if (ammo === 0) {
      alert (`На жаль, у вас більше немає патронів`)
   } else {
      alert (`Вітаємо! Ви потопили всі кораблі.`)
   }

}



