// Insertion Sort
function insertionSort(arr, target) {
  console.log("Insertion Sort Adımları:");
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;

    console.log(`Adım ${i}:`, [...arr]);
  }

  console.log("\nBig-O Gösterimi: O(n^2)");

  // Target'ın case analizini yap
  let middleIndex = Math.floor(arr.length / 2);
  if (arr[0] === target) {
    console.log(`${target} → Best Case`);
  } else if (arr[arr.length - 1] === target) {
    console.log(`${target} → Worst Case`);
  } else if (arr[middleIndex] === target) {
    console.log(`${target} → Average Case`);
  } else {
    console.log(`${target} → Ortada olmasa da Average Case kabul edilir`);
  }

  return arr;
}

// Selection Sort (İlk n adım)
function selectionSortSteps(arr, steps = 4) {
  console.log("\nSelection Sort İlk " + steps + " Adım:");
  for (let i = 0; i < steps; i++) {
    let minIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    console.log(`Adım ${i + 1}:`, [...arr]);
  }
  return arr;
}

// Test verileri
let arr1 = [22, 27, 16, 2, 18, 6];
let arr2 = [7, 3, 5, 8, 2, 9, 4, 15, 6];

let sortedArr = insertionSort([...arr1], 18);
selectionSortSteps([...arr2], 4);
