const clothing = [
  {
    cost: 13.95,
    gender: 'M',
    name: 'shirt',
    size: 'XL',
  },
  {
    cost: 6.95,
    gender: 'W',
    name: 'scarf',
    size: 3,
  },
  {
    cost: 44.95,
    gender: 'M',
    name: 'jeans',
    size: 'M',
  },
  {
    cost: 22.95,
    gender: 'W',
    name: 'shirt',
    size: 'L',
  },
  {
    cost: 22.95,
    gender: 'M',
    name: 'shirt',
    size: 'S',
  },
  {
    cost: 13.95,
    gender: 'M',
    name: 'belt',
    size: 44,
  },
  {
    cost: 19.95,
    gender: 'W',
    name: 'panties',
    size: 'M',
  },
  {
    cost: 17.95,
    gender: 'M',
    name: 'undershirts',
    size: 'XL',
  },
  {
    cost: 33.95,
    gender: 'W',
    name: 'pants',
    size: 'S',
  },
  {
    cost: 17.95,
    gender: 'W',
    name: 'shirt',
    size: 'L',
  },
  {
    cost: 67.95,
    gender: 'M',
    name: 'hat',
    size: 'XL',
  },

];

const result = clothing.filter(
  (item) => item.cost < 10
)

const result2 = clothing.filter(
  (item) => item.cost >= 10 && item.gender === 'M'
)
const result3 = clothing
  .filter(
    (item) => item.name === 'shirt' && item.gender === 'M'
  ).map(
    (item) => {
      return {
        cost: item.cost,
        size: item.size,
        descr: `${item.gender} ${item.name}`
      }
    }
  )

const result4 = clothing
  .filter(
    (item) => item.gender === 'M'
  ).sort((a, b) => a.cost - b.cost)

const women = clothing
  .filter(
    (item) => item.gender === 'W'
  ).sort((a, b) => a.cost - b.cost)

const men = clothing
  .filter(
    (item) => item.gender === 'M'
  ).sort((a, b) => a.cost - b.cost)

const result5 = women.concat(men)

const result6 = clothing
  //Used the javascript idiom we learned in class to avoid modifying the original array. 
  // The slice method creates a shallow copy of the array, which is then sorted and sliced to get the top 3 cheapest items.
  .slice()
  .sort((a, b) => a.cost - b.cost)
  .slice(0, 3)

const totalCostMen = men
  .reduce(
    (total, item) => total + item.cost, 0
  )
const averageCostMen = totalCostMen / men.length
console.log("result:", result);
console.log("result2:", result2);
console.log("result3:", result3);
console.log("result4:", result4);
console.log("result5:", result5);
console.log("result6:", result6);
console.log("averageCostMen:", averageCostMen);