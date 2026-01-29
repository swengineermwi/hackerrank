import './style.css'

// function birthdayCakeCandles(candles) {
//   var tallestCandle = candles[0];
//   var tallest = 0;

//   for (let index = 0; index < candles.length; index++) {
//     var nextCandle = candles[index];

//     if (nextCandle > tallestCandle) {
//       tallestCandle = nextCandle

//     } else if (nextCandle == tallestCandle) {
//       tallest ++;
//     }
//   }

//   return tallest;
// }


// function timeConversion(s) {
//     // Write your code here
//     var f = `${s[s.length - 2]}${s[s.length - 1]}`
//     var formatted;

//     switch (f) {
//       case "PM":
//         var prefix = parseInt(s[0])
//         var hour;

//         if (prefix == 0) {
//           hour = parseInt(s[1])
//         } else {
//           hour = parseInt(`${s[0]}${s[1]}`)
//         }

//         var cHour;

//         if (hour == "12") {
//           cHour = hour
//         } else {
//           cHour = hour + 12;
//         }

//         // if (cHour == 24) {
//         //   cHour = "00";
//         // }

//         var wHour = s.slice(2);
//         var pHour = `${cHour}` + wHour

//         formatted = pHour.slice(0, -2);
//         break;

//       default:
//         var prefix = parseInt(s[0])
//         var hour = `${s[0]}${s[1]}`;

//         var cHour = hour;
//         if (hour == "12") {
//           cHour = "00"
//         }

//         var wHour = s.slice(2);
//         var pHour = `${cHour}` + wHour

//         formatted = pHour.slice(0, -2);
//         break;
//     }

//     return formatted;
// }

// function miniMaxSum(arr) {
//   // Write your code here
//   var mArr = [...arr]

//   var sorted = [];

//   var biggest = {
//     i: 0,
//     e: mArr[0]
//   }

//   for (let x = 0; x < arr.length; x++) {
//     for (let y = 0; y < mArr.length; y++) {
//       const elementY = mArr[y];

//       if (biggest.e < elementY) {
//         biggest = {
//           i: y,
//           e: elementY
//         }
//       }
//     }

//     sorted.push(mArr[biggest.i])
//     mArr.splice(biggest.i, 1)

//     if (mArr.length > 0) {
//       biggest = {
//         i: 0,
//         e: mArr[0]
//       }
//     }
//   }

//   var fSorted = [];

//   for (let f = 0; f < sorted.length; f++) {
//     const element = sorted[sorted.length - (f + 1)];
//     fSorted.push(element)
//   }

//   var min = 0;
//   var max = 0;

//   for (let n = 0; n < fSorted.length; n++) {
//     const element = fSorted[n];
//     min += element

//     if (n == fSorted.length - 1) {
//       min -= element
//     }
//   }

//   for (let x = 0; x < sorted.length; x++) {
//     const element = sorted[x];
//     max += element

//     if (x == fSorted.length - 1) {
//       max -= element
//     }
//   }

//   console.log(`${min} ${max}`);
// }

// 0.400000
// 0.400000
// 0.200000
// function plusMinus(arr) {
//   var p = 0
//   var z = 0
//   var n = 0
//   // Write your code here
//   for (let x = 0; x < arr.length; x++) {
//     const element = arr[x];

//     if (element > 0) {
//       // positive
//       p++
//     }

//     if (element == 0) {
//       // zero
//       z++
//     }

//     if (element < 0) {
//       n++
//     }
//   }

//   console.log((p / arr.length).toFixed(6));
//   console.log((n / arr.length).toFixed(6));
//   console.log((z / arr.length).toFixed(6));
// }

// function countResponseTimeRegressions(responseTimes) {
//     // Write your code here
//     var counter = 0;
//     var i = 0;
//     var avg = 0;

//     for (let x = 0; x < responseTimes.length; x++) {
//         const element = responseTimes[x];

//         if (x !== 0) {
//             // x is now 1
//             // i is 0

//             // console.log(`${element}________`);

//             while (i !== x) {
//                 avg += responseTimes[i]
//                 i++
//             }


//             var v = avg / i
//             // console.log(v);

//             if (element > v) {
//                 counter++
//             }

//             avg = 0
//             i = 0
//         }
//     }

//     return counter
// }

// function mergeHighDefinitionIntervals(intervals) {
//     // Write your code here
//     var mIntervals = [...intervals]
//     var trace = []

//     for (let x = 0; x < intervals.length; x++) {
//         const currentRange = intervals[x];
//         var nextRangeIndex = x+1

//         if (nextRangeIndex < intervals.length) {
//             var nextRange = intervals[nextRangeIndex]

//             if (currentRange[1] >= nextRange[0]) {
//                 mIntervals[x][1] = nextRange[1]
//                 trace.push(nextRangeIndex)
//             }
//         }
//     }

//     for (let index = 0; index < trace.length; index++) {
//         const tIndex = trace[index];
//         mIntervals.splice(tIndex, 1)
//     }


//     // console.log("[[1, 6], [8, 10], [15, 18]]");
//     // console.log(trace);

//     // console.log(mIntervals);

//     return mIntervals
// }
// console.log(mergeHighDefinitionIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]));


// function countApplesAndOranges(s, t, a, b, apples, oranges) {
//     // Write your code here
//     var mApples = 0;
//     var mOranges = 0;

//     for (let x = 0; x < apples.length; x++) {
//         const element = apples[x];
//         if ((a + element) >= s && (a+element) <= t) {
//             mApples++;
//         }
//     }

//     for (let x = 0; x < oranges.length; x++) {
//         const element = oranges[x];
//         if ((b + element) <= t && (b+element) >= s) {
//             mOranges++;
//         }
//     }

//     console.log(mApples);
//     console.log(mOranges);
// }
// console.log(countApplesAndOranges(7, 11, 5, 15, [-2, 2, 1], [5, -6]));


// function gradingStudents(grades) {
//     // Write your code here
//     var rGrades = [];

//     for (let x = 0; x < grades.length; x++) {
//         const grade = grades[x];

//         if (grade >= 38) {
//             var remainder = grade % 5


//             var next = grade + (5 - remainder)
//             if ((next - grade) < 3) {
//                 rGrades.push(next);
//             } else {
//                 rGrades.push(grade);
//             }
//         } else {
//             rGrades.push(grade)
//         }
//     }

//     return rGrades
// }
// console.log(gradingStudents([73, 67, 38, 33]));





// function breakingRecords(scores) {
//     // Write your code here
//     var max = 0;
//     var min = 0;

//     var maxRec = 0;
//     var minRec = 0;

//     for (let x = 0; x < scores.length; x++) {
//         const element = scores[x];

//         if (x == 0) {
//             max = element
//             min = element
//         } else {
//             if (element > max) {
//                 maxRec++

//                 max = element
//             }

//             if (element < min) {
//                 minRec++

//                 min = element
//             }
//         }
//     }

//     return [maxRec, minRec]
// }

// console.log(breakingRecords([10, 5, 20, 20, 4, 5, 2, 25, 1]));








function divisibleSumPairs(n, k, ar) {
    // Write your code here
    var copy = [...ar]
    var divisibles = 0

    for (let i = 0; i < ar.length; i++) {
        const outer = ar[i];

        for (let x = 0; x < copy.length; x++) {
            const inner = copy[x];

            if (outer < inner) {
                var mod = (outer + inner) % k
                if (mod == 0) {
                    divisibles++
                }
            }
        }
    }

    return divisibles
}

console.log(divisibleSumPairs(6, 3, [1, 3, 2, 6, 1, 2]));