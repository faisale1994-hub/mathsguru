/* ============================================================
   Math Understood Book 7 — Chapter-wise MCQ Game Bank
   MathsGuru ORIGINAL questions, written fresh in the book's style
   (no book text copied). Every answer computed and checked at build
   time (build: hidden_files/math-understood-7). Chapters follow
   the book's own Teaching Guide.
   ============================================================ */
window.MU_BANKS = window.MU_BANKS || {};
window.MU_BANKS['mu7'] = {
 "book": "mu7",
 "title": "Math Understood Book 7",
 "chapters": [
  {
   "n": 1,
   "title": "Chapter 1 \u00b7 Sets",
   "questions": [
    {
     "q": "If A = {1, 2, 3, 5, 8}, then n(A) = ?",
     "o": [
      "8",
      "5",
      "6",
      "4"
     ],
     "a": 1,
     "e": "Count the elements of A."
    },
    {
     "q": "A = {1, 2, 3, 5, 8} and B = {2, 3, 5, 7}. A \u222a B = ?",
     "o": [
      "{1, 2, 3, 5, 7, 8}",
      "{1, 8}",
      "{2, 3, 5}",
      "{1, 2, 3, 5, 8}"
     ],
     "a": 0,
     "e": "Union collects elements in either set."
    },
    {
     "q": "A = {1, 2, 3, 5, 8} and B = {2, 3, 5, 7}. A \u2229 B = ?",
     "o": [
      "{1, 2, 3, 5, 7, 8}",
      "{7}",
      "{2, 3, 5, 7}",
      "{2, 3, 5}"
     ],
     "a": 3,
     "e": "Intersection keeps only common elements."
    },
    {
     "q": "A = {1, 2, 3, 5, 8} and B = {2, 3, 5, 7}. A \u2212 B = ?",
     "o": [
      "{7}",
      "{1, 8}",
      "{2, 3, 5}",
      "{1, 2, 3, 5, 7, 8}"
     ],
     "a": 1,
     "e": "Keep elements of A that are not in B."
    },
    {
     "q": "U = {1, \u2026, 10}, A = {1, 2, 3, 5, 8}. The complement A\u2032 = ?",
     "o": [
      "{4, 6, 7, 9, 10}",
      "{2, 3, 5}",
      "{1, 2, 3, 5, 8}",
      "{1, 4, 6}"
     ],
     "a": 0,
     "e": "Elements of U not in A."
    },
    {
     "q": "Which statement is true for A = {2, 4, 6, 8}?",
     "o": [
      "5 \u2208 A",
      "A has 5 elements",
      "4 \u2209 A",
      "4 \u2208 A"
     ],
     "a": 3,
     "e": "4 is an element of A."
    },
    {
     "q": "Which set is the empty set?",
     "o": [
      "The set of days in a week",
      "The set of even numbers",
      "The set of vowels in 'cat'",
      "The set of months with 32 days"
     ],
     "a": 3,
     "e": "No month has 32 days."
    },
    {
     "q": "In a class of 40, 25 students play cricket and 18 play football; 10 play both. How many play cricket only?",
     "o": [
      "14",
      "17",
      "16",
      "15"
     ],
     "a": 3,
     "e": "Only cricket = all cricket players \u2212 those who play both."
    },
    {
     "q": "In a group of 50, 30 like tea and 28 like coffee; 12 like both. How many like tea or coffee?",
     "o": [
      "48",
      "46",
      "45",
      "47"
     ],
     "a": 1,
     "e": "n(A \u222a B) = n(A) + n(B) \u2212 n(A \u2229 B)."
    },
    {
     "q": "In a class of 35, 20 study Art and 15 study Music; 8 study both. How many study neither?",
     "o": [
      "10",
      "7",
      "8",
      "9"
     ],
     "a": 2,
     "e": "Neither = total \u2212 n(A \u222a B)."
    },
    {
     "q": "The roster form of the set of multiples of 3 less than 18 is\u2026",
     "o": [
      "{6, 9, 12, 15}",
      "{3, 6, 9, 12}",
      "{3, 6, 9, 12, 15}",
      "{3, 6, 9, 12, 15, 16}"
     ],
     "a": 2,
     "e": "List every element once."
    },
    {
     "q": "The roster form of the set of odd numbers less than 14 is\u2026",
     "o": [
      "{3, 5, 7, 9, 11, 13}",
      "{1, 3, 5, 7, 9, 11, 13, 14}",
      "{1, 3, 5, 7, 9, 11}",
      "{1, 3, 5, 7, 9, 11, 13}"
     ],
     "a": 3,
     "e": "List every element once."
    },
    {
     "q": "If B = {a, e, i, o, u}, which is a subset of B?",
     "o": [
      "{a, e, x}",
      "{a, i}",
      "{u, v}",
      "{a, b}"
     ],
     "a": 1,
     "e": "Every element of {a, i} is in B."
    },
    {
     "q": "Two sets with no common element are called\u2026",
     "o": [
      "universal sets",
      "subsets",
      "equal sets",
      "disjoint sets"
     ],
     "a": 3,
     "e": "Disjoint sets have an empty intersection."
    },
    {
     "q": "The set {5} has how many subsets?",
     "o": [
      "4",
      "2",
      "1",
      "3"
     ],
     "a": 1,
     "e": "A set with n elements has 2\u207f subsets; 2\u00b9 = 2."
    },
    {
     "q": "Which is the universal set for A = {2, 4, 6} and B = {1, 3, 5}?",
     "o": [
      "{2, 4, 6}",
      "{1, 3, 5}",
      "{1, 2, 3, 4, 5, 6}",
      "{1, 2, 3}"
     ],
     "a": 2,
     "e": "The universal set contains all elements under discussion."
    },
    {
     "q": "If A \u2286 B and B \u2286 A, then\u2026",
     "o": [
      "A = B",
      "A is empty",
      "B is empty",
      "A \u2229 B is empty"
     ],
     "a": 0,
     "e": "Sets that contain each other are equal."
    },
    {
     "q": "n(A) = 12, n(B) = 9, n(A \u2229 B) = 4. n(A \u222a B) = ?",
     "o": [
      "17",
      "19",
      "18",
      "16"
     ],
     "a": 0,
     "e": "12 + 9 \u2212 4 = 17."
    },
    {
     "q": "The symbol \u2208 means\u2026",
     "o": [
      "is equal to",
      "is not in",
      "is an element of",
      "is a subset of"
     ],
     "a": 2,
     "e": "\u2208 shows membership of an element."
    },
    {
     "q": "n(A) = 14, n(B) = 11, n(A \u222a B) = 20. n(A \u2229 B) = ?",
     "o": [
      "4",
      "7",
      "6",
      "5"
     ],
     "a": 3,
     "e": "n(A \u2229 B) = 14 + 11 \u2212 20 = 5."
    },
    {
     "q": "Which element is NOT in the set of prime numbers less than 10?",
     "o": [
      "7",
      "9",
      "2",
      "5"
     ],
     "a": 1,
     "e": "9 = 3 \u00d7 3 is not prime."
    },
    {
     "q": "The set {x : x is a multiple of 5 less than 26} in roster form is\u2026",
     "o": [
      "{5, 10, 15, 20}",
      "{5, 10, 15, 20, 25, 30}",
      "{5, 10, 15, 20, 25}",
      "{0, 5, 10, 15, 20, 25}"
     ],
     "a": 2,
     "e": "List the multiples of 5 below 26."
    }
   ]
  },
  {
   "n": 2,
   "title": "Chapter 2 \u00b7 Rational Numbers",
   "questions": [
    {
     "q": "3/4 + 5/6 = ?",
     "o": [
      "1 2/3",
      "1 7/12",
      "4/5",
      "-1 11/12"
     ],
     "a": 1,
     "e": "Use a common denominator, then add numerators."
    },
    {
     "q": "2/3 + 7/12 = ?",
     "o": [
      "1 1/3",
      "3/5",
      "1 1/4",
      "1/12"
     ],
     "a": 2,
     "e": "Use a common denominator, then add numerators."
    },
    {
     "q": "-5/8 + 3/8 = ?",
     "o": [
      "-1",
      "-1 5/6",
      "-1 3/4",
      "-1 7/8"
     ],
     "a": 2,
     "e": "Use a common denominator, then add numerators."
    },
    {
     "q": "7/10 + -2/5 = ?",
     "o": [
      "3/10",
      "23/60",
      "1/3",
      "1 1/10"
     ],
     "a": 0,
     "e": "Use a common denominator, then add numerators."
    },
    {
     "q": "7/8 \u2212 1/3 = ?",
     "o": [
      "19/24",
      "13/24",
      "3/8",
      "1 5/24"
     ],
     "a": 1,
     "e": "Use a common denominator, then subtract."
    },
    {
     "q": "5/6 \u2212 3/4 = ?",
     "o": [
      "1 7/12",
      "-1 11/12",
      "1/3",
      "1/12"
     ],
     "a": 3,
     "e": "Use a common denominator, then subtract."
    },
    {
     "q": "9/10 \u2212 -3/5 = ?",
     "o": [
      "1 3/4",
      "1 1/2",
      "1 1/3",
      "3/10"
     ],
     "a": 1,
     "e": "Use a common denominator, then subtract."
    },
    {
     "q": "4/5 \u00d7 3/7 = ?",
     "o": [
      "12/35",
      "4/7",
      "1 8/35",
      "13/35"
     ],
     "a": 0,
     "e": "Multiply numerators and denominators, then simplify."
    },
    {
     "q": "-2/3 \u00d7 9/10 = ?",
     "o": [
      "-1 2/5",
      "7/30",
      "-1 4/5",
      "-1 13/30"
     ],
     "a": 0,
     "e": "Multiply numerators and denominators, then simplify."
    },
    {
     "q": "5/9 \u00d7 3/5 = ?",
     "o": [
      "1",
      "1/3",
      "1 7/45",
      "16/45"
     ],
     "a": 1,
     "e": "Multiply numerators and denominators, then simplify."
    },
    {
     "q": "3/4 \u00f7 9/16 = ?",
     "o": [
      "1 1/3",
      "3/4",
      "27/64",
      "1 1/2"
     ],
     "a": 0,
     "e": "Multiply by the reciprocal of the divisor."
    },
    {
     "q": "5/6 \u00f7 -10/21 = ?",
     "o": [
      "-1 3/7",
      "-1 38/63",
      "-2 5/12",
      "-2 1/4"
     ],
     "a": 3,
     "e": "Multiply by the reciprocal of the divisor."
    },
    {
     "q": "Which is greater: 5/6 or 7/9?",
     "o": [
      "They are equal",
      "5/6",
      "7/9",
      "29/18"
     ],
     "a": 1,
     "e": "Compare using a common denominator."
    },
    {
     "q": "Which is greater: -3/4 or -5/8?",
     "o": [
      "-5/8",
      "-11/8",
      "-3/4",
      "They are equal"
     ],
     "a": 0,
     "e": "Compare using a common denominator."
    },
    {
     "q": "The reciprocal of \u22127/9 is\u2026",
     "o": [
      "7/9",
      "-7/9",
      "-9/7",
      "9/7"
     ],
     "a": 2,
     "e": "Turn it upside down; keep the sign."
    },
    {
     "q": "A rational number between 1/3 and 1/2 is\u2026",
     "o": [
      "7/12",
      "1/6",
      "2/3",
      "5/12"
     ],
     "a": 3,
     "e": "5/12 lies between 4/12 and 6/12."
    },
    {
     "q": "The additive inverse of 5/8 is\u2026",
     "o": [
      "-5/8",
      "5/8",
      "8/5",
      "-8/5"
     ],
     "a": 0,
     "e": "Additive inverse changes the sign."
    },
    {
     "q": "3/8 of Rs 96 is\u2026",
     "o": [
      "Rs 36",
      "37",
      "38",
      "35"
     ],
     "a": 0,
     "e": "96 \u00d7 3/8 = 36."
    },
    {
     "q": "Which rational number is the smallest?",
     "o": [
      "-3/4",
      "0",
      "-1/2",
      "-1/4"
     ],
     "a": 0,
     "e": "The most negative is smallest."
    },
    {
     "q": "-2/3 written in standard form is\u2026",
     "o": [
      "2/3",
      "-3/2",
      "-2/3",
      "-6/9"
     ],
     "a": 2,
     "e": "Divide numerator and denominator by their HCF 6; keep the sign in front."
    },
    {
     "q": "7/8 \u00d7 16/21 = ?",
     "o": [
      "2/3",
      "7/12",
      "3/4",
      "23/29"
     ],
     "a": 0,
     "e": "Cancel common factors before multiplying: (7 \u00d7 16)/(8 \u00d7 21) = 2/3."
    },
    {
     "q": "Which shows the rationals in ascending order?",
     "o": [
      "-1/2, 3/4, 1/4",
      "-1/2, 1/4, 3/4",
      "1/4, -1/2, 3/4",
      "3/4, 1/4, -1/2"
     ],
     "a": 1,
     "e": "Negative numbers come first."
    }
   ]
  },
  {
   "n": 3,
   "title": "Chapter 3 \u00b7 Squares and Square Roots",
   "questions": [
    {
     "q": "14\u00b2 = ?",
     "o": [
      "198",
      "195",
      "196",
      "197"
     ],
     "a": 2,
     "e": "14 \u00d7 14."
    },
    {
     "q": "18\u00b2 = ?",
     "o": [
      "323",
      "326",
      "325",
      "324"
     ],
     "a": 3,
     "e": "18 \u00d7 18."
    },
    {
     "q": "23\u00b2 = ?",
     "o": [
      "528",
      "529",
      "531",
      "530"
     ],
     "a": 1,
     "e": "23 \u00d7 23."
    },
    {
     "q": "27\u00b2 = ?",
     "o": [
      "731",
      "729",
      "730",
      "728"
     ],
     "a": 1,
     "e": "27 \u00d7 27."
    },
    {
     "q": "\u221a121 = ?",
     "o": [
      "10",
      "12",
      "13",
      "11"
     ],
     "a": 3,
     "e": "Find the number whose square is 121."
    },
    {
     "q": "\u221a196 = ?",
     "o": [
      "14",
      "13",
      "16",
      "15"
     ],
     "a": 0,
     "e": "Find the number whose square is 196."
    },
    {
     "q": "\u221a289 = ?",
     "o": [
      "17",
      "19",
      "16",
      "18"
     ],
     "a": 0,
     "e": "Find the number whose square is 289."
    },
    {
     "q": "\u221a484 = ?",
     "o": [
      "24",
      "22",
      "21",
      "23"
     ],
     "a": 1,
     "e": "Find the number whose square is 484."
    },
    {
     "q": "\u221a1764 by prime factorisation = ?",
     "o": [
      "41",
      "43",
      "42",
      "44"
     ],
     "a": 2,
     "e": "Pair the prime factors and take one from each pair."
    },
    {
     "q": "\u221a1225 by prime factorisation = ?",
     "o": [
      "34",
      "35",
      "36",
      "37"
     ],
     "a": 1,
     "e": "Pair the prime factors and take one from each pair."
    },
    {
     "q": "Which is a perfect square?",
     "o": [
      "289",
      "288",
      "306",
      "290"
     ],
     "a": 0,
     "e": "17 \u00d7 17 = 289."
    },
    {
     "q": "Which is a perfect square?",
     "o": [
      "840",
      "842",
      "841",
      "870"
     ],
     "a": 2,
     "e": "29 \u00d7 29 = 841."
    },
    {
     "q": "(3/5)\u00b2 = ?",
     "o": [
      "3/25",
      "6/5",
      "9/5",
      "9/25"
     ],
     "a": 3,
     "e": "Square numerator and denominator."
    },
    {
     "q": "(7/8)\u00b2 = ?",
     "o": [
      "7/64",
      "49/8",
      "7/4",
      "49/64"
     ],
     "a": 3,
     "e": "Square numerator and denominator."
    },
    {
     "q": "The units digit of 123\u00b2 is\u2026",
     "o": [
      "12",
      "9",
      "11",
      "10"
     ],
     "a": 1,
     "e": "Only the units digit of 123 matters: 3\u00b2."
    },
    {
     "q": "The units digit of 456\u00b2 is\u2026",
     "o": [
      "7",
      "8",
      "9",
      "6"
     ],
     "a": 3,
     "e": "Only the units digit of 456 matters: 6\u00b2."
    },
    {
     "q": "Between 20\u00b2 and 21\u00b2 there are how many non-square numbers?",
     "o": [
      "41",
      "39",
      "42",
      "40"
     ],
     "a": 3,
     "e": "2 \u00d7 20 = 40."
    },
    {
     "q": "\u221a50 lies between\u2026",
     "o": [
      "6 and 7",
      "8 and 9",
      "7 and 8",
      "5 and 6"
     ],
     "a": 2,
     "e": "7\u00b2 = 49 < 50 < 64 = 8\u00b2."
    },
    {
     "q": "A right-angled triangle has sides 6 cm and 8 cm. The hypotenuse is\u2026",
     "o": [
      "10 cm",
      "9",
      "12",
      "11"
     ],
     "a": 0,
     "e": "Hypotenuse\u00b2 = 36 + 64 = 100."
    },
    {
     "q": "A right-angled triangle has sides 9 cm and 12 cm. The hypotenuse is\u2026",
     "o": [
      "15 cm",
      "17",
      "16",
      "14"
     ],
     "a": 0,
     "e": "Hypotenuse\u00b2 = 81 + 144 = 225."
    },
    {
     "q": "The smallest number by which 48 must be multiplied to make a perfect square is\u2026",
     "o": [
      "2",
      "5",
      "3",
      "4"
     ],
     "a": 2,
     "e": "48 = 2\u2074 \u00d7 3; the 3 is unpaired."
    },
    {
     "q": "\u221a(49/81) = ?",
     "o": [
      "7/81",
      "9/7",
      "49/81",
      "7/9"
     ],
     "a": 3,
     "e": "Take roots of numerator and denominator."
    },
    {
     "q": "0.7\u00b2 = ?",
     "o": [
      "0.77",
      "0.49",
      "0.14",
      "4.9"
     ],
     "a": 1,
     "e": "7\u00b2 = 49 with two decimal places."
    }
   ]
  },
  {
   "n": 4,
   "title": "Chapter 4 \u00b7 Rate, Ratio, and Proportion",
   "questions": [
    {
     "q": "36 : 48 in simplest form is\u2026",
     "o": [
      "4 : 4",
      "4 : 3",
      "3 : 5",
      "3 : 4"
     ],
     "a": 3,
     "e": "Divide both terms by their HCF 12."
    },
    {
     "q": "55 : 75 in simplest form is\u2026",
     "o": [
      "11 : 16",
      "12 : 15",
      "15 : 11",
      "11 : 15"
     ],
     "a": 3,
     "e": "Divide both terms by their HCF 5."
    },
    {
     "q": "96 : 64 in simplest form is\u2026",
     "o": [
      "3 : 3",
      "4 : 2",
      "2 : 3",
      "3 : 2"
     ],
     "a": 3,
     "e": "Divide both terms by their HCF 32."
    },
    {
     "q": "70 : 105 in simplest form is\u2026",
     "o": [
      "2 : 3",
      "2 : 4",
      "3 : 2",
      "3 : 3"
     ],
     "a": 0,
     "e": "Divide both terms by their HCF 35."
    },
    {
     "q": "Rs 550 is shared in the ratio 3 : 2. The larger share is\u2026",
     "o": [
      "332",
      "Rs 330",
      "331",
      "329"
     ],
     "a": 1,
     "e": "Larger share = 550 \u00d7 3/5."
    },
    {
     "q": "Rs 960 is shared in the ratio 5 : 3. The larger share is\u2026",
     "o": [
      "Rs 600",
      "602",
      "599",
      "601"
     ],
     "a": 0,
     "e": "Larger share = 960 \u00d7 5/8."
    },
    {
     "q": "Rs 770 is shared in the ratio 4 : 3. The larger share is\u2026",
     "o": [
      "Rs 440",
      "441",
      "439",
      "442"
     ],
     "a": 0,
     "e": "Larger share = 770 \u00d7 4/7."
    },
    {
     "q": "9 notebooks cost Rs 405. One notebook costs\u2026",
     "o": [
      "Rs 45",
      "46",
      "44",
      "47"
     ],
     "a": 0,
     "e": "Divide the cost by the number."
    },
    {
     "q": "14 notebooks cost Rs 350. One notebook costs\u2026",
     "o": [
      "26",
      "27",
      "24",
      "Rs 25"
     ],
     "a": 3,
     "e": "Divide the cost by the number."
    },
    {
     "q": "11 notebooks cost Rs 484. One notebook costs\u2026",
     "o": [
      "45",
      "Rs 44",
      "43",
      "46"
     ],
     "a": 1,
     "e": "Divide the cost by the number."
    },
    {
     "q": "4 kg of apples cost Rs 180. The cost of 7 kg is\u2026",
     "o": [
      "314",
      "Rs 315",
      "317",
      "316"
     ],
     "a": 1,
     "e": "Unitary method: find the cost of 1 kg first."
    },
    {
     "q": "6 kg of apples cost Rs 300. The cost of 11 kg is\u2026",
     "o": [
      "Rs 550",
      "551",
      "549",
      "552"
     ],
     "a": 0,
     "e": "Unitary method: find the cost of 1 kg first."
    },
    {
     "q": "8 kg of apples cost Rs 520. The cost of 13 kg is\u2026",
     "o": [
      "844",
      "Rs 845",
      "847",
      "846"
     ],
     "a": 1,
     "e": "Unitary method: find the cost of 1 kg first."
    },
    {
     "q": "10 men finish a job in 18 days. 12 men will take\u2026",
     "o": [
      "16",
      "14",
      "17",
      "15 days"
     ],
     "a": 3,
     "e": "Inverse proportion: total work = 180 man-days."
    },
    {
     "q": "14 men finish a job in 20 days. 28 men will take\u2026",
     "o": [
      "9",
      "11",
      "10 days",
      "12"
     ],
     "a": 2,
     "e": "Inverse proportion: total work = 280 man-days."
    },
    {
     "q": "9 men finish a job in 24 days. 6 men will take\u2026",
     "o": [
      "35",
      "36 days",
      "38",
      "37"
     ],
     "a": 1,
     "e": "Inverse proportion: total work = 216 man-days."
    },
    {
     "q": "Map scale 1 : 40000; a distance of 5 cm on the map is\u2026",
     "o": [
      "2 km",
      "15 km",
      "200 km",
      "5 km"
     ],
     "a": 0,
     "e": "Multiply by the scale, then change cm to km."
    },
    {
     "q": "Map scale 1 : 100000; a distance of 7 cm on the map is\u2026",
     "o": [
      "21 km",
      "7 km",
      "700 km",
      "12 km"
     ],
     "a": 1,
     "e": "Multiply by the scale, then change cm to km."
    },
    {
     "q": "If 2 : 5 :: x : 45, then x = ?",
     "o": [
      "112",
      "113",
      "111",
      "114"
     ],
     "a": 0,
     "e": "Product of extremes = product of means."
    },
    {
     "q": "If 3 : 7 :: x : 56, then x = ?",
     "o": [
      "129",
      "130",
      "132",
      "131"
     ],
     "a": 1,
     "e": "Product of extremes = product of means."
    },
    {
     "q": "A car covers 300 km in 5 hours. Its speed is\u2026",
     "o": [
      "61",
      "62",
      "60 km/h",
      "59"
     ],
     "a": 2,
     "e": "300 \u00f7 5 = 60."
    },
    {
     "q": "The ratio of 90 cm to 1.5 m is\u2026",
     "o": [
      "5 : 3",
      "90 : 1.5",
      "3 : 5",
      "3 : 2"
     ],
     "a": 2,
     "e": "1.5 m = 150 cm; 90 : 150 = 3 : 5."
    },
    {
     "q": "Which pair is in proportion?",
     "o": [
      "2, 3, 4, 7",
      "3, 6, 5, 10",
      "4, 6, 7, 9",
      "5, 8, 6, 10"
     ],
     "a": 1,
     "e": "3 \u00d7 10 = 6 \u00d7 5 = 30."
    }
   ]
  },
  {
   "n": 5,
   "title": "Chapter 5 \u00b7 Financial Arithmetic",
   "questions": [
    {
     "q": "CP = Rs 600, SP = Rs 720. The profit is\u2026",
     "o": [
      "121",
      "Rs 120",
      "119",
      "122"
     ],
     "a": 1,
     "e": "Profit = SP \u2212 CP."
    },
    {
     "q": "CP = Rs 1500, SP = Rs 1800. The profit is\u2026",
     "o": [
      "299",
      "302",
      "Rs 300",
      "301"
     ],
     "a": 2,
     "e": "Profit = SP \u2212 CP."
    },
    {
     "q": "CP = Rs 840, SP = Rs 1050. The profit is\u2026",
     "o": [
      "212",
      "209",
      "211",
      "Rs 210"
     ],
     "a": 3,
     "e": "Profit = SP \u2212 CP."
    },
    {
     "q": "CP = Rs 900, SP = Rs 720. The loss is\u2026",
     "o": [
      "182",
      "181",
      "Rs 180",
      "179"
     ],
     "a": 2,
     "e": "Loss = CP \u2212 SP."
    },
    {
     "q": "CP = Rs 1600, SP = Rs 1280. The loss is\u2026",
     "o": [
      "Rs 320",
      "319",
      "321",
      "322"
     ],
     "a": 0,
     "e": "Loss = CP \u2212 SP."
    },
    {
     "q": "CP = Rs 750, SP = Rs 600. The loss is\u2026",
     "o": [
      "151",
      "149",
      "152",
      "Rs 150"
     ],
     "a": 3,
     "e": "Loss = CP \u2212 SP."
    },
    {
     "q": "CP = Rs 800, SP = Rs 920. The profit % is\u2026",
     "o": [
      "14",
      "17",
      "15%",
      "16"
     ],
     "a": 2,
     "e": "Profit \u00f7 CP \u00d7 100."
    },
    {
     "q": "CP = Rs 1250, SP = Rs 1500. The profit % is\u2026",
     "o": [
      "21",
      "20%",
      "22",
      "19"
     ],
     "a": 1,
     "e": "Profit \u00f7 CP \u00d7 100."
    },
    {
     "q": "CP = Rs 640, SP = Rs 800. The profit % is\u2026",
     "o": [
      "25%",
      "26",
      "24",
      "27"
     ],
     "a": 0,
     "e": "Profit \u00f7 CP \u00d7 100."
    },
    {
     "q": "CP = Rs 2000 and profit is 10%. SP = ?",
     "o": [
      "2199",
      "2202",
      "Rs 2200",
      "2201"
     ],
     "a": 2,
     "e": "SP = CP \u00d7 (100 + profit%%)/100."
    },
    {
     "q": "CP = Rs 1500 and profit is 12%. SP = ?",
     "o": [
      "1682",
      "1681",
      "Rs 1680",
      "1679"
     ],
     "a": 2,
     "e": "SP = CP \u00d7 (100 + profit%%)/100."
    },
    {
     "q": "Marked price Rs 2500 with 20% discount. The sale price is\u2026",
     "o": [
      "2001",
      "2002",
      "Rs 2000",
      "1999"
     ],
     "a": 2,
     "e": "Sale price = MP \u00d7 (100 \u2212 discount)/100."
    },
    {
     "q": "Marked price Rs 1800 with 15% discount. The sale price is\u2026",
     "o": [
      "Rs 1530",
      "1532",
      "1529",
      "1531"
     ],
     "a": 0,
     "e": "Sale price = MP \u00d7 (100 \u2212 discount)/100."
    },
    {
     "q": "Marked price Rs 4000 with 25% discount. The sale price is\u2026",
     "o": [
      "3001",
      "Rs 3000",
      "2999",
      "3002"
     ],
     "a": 1,
     "e": "Sale price = MP \u00d7 (100 \u2212 discount)/100."
    },
    {
     "q": "Simple interest on Rs 6000 at 5% for 3 years is\u2026",
     "o": [
      "901",
      "899",
      "902",
      "Rs 900"
     ],
     "a": 3,
     "e": "I = PRT/100."
    },
    {
     "q": "Simple interest on Rs 9000 at 6% for 2 years is\u2026",
     "o": [
      "1081",
      "Rs 1080",
      "1082",
      "1079"
     ],
     "a": 1,
     "e": "I = PRT/100."
    },
    {
     "q": "Simple interest on Rs 12000 at 8% for 3 years is\u2026",
     "o": [
      "2881",
      "2882",
      "Rs 2880",
      "2879"
     ],
     "a": 2,
     "e": "I = PRT/100."
    },
    {
     "q": "Simple interest on Rs 5000 at 10% for 4 years is\u2026",
     "o": [
      "2002",
      "2001",
      "1999",
      "Rs 2000"
     ],
     "a": 3,
     "e": "I = PRT/100."
    },
    {
     "q": "Rs 4000 at 5% simple interest for 2 years grows to\u2026",
     "o": [
      "4399",
      "4402",
      "4401",
      "Rs 4400"
     ],
     "a": 3,
     "e": "Amount = principal + interest."
    },
    {
     "q": "Rs 10000 at 6% simple interest for 3 years grows to\u2026",
     "o": [
      "11801",
      "Rs 11800",
      "11799",
      "11802"
     ],
     "a": 1,
     "e": "Amount = principal + interest."
    },
    {
     "q": "An article sold at Rs 1150 gives 15% profit. Its CP is\u2026",
     "o": [
      "Rs 1000",
      "1002",
      "1001",
      "999"
     ],
     "a": 0,
     "e": "CP = 1150 \u00d7 100/115."
    },
    {
     "q": "Discount is calculated on the\u2026",
     "o": [
      "profit",
      "marked price",
      "cost price",
      "selling price"
     ],
     "a": 1,
     "e": "Discount is a reduction of the marked (list) price."
    }
   ]
  },
  {
   "n": 6,
   "title": "Chapter 6 \u00b7 Algebraic Expressions",
   "questions": [
    {
     "q": "Simplify: (6x + 4y) + (-3x + 5y).",
     "o": [
      "3x \u2212 y",
      "10x + 2y",
      "9x + 9y",
      "3x + 9y"
     ],
     "a": 3,
     "e": "Collect the x terms and the y terms."
    },
    {
     "q": "Simplify: (8x \u2212 2y) + (-5x \u2212 6y).",
     "o": [
      "3x \u2212 8y",
      "13x \u2212 8y",
      "3x + 4y",
      "6x \u2212 11y"
     ],
     "a": 0,
     "e": "Collect the x terms and the y terms."
    },
    {
     "q": "Simplify: (3x + 7y) + (4x \u2212 7y).",
     "o": [
      "10x \u2212 3y",
      "-x",
      "7x + 14y",
      "7x"
     ],
     "a": 3,
     "e": "Collect the x terms and the y terms."
    },
    {
     "q": "Simplify: (-4x + 5y) + (9x + 2y).",
     "o": [
      "-13x + 7y",
      "x + 11y",
      "5x + 3y",
      "5x + 7y"
     ],
     "a": 3,
     "e": "Collect the x terms and the y terms."
    },
    {
     "q": "(3x\u00b2 + 2x + 5) + (x\u00b2 \u2212 4x + 3) = ?",
     "o": [
      "3x\u00b2 + 2x + 5",
      "2x\u00b2 + 6x + 2",
      "4x\u00b2 \u2212 2x + 8",
      "x\u00b2 \u2212 4x + 3"
     ],
     "a": 2,
     "e": "Add coefficients of like powers."
    },
    {
     "q": "(5x\u00b2 \u2212 3x \u2212 2) + (2x\u00b2 + 6x + 7) = ?",
     "o": [
      "2x\u00b2 + 6x + 7",
      "7x\u00b2 + 3x + 5",
      "3x\u00b2 \u2212 9x \u2212 9",
      "5x\u00b2 \u2212 3x \u2212 2"
     ],
     "a": 1,
     "e": "Add coefficients of like powers."
    },
    {
     "q": "Expand 3(4x \u2212 5).",
     "o": [
      "7x \u2212 2",
      "4x \u2212 15",
      "4x \u2212 5",
      "12x \u2212 15"
     ],
     "a": 3,
     "e": "Multiply every term by 3."
    },
    {
     "q": "Expand 5(2x + 7).",
     "o": [
      "2x + 35",
      "10x + 35",
      "2x + 7",
      "7x + 12"
     ],
     "a": 1,
     "e": "Multiply every term by 5."
    },
    {
     "q": "Expand -2(3x \u2212 4).",
     "o": [
      "x \u2212 6",
      "-6x + 8",
      "3x \u2212 4",
      "3x + 8"
     ],
     "a": 1,
     "e": "Multiply every term by -2."
    },
    {
     "q": "Expand (x + 3)(x + 5).",
     "o": [
      "x\u00b2 + 8x \u2212 15",
      "x\u00b2 + 15",
      "x\u00b2 + 15x + 8",
      "x\u00b2 + 8x + 15"
     ],
     "a": 3,
     "e": "Multiply out and collect like terms."
    },
    {
     "q": "Expand (x + 2)(x \u2212 7).",
     "o": [
      "x\u00b2 \u2212 14x \u2212 5",
      "x\u00b2 \u2212 5x + 14",
      "x\u00b2 \u2212 5x \u2212 14",
      "x\u00b2 \u2212 14"
     ],
     "a": 2,
     "e": "Multiply out and collect like terms."
    },
    {
     "q": "Expand (x + 5)(x + 5).",
     "o": [
      "x\u00b2 + 10x \u2212 25",
      "x\u00b2 + 25x + 10",
      "x\u00b2 + 25",
      "x\u00b2 + 10x + 25"
     ],
     "a": 3,
     "e": "Multiply out and collect like terms."
    },
    {
     "q": "The value of 2x\u00b2 + 3x \u2212 4 when x = 3 is\u2026",
     "o": [
      "25",
      "22",
      "24",
      "23"
     ],
     "a": 3,
     "e": "Substitute x = 3."
    },
    {
     "q": "The value of x\u00b2 \u2212 5x + 6 when x = 2 is\u2026",
     "o": [
      "-1",
      "2",
      "0",
      "1"
     ],
     "a": 2,
     "e": "Substitute x = 2."
    },
    {
     "q": "The value of 4x \u2212 7 when x = 5 is\u2026",
     "o": [
      "15",
      "14",
      "12",
      "13"
     ],
     "a": 3,
     "e": "Substitute x = 5."
    },
    {
     "q": "3x\u00b2 \u00d7 4x\u00b3 = ?",
     "o": [
      "12x\u2076",
      "12x\u2075",
      "7x\u2075",
      "12x\u00b2"
     ],
     "a": 1,
     "e": "Multiply coefficients; add powers."
    },
    {
     "q": "5x\u00b9 \u00d7 2x\u2074 = ?",
     "o": [
      "10x\u2074",
      "7x\u2075",
      "10x\u00b9",
      "10x\u2075"
     ],
     "a": 3,
     "e": "Multiply coefficients; add powers."
    },
    {
     "q": "The coefficient of x\u00b2 in 7x\u00b2 \u2212 3x + 5 is\u2026",
     "o": [
      "\u22123",
      "5",
      "2",
      "7"
     ],
     "a": 3,
     "e": "The number multiplying x\u00b2."
    },
    {
     "q": "How many terms are in 4x\u00b2 + 3x \u2212 8?",
     "o": [
      "5",
      "3",
      "2",
      "4"
     ],
     "a": 1,
     "e": "Terms are separated by + and \u2212 signs."
    },
    {
     "q": "Which pair are like terms?",
     "o": [
      "5x and 5x\u00b2",
      "5 and 5x",
      "5x and \u22123x",
      "5x and 5y"
     ],
     "a": 2,
     "e": "Like terms have the same variable and power."
    },
    {
     "q": "Simplify: (7x + 3y) \u2212 (2x + 5y).",
     "o": [
      "5x + 2y",
      "5x \u2212 2y",
      "9x + 8y",
      "9x \u2212 2y"
     ],
     "a": 1,
     "e": "Subtracting changes the sign of every term in the second bracket."
    },
    {
     "q": "The degree of the expression 4x\u00b3 \u2212 2x + 7 is\u2026",
     "o": [
      "4",
      "3",
      "2",
      "5"
     ],
     "a": 1,
     "e": "The degree is the highest power of x."
    }
   ]
  },
  {
   "n": 7,
   "title": "Chapter 7 \u00b7 Linear Equations",
   "questions": [
    {
     "q": "Solve 3x + 5 = 26.",
     "o": [
      "x = 6",
      "x = 8",
      "x = 7",
      "x = 9"
     ],
     "a": 2,
     "e": "Take the number term across, then divide by 3."
    },
    {
     "q": "Solve 5x \u2212 4 = 26.",
     "o": [
      "x = 5",
      "x = 6",
      "x = 8",
      "x = 7"
     ],
     "a": 1,
     "e": "Take the number term across, then divide by 5."
    },
    {
     "q": "Solve 4x + 9 = 41.",
     "o": [
      "x = 9",
      "x = 10",
      "x = 7",
      "x = 8"
     ],
     "a": 3,
     "e": "Take the number term across, then divide by 4."
    },
    {
     "q": "Solve 7x \u2212 3 = 32.",
     "o": [
      "x = 5",
      "x = 6",
      "x = 4",
      "x = 7"
     ],
     "a": 0,
     "e": "Take the number term across, then divide by 7."
    },
    {
     "q": "Solve 6x + 2 = 56.",
     "o": [
      "x = 9",
      "x = 8",
      "x = 11",
      "x = 10"
     ],
     "a": 0,
     "e": "Take the number term across, then divide by 6."
    },
    {
     "q": "Solve 3(x + 4) = 30.",
     "o": [
      "x = 5",
      "x = 7",
      "x = 6",
      "x = 8"
     ],
     "a": 2,
     "e": "Divide both sides by 3 first."
    },
    {
     "q": "Solve 5(x \u2212 2) = 10.",
     "o": [
      "x = 4",
      "x = 6",
      "x = 3",
      "x = 5"
     ],
     "a": 0,
     "e": "Divide both sides by 5 first."
    },
    {
     "q": "Solve 2(x + 7) = 32.",
     "o": [
      "x = 10",
      "x = 8",
      "x = 11",
      "x = 9"
     ],
     "a": 3,
     "e": "Divide both sides by 2 first."
    },
    {
     "q": "Solve 5x + 3 = 2x + 27.",
     "o": [
      "x = 10",
      "x = 7",
      "x = 8",
      "x = 9"
     ],
     "a": 2,
     "e": "Collect x terms on one side."
    },
    {
     "q": "Solve 7x \u2212 2 = 3x + 22.",
     "o": [
      "x = 8",
      "x = 5",
      "x = 7",
      "x = 6"
     ],
     "a": 3,
     "e": "Collect x terms on one side."
    },
    {
     "q": "Solve 4x + 6 = x + 33.",
     "o": [
      "x = 11",
      "x = 10",
      "x = 8",
      "x = 9"
     ],
     "a": 3,
     "e": "Collect x terms on one side."
    },
    {
     "q": "Solve x/4 = 5.",
     "o": [
      "x = 21",
      "x = 19",
      "x = 20",
      "x = 22"
     ],
     "a": 2,
     "e": "Multiply both sides by 4."
    },
    {
     "q": "Solve x/3 = 5.",
     "o": [
      "x = 15",
      "x = 16",
      "x = 14",
      "x = 17"
     ],
     "a": 0,
     "e": "Multiply both sides by 3."
    },
    {
     "q": "Solve x/5 = 7.",
     "o": [
      "x = 37",
      "x = 35",
      "x = 36",
      "x = 34"
     ],
     "a": 1,
     "e": "Multiply both sides by 5."
    },
    {
     "q": "Two numbers add to 47; one is 9 more than the other. The larger number is\u2026",
     "o": [
      "29",
      "27",
      "30",
      "28"
     ],
     "a": 3,
     "e": "Larger = (47 + 9)/2."
    },
    {
     "q": "Two numbers add to 63; one is 15 more than the other. The larger number is\u2026",
     "o": [
      "41",
      "39",
      "40",
      "38"
     ],
     "a": 1,
     "e": "Larger = (63 + 15)/2."
    },
    {
     "q": "The sum of three consecutive integers is 48. The smallest is\u2026",
     "o": [
      "17",
      "14",
      "16",
      "15"
     ],
     "a": 3,
     "e": "n + (n+1) + (n+2) = 48 gives 3n = 45."
    },
    {
     "q": "If 2x + 6 = 20, then 2x = ?",
     "o": [
      "13",
      "15",
      "14",
      "16"
     ],
     "a": 2,
     "e": "Subtract 6 from both sides."
    },
    {
     "q": "Which value of x satisfies 5x \u2212 3 = 2x + 12?",
     "o": [
      "x = 6",
      "x = 4",
      "x = 3",
      "x = 5"
     ],
     "a": 3,
     "e": "3x = 15, so x = 5."
    },
    {
     "q": "A number multiplied by 6 and increased by 5 gives 47. The number is\u2026",
     "o": [
      "7",
      "8",
      "6",
      "9"
     ],
     "a": 0,
     "e": "6x + 5 = 47, so 6x = 42."
    },
    {
     "q": "Solve 3(x \u2212 2) = 2x + 4.",
     "o": [
      "x = 10",
      "x = 9",
      "x = 11",
      "x = 12"
     ],
     "a": 0,
     "e": "Expand: 3x \u2212 6 = 2x + 4, so x = 10."
    },
    {
     "q": "The perimeter of a square is 36 cm. Each side is\u2026",
     "o": [
      "11",
      "9 cm",
      "10",
      "8"
     ],
     "a": 1,
     "e": "4 \u00d7 side = 36."
    }
   ]
  },
  {
   "n": 8,
   "title": "Chapter 8 \u00b7 Fundamentals of Geometry",
   "questions": [
    {
     "q": "The supplement of 47\u00b0 is\u2026",
     "o": [
      "135",
      "133\u00b0",
      "134",
      "132"
     ],
     "a": 1,
     "e": "Supplementary angles add to 180\u00b0."
    },
    {
     "q": "The supplement of 63\u00b0 is\u2026",
     "o": [
      "118",
      "117\u00b0",
      "116",
      "119"
     ],
     "a": 1,
     "e": "Supplementary angles add to 180\u00b0."
    },
    {
     "q": "The supplement of 118\u00b0 is\u2026",
     "o": [
      "64",
      "62\u00b0",
      "61",
      "63"
     ],
     "a": 1,
     "e": "Supplementary angles add to 180\u00b0."
    },
    {
     "q": "The complement of 38\u00b0 is\u2026",
     "o": [
      "51",
      "54",
      "52\u00b0",
      "53"
     ],
     "a": 2,
     "e": "Complementary angles add to 90\u00b0."
    },
    {
     "q": "The complement of 52\u00b0 is\u2026",
     "o": [
      "40",
      "37",
      "38\u00b0",
      "39"
     ],
     "a": 2,
     "e": "Complementary angles add to 90\u00b0."
    },
    {
     "q": "The complement of 71\u00b0 is\u2026",
     "o": [
      "19\u00b0",
      "18",
      "21",
      "20"
     ],
     "a": 0,
     "e": "Complementary angles add to 90\u00b0."
    },
    {
     "q": "Angles on a straight line are 64\u00b0, 37\u00b0 and x\u00b0. x = ?",
     "o": [
      "79\u00b0",
      "78",
      "80",
      "81"
     ],
     "a": 0,
     "e": "Angles on a straight line add to 180\u00b0."
    },
    {
     "q": "Angles on a straight line are 112\u00b0, 45\u00b0 and x\u00b0. x = ?",
     "o": [
      "25",
      "22",
      "24",
      "23\u00b0"
     ],
     "a": 3,
     "e": "Angles on a straight line add to 180\u00b0."
    },
    {
     "q": "Angles around a point are 90\u00b0, 120\u00b0, 80\u00b0 and x\u00b0. x = ?",
     "o": [
      "72",
      "70\u00b0",
      "71",
      "69"
     ],
     "a": 1,
     "e": "Angles around a point add to 360\u00b0."
    },
    {
     "q": "Angles around a point are 100\u00b0, 95\u00b0, 105\u00b0 and x\u00b0. x = ?",
     "o": [
      "60\u00b0",
      "62",
      "61",
      "59"
     ],
     "a": 0,
     "e": "Angles around a point add to 360\u00b0."
    },
    {
     "q": "A transversal cuts parallel lines; a corresponding angle is 62\u00b0. The alternate interior angle is\u2026",
     "o": [
      "63",
      "62\u00b0",
      "64",
      "61"
     ],
     "a": 1,
     "e": "Alternate interior angles are equal."
    },
    {
     "q": "With the same diagram (corresponding angle 62\u00b0), the co-interior angle is\u2026",
     "o": [
      "120",
      "119",
      "117",
      "118\u00b0"
     ],
     "a": 3,
     "e": "Co-interior angles add to 180\u00b0."
    },
    {
     "q": "A transversal cuts parallel lines; a corresponding angle is 115\u00b0. The alternate interior angle is\u2026",
     "o": [
      "115\u00b0",
      "117",
      "114",
      "116"
     ],
     "a": 0,
     "e": "Alternate interior angles are equal."
    },
    {
     "q": "With the same diagram (corresponding angle 115\u00b0), the co-interior angle is\u2026",
     "o": [
      "67",
      "64",
      "66",
      "65\u00b0"
     ],
     "a": 3,
     "e": "Co-interior angles add to 180\u00b0."
    },
    {
     "q": "A transversal cuts parallel lines; a corresponding angle is 74\u00b0. The alternate interior angle is\u2026",
     "o": [
      "74\u00b0",
      "75",
      "73",
      "76"
     ],
     "a": 0,
     "e": "Alternate interior angles are equal."
    },
    {
     "q": "With the same diagram (corresponding angle 74\u00b0), the co-interior angle is\u2026",
     "o": [
      "105",
      "108",
      "106\u00b0",
      "107"
     ],
     "a": 2,
     "e": "Co-interior angles add to 180\u00b0."
    },
    {
     "q": "Two angles of a triangle are 55\u00b0 and 68\u00b0. The third is\u2026",
     "o": [
      "59",
      "56",
      "58",
      "57\u00b0"
     ],
     "a": 3,
     "e": "Triangle angles add to 180\u00b0."
    },
    {
     "q": "Two angles of a triangle are 72\u00b0 and 49\u00b0. The third is\u2026",
     "o": [
      "59\u00b0",
      "61",
      "60",
      "58"
     ],
     "a": 0,
     "e": "Triangle angles add to 180\u00b0."
    },
    {
     "q": "Two angles of a triangle are 90\u00b0 and 35\u00b0. The third is\u2026",
     "o": [
      "55\u00b0",
      "56",
      "54",
      "57"
     ],
     "a": 0,
     "e": "Triangle angles add to 180\u00b0."
    },
    {
     "q": "The two opposite interior angles are 48\u00b0 and 57\u00b0. The exterior angle is\u2026",
     "o": [
      "107",
      "105\u00b0",
      "104",
      "106"
     ],
     "a": 1,
     "e": "Exterior angle = sum of opposite interiors."
    },
    {
     "q": "The two opposite interior angles are 63\u00b0 and 72\u00b0. The exterior angle is\u2026",
     "o": [
      "135\u00b0",
      "134",
      "136",
      "137"
     ],
     "a": 0,
     "e": "Exterior angle = sum of opposite interiors."
    },
    {
     "q": "An isosceles triangle has vertex angle 40\u00b0. Each base angle is\u2026",
     "o": [
      "72",
      "70\u00b0",
      "69",
      "71"
     ],
     "a": 1,
     "e": "(180 \u2212 40)/2."
    },
    {
     "q": "An isosceles triangle has vertex angle 84\u00b0. Each base angle is\u2026",
     "o": [
      "47",
      "50",
      "49",
      "48\u00b0"
     ],
     "a": 3,
     "e": "(180 \u2212 84)/2."
    },
    {
     "q": "Two lines cross and one angle is 57\u00b0. The vertically opposite angle is\u2026",
     "o": [
      "58",
      "57\u00b0",
      "59",
      "56"
     ],
     "a": 1,
     "e": "Vertically opposite angles are equal."
    }
   ]
  },
  {
   "n": 9,
   "title": "Chapter 9 \u00b7 Practical Geometry",
   "questions": [
    {
     "q": "The perpendicular bisector of a 8 cm segment divides it into two parts of\u2026",
     "o": [
      "5",
      "4 cm",
      "6",
      "3"
     ],
     "a": 1,
     "e": "A bisector cuts the segment into two equal parts."
    },
    {
     "q": "The perpendicular bisector of a 10 cm segment divides it into two parts of\u2026",
     "o": [
      "7",
      "5 cm",
      "4",
      "6"
     ],
     "a": 1,
     "e": "A bisector cuts the segment into two equal parts."
    },
    {
     "q": "The perpendicular bisector of a 12 cm segment divides it into two parts of\u2026",
     "o": [
      "6 cm",
      "7",
      "8",
      "5"
     ],
     "a": 0,
     "e": "A bisector cuts the segment into two equal parts."
    },
    {
     "q": "Bisecting an angle of 70\u00b0 gives two angles of\u2026",
     "o": [
      "36",
      "37",
      "34",
      "35\u00b0"
     ],
     "a": 3,
     "e": "The bisector halves the angle."
    },
    {
     "q": "Bisecting an angle of 96\u00b0 gives two angles of\u2026",
     "o": [
      "49",
      "47",
      "50",
      "48\u00b0"
     ],
     "a": 3,
     "e": "The bisector halves the angle."
    },
    {
     "q": "Bisecting an angle of 120\u00b0 gives two angles of\u2026",
     "o": [
      "59",
      "62",
      "61",
      "60\u00b0"
     ],
     "a": 3,
     "e": "The bisector halves the angle."
    },
    {
     "q": "Which construction divides a line segment into two equal parts?",
     "o": [
      "Perpendicular bisector",
      "Parallel line",
      "Copying an angle",
      "Angle bisector"
     ],
     "a": 0,
     "e": "The perpendicular bisector passes through the midpoint at 90\u00b0."
    },
    {
     "q": "To construct a triangle with three given sides, we use the criterion\u2026",
     "o": [
      "RHS",
      "SSS",
      "ASA",
      "SAS"
     ],
     "a": 1,
     "e": "Three sides are given."
    },
    {
     "q": "A triangle is constructed from two sides and the included angle. This is\u2026",
     "o": [
      "ASA",
      "SAS",
      "SSS",
      "RHS"
     ],
     "a": 1,
     "e": "Side\u2013Angle\u2013Side."
    },
    {
     "q": "A triangle is constructed from a base and the two base angles. This is\u2026",
     "o": [
      "SAS",
      "RHS",
      "SSS",
      "ASA"
     ],
     "a": 3,
     "e": "Angle\u2013Side\u2013Angle."
    },
    {
     "q": "RHS construction is used for which triangles?",
     "o": [
      "Right-angled triangles",
      "Scalene triangles",
      "Equilateral triangles",
      "Obtuse triangles"
     ],
     "a": 0,
     "e": "RHS = Right angle, Hypotenuse, Side."
    },
    {
     "q": "Which instrument is used to draw arcs in constructions?",
     "o": [
      "Protractor",
      "Divider only for measuring",
      "Set square",
      "Compasses"
     ],
     "a": 3,
     "e": "Arcs and circles are drawn with compasses."
    },
    {
     "q": "A triangle constructed with sides 5 cm, 6 cm, 7 cm has perimeter\u2026",
     "o": [
      "19",
      "17",
      "18 cm",
      "20"
     ],
     "a": 2,
     "e": "Add the three sides."
    },
    {
     "q": "A triangle constructed with sides 6 cm, 8 cm, 9 cm has perimeter\u2026",
     "o": [
      "24",
      "23 cm",
      "25",
      "22"
     ],
     "a": 1,
     "e": "Add the three sides."
    },
    {
     "q": "A triangle has base angles 55\u00b0 and 65\u00b0. Its vertex angle is\u2026",
     "o": [
      "61",
      "60\u00b0",
      "59",
      "62"
     ],
     "a": 1,
     "e": "Angles of a triangle add to 180\u00b0."
    },
    {
     "q": "A triangle has base angles 50\u00b0 and 70\u00b0. Its vertex angle is\u2026",
     "o": [
      "60\u00b0",
      "62",
      "61",
      "59"
     ],
     "a": 0,
     "e": "Angles of a triangle add to 180\u00b0."
    },
    {
     "q": "An angle of 90\u00b0 bisected gives\u2026",
     "o": [
      "46",
      "44",
      "45\u00b0",
      "47"
     ],
     "a": 2,
     "e": "90 \u00f7 2 = 45."
    },
    {
     "q": "The first step in copying an angle is to\u2026",
     "o": [
      "measure it with a protractor",
      "draw a parallel line",
      "bisect the angle",
      "draw an arc from the vertex cutting both arms"
     ],
     "a": 3,
     "e": "The same arc is then drawn at the new vertex."
    },
    {
     "q": "A constructed angle of 60\u00b0 can be bisected to give\u2026",
     "o": [
      "29",
      "30\u00b0",
      "32",
      "31"
     ],
     "a": 1,
     "e": "60 \u00f7 2 = 30."
    },
    {
     "q": "In the perpendicular bisector construction, the two arcs must have\u2026",
     "o": [
      "the same radius, more than half the segment",
      "radius less than half the segment",
      "different radii",
      "radius equal to the segment"
     ],
     "a": 0,
     "e": "Equal radii greater than half of AB make the arcs meet."
    },
    {
     "q": "To construct a line parallel to a given line through a point, we first copy a\u2026",
     "o": [
      "corresponding angle",
      "triangle",
      "right angle",
      "segment"
     ],
     "a": 0,
     "e": "Equal corresponding angles give parallel lines."
    },
    {
     "q": "An equilateral triangle is constructed with side 6 cm. Its perimeter is\u2026",
     "o": [
      "17",
      "18 cm",
      "19",
      "20"
     ],
     "a": 1,
     "e": "3 \u00d7 6 = 18."
    }
   ]
  },
  {
   "n": 10,
   "title": "Chapter 10 \u00b7 Measurement",
   "questions": [
    {
     "q": "Circumference of a circle with radius 7 cm (\u03c0 = 22/7) is\u2026",
     "o": [
      "43",
      "45",
      "44 cm",
      "46"
     ],
     "a": 2,
     "e": "C = 2\u03c0r."
    },
    {
     "q": "Circumference of a circle with radius 14 cm (\u03c0 = 22/7) is\u2026",
     "o": [
      "89",
      "88 cm",
      "87",
      "90"
     ],
     "a": 1,
     "e": "C = 2\u03c0r."
    },
    {
     "q": "Circumference of a circle with radius 21 cm (\u03c0 = 22/7) is\u2026",
     "o": [
      "133",
      "131",
      "132 cm",
      "134"
     ],
     "a": 2,
     "e": "C = 2\u03c0r."
    },
    {
     "q": "Area of a circle with radius 7 cm (\u03c0 = 22/7) is\u2026",
     "o": [
      "22",
      "154 cm\u00b2",
      "308",
      "176"
     ],
     "a": 1,
     "e": "Area = \u03c0r\u00b2."
    },
    {
     "q": "Area of a circle with radius 14 cm (\u03c0 = 22/7) is\u2026",
     "o": [
      "638",
      "1232",
      "44",
      "616 cm\u00b2"
     ],
     "a": 3,
     "e": "Area = \u03c0r\u00b2."
    },
    {
     "q": "Area of a circle with radius 3 1/2 cm (\u03c0 = 22/7) is\u2026",
     "o": [
      "77",
      "38 1/2 cm\u00b2",
      "60 1/2",
      "11"
     ],
     "a": 1,
     "e": "Area = \u03c0r\u00b2."
    },
    {
     "q": "A circle has circumference 88 cm. Its diameter is\u2026",
     "o": [
      "27",
      "30",
      "29",
      "28 cm"
     ],
     "a": 3,
     "e": "d = C \u00f7 \u03c0."
    },
    {
     "q": "A circle has circumference 132 cm. Its diameter is\u2026",
     "o": [
      "41",
      "43",
      "42 cm",
      "44"
     ],
     "a": 2,
     "e": "d = C \u00f7 \u03c0."
    },
    {
     "q": "Area of a parallelogram with base 12 cm and height 9 cm is\u2026",
     "o": [
      "108 cm\u00b2",
      "107",
      "109",
      "110"
     ],
     "a": 0,
     "e": "Area = base \u00d7 height."
    },
    {
     "q": "Area of a parallelogram with base 15 cm and height 8 cm is\u2026",
     "o": [
      "120 cm\u00b2",
      "121",
      "119",
      "122"
     ],
     "a": 0,
     "e": "Area = base \u00d7 height."
    },
    {
     "q": "Area of a triangle with base 14 cm and height 9 cm is\u2026",
     "o": [
      "63 cm\u00b2",
      "65",
      "64",
      "62"
     ],
     "a": 0,
     "e": "Area = \u00bd \u00d7 base \u00d7 height."
    },
    {
     "q": "Area of a triangle with base 18 cm and height 12 cm is\u2026",
     "o": [
      "108 cm\u00b2",
      "110",
      "109",
      "107"
     ],
     "a": 0,
     "e": "Area = \u00bd \u00d7 base \u00d7 height."
    },
    {
     "q": "Area of a trapezium with parallel sides 8 cm and 12 cm, height 5 cm, is\u2026",
     "o": [
      "50 cm\u00b2",
      "52",
      "51",
      "49"
     ],
     "a": 0,
     "e": "Area = \u00bd(a + b)h."
    },
    {
     "q": "Area of a trapezium with parallel sides 10 cm and 16 cm, height 7 cm, is\u2026",
     "o": [
      "91 cm\u00b2",
      "90",
      "92",
      "93"
     ],
     "a": 0,
     "e": "Area = \u00bd(a + b)h."
    },
    {
     "q": "Volume of a cube of side 5 cm is\u2026",
     "o": [
      "124",
      "125 cm\u00b3",
      "126",
      "127"
     ],
     "a": 1,
     "e": "Volume = side\u00b3."
    },
    {
     "q": "Volume of a cube of side 7 cm is\u2026",
     "o": [
      "342",
      "344",
      "345",
      "343 cm\u00b3"
     ],
     "a": 3,
     "e": "Volume = side\u00b3."
    },
    {
     "q": "Volume of a cuboid 8 \u00d7 5 \u00d7 6 cm is\u2026",
     "o": [
      "242",
      "240 cm\u00b3",
      "239",
      "241"
     ],
     "a": 1,
     "e": "Volume = l \u00d7 b \u00d7 h."
    },
    {
     "q": "Volume of a cuboid 12 \u00d7 7 \u00d7 4 cm is\u2026",
     "o": [
      "335",
      "337",
      "336 cm\u00b3",
      "338"
     ],
     "a": 2,
     "e": "Volume = l \u00d7 b \u00d7 h."
    },
    {
     "q": "Total surface area of a cube of side 6 cm is\u2026",
     "o": [
      "215",
      "216 cm\u00b2",
      "218",
      "217"
     ],
     "a": 1,
     "e": "6 \u00d7 side\u00b2."
    },
    {
     "q": "Total surface area of a cube of side 8 cm is\u2026",
     "o": [
      "383",
      "386",
      "384 cm\u00b2",
      "385"
     ],
     "a": 2,
     "e": "6 \u00d7 side\u00b2."
    },
    {
     "q": "A tank of volume 20 000 cm\u00b3 holds how many litres?",
     "o": [
      "19",
      "21",
      "20 litres",
      "22"
     ],
     "a": 2,
     "e": "1000 cm\u00b3 = 1 litre."
    },
    {
     "q": "How many 3 cm cubes fit in a 12 cm cube?",
     "o": [
      "63",
      "65",
      "66",
      "64"
     ],
     "a": 3,
     "e": "4 along each edge; 4\u00b3 = 64."
    }
   ]
  },
  {
   "n": 11,
   "title": "Chapter 11 \u00b7 Data Handling",
   "questions": [
    {
     "q": "The mean of 6, 8, 10, 12, 14 is\u2026",
     "o": [
      "14",
      "11",
      "9",
      "10"
     ],
     "a": 3,
     "e": "Mean = total \u00f7 count."
    },
    {
     "q": "The median of 6, 8, 10, 12, 14 is\u2026",
     "o": [
      "6",
      "14",
      "10",
      "12"
     ],
     "a": 2,
     "e": "Order the data and take the middle."
    },
    {
     "q": "The mean of 5, 9, 7, 9, 11, 9, 13 is\u2026",
     "o": [
      "9",
      "8",
      "13",
      "10"
     ],
     "a": 0,
     "e": "Mean = total \u00f7 count."
    },
    {
     "q": "The median of 5, 9, 7, 9, 11, 9, 13 is\u2026",
     "o": [
      "11",
      "9",
      "13",
      "5"
     ],
     "a": 1,
     "e": "Order the data and take the middle."
    },
    {
     "q": "The mean of 12, 15, 11, 15, 19, 15, 8, 15 is\u2026",
     "o": [
      "12 3/4",
      "19",
      "13 3/4",
      "14 3/4"
     ],
     "a": 2,
     "e": "Mean = total \u00f7 count."
    },
    {
     "q": "The median of 12, 15, 11, 15, 19, 15, 8, 15 is\u2026",
     "o": [
      "13 3/4",
      "15",
      "19",
      "8"
     ],
     "a": 1,
     "e": "Order the data and take the middle."
    },
    {
     "q": "The mean of 3, 7, 7, 10, 4 is\u2026",
     "o": [
      "5 1/5",
      "10",
      "7 1/5",
      "6 1/5"
     ],
     "a": 3,
     "e": "Mean = total \u00f7 count."
    },
    {
     "q": "The median of 3, 7, 7, 10, 4 is\u2026",
     "o": [
      "6 1/5",
      "3",
      "10",
      "7"
     ],
     "a": 3,
     "e": "Order the data and take the middle."
    },
    {
     "q": "The mode of 6, 8, 10, 12, 14 is\u2026",
     "o": [
      "6",
      "5",
      "8",
      "7"
     ],
     "a": 0,
     "e": "The most frequent value."
    },
    {
     "q": "The range of 6, 8, 10, 12, 14 is\u2026",
     "o": [
      "8",
      "10",
      "7",
      "9"
     ],
     "a": 0,
     "e": "Largest \u2212 smallest."
    },
    {
     "q": "The mode of 5, 9, 7, 9, 11, 9, 13 is\u2026",
     "o": [
      "11",
      "10",
      "8",
      "9"
     ],
     "a": 3,
     "e": "The most frequent value."
    },
    {
     "q": "The range of 5, 9, 7, 9, 11, 9, 13 is\u2026",
     "o": [
      "7",
      "10",
      "9",
      "8"
     ],
     "a": 3,
     "e": "Largest \u2212 smallest."
    },
    {
     "q": "The mode of 12, 15, 11, 15, 19, 15, 8, 15 is\u2026",
     "o": [
      "14",
      "16",
      "17",
      "15"
     ],
     "a": 3,
     "e": "The most frequent value."
    },
    {
     "q": "The range of 12, 15, 11, 15, 19, 15, 8, 15 is\u2026",
     "o": [
      "11",
      "13",
      "10",
      "12"
     ],
     "a": 0,
     "e": "Largest \u2212 smallest."
    },
    {
     "q": "A bag has 5 red, 3 blue, 2 green marbles. P(red) = ?",
     "o": [
      "2/1",
      "3/10",
      "1/2",
      "1/5"
     ],
     "a": 2,
     "e": "Favourable \u00f7 total."
    },
    {
     "q": "A bag has 4 red, 6 blue, 5 green marbles. P(red) = ?",
     "o": [
      "15/4",
      "1/3",
      "2/5",
      "4/15"
     ],
     "a": 3,
     "e": "Favourable \u00f7 total."
    },
    {
     "q": "A fair dice is thrown. P(getting an even number) = ?",
     "o": [
      "2/3",
      "1/6",
      "1/2",
      "1/3"
     ],
     "a": 2,
     "e": "3 favourable outcomes out of 6."
    },
    {
     "q": "A fair dice is thrown. P(getting a number greater than 4) = ?",
     "o": [
      "1/6",
      "1/2",
      "1/3",
      "5/6"
     ],
     "a": 2,
     "e": "5 and 6: 2 out of 6."
    },
    {
     "q": "A bar graph shows Dana scored 18 goals and Chen 9. Dana scored how many more?",
     "o": [
      "9",
      "10",
      "11",
      "8"
     ],
     "a": 0,
     "e": "18 \u2212 9 = 9."
    },
    {
     "q": "The mean of the first five whole numbers 0, 1, 2, 3, 4 is\u2026",
     "o": [
      "3",
      "4",
      "2",
      "1"
     ],
     "a": 2,
     "e": "10 \u00f7 5 = 2."
    },
    {
     "q": "A spinner has 8 equal sectors, 3 of them red. P(red) = ?",
     "o": [
      "5/8",
      "3/8",
      "8/3",
      "3/5"
     ],
     "a": 1,
     "e": "3 favourable out of 8."
    },
    {
     "q": "In a bar graph, the height of a bar shows\u2026",
     "o": [
      "the value (frequency) of the category",
      "the total of all categories",
      "the range",
      "the mean"
     ],
     "a": 0,
     "e": "Read the value from the scale against the top of the bar."
    }
   ]
  }
 ]
};
