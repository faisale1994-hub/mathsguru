/* ============================================================
   New Countdown Book 8 — Chapter-wise MCQ Game Bank
   MathsGuru ORIGINAL questions, written fresh in New Countdown
   style (no book text copied). Every answer computed at build
   time and independently re-verified by verify_nc8.py.
   ============================================================ */
window.COUNTDOWN_BANKS = window.COUNTDOWN_BANKS || {};
window.COUNTDOWN_BANKS['nc8'] = {
 "book": "nc8",
 "title": "New Countdown Book 8",
 "chapters": [
  {
   "n": 1,
   "title": "Chapter 1 · Operations on Sets",
   "mcqs": [
    {
     "q": "If A = {3, 6, 8, 15, 17} and B = {2, 6, 8, 20, 25}, then A ∪ B is:",
     "o": [
      "{3, 4, 6, 8, 15, 17, 20, 25}",
      "{1, 2, 3, 6, 8, 15, 17, 20, 25}",
      "{2, 3, 6, 8, 15, 17, 20, 25}",
      "{2, 3, 6, 8, 15, 17, 20}"
     ],
     "a": 2,
     "e": "The union lists every element that is in A or in B (or both), each once."
    },
    {
     "q": "If A = {3, 6, 8, 15, 17} and B = {2, 6, 8, 20, 25}, then A ∩ B is:",
     "o": [
      "{6, 8}",
      "{6}",
      "{1, 6, 8}",
      "{2, 8}"
     ],
     "a": 0,
     "e": "Only 6 and 8 belong to both A and B."
    },
    {
     "q": "If A = {6, 7, 16, 19, 25} and B = {4, 7, 14, 19, 22}, then A − B is:",
     "o": [
      "{1, 6, 16, 25}",
      "{6, 16}",
      "{2, 16, 25}",
      "{6, 16, 25}"
     ],
     "a": 3,
     "e": "Keep the elements of A that do not appear in B."
    },
    {
     "q": "If A = {6, 7, 16, 19, 25} and B = {4, 7, 14, 19, 22}, the elements that belong to exactly one of the two sets form:",
     "o": [
      "{1, 4, 6, 14, 16, 22, 25}",
      "{4, 6, 14, 16, 22, 25}",
      "{2, 6, 14, 16, 22, 25}",
      "{4, 6, 14, 16, 22}"
     ],
     "a": 1,
     "e": "Take everything in either set, then drop the elements the two sets share."
    },
    {
     "q": "If U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12} and A = {2, 4, 7, 8, 9}, then A′ is:",
     "o": [
      "{1, 2, 3, 5, 6, 10, 11, 12}",
      "{1, 3, 5, 6, 10, 11, 12}",
      "{1, 3, 5, 6, 10, 11}",
      "{3, 4, 5, 6, 10, 11, 12}"
     ],
     "a": 1,
     "e": "The complement A′ holds every element of the universal set that is not in A."
    },
    {
     "q": "If A = {2, 4, 15, 22, 25}, B = {2, 6, 13, 24, 25} and C = {2, 6, 15, 32, 40}, then (A ∪ B) ∩ C is:",
     "o": [
      "{2, 6}",
      "{2, 6, 15}",
      "{3, 6, 15}",
      "{1, 2, 6, 15}"
     ],
     "a": 1,
     "e": "First join A and B, then keep only the elements that are also in C."
    },
    {
     "q": "If A = {9, 10, 14, 15, 23}, B = {9, 11, 15, 22, 24} and C = {33, 38, 41}, then (A ∩ B) ∪ C is:",
     "o": [
      "{9, 15, 33, 38}",
      "{9, 15, 33, 38, 41}",
      "{1, 9, 15, 33, 38, 41}",
      "{2, 15, 33, 38, 41}"
     ],
     "a": 1,
     "e": "First find the elements common to A and B, then add all the elements of C."
    },
    {
     "q": "If U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15}, A = {1, 2, 4, 5, 7, 11} and B = {5, 7, 8, 9, 14}, then A′ ∩ B is:",
     "o": [
      "{2, 9, 14}",
      "{8, 9}",
      "{1, 8, 9, 14}",
      "{8, 9, 14}"
     ],
     "a": 3,
     "e": "A′ is everything in U outside A; intersect that with B."
    },
    {
     "q": "How many subsets does the set {a, f, k, p, r, v, y, z} have?",
     "o": [
      "256",
      "272",
      "128",
      "240"
     ],
     "a": 0,
     "e": "The set has 8 elements, so it has 2^8 = 256 subsets (including ∅ and the set itself)."
    },
    {
     "q": "A set has 7 elements. How many of its subsets are proper subsets?",
     "o": [
      "119",
      "63",
      "127",
      "128"
     ],
     "a": 2,
     "e": "There are 2^7 = 128 subsets in all; leaving out the set itself gives 127 proper subsets."
    },
    {
     "q": "The set {3, 14, 18, 5, 16, 18, 11} is written with one element repeated. How many subsets does this set have?",
     "o": [
      "64",
      "48",
      "128",
      "32"
     ],
     "a": 0,
     "e": "A repeated element counts once, so the set really has 6 elements and 2^6 = 64 subsets."
    },
    {
     "q": "In a survey, 17 students play cricket, 25 play swimming and 5 play both. How many play cricket or swimming (or both)?",
     "o": [
      "40",
      "42",
      "32",
      "37"
     ],
     "a": 3,
     "e": "n(A ∪ B) = 17 + 25 − 5 = 37; the overlap is counted twice, so it is subtracted once."
    },
    {
     "q": "20 students study Arabic, and 11 of them also study German. How many study Arabic only?",
     "o": [
      "5",
      "12",
      "9",
      "20"
     ],
     "a": 2,
     "e": "Arabic only = 20 − 11 = 9."
    },
    {
     "q": "In a class of 39, 18 students like tea, 15 like coffee and 5 like both. How many like neither tea nor coffee?",
     "o": [
      "21",
      "15",
      "11",
      "5"
     ],
     "a": 2,
     "e": "Tea or coffee = 18 + 15 − 5 = 28, so neither = 39 − 28 = 11."
    },
    {
     "q": "38 students take art or music. 26 take art and 20 take music. How many take both art and music?",
     "o": [
      "10",
      "6",
      "13",
      "8"
     ],
     "a": 3,
     "e": "Both = 26 + 20 − 38 = 8."
    },
    {
     "q": "A universal set has 45 elements. For subsets A and B, n(A) = 20, n(B) = 16 and n(A ∩ B) = 8. What is n((A ∪ B)′)?",
     "o": [
      "12",
      "21",
      "17",
      "26"
     ],
     "a": 2,
     "e": "n(A ∪ B) = 20 + 16 − 8 = 28, so n((A ∪ B)′) = 45 − 28 = 17."
    },
    {
     "q": "In a universal set of 52 students, 11 students study both science and art. How many students do NOT study both subjects together?",
     "o": [
      "41",
      "30",
      "35",
      "44"
     ],
     "a": 0,
     "e": "Not both = n((A ∩ B)′) = 52 − 11 = 41."
    },
    {
     "q": "In a school, n(Cricket) = 30, n(Football) = 26 and n(Hockey) = 22. The pairwise overlaps are n(C ∩ F) = 12, n(C ∩ H) = 10 and n(F ∩ H) = 9, and 5 students play all three games. How many students play at least one of the three games?",
     "o": [
      "52",
      "57",
      "62",
      "47"
     ],
     "a": 0,
     "e": "Add the three sets, subtract the three pairwise overlaps (each counted twice), then add back the 5 counted in all three: 30 + 26 + 22 − 12 − 10 − 9 + 5 = 52."
    },
    {
     "q": "If A = {2, 10, 12, 17, 24} and B = {10, 12, 18, 21, 29}, what is n(A ∪ B)?",
     "o": [
      "10",
      "3",
      "6",
      "8"
     ],
     "a": 3,
     "e": "A ∪ B has the 3 elements only in A, the 3 only in B and the 2 shared ones: 8 in total."
    },
    {
     "q": "If U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17} and A = {2, 4, 5, 6, 7, 8, 12, 15}, how many elements are in A′?",
     "o": [
      "12",
      "7",
      "10",
      "9"
     ],
     "a": 3,
     "e": "n(A′) = n(U) − n(A) = 17 − 8 = 9."
    },
    {
     "q": "By De Morgan's law, (A ∩ B)′ is equal to:",
     "o": [
      "A′ ∪ B′",
      "A ∩ B",
      "A′ ∩ B′",
      "(A ∪ B)′"
     ],
     "a": 0,
     "e": "The complement of an intersection is the union of the complements: (A ∩ B)′ = A′ ∪ B′."
    },
    {
     "q": "If A ⊆ B, then A ∩ B is equal to:",
     "o": [
      "A",
      "The universal set U",
      "B",
      "The empty set ∅"
     ],
     "a": 0,
     "e": "Every element of A is already in B, so the elements common to both are exactly the elements of A."
    }
   ]
  },
  {
   "n": 2,
   "title": "Chapter 2 · Real Numbers",
   "mcqs": [
    {
     "q": "What is 1/3 + 1/4?",
     "o": [
      "-5/12",
      "7/12",
      "19/12",
      "13/12"
     ],
     "a": 1,
     "e": "Rewrite both fractions with a common denominator, add the numerators, then simplify."
    },
    {
     "q": "What is 1/10 − 3/4?",
     "o": [
      "7/20",
      "-13/20",
      "-33/20",
      "-3/20"
     ],
     "a": 1,
     "e": "The second fraction is larger, so the answer is negative; subtract with a common denominator and simplify."
    },
    {
     "q": "What is (-2/7) × 2/5?",
     "o": [
      "-4/35",
      "-39/35",
      "31/35",
      "27/70"
     ],
     "a": 0,
     "e": "Multiply numerators and denominators and simplify; one negative factor makes the product negative."
    },
    {
     "q": "What is 3/2 ÷ 2/3?",
     "o": [
      "13/4",
      "5/4",
      "9/4",
      "11/4"
     ],
     "a": 2,
     "e": "Multiply by the reciprocal of the divisor, then simplify."
    },
    {
     "q": "What is 1/2 + 2/3 + 1/2?",
     "o": [
      "5/3",
      "2/3",
      "13/6",
      "8/3"
     ],
     "a": 0,
     "e": "Use 6 as the common denominator, add the numerators, then simplify."
    },
    {
     "q": "What is (5/6 − 1/3) × 3/4?",
     "o": [
      "7/8",
      "11/8",
      "-5/8",
      "3/8"
     ],
     "a": 3,
     "e": "Brackets first: 5/6 − 1/3 = 1/2, then 1/2 × 3/4 = 3/8."
    },
    {
     "q": "What is (2/3 + 1/6) ÷ 5/6?",
     "o": [
      "2",
      "0",
      "3/2",
      "1"
     ],
     "a": 3,
     "e": "Brackets first: 2/3 + 1/6 = 5/6, then 5/6 ÷ 5/6 = 1."
    },
    {
     "q": "Which is the largest: 2/3, 7/10, 3/4?",
     "o": [
      "2/3",
      "3/4",
      "7/10",
      "They are all equal"
     ],
     "a": 1,
     "e": "Write the three fractions with a common denominator and compare the numerators."
    },
    {
     "q": "Which is the smallest: 5/12, 3/8, 2/5?",
     "o": [
      "2/5",
      "5/12",
      "3/8",
      "They are all equal"
     ],
     "a": 2,
     "e": "Write the three fractions with a common denominator and compare the numerators."
    },
    {
     "q": "Which shows 5/12, 1/2, 4/9 in ascending order?",
     "o": [
      "4/9 < 5/12 < 1/2",
      "5/12 < 1/2 < 4/9",
      "1/2 < 4/9 < 5/12",
      "5/12 < 4/9 < 1/2"
     ],
     "a": 3,
     "e": "Convert to a common denominator (or decimals) and arrange from smallest to largest."
    },
    {
     "q": "What is (2/5)²?",
     "o": [
      "33/50",
      "29/25",
      "-21/25",
      "4/25"
     ],
     "a": 3,
     "e": "Square the numerator and the denominator: 2²/5² = 4/25."
    },
    {
     "q": "What is (-3/5)³?",
     "o": [
      "-27/125",
      "71/250",
      "-152/125",
      "98/125"
     ],
     "a": 0,
     "e": "Cube the numerator and the denominator; the cube of a negative number stays negative."
    },
    {
     "q": "The decimal expansion of 5/8 is:",
     "o": [
      "Neither terminating nor recurring",
      "Terminating and recurring",
      "Recurring",
      "Terminating"
     ],
     "a": 3,
     "e": "In lowest terms the denominator has only 2s and 5s as prime factors, so the decimal terminates."
    },
    {
     "q": "The decimal expansion of 7/15 is:",
     "o": [
      "Terminating",
      "Recurring",
      "Neither terminating nor recurring",
      "Terminating and recurring"
     ],
     "a": 1,
     "e": "In lowest terms the denominator has a prime factor other than 2 or 5, so the decimal recurs."
    },
    {
     "q": "0.222… (the digit 2 repeating forever) is equal to:",
     "o": [
      "13/18",
      "-7/9",
      "11/9",
      "2/9"
     ],
     "a": 3,
     "e": "A single repeating digit d gives d/9, so 0.222… = 2/9."
    },
    {
     "q": "The absolute value |-5/3| is:",
     "o": [
      "13/6",
      "2/3",
      "5/3",
      "8/3"
     ],
     "a": 2,
     "e": "Absolute value is the distance from 0, so the minus sign is dropped."
    },
    {
     "q": "On a number line, -12/5 lies:",
     "o": [
      "Between -4 and -3",
      "Exactly at -3",
      "Between -3 and -2",
      "Between -2 and -1"
     ],
     "a": 2,
     "e": "-12/5 is greater than -3 and less than -2, so it lies between them."
    },
    {
     "q": "A rational number halfway between 3/4 and 1 is:",
     "o": [
      "15/8",
      "7/8",
      "-1/8",
      "11/8"
     ],
     "a": 1,
     "e": "Add the two numbers and halve the result; the midpoint lies exactly halfway between them."
    },
    {
     "q": "50/80 in its lowest terms is:",
     "o": [
      "5/8",
      "-3/8",
      "13/8",
      "9/8"
     ],
     "a": 0,
     "e": "Divide numerator and denominator by their HCF, 10: 50/80 = 5/8."
    },
    {
     "q": "If 2/3 = ?/12, the missing numerator is:",
     "o": [
      "10",
      "8",
      "16",
      "6"
     ],
     "a": 1,
     "e": "The denominator was multiplied by 4, so the numerator is 2 × 4 = 8."
    },
    {
     "q": "Which of these is an irrational number?",
     "o": [
      "0.777… (recurring)",
      "3.1416",
      "22/7",
      "√11"
     ],
     "a": 3,
     "e": "√11 cannot be written as a fraction of integers; the others are rational (3.1416 terminates, 22/7 is a fraction, and a recurring decimal is rational)."
    },
    {
     "q": "How many rational numbers lie between 1/5 and 2/5?",
     "o": [
      "Infinitely many",
      "None",
      "Nine",
      "One"
     ],
     "a": 0,
     "e": "Between any two rational numbers there are always infinitely many more, for example 1/4, 3/10, 7/25, … between 1/5 and 2/5."
    }
   ]
  },
  {
   "n": 3,
   "title": "Chapter 3 · Squares and Square Roots, Cubes and Cube Roots",
   "mcqs": [
    {
     "q": "What is 44²?",
     "o": [
      "1836",
      "1936",
      "1892",
      "1980"
     ],
     "a": 1,
     "e": "44² = 44 × 44 = 1936."
    },
    {
     "q": "What is (3/2)²?",
     "o": [
      "11/4",
      "9/4",
      "5/4",
      "13/4"
     ],
     "a": 1,
     "e": "Square the numerator and the denominator: 6²/4² = 9/4."
    },
    {
     "q": "What is (0.6)²?",
     "o": [
      "0.036",
      "0.36",
      "1.2",
      "3.6"
     ],
     "a": 1,
     "e": "0.6 × 0.6 = 0.36; count the total decimal places."
    },
    {
     "q": "What is 9³?",
     "o": [
      "648",
      "810",
      "702",
      "729"
     ],
     "a": 3,
     "e": "9³ = 9 × 9 × 9 = 729."
    },
    {
     "q": "What is (-4)³?",
     "o": [
      "0",
      "-64",
      "-80",
      "-32"
     ],
     "a": 1,
     "e": "(-4)³ = (-4) × (-4) × (-4) = -64; the cube of a negative number is negative."
    },
    {
     "q": "What is (1/2)³?",
     "o": [
      "1/8",
      "-7/8",
      "9/8",
      "5/8"
     ],
     "a": 0,
     "e": "Cube the numerator and the denominator: 3³/6³ = 1/8."
    },
    {
     "q": "What is √784?",
     "o": [
      "26",
      "33",
      "28",
      "30"
     ],
     "a": 2,
     "e": "28 × 28 = 784, so √784 = 28."
    },
    {
     "q": "What is √(1/16)?",
     "o": [
      "3/4",
      "-3/4",
      "5/4",
      "1/4"
     ],
     "a": 3,
     "e": "Take the square root of the numerator and of the denominator: 3/12, then simplify."
    },
    {
     "q": "What is √2.25?",
     "o": [
      "3",
      "15",
      "1.5",
      "0.15"
     ],
     "a": 2,
     "e": "1.5 × 1.5 = 2.25, so √2.25 = 1.5."
    },
    {
     "q": "A cubical box has volume 729 cm³. What is the length of one edge?",
     "o": [
      "8",
      "9",
      "11",
      "13"
     ],
     "a": 1,
     "e": "Edge = ∛729 = 9 cm, since 9³ = 729."
    },
    {
     "q": "What is ∛(1)?",
     "o": [
      "1",
      "2",
      "0",
      "3/2"
     ],
     "a": 0,
     "e": "Take the cube root of the numerator and of the denominator: 5/5, then simplify."
    },
    {
     "q": "What is ∛(-216)?",
     "o": [
      "0",
      "-9",
      "-6",
      "-4"
     ],
     "a": 2,
     "e": "(-6)³ = -216, so ∛(-216) = -6; cube roots of negative numbers are negative."
    },
    {
     "q": "√421 lies between which two consecutive whole numbers?",
     "o": [
      "20 and 21",
      "22 and 23",
      "21 and 22",
      "19 and 20"
     ],
     "a": 0,
     "e": "20² = 400 and 21² = 441, and 421 lies between them."
    },
    {
     "q": "∛154 lies between which two consecutive whole numbers?",
     "o": [
      "4 and 5",
      "7 and 8",
      "6 and 7",
      "5 and 6"
     ],
     "a": 3,
     "e": "5³ = 125 and 6³ = 216, and 154 lies between them."
    },
    {
     "q": "By what smallest number should 98 be multiplied to make it a perfect square?",
     "o": [
      "3",
      "1",
      "5",
      "2"
     ],
     "a": 3,
     "e": "In the prime factorisation of a perfect square every exponent is even; multiplying 98 by 2 makes every exponent even."
    },
    {
     "q": "By what smallest number should 24 be multiplied to make it a perfect cube?",
     "o": [
      "9",
      "8",
      "14",
      "11"
     ],
     "a": 0,
     "e": "In the prime factorisation of a perfect cube every exponent is a multiple of 3; multiplying 24 by 9 brings every exponent up to a multiple of 3."
    },
    {
     "q": "What is 5² + 8²?",
     "o": [
      "169",
      "89",
      "9",
      "85"
     ],
     "a": 1,
     "e": "5² = 25 and 8² = 64, so the sum is 25 + 64 = 89."
    },
    {
     "q": "What is 14² − 7²?",
     "o": [
      "441",
      "143",
      "49",
      "147"
     ],
     "a": 3,
     "e": "14² = 196 and 7² = 49, so the difference is 196 − 49 = 147 (also (14 − 7)(14 + 7))."
    },
    {
     "q": "What is √(8 × 8)?",
     "o": [
      "10",
      "6",
      "8",
      "4"
     ],
     "a": 2,
     "e": "8 × 8 = 64 = 8², so the square root is 8."
    },
    {
     "q": "What is the smallest perfect square greater than 361?",
     "o": [
      "441",
      "361",
      "219",
      "400"
     ],
     "a": 3,
     "e": "361 = 19², so the next perfect square is 20² = 400."
    },
    {
     "q": "A square plot of land has area 961 m². What is the length of one side?",
     "o": [
      "37",
      "28",
      "33",
      "31"
     ],
     "a": 3,
     "e": "Side = √961 = 31 m, since 31 × 31 = 961."
    },
    {
     "q": "Which of these is a perfect cube?",
     "o": [
      "250",
      "400",
      "600",
      "216"
     ],
     "a": 3,
     "e": "216 is the cube of a whole number; the others lie between consecutive cubes."
    }
   ]
  },
  {
   "n": 4,
   "title": "Chapter 4 · Proportions",
   "mcqs": [
    {
     "q": "y is directly proportional to x. When x = 6, y = 42. What is y when x = 11?",
     "o": [
      "72",
      "87",
      "82",
      "77"
     ],
     "a": 3,
     "e": "y ÷ x = 42 ÷ 6 = 7, so when x = 11, y = 77."
    },
    {
     "q": "y is directly proportional to x. When x = 3, y = 15. What is y when x = 7?",
     "o": [
      "45",
      "35",
      "30",
      "40"
     ],
     "a": 1,
     "e": "y ÷ x = 15 ÷ 3 = 5, so when x = 7, y = 35."
    },
    {
     "q": "A job takes 20 workers 6 days. The number of workers and the time taken are inversely proportional. How many days would 15 workers take?",
     "o": [
      "6",
      "10",
      "8",
      "12"
     ],
     "a": 2,
     "e": "x × y = 20 × 6 = 120, so the time is 120 ÷ 15 = 8 days."
    },
    {
     "q": "A job takes 8 workers 15 days. The number of workers and the time taken are inversely proportional. How many days would 10 workers take?",
     "o": [
      "10",
      "16",
      "14",
      "12"
     ],
     "a": 3,
     "e": "x × y = 8 × 15 = 120, so the time is 120 ÷ 10 = 12 days."
    },
    {
     "q": "y = kx. When x = 4, y = 20. What is the value of k?",
     "o": [
      "6",
      "5",
      "8",
      "4"
     ],
     "a": 1,
     "e": "k = y ÷ x = 20 ÷ 4 = 5."
    },
    {
     "q": "y = kx. When x = 9, y = 36. What is the value of k?",
     "o": [
      "5",
      "3",
      "7",
      "4"
     ],
     "a": 3,
     "e": "k = y ÷ x = 36 ÷ 9 = 4."
    },
    {
     "q": "y = k/x. When x = 4, y = 30. What is the value of k?",
     "o": [
      "120",
      "126",
      "114",
      "132"
     ],
     "a": 0,
     "e": "k = x × y = 4 × 30 = 120."
    },
    {
     "q": "y = k/x. When x = 3, y = 24. What is the value of k?",
     "o": [
      "84",
      "66",
      "72",
      "78"
     ],
     "a": 2,
     "e": "k = x × y = 3 × 24 = 72."
    },
    {
     "q": "4 school bags cost Rs 360. What is the cost of 7 school bags at the same rate?",
     "o": [
      "Rs 630",
      "Rs 710",
      "Rs 590",
      "Rs 670"
     ],
     "a": 0,
     "e": "One bag costs Rs 90, so 7 bags cost Rs 630."
    },
    {
     "q": "6 school bags cost Rs 480. What is the cost of 11 school bags at the same rate?",
     "o": [
      "Rs 880",
      "Rs 840",
      "Rs 920",
      "Rs 960"
     ],
     "a": 0,
     "e": "One bag costs Rs 80, so 11 bags cost Rs 880."
    },
    {
     "q": "5 machines produce 350 parts in a day. At the same rate, how many parts do 8 machines produce?",
     "o": [
      "525",
      "595",
      "630",
      "560"
     ],
     "a": 3,
     "e": "One machine produces 70 parts, so 8 machines produce 560 parts."
    },
    {
     "q": "18 workers can build a wall in 12 days. How many days would 24 workers take to build the same wall?",
     "o": [
      "14",
      "9",
      "11",
      "7"
     ],
     "a": 1,
     "e": "Total work = 18 × 12 = 216 worker-days, so 24 workers take 216 ÷ 24 = 9 days."
    },
    {
     "q": "8 workers, working 6 hours a day, finish a task in 12 days. How many days would 6 workers, working 8 hours a day, take?",
     "o": [
      "20",
      "16",
      "8",
      "12"
     ],
     "a": 3,
     "e": "Total work = 8 × 6 × 12 = 576 worker-hours. 6 workers at 8 hours a day give 48 worker-hours a day, so the task takes 12 days."
    },
    {
     "q": "A hostel has food for 150 students for 24 days. If the number of students rises to 180, for how many days will the same food last?",
     "o": [
      "23",
      "26",
      "20",
      "17"
     ],
     "a": 2,
     "e": "Total food = 150 × 24 = 3600 student-days, so for 180 students it lasts 3600 ÷ 180 = 20 days."
    },
    {
     "q": "In a table of values, y is directly proportional to x. When x = 2, y = 6. What is the missing value of y when x = 7?",
     "o": [
      "18",
      "24",
      "21",
      "27"
     ],
     "a": 2,
     "e": "Each y value is 3 times the x value, so when x = 7, y = 21."
    },
    {
     "q": "In a table of values, y is inversely proportional to x. When x = 2, y = 30. What is the missing value of y when x = 5?",
     "o": [
      "12",
      "14",
      "17",
      "10"
     ],
     "a": 0,
     "e": "x × y = 2 × 30 = 60 for every row, so when x = 5, y = 60 ÷ 5 = 12."
    },
    {
     "q": "y = 6x. What is the value of y when x = 9?",
     "o": [
      "60",
      "66",
      "48",
      "54"
     ],
     "a": 3,
     "e": "y = 6 × 9 = 54."
    },
    {
     "q": "y = 4x. What is the value of y when x = 15?",
     "o": [
      "66",
      "54",
      "60",
      "72"
     ],
     "a": 2,
     "e": "y = 4 × 15 = 60."
    },
    {
     "q": "y = 72/x. What is the value of y when x = 8?",
     "o": [
      "7",
      "13",
      "11",
      "9"
     ],
     "a": 3,
     "e": "y = 72 ÷ 8 = 9."
    },
    {
     "q": "y = 84/x. What is the value of y when x = 7?",
     "o": [
      "10",
      "12",
      "16",
      "14"
     ],
     "a": 1,
     "e": "y = 84 ÷ 7 = 12."
    },
    {
     "q": "A recipe for 5 people uses 400 g of flour. How much flour is needed for 8 people?",
     "o": [
      "740 g",
      "690 g",
      "590 g",
      "640 g"
     ],
     "a": 3,
     "e": "Flour per person = 400 ÷ 5 = 80 g, so 8 people need 640 g."
    },
    {
     "q": "The speed of a car and the time it takes for a fixed journey are in which kind of proportion?",
     "o": [
      "No proportion",
      "Direct proportion",
      "Compound proportion only",
      "Inverse proportion"
     ],
     "a": 3,
     "e": "For a fixed distance, a greater speed means a shorter time, so speed and time are inversely proportional."
    }
   ]
  },
  {
   "n": 5,
   "title": "Revision 1 · Numbers",
   "mcqs": [
    {
     "q": "If A = {2, 5, 7, 8} and B = {5, 8, 10, 13}, how many elements are in A ∪ B?",
     "o": [
      "7",
      "8",
      "4",
      "6"
     ],
     "a": 3,
     "e": "A ∪ B = {2, 5, 7, 8, 10, 13}, which has 6 elements."
    },
    {
     "q": "If A = {4, 6, 8, 10} and B = {6, 10, 14}, how many elements are in A ∩ B?",
     "o": [
      "5",
      "3",
      "1",
      "2"
     ],
     "a": 3,
     "e": "The common elements are 6 and 10, so A ∩ B has 2 elements."
    },
    {
     "q": "The universal set is {1, 2, 3, 4, 5, 6, 7, 8, 9, 10} and A = {2, 4, 6, 8, 10}. How many elements are in the complement of A?",
     "o": [
      "5",
      "9",
      "3",
      "7"
     ],
     "a": 0,
     "e": "The elements not in A are 1, 3, 5, 7 and 9 — 5 elements."
    },
    {
     "q": "If A = {1, 4, 6, 9, 11} and B = {4, 9, 14}, how many elements are in A but not in B?",
     "o": [
      "3",
      "5",
      "2",
      "4"
     ],
     "a": 0,
     "e": "Removing 4 and 9 from A leaves 1, 6 and 11 — 3 elements."
    },
    {
     "q": "A set has 6 elements. How many subsets does it have?",
     "o": [
      "36",
      "32",
      "64",
      "12"
     ],
     "a": 2,
     "e": "A set with n elements has 2^n subsets, so 2^6 = 64."
    },
    {
     "q": "What is |−17|?",
     "o": [
      "17",
      "0",
      "22",
      "-17"
     ],
     "a": 0,
     "e": "The absolute value of a negative number is its positive value."
    },
    {
     "q": "Work out -6 − 11.",
     "o": [
      "-7",
      "-19",
      "-15",
      "-17"
     ],
     "a": 3,
     "e": "-6 − 11 = -17; subtracting a positive number moves further down the number line."
    },
    {
     "q": "Work out 7/10 + 1/5.",
     "o": [
      "1",
      "17/20",
      "9/10",
      "19/20"
     ],
     "a": 2,
     "e": "Using a common denominator gives 9/10."
    },
    {
     "q": "Work out 9.6 + 7.35.",
     "o": [
      "16.95",
      "17.95",
      "17.45",
      "15.95"
     ],
     "a": 0,
     "e": "Line up the decimal points: 9.60 + 7.35 = 16.95."
    },
    {
     "q": "Which of these numbers is irrational?",
     "o": [
      "−3",
      "22/7 as a fraction",
      "0.75",
      "√7"
     ],
     "a": 3,
     "e": "√7 cannot be written as a fraction of two integers, so it is irrational."
    },
    {
     "q": "What is 21²?",
     "o": [
      "420",
      "441",
      "461",
      "462"
     ],
     "a": 1,
     "e": "21² = 21 × 21 = 441."
    },
    {
     "q": "What is 9³?",
     "o": [
      "699",
      "729",
      "738",
      "759"
     ],
     "a": 1,
     "e": "9³ = 9 × 9 × 9 = 729."
    },
    {
     "q": "What is √529?",
     "o": [
      "21",
      "23",
      "25",
      "28"
     ],
     "a": 1,
     "e": "23 × 23 = 529, so √529 = 23."
    },
    {
     "q": "What is ∛512?",
     "o": [
      "7",
      "11",
      "8",
      "9"
     ],
     "a": 2,
     "e": "8 × 8 × 8 = 512, so ∛512 = 8."
    },
    {
     "q": "What is (5/6)²?",
     "o": [
      "143/180",
      "25/36",
      "67/90",
      "29/45"
     ],
     "a": 1,
     "e": "(5/6)² = 5²/6² = 25/36."
    },
    {
     "q": "What is √(9/121)?",
     "o": [
      "19/110",
      "26/55",
      "3/11",
      "41/110"
     ],
     "a": 2,
     "e": "√9 = 3 and √121 = 11, so √(9/121) = 3/11."
    },
    {
     "q": "Write the ratio 35:45 in its simplest form.",
     "o": [
      "8:9",
      "9:7",
      "7:10",
      "7:9"
     ],
     "a": 3,
     "e": "Divide both parts by their HCF, 5, to get 7:9."
    },
    {
     "q": "Find the missing value: 5:8 = 25:__.",
     "o": [
      "40",
      "48",
      "44",
      "36"
     ],
     "a": 0,
     "e": "5 was multiplied by 5 to give 25, so 8 × 5 = 40."
    },
    {
     "q": "90 sweets are shared in the ratio 2:3. How many sweets are in the smaller share?",
     "o": [
      "30",
      "48",
      "42",
      "36"
     ],
     "a": 3,
     "e": "Total parts = 5; one part = 18 sweets, so the smaller share is 36."
    },
    {
     "q": "y is directly proportional to x. When x = 4, y = 18. What is y when x = 10?",
     "o": [
      "40",
      "54",
      "50",
      "45"
     ],
     "a": 3,
     "e": "y ÷ x = 18 ÷ 4 = 4 1/2, so when x = 10, y = 45."
    },
    {
     "q": "x and y are inversely proportional. When x = 7, y = 20. What is y when x = 14?",
     "o": [
      "14",
      "8",
      "10",
      "12"
     ],
     "a": 2,
     "e": "x × y = 7 × 20 = 140, so y = 140 ÷ 14 = 10."
    },
    {
     "q": "10 kg of sugar costs Rs 750. What is the cost of 1 kg?",
     "o": [
      "Rs 75",
      "Rs 65",
      "Rs 95",
      "Rs 85"
     ],
     "a": 0,
     "e": "750 ÷ 10 = 75, so 1 kg costs Rs 75."
    }
   ]
  },
  {
   "n": 6,
   "title": "Chapter 5 · Financial Arithmetic",
   "mcqs": [
    {
     "q": "A shopkeeper buys a radio for Rs 950 and sells it for Rs 1140. What is the profit?",
     "o": [
      "Rs 250",
      "Rs 190",
      "Rs 160",
      "Rs 220"
     ],
     "a": 1,
     "e": "Profit = selling price − cost price = 1140 − 950 = Rs 190."
    },
    {
     "q": "A trader buys a chair for Rs 2100 and sells it for Rs 1680. What is the loss?",
     "o": [
      "Rs 380",
      "Rs 500",
      "Rs 420",
      "Rs 460"
     ],
     "a": 2,
     "e": "Loss = cost price − selling price = 2100 − 1680 = Rs 420."
    },
    {
     "q": "An article bought for Rs 640 is sold for Rs 800. What is the profit percent?",
     "o": [
      "30%",
      "35%",
      "25%",
      "20%"
     ],
     "a": 2,
     "e": "Profit = Rs 160; 160/640 × 100 = 25%."
    },
    {
     "q": "An article bought for Rs 460 is sold for Rs 368. What is the loss percent?",
     "o": [
      "15%",
      "30%",
      "25%",
      "20%"
     ],
     "a": 3,
     "e": "Loss = Rs 92; 92/460 × 100 = 20%."
    },
    {
     "q": "An article costs Rs 940. It is sold at a profit of 10%. What is the selling price?",
     "o": [
      "Rs 1034",
      "Rs 1074",
      "Rs 994",
      "Rs 1114"
     ],
     "a": 0,
     "e": "Profit = 10% of 940 = Rs 94, so the selling price is 940 + 94 = Rs 1034."
    },
    {
     "q": "An article costs Rs 2400. It is sold at a loss of 15%. What is the selling price?",
     "o": [
      "Rs 2090",
      "Rs 1990",
      "Rs 2040",
      "Rs 2140"
     ],
     "a": 2,
     "e": "Loss = 15% of 2400 = Rs 360, so the selling price is 2400 − 360 = Rs 2040."
    },
    {
     "q": "An article is sold for Rs 1150 at a profit of 15%. What was its cost price?",
     "o": [
      "Rs 1000",
      "Rs 1045",
      "Rs 955",
      "Rs 1090"
     ],
     "a": 0,
     "e": "The selling price is 115% of the cost price, so the cost price is 1150 × 100/115 = Rs 1000."
    },
    {
     "q": "The marked price of a bicycle is Rs 1750 and a discount of 10% is given. How much is the discount?",
     "o": [
      "Rs 275",
      "Rs 225",
      "Rs 175",
      "Rs 125"
     ],
     "a": 2,
     "e": "Discount = 10% of 1750 = Rs 175."
    },
    {
     "q": "The marked price of an article is Rs 1450. After a discount of 10%, what does the customer pay?",
     "o": [
      "Rs 1405",
      "Rs 1205",
      "Rs 1505",
      "Rs 1305"
     ],
     "a": 3,
     "e": "The customer pays 90% of Rs 1450 = Rs 1305."
    },
    {
     "q": "The marked price of an article is Rs 5200. After a discount of 25%, what does the customer pay?",
     "o": [
      "Rs 4100",
      "Rs 3800",
      "Rs 3900",
      "Rs 4000"
     ],
     "a": 2,
     "e": "The customer pays 75% of Rs 5200 = Rs 3900."
    },
    {
     "q": "A washing machine costs Rs 4800 before tax. Sales tax of 10% is added. How much is the tax?",
     "o": [
      "Rs 520",
      "Rs 440",
      "Rs 580",
      "Rs 480"
     ],
     "a": 3,
     "e": "Tax = 10% of 4800 = Rs 480."
    },
    {
     "q": "An item is priced at Rs 8400 before tax. With sales tax of 5% added, what is the total price?",
     "o": [
      "Rs 8670",
      "Rs 8820",
      "Rs 9120",
      "Rs 8970"
     ],
     "a": 1,
     "e": "Total = 105% of Rs 8400 = Rs 8820."
    },
    {
     "q": "A man has savings of Rs 120000 for a full year. How much zakat does he pay at the rate of 2.5%?",
     "o": [
      "Rs 3500",
      "Rs 2750",
      "Rs 3250",
      "Rs 3000"
     ],
     "a": 3,
     "e": "Zakat = 2.5% of 120000 = 120000 ÷ 40 = Rs 3000."
    },
    {
     "q": "A man has savings of Rs 200000 for a full year. How much zakat does he pay at the rate of 2.5%?",
     "o": [
      "Rs 4750",
      "Rs 5250",
      "Rs 5000",
      "Rs 5500"
     ],
     "a": 2,
     "e": "Zakat = 2.5% of 200000 = 200000 ÷ 40 = Rs 5000."
    },
    {
     "q": "Find the simple interest on Rs 15000 at 6% per year for 2 years.",
     "o": [
      "Rs 1800",
      "Rs 1700",
      "Rs 1900",
      "Rs 2100"
     ],
     "a": 0,
     "e": "Interest = P × R × T ÷ 100 = 15000 × 6 × 2 ÷ 100 = Rs 1800."
    },
    {
     "q": "Find the simple interest on Rs 9500 at 4% per year for 2 years.",
     "o": [
      "Rs 660",
      "Rs 1060",
      "Rs 860",
      "Rs 760"
     ],
     "a": 3,
     "e": "Interest = P × R × T ÷ 100 = 9500 × 4 × 2 ÷ 100 = Rs 760."
    },
    {
     "q": "Rs 6500 is invested at 4% simple interest per year for 3 years. What is the total amount at the end?",
     "o": [
      "Rs 7480",
      "Rs 7680",
      "Rs 7280",
      "Rs 7080"
     ],
     "a": 2,
     "e": "Interest = Rs 780, so the amount is 6500 + 780 = Rs 7280."
    },
    {
     "q": "A shopkeeper buys a phone for Rs 2500 and marks it up by 20% to set the selling price. What is the selling price?",
     "o": [
      "Rs 2940",
      "Rs 3120",
      "Rs 3000",
      "Rs 3060"
     ],
     "a": 2,
     "e": "Markup = 20% of 2500 = Rs 500, so the selling price is 2500 + 500 = Rs 3000."
    },
    {
     "q": "The exchange rate is Rs 280 to 1 US dollar. How many rupees are 50 US dollars worth?",
     "o": [
      "Rs 14560",
      "Rs 14000",
      "Rs 13720",
      "Rs 14280"
     ],
     "a": 1,
     "e": "50 × 280 = Rs 14000."
    },
    {
     "q": "The exchange rate is Rs 280 to 1 US dollar. How many US dollars are Rs 56000 worth?",
     "o": [
      "USD 190",
      "USD 225",
      "USD 210",
      "USD 200"
     ],
     "a": 3,
     "e": "56000 ÷ 280 = USD 200."
    },
    {
     "q": "An agent earns 4% commission on sales of Rs 75000. How much commission does he earn?",
     "o": [
      "Rs 3200",
      "Rs 3500",
      "Rs 3000",
      "Rs 2800"
     ],
     "a": 2,
     "e": "Commission = 4% of 75000 = Rs 3000."
    },
    {
     "q": "Zakat is paid at which rate on eligible savings held for one year?",
     "o": [
      "17%",
      "2.5%",
      "10%",
      "5%"
     ],
     "a": 1,
     "e": "Zakat on savings is 2.5% (one-fortieth) of the amount held for a full year."
    }
   ]
  },
  {
   "n": 7,
   "title": "Chapter 6 · Algebra: Laws of Indices/Exponents",
   "mcqs": [
    {
     "q": "Simplify: b^5 x b^4",
     "o": [
      "b^10",
      "b^9",
      "b^20",
      "b^8"
     ],
     "a": 1,
     "e": "When multiplying powers of the same base, add the indices: 5 + 4 = 9."
    },
    {
     "q": "Simplify: n^7 x n^2",
     "o": [
      "n^8",
      "n^9",
      "n^14",
      "n^11"
     ],
     "a": 1,
     "e": "Add the indices: 7 + 2 = 9. Do not multiply them."
    },
    {
     "q": "Simplify: b^7 / b^4",
     "o": [
      "b^4",
      "b^3",
      "b^11",
      "b^28"
     ],
     "a": 1,
     "e": "When dividing powers of the same base, subtract the indices: 7 - 4 = 3."
    },
    {
     "q": "Simplify: 8y^6 / (2y^2)",
     "o": [
      "4y^8",
      "8y^4",
      "4y^4",
      "5y^4"
     ],
     "a": 2,
     "e": "Divide the coefficients: 8 / 2 = 4. Subtract the indices: 6 - 2 = 4."
    },
    {
     "q": "Simplify: (b^2)^2",
     "o": [
      "b^7",
      "b^4",
      "b^5",
      "b^2"
     ],
     "a": 1,
     "e": "When raising a power to a power, multiply the indices: 2 x 2 = 4."
    },
    {
     "q": "Simplify: (4x^2)^2",
     "o": [
      "16x^3",
      "8x^4",
      "16x^4",
      "16x^2"
     ],
     "a": 2,
     "e": "Raise every factor to the power 2: 4^2 = 16 and (x^2)^2 = x^4."
    },
    {
     "q": "Find the value of (3a^2)^0",
     "o": [
      "-1",
      "0",
      "1",
      "3a^2"
     ],
     "a": 2,
     "e": "Any non-zero number or expression raised to the power 0 is equal to 1."
    },
    {
     "q": "Write 3^(-3) as a fraction",
     "o": [
      "1/81",
      "1/27",
      "1/9",
      "-27"
     ],
     "a": 1,
     "e": "A negative index means take the reciprocal: 3^(-3) = 1/3^3 = 1/27."
    },
    {
     "q": "Write a^(-2) with a positive index",
     "o": [
      "-a^2",
      "1/a^2",
      "1/a^1",
      "a^-2"
     ],
     "a": 1,
     "e": "a^(-2) = 1/a^2: a negative index flips the power into a fraction."
    },
    {
     "q": "Find the value of (3/4)^(-1)",
     "o": [
      "1",
      "5/3",
      "4/3",
      "3/4"
     ],
     "a": 2,
     "e": "The power -1 flips the fraction over: (3/4)^(-1) = 4/3."
    },
    {
     "q": "Find the value of 81^(1/2)",
     "o": [
      "9",
      "11",
      "8",
      "40"
     ],
     "a": 0,
     "e": "The index 1/2 means square root: 81^(1/2) = square root of 81 = 9."
    },
    {
     "q": "Find the value of 16^(3/4)",
     "o": [
      "8",
      "9",
      "10",
      "5"
     ],
     "a": 0,
     "e": "16^(3/4): first take the root, 16^(1/4) = 2, then raise to the power 3: 2^3 = 8."
    },
    {
     "q": "Write x^(1/3) in root form",
     "o": [
      "fourth root of x",
      "fifth root of x",
      "square root of x",
      "cube root of x"
     ],
     "a": 3,
     "e": "The index 1/3 means the cube root: x^(1/3) is the cube root of x."
    },
    {
     "q": "Write y^(3/2) in root form",
     "o": [
      "square root of y^3",
      "(cube root of y)^2",
      "(square root of y)^3",
      "(square root of y)^2"
     ],
     "a": 2,
     "e": "The denominator 2 gives the root and the numerator 3 gives the power: y^(3/2) = (square root of y)^3."
    },
    {
     "q": "Find the value of 2^2 x 2^2",
     "o": [
      "17",
      "14",
      "16",
      "20"
     ],
     "a": 2,
     "e": "Add the indices: 2^2 x 2^2 = 2^4 = 16."
    },
    {
     "q": "Find the value of 3^4 / 3^1",
     "o": [
      "24",
      "243",
      "30",
      "27"
     ],
     "a": 3,
     "e": "Subtract the indices: 3^4 / 3^1 = 3^3 = 27."
    },
    {
     "q": "Find the value of (2^2)^2 / 2^1",
     "o": [
      "8",
      "20",
      "4",
      "16"
     ],
     "a": 0,
     "e": "(2^2)^2 = 2^4. Then divide: 2^4 / 2^1 = 2^3 = 8."
    },
    {
     "q": "Simplify: 3y^3 x 5y^1",
     "o": [
      "15y^4",
      "16y^4",
      "17y^4",
      "14y^4"
     ],
     "a": 0,
     "e": "Multiply the coefficients: 3 x 5 = 15. Add the indices: 3 + 1 = 4."
    },
    {
     "q": "Simplify: (-3a^2b) x (2ab^2)",
     "o": [
      "-4a^3b^3",
      "-6a^3b^3",
      "-7a^3b^3",
      "-5a^3b^3"
     ],
     "a": 1,
     "e": "Multiply coefficients: -3 x 2 = -6. Add indices letter by letter: a^2 x a = a^3 and b x b^2 = b^3."
    },
    {
     "q": "Write 7.35 x 10^3 as an ordinary number",
     "o": [
      "73500",
      "7350",
      "735",
      "735000"
     ],
     "a": 1,
     "e": "10^3 moves the decimal point 3 places to the right: 7.35 x 10^3 = 7350."
    },
    {
     "q": "Write 7900 in standard form",
     "o": [
      "7.9 x 10^2",
      "79 x 10^2",
      "7.9 x 10^4",
      "7.9 x 10^3"
     ],
     "a": 3,
     "e": "The first part must be between 1 and 10: 7.9. Count the places the point moves: 3, so 7900 = 7.9 x 10^3."
    },
    {
     "q": "Write 2.8 x 10^(-3) as an ordinary number",
     "o": [
      "0.0028",
      "0.028",
      "2800",
      "0.00028"
     ],
     "a": 0,
     "e": "10^(-3) moves the decimal point 3 places to the left: 2.8 x 10^(-3) = 0.0028."
    }
   ]
  },
  {
   "n": 8,
   "title": "Chapter 7 · Algebra: Polynomials",
   "mcqs": [
    {
     "q": "What is the degree of the polynomial 4x^3 + 2x - 2?",
     "o": [
      "2",
      "4",
      "3",
      "5"
     ],
     "a": 2,
     "e": "The degree is the highest power of x in the polynomial. Here it is x^3, so the degree is 3."
    },
    {
     "q": "What is the degree of the polynomial 3x^2y + 3x + 3?",
     "o": [
      "3",
      "4",
      "6",
      "2"
     ],
     "a": 0,
     "e": "For two variables, add the powers in each term: x^2y has degree 2 + 1 = 3, the highest here."
    },
    {
     "q": "In the polynomial 8x^2 - 5x + 1, the coefficient of x^2 is",
     "o": [
      "-5",
      "5",
      "1",
      "8"
     ],
     "a": 3,
     "e": "The coefficient is the number multiplying x^2, which is 8."
    },
    {
     "q": "In the polynomial 5x^2 + 4xy - 4, the coefficient of xy is",
     "o": [
      "-4",
      "3",
      "5",
      "4"
     ],
     "a": 3,
     "e": "The xy term is 4xy, so its coefficient is 4."
    },
    {
     "q": "How many terms are there in the polynomial 5x^3 - 5x^2 - 5x + 5?",
     "o": [
      "4",
      "5",
      "2",
      "3"
     ],
     "a": 0,
     "e": "Count the parts separated by + and - signs: there are four terms."
    },
    {
     "q": "The constant term of the polynomial 8x^2 + 5x - 7 is",
     "o": [
      "-7",
      "7",
      "5",
      "8"
     ],
     "a": 0,
     "e": "The constant term has no letter in it: it is -7, sign included."
    },
    {
     "q": "When 5x^4 + 2x + 4 is written in descending powers of x, the leading coefficient is",
     "o": [
      "2",
      "-5",
      "5",
      "4"
     ],
     "a": 2,
     "e": "In descending order the first term is 5x^4, so the leading coefficient is 5."
    },
    {
     "q": "If x = 3, find the value of 6x + 9.",
     "o": [
      "27",
      "21",
      "29",
      "15"
     ],
     "a": 0,
     "e": "Substitute x = 3: 6 x 3 + 9 = 18 + 9 = 27."
    },
    {
     "q": "If x = 2, find the value of 3x^2 - 4x + 6.",
     "o": [
      "8",
      "13",
      "6",
      "10"
     ],
     "a": 3,
     "e": "Substitute x = 2: 3 x 2^2 - 4 x 2 + 6 = 12 - 8 + 6 = 10."
    },
    {
     "q": "If x = -1, find the value of 3x^2 + 5.",
     "o": [
      "-8",
      "2",
      "8",
      "15"
     ],
     "a": 2,
     "e": "Substitute x = -1: 3 x (-1)^2 + 5 = 3 + 5 = 8. Note (-1)^2 = 1."
    },
    {
     "q": "If x = 3 and y = 3, find the value of 3xy + 4x.",
     "o": [
      "35",
      "41",
      "39",
      "9"
     ],
     "a": 2,
     "e": "Substitute: 3 x 3 x 3 + 4 x 3 = 27 + 12 = 39."
    },
    {
     "q": "Add the polynomials: (3x^2 + 3x - 4) + (4x^2 - 5x + 5)",
     "o": [
      "7x^2 - 2x + 1",
      "9x^2 - 2x + 1",
      "6x^2 - 2x + 1",
      "8x^2 - 2x + 1"
     ],
     "a": 0,
     "e": "Collect like terms: add the x^2 terms, the x terms and the constants separately."
    },
    {
     "q": "Subtract the polynomials: (6x^2 - x + 1) - (2x^2 + 3x - 2)",
     "o": [
      "4x^2 - 4x + 3",
      "6x^2 - 4x + 3",
      "5x^2 - 4x + 3",
      "3x^2 - 4x + 3"
     ],
     "a": 0,
     "e": "Change every sign in the second bracket, then collect like terms."
    },
    {
     "q": "Simplify: x + 8y",
     "o": [
      "x + 8y",
      "2x + 8y",
      "3x + 8y",
      "-x + 8y"
     ],
     "a": 0,
     "e": "Collect the x terms: 4x - 3x = 1x. Collect the y terms: 5y + 3y = 8y."
    },
    {
     "q": "Multiply: 3x(5x + 4)",
     "o": [
      "16x^2 + 12x",
      "14x^2 + 12x",
      "17x^2 + 12x",
      "15x^2 + 12x"
     ],
     "a": 3,
     "e": "Multiply each term in the bracket by 3x: 3x x 5x = 15x^2 and 3x x 4 = 12x."
    },
    {
     "q": "Multiply: -3x(2x^2 - x + 6)",
     "o": [
      "-6x^3 + 3x^2 - 18x",
      "-7x^3 + 3x^2 - 18x",
      "-5x^3 + 3x^2 - 18x",
      "-4x^3 + 3x^2 - 18x"
     ],
     "a": 0,
     "e": "Multiply every term by -3x, watching the signs: a negative times a negative gives a positive."
    },
    {
     "q": "Multiply: (x + 2)(x + 4)",
     "o": [
      "-x^2 + 6x + 8",
      "3x^2 + 6x + 8",
      "2x^2 + 6x + 8",
      "x^2 + 6x + 8"
     ],
     "a": 3,
     "e": "Each term multiplies each term: x^2 + 2x + 4x + 8 = x^2 + 6x + 8."
    },
    {
     "q": "Multiply: (x - 6)(x + 3)",
     "o": [
      "x^2 - 3x - 18",
      "3x^2 - 3x - 18",
      "2x^2 - 3x - 18",
      "-x^2 - 3x - 18"
     ],
     "a": 0,
     "e": "Multiply out: x^2 + 3x - 6x - 18 = x^2 - 3x - 18."
    },
    {
     "q": "Multiply: (x + 3)(x - 3)",
     "o": [
      "-x^2 - 9",
      "x^2 - 9",
      "2x^2 - 9",
      "3x^2 - 9"
     ],
     "a": 1,
     "e": "The middle terms cancel: (x + 3)(x - 3) = x^2 - 3^2 = x^2 - 9."
    },
    {
     "q": "Divide: (6x^3 + 8x^2 + 4x) / (2x)",
     "o": [
      "3x^2 + 4x + 2",
      "2x^2 + 4x + 2",
      "4x^2 + 4x + 2",
      "5x^2 + 4x + 2"
     ],
     "a": 0,
     "e": "Divide each term by 2x: coefficients divide and the index of x drops by 1 in each term."
    },
    {
     "q": "Divide: (15x^2y - 15xy) / (3xy)",
     "o": [
      "5x - 5",
      "6x - 5",
      "4x - 5",
      "7x - 5"
     ],
     "a": 0,
     "e": "Divide each term by 3xy: the xy parts cancel in the second term, leaving a constant."
    },
    {
     "q": "In the expansion of (2x + 5)^2, the coefficient of x is",
     "o": [
      "20",
      "10",
      "21",
      "25"
     ],
     "a": 0,
     "e": "(2x + 5)^2 = 4x^2 + 20x + 25: the middle term is 2 x 2x x 5 = 20x."
    }
   ]
  },
  {
   "n": 9,
   "title": "Chapter 8 · Algebra: Factorisation and Expansion",
   "mcqs": [
    {
     "q": "Factorise fully: 10x + 8",
     "o": [
      "2(5x + 8)",
      "10(x + 4)",
      "2(4x + 5)",
      "2(5x + 4)"
     ],
     "a": 3,
     "e": "The HCF of 10x and 8 is 2. Taking 2 out leaves 5x + 4 in the bracket."
    },
    {
     "q": "Factorise fully: 16x^2 + 20x",
     "o": [
      "4x(4x + 5)",
      "16x(x + 5)",
      "4(4x^2 + 5)",
      "4x(4x + 20)"
     ],
     "a": 0,
     "e": "The HCF of the two terms is 4x. Taking 4x out leaves the bracket shown."
    },
    {
     "q": "Factorise fully: 20x - 8",
     "o": [
      "4(20x - 2)",
      "4(5x - 2)",
      "8(5x - 1)",
      "4(5x + 2)"
     ],
     "a": 1,
     "e": "The HCF of 20x and 8 is 4. Taking 4 out: 4(5x - 2)."
    },
    {
     "q": "Factorise fully: 6x^3 + 4x^2",
     "o": [
      "2x(3x^2 + 2)",
      "2x^2(3x + 2)",
      "6x^2(x + 2)",
      "2x^2(3x + 4)"
     ],
     "a": 1,
     "e": "The HCF of the two terms is 2x^2: take out the HCF of the coefficients and the lowest power of x."
    },
    {
     "q": "Factorise by grouping: xy + 4x + 5y + 20",
     "o": [
      "(x + 4)(y + 4)",
      "(x + 5)(y - 4)",
      "(x + 5)(y + 4)",
      "(x - 5)(y + 4)"
     ],
     "a": 2,
     "e": "Group in pairs: x(y + 4) + 5(y + 4), giving the common bracket (y + 4)."
    },
    {
     "q": "Factorise by grouping: 4xy + 12x + y + 3",
     "o": [
      "(4x + 3)(y + 3)",
      "(4x + 1)(y + 3)",
      "(x + 1)(4y + 3)",
      "(4x + 1)(y - 3)"
     ],
     "a": 1,
     "e": "Group in pairs: 4x(y + 3) + 1(y + 3), giving the common bracket (y + 3)."
    },
    {
     "q": "Factorise fully: x^2 - 49",
     "o": [
      "(x + 7)(x - 7)",
      "(x + 7)^2",
      "(x - 7)^2",
      "(x + 49)(x - 1)"
     ],
     "a": 0,
     "e": "x^2 - 49 = x^2 - 7^2, a difference of two squares: (x + 7)(x - 7)."
    },
    {
     "q": "Factorise fully: 16x^2 - 36",
     "o": [
      "(4x + 36)(4x - 1)",
      "(4x + 6)(4x - 6)",
      "(16x + 6)(x - 6)",
      "(4x - 6)^2"
     ],
     "a": 1,
     "e": "16x^2 - 36 = (4x)^2 - 6^2, a difference of two squares: (4x + 6)(4x - 6)."
    },
    {
     "q": "Factorise fully: y^2 - 36",
     "o": [
      "(y + 6)^2",
      "(y + 36)(y - 1)",
      "(y - 6)^2",
      "(y + 6)(y - 6)"
     ],
     "a": 3,
     "e": "y^2 - 36 = y^2 - 6^2, a difference of two squares: (y + 6)(y - 6)."
    },
    {
     "q": "Factorise fully: x^2 - y^2",
     "o": [
      "(x + y)(x + y)",
      "(x + y)^2",
      "(x + y)(x - y)",
      "(x - y)^2"
     ],
     "a": 2,
     "e": "x^2 - y^2 is a difference of two squares: (x + y)(x - y)."
    },
    {
     "q": "Factorise fully: x^2 + 12x + 36",
     "o": [
      "(x + 36)^2",
      "(x + 6)^2",
      "(x - 6)^2",
      "(x + 6)(x - 6)"
     ],
     "a": 1,
     "e": "The first and last terms are squares and the middle term is 2 x x x 6: a perfect square, (x + 6)^2."
    },
    {
     "q": "Factorise fully: 4x^2 - 20x + 25",
     "o": [
      "(2x + 5)^2",
      "(2x - 25)^2",
      "(4x - 5)^2",
      "(2x - 5)^2"
     ],
     "a": 3,
     "e": "(2x)^2 - 2 x 2x x 5 + 5^2 is a perfect square: (2x - 5)^2."
    },
    {
     "q": "Factorise fully: x^2 + 8x + 12",
     "o": [
      "(x - 2)(x - 6)",
      "(x + 2)(x - 6)",
      "(x + 1)(x + 12)",
      "(x + 2)(x + 6)"
     ],
     "a": 3,
     "e": "Find two numbers that multiply to 12 and add to 8: 2 and 6."
    },
    {
     "q": "Factorise fully: x^2 - 9x + 20",
     "o": [
      "(x - 5)(x + 4)",
      "(x + 5)(x + 4)",
      "(x - 5)(x - 4)",
      "(x - 1)(x - 20)"
     ],
     "a": 2,
     "e": "Find two numbers that multiply to 20 and add to -9: -5 and -4."
    },
    {
     "q": "Factorise fully: x^2 + 5x - 14",
     "o": [
      "(x + 7)(x - 2)",
      "(x + 7)(x + 2)",
      "(x - 7)(x - 2)",
      "(x - 7)(x + 2)"
     ],
     "a": 0,
     "e": "Find two numbers that multiply to -14 and add to 5: 7 and -2."
    },
    {
     "q": "Factorise fully: 3x^2 + 9x + 6",
     "o": [
      "(3x + 3)(x + 2)",
      "(3x - 3)(x + 2)",
      "(3x + 3)(x - 2)",
      "(x + 3)(3x + 2)"
     ],
     "a": 0,
     "e": "Split the middle term and group, or trial the factors: (3x + 3)(x + 2) multiplies out to the trinomial."
    },
    {
     "q": "Expand using the identity: (x + 6)^2",
     "o": [
      "-x^2 + 12x + 36",
      "3x^2 + 12x + 36",
      "2x^2 + 12x + 36",
      "x^2 + 12x + 36"
     ],
     "a": 3,
     "e": "(x + 6)^2 = x^2 + 2 x x x 6 + 6^2 = x^2 + 12x + 36. Do not forget the middle term."
    },
    {
     "q": "Expand using the identity: (4x - 4)^2",
     "o": [
      "17x^2 - 32x + 16",
      "18x^2 - 32x + 16",
      "16x^2 - 32x + 16",
      "15x^2 - 32x + 16"
     ],
     "a": 2,
     "e": "(4x - 4)^2 = (4x)^2 - 2 x 4x x 4 + 4^2 = 16x^2 - 32x + 16."
    },
    {
     "q": "Expand using the identity: (x + 6)(x - 6)",
     "o": [
      "2x^2 - 36",
      "-x^2 - 36",
      "x^2 - 36",
      "3x^2 - 36"
     ],
     "a": 2,
     "e": "(x + 6)(x - 6) = x^2 - 6^2 = x^2 - 36: the middle terms cancel."
    },
    {
     "q": "Expand: (x + 3)(x - 2)",
     "o": [
      "x^2 + x - 6",
      "-x^2 + x - 6",
      "2x^2 + x - 6",
      "3x^2 + x - 6"
     ],
     "a": 0,
     "e": "(x + a)(x + b) = x^2 + (a + b)x + ab with a = 3 and b = -2: x^2 + 1x - 6."
    },
    {
     "q": "In the expansion of (x + 6)^2, the coefficient of x is",
     "o": [
      "6",
      "36",
      "13",
      "12"
     ],
     "a": 3,
     "e": "(x + 6)^2 = x^2 + 12x + 36: the middle term is 2 x x x 6 = 12x."
    },
    {
     "q": "Which of these expressions is a difference of two squares?",
     "o": [
      "x^2 + 36",
      "x^2 - 36",
      "(x - 6)^2",
      "x^2 - 6x"
     ],
     "a": 1,
     "e": "A difference of two squares is one square subtracted from another: x^2 - 6^2."
    }
   ]
  },
  {
   "n": 10,
   "title": "Revision 2 · Algebra",
   "mcqs": [
    {
     "q": "Simplify y^5 × y^4 as a single power of y. What is the index?",
     "o": [
      "12",
      "9",
      "7",
      "5"
     ],
     "a": 1,
     "e": "Add the indices when multiplying powers of the same base: 5 + 4 = 9."
    },
    {
     "q": "Simplify y^7 ÷ y^3 as a single power of y. What is the index?",
     "o": [
      "8",
      "6",
      "4",
      "3"
     ],
     "a": 2,
     "e": "Subtract the indices when dividing powers of the same base: 7 − 3 = 4."
    },
    {
     "q": "Simplify (y^3)^3 as a single power of y. What is the index?",
     "o": [
      "11",
      "4",
      "6",
      "9"
     ],
     "a": 3,
     "e": "Multiply the indices for a power of a power: 3 × 3 = 9."
    },
    {
     "q": "What is the value of 3^4?",
     "o": [
      "81",
      "91",
      "40",
      "121"
     ],
     "a": 0,
     "e": "3^4 = 81."
    },
    {
     "q": "What is the value of 3^-2?",
     "o": [
      "1/9",
      "1/27",
      "9",
      "1/3"
     ],
     "a": 0,
     "e": "A negative index gives the reciprocal: 3^-2 = 1/9."
    },
    {
     "q": "In the expansion of (x + 5)(x − 1), what is the coefficient of x?",
     "o": [
      "4",
      "1",
      "6",
      "9"
     ],
     "a": 0,
     "e": "(x + 5)(x − 1) = x² + (5 − 1)x − 5, so the coefficient of x is 4."
    },
    {
     "q": "In the expansion of (x + 2)(x + 8), what is the constant term?",
     "o": [
      "10",
      "16",
      "24",
      "18"
     ],
     "a": 1,
     "e": "The constant term is 2 × 8 = 16."
    },
    {
     "q": "What is the coefficient of x in the expansion of (x + 5)²?",
     "o": [
      "10",
      "12",
      "25",
      "5"
     ],
     "a": 0,
     "e": "(x + 5)² = x² + 10x + 25, so the coefficient of x is 2 × 5 = 10."
    },
    {
     "q": "What is the constant term in the expansion of (x − 8)²?",
     "o": [
      "8",
      "64",
      "16",
      "72"
     ],
     "a": 1,
     "e": "(x − 8)² = x² − 16x + 64, so the constant term is 8² = 64."
    },
    {
     "q": "Using the difference of squares, what is 10² − 5²?",
     "o": [
      "25",
      "85",
      "125",
      "75"
     ],
     "a": 3,
     "e": "10² − 5² = (10 − 5)(10 + 5) = 5 × 15 = 75."
    },
    {
     "q": "Factorising, 12x + 8 = 4(3x + __). What number goes in the blank?",
     "o": [
      "1",
      "6",
      "8",
      "2"
     ],
     "a": 3,
     "e": "8 ÷ 4 = 2, so 12x + 8 = 4(3x + 2)."
    },
    {
     "q": "Solve the equation 5x + 2 = 42.",
     "o": [
      "11",
      "7",
      "8",
      "9"
     ],
     "a": 2,
     "e": "5x = 42 − 2 = 40, so x = 40 ÷ 5 = 8."
    },
    {
     "q": "Solve the equation 8x − 8 = 56.",
     "o": [
      "6",
      "9",
      "12",
      "8"
     ],
     "a": 3,
     "e": "8x = 56 + 8 = 64, so x = 64 ÷ 8 = 8."
    },
    {
     "q": "Solve the equation x ÷ 9 = 7.",
     "o": [
      "63",
      "47",
      "72",
      "54"
     ],
     "a": 0,
     "e": "Multiply both sides by 9: x = 7 × 9 = 63."
    },
    {
     "q": "What is the value of 1x² − 4x + 6 when x = 3?",
     "o": [
      "0",
      "3",
      "8",
      "-5"
     ],
     "a": 1,
     "e": "Substitute x = 3: 1 × 9 − 12 + 6 = 3."
    },
    {
     "q": "When (5x^2)(7x^1) is simplified, what is the coefficient of the x term?",
     "o": [
      "35",
      "12",
      "7",
      "40"
     ],
     "a": 0,
     "e": "Multiply the coefficients: 5 × 7 = 35 (the indices add for the power of x)."
    },
    {
     "q": "Simplify the algebraic fraction (9x²) ÷ (12x). What is the coefficient of x in the answer?",
     "o": [
      "1 1/3",
      "11/12",
      "7/12",
      "3/4"
     ],
     "a": 3,
     "e": "Divide coefficients and subtract indices: 9/12 = 3/4 and x² ÷ x = x, giving 3/4x."
    },
    {
     "q": "When (8x + 5) − (5x + 2) is simplified, what is the coefficient of x?",
     "o": [
      "1",
      "8",
      "3",
      "13"
     ],
     "a": 2,
     "e": "Subtract the like terms: 8x − 5x = 3x."
    },
    {
     "q": "When (2x + 9) + (5x − 8) is simplified, what is the constant term?",
     "o": [
      "9",
      "-8",
      "17",
      "1"
     ],
     "a": 3,
     "e": "Add the constant terms: 9 − 8 = 1."
    },
    {
     "q": "What is the degree of the polynomial 3x^5 + 2x^3 + 4x + 5?",
     "o": [
      "4",
      "5",
      "6",
      "7"
     ],
     "a": 1,
     "e": "The degree is the highest power of x, which is 5."
    },
    {
     "q": "An identity is an equation that is:",
     "o": [
      "Never true",
      "True only when the variable is 0",
      "True for only one value of the variable",
      "True for every value of the variable"
     ],
     "a": 3,
     "e": "Unlike an ordinary equation, an identity holds for all values of the variable."
    },
    {
     "q": "Which pair consists of like terms?",
     "o": [
      "3a and 3b",
      "4x² and −7x²",
      "4x² and 4x",
      "5x and 5"
     ],
     "a": 1,
     "e": "Like terms have exactly the same variable part: both terms here are in x²."
    }
   ]
  },
  {
   "n": 11,
   "title": "Chapter 9 · Linear Equations",
   "mcqs": [
    {
     "q": "Solve the equation 2x + 2 = 14.",
     "o": [
      "9",
      "7",
      "5",
      "6"
     ],
     "a": 3,
     "e": "2x = 14 − 2 = 12, so x = 6."
    },
    {
     "q": "Solve the equation 6x − 1 = 47.",
     "o": [
      "10",
      "8",
      "6",
      "7"
     ],
     "a": 1,
     "e": "6x = 47 + 1 = 48, so x = 8."
    },
    {
     "q": "Solve the equation 6(x + 6) = 72.",
     "o": [
      "10",
      "8",
      "5",
      "6"
     ],
     "a": 3,
     "e": "Divide by 6: x + 6 = 12, so x = 12 − 6 = 6."
    },
    {
     "q": "Solve the equation 3(x − 4) = 12.",
     "o": [
      "6",
      "8",
      "11",
      "9"
     ],
     "a": 1,
     "e": "Divide by 3: x − 4 = 4, so x = 4 + 4 = 8."
    },
    {
     "q": "Solve the equation x/9 + 5 = 10.",
     "o": [
      "45",
      "54",
      "63",
      "36"
     ],
     "a": 0,
     "e": "x/9 = 10 − 5 = 5, so x = 9 × 5 = 45."
    },
    {
     "q": "Solve the equation (x + 1)/4 = 8.",
     "o": [
      "23",
      "28",
      "36",
      "31"
     ],
     "a": 3,
     "e": "Multiply by 4: x + 1 = 32, so x = 32 − 1 = 31."
    },
    {
     "q": "Solve the equation 4x/4 = 6.",
     "o": [
      "7",
      "10",
      "6",
      "4"
     ],
     "a": 2,
     "e": "Multiply by 4: 4x = 24, so x = 24 ÷ 4 = 6."
    },
    {
     "q": "Solve the equation 9x + 8 = 4x + 28.",
     "o": [
      "3",
      "1",
      "4",
      "6"
     ],
     "a": 2,
     "e": "Collect terms: 9x − 4x = 28 − 8, so 5x = 20 and x = 4."
    },
    {
     "q": "Solve the equation 7x − 6 = 3x + 22.",
     "o": [
      "10",
      "7",
      "5",
      "8"
     ],
     "a": 1,
     "e": "Collect terms: 7x − 3x = 22 + 6, so 4x = 28 and x = 7."
    },
    {
     "q": "Solve simultaneously: x + y = 16 and x − y = 0. What is x?",
     "o": [
      "9",
      "7",
      "8",
      "11"
     ],
     "a": 2,
     "e": "Add the equations: 2x = 16 + 0 = 16, so x = 8."
    },
    {
     "q": "Solve simultaneously: 2x + y = 14 and x + y = 10. What is y?",
     "o": [
      "6",
      "5",
      "8",
      "9"
     ],
     "a": 0,
     "e": "Subtracting gives x = 14 − 10 = 4; then y = 10 − 4 = 6."
    },
    {
     "q": "Solve simultaneously: y = 4x + 1 and x + y = 36. What is x?",
     "o": [
      "8",
      "6",
      "9",
      "7"
     ],
     "a": 3,
     "e": "Substitute: x + 4x + 1 = 36, so 5x = 35 and x = 7."
    },
    {
     "q": "Solve simultaneously: 3x + 2y = 37 and x − y = -1. What is y?",
     "o": [
      "6",
      "12",
      "8",
      "9"
     ],
     "a": 2,
     "e": "From the second equation x = y + -1; substituting and solving gives y = 8."
    },
    {
     "q": "A father is 2 times as old as his son. The sum of their ages is 15 years. How old is the son?",
     "o": [
      "3",
      "12",
      "5",
      "8"
     ],
     "a": 2,
     "e": "If the son is s, then s + 2s = 15, so 3s = 15 and s = 5."
    },
    {
     "q": "A mother is 3 times as old as her daughter. The sum of their ages is 20 years. How old is the mother?",
     "o": [
      "15",
      "24",
      "12",
      "20"
     ],
     "a": 0,
     "e": "The daughter is 20 ÷ 4 = 5, so the mother is 3 × 5 = 15."
    },
    {
     "q": "Two numbers add up to 12 and differ by 2. What is the larger number?",
     "o": [
      "7",
      "6",
      "9",
      "11"
     ],
     "a": 0,
     "e": "Larger number = (12 + 2) ÷ 2 = 7."
    },
    {
     "q": "Two numbers add up to 32 and differ by 4. What is the smaller number?",
     "o": [
      "16",
      "13",
      "14",
      "18"
     ],
     "a": 2,
     "e": "Smaller number = (32 − 4) ÷ 2 = 14."
    },
    {
     "q": "The sum of three consecutive numbers is 21. What is the middle number?",
     "o": [
      "8",
      "7",
      "10",
      "6"
     ],
     "a": 1,
     "e": "The middle number is the average: 21 ÷ 3 = 7."
    },
    {
     "q": "The sum of three consecutive even numbers is 60. What is the largest of them?",
     "o": [
      "24",
      "20",
      "22",
      "18"
     ],
     "a": 2,
     "e": "The middle number is 60 ÷ 3 = 20, so the largest is 20 + 2 = 22."
    },
    {
     "q": "The length of a rectangle is 9 cm more than its width. Its perimeter is 66 cm. What is its width?",
     "o": [
      "21 cm",
      "33 cm",
      "12 cm",
      "10 cm"
     ],
     "a": 2,
     "e": "Half the perimeter is 33 cm = length + width = 2 × width + 9, so width = (33 − 9) ÷ 2 = 12 cm."
    },
    {
     "q": "A table of values for a straight-line graph gives the points (0, 1) and (5, 6). What is the gradient of the line?",
     "o": [
      "3",
      "1",
      "1/2",
      "2"
     ],
     "a": 1,
     "e": "Gradient = change in y ÷ change in x = 5 ÷ 5 = 1."
    },
    {
     "q": "The line y = 2x + c passes through the point (2, 8). What is the value of c?",
     "o": [
      "4",
      "-1",
      "2",
      "9"
     ],
     "a": 0,
     "e": "Substitute the point: 8 = 2 × 2 + c, so c = 8 − 4 = 4."
    }
   ]
  },
  {
   "n": 12,
   "title": "Chapter 10 · Mensuration",
   "mcqs": [
    {
     "q": "What is the perimeter of a rectangle 12 cm long and 8 cm wide?",
     "o": [
      "40 cm",
      "44 cm",
      "96 cm",
      "20 cm"
     ],
     "a": 0,
     "e": "Perimeter = 2 × (12 + 8) = 2 × 20 = 40 cm."
    },
    {
     "q": "What is the area of a rectangle 17 m long and 11 m wide?",
     "o": [
      "204 m²",
      "176 m²",
      "187 m²",
      "56 m²"
     ],
     "a": 2,
     "e": "Area = 17 × 11 = 187 m²."
    },
    {
     "q": "A triangle has base 14 cm and height 9 cm. What is its area?",
     "o": [
      "59 cm²",
      "63 cm²",
      "126 cm²",
      "77 cm²"
     ],
     "a": 1,
     "e": "Area = ½ × 14 × 9 = 63 cm²."
    },
    {
     "q": "A parallelogram has base 12 cm and height 11 cm. What is its area?",
     "o": [
      "144 cm²",
      "66 cm²",
      "121 cm²",
      "132 cm²"
     ],
     "a": 3,
     "e": "Area = base × height = 12 × 11 = 132 cm²."
    },
    {
     "q": "A trapezium has parallel sides 9 cm and 12 cm and height 5 cm. What is its area?",
     "o": [
      "52.5 cm²",
      "105 cm²",
      "47.5 cm²",
      "62.5 cm²"
     ],
     "a": 0,
     "e": "Area = ½ × (9 + 12) × 5 = 52.5 cm²."
    },
    {
     "q": "Using π = 22/7, what is the circumference of a circle of radius 21 cm?",
     "o": [
      "264 cm",
      "132 cm",
      "42 cm",
      "66 cm"
     ],
     "a": 1,
     "e": "Circumference = 2 × 22/7 × 21 = 132 cm."
    },
    {
     "q": "Using π = 22/7, what is the area of a circle of radius 14 cm?",
     "o": [
      "1232 cm²",
      "88 cm²",
      "308 cm²",
      "616 cm²"
     ],
     "a": 3,
     "e": "Area = 22/7 × 14² = 616 cm²."
    },
    {
     "q": "Using π = 3.142, what is the circumference of a circle of diameter 20 cm?",
     "o": [
      "125.68 cm",
      "62.84 cm",
      "31.42 cm",
      "72.84 cm"
     ],
     "a": 1,
     "e": "Circumference = πd = 3.142 × 20 = 62.84 cm."
    },
    {
     "q": "Using π = 3.142, what is the area of a circle of radius 20 cm?",
     "o": [
      "1256.8 cm²",
      "1276.8 cm²",
      "125.68 cm²",
      "628.4 cm²"
     ],
     "a": 0,
     "e": "Area = 3.142 × 20² = 1256.8 cm²."
    },
    {
     "q": "Using π = 22/7, what is the perimeter of a semicircle of radius 7 cm?",
     "o": [
      "36 cm",
      "22 cm",
      "43 cm",
      "72 cm"
     ],
     "a": 0,
     "e": "Perimeter = πr + diameter = 22 + 14 = 36 cm."
    },
    {
     "q": "An L-shaped floor is made of a rectangle 13 m by 8 m joined to a rectangle 3 m by 6 m, with no overlap. What is its total area?",
     "o": [
      "104 m²",
      "122 m²",
      "132 m²",
      "119 m²"
     ],
     "a": 1,
     "e": "Areas are 104 m² and 18 m²; total = 122 m²."
    },
    {
     "q": "A rectangular card is 13 cm by 12 cm. A square of side 4 cm is cut out of it. What area of card is left?",
     "o": [
      "136 cm²",
      "150 cm²",
      "140 cm²",
      "156 cm²"
     ],
     "a": 2,
     "e": "Area left = 13 × 12 − 4 × 4 = 156 − 16 = 140 cm²."
    },
    {
     "q": "What is the volume of a cuboid 8 cm by 5 cm by 8 cm?",
     "o": [
      "280 cm³",
      "40 cm³",
      "328 cm³",
      "320 cm³"
     ],
     "a": 3,
     "e": "Volume = 8 × 5 × 8 = 320 cm³."
    },
    {
     "q": "What is the total surface area of a cuboid 5 cm by 6 cm by 2 cm?",
     "o": [
      "116 cm²",
      "90 cm²",
      "52 cm²",
      "104 cm²"
     ],
     "a": 3,
     "e": "Surface area = 2 × (30 + 10 + 12) = 2 × 52 = 104 cm²."
    },
    {
     "q": "What is the volume of a cube of side 6 cm?",
     "o": [
      "36 cm³",
      "216 cm³",
      "222 cm³",
      "228 cm³"
     ],
     "a": 1,
     "e": "Volume = 6³ = 216 cm³."
    },
    {
     "q": "What is the total surface area of a cube of side 8 cm?",
     "o": [
      "384 cm²",
      "390 cm²",
      "256 cm²",
      "523 cm²"
     ],
     "a": 0,
     "e": "Six faces, each 8 × 8: surface area = 6 × 64 = 384 cm²."
    },
    {
     "q": "Using π = 22/7, what is the volume of a cylinder of radius 7 cm and height 11 cm?",
     "o": [
      "3388 cm³",
      "1738 cm³",
      "154 cm³",
      "1694 cm³"
     ],
     "a": 3,
     "e": "Volume = πr²h = 22/7 × 7² × 11 = 1694 cm³."
    },
    {
     "q": "Using π = 22/7, what is the total surface area of a closed cylinder of radius 7 cm and height 5 cm?",
     "o": [
      "528 cm²",
      "572 cm²",
      "154 cm²",
      "264 cm²"
     ],
     "a": 0,
     "e": "Surface area = 2πr(r + h) = 2 × 22/7 × 7 × 12 = 528 cm²."
    },
    {
     "q": "A triangular prism has a triangular face of base 6 cm and height 6 cm, and its length is 6 cm. What is its volume?",
     "o": [
      "18 cm³",
      "216 cm³",
      "114 cm³",
      "108 cm³"
     ],
     "a": 3,
     "e": "Volume = area of triangular face × length = ½ × 6 × 6 × 6 = 108 cm³."
    },
    {
     "q": "A tank measures 40 cm by 25 cm by 50 cm. What is its capacity in litres? (1 litre = 1000 cm³)",
     "o": [
      "25 litres",
      "50 litres",
      "500 litres",
      "50000 litres"
     ],
     "a": 1,
     "e": "Volume = 50000 cm³ = 50000 ÷ 1000 = 50 litres."
    },
    {
     "q": "Express 45000 cm² in square metres.",
     "o": [
      "4.5 m²",
      "0.45 m²",
      "450 m²",
      "45 m²"
     ],
     "a": 0,
     "e": "1 m² = 10,000 cm², so 45000 cm² = 45000 ÷ 10,000 = 4.5 m²."
    },
    {
     "q": "The volume of a solid is measured in:",
     "o": [
      "Square units",
      "Plain units",
      "Litres only",
      "Cubic units"
     ],
     "a": 3,
     "e": "Volume measures the space a solid occupies, so it is given in cubic units such as cm³ or m³."
    }
   ]
  },
  {
   "n": 13,
   "title": "Chapter 11 · Geometry: Congruence and Similarity",
   "mcqs": [
    {
     "q": "Triangle PQR is similar to triangle XYZ. PQ = 6 cm, QR = 10 cm and XY = 24 cm, where XY corresponds to PQ and YZ corresponds to QR. Find YZ.",
     "o": [
      "14 cm",
      "40 cm",
      "36 cm",
      "44 cm"
     ],
     "a": 1,
     "e": "Scale factor = 24 ÷ 6 = 4, so YZ = 10 × 4 = 40 cm."
    },
    {
     "q": "Triangle PQR is similar to triangle XYZ. PQ = 7 cm, QR = 8 cm and XY = 28 cm, where XY corresponds to PQ and YZ corresponds to QR. Find YZ.",
     "o": [
      "32 cm",
      "12 cm",
      "28 cm",
      "36 cm"
     ],
     "a": 0,
     "e": "Scale factor = 28 ÷ 7 = 4, so YZ = 8 × 4 = 32 cm."
    },
    {
     "q": "A side of a small triangle is 5 cm. The corresponding side of a similar larger triangle is 25 cm. What is the scale factor from the small triangle to the large triangle?",
     "o": [
      "5",
      "6",
      "1/5",
      "7"
     ],
     "a": 0,
     "e": "Scale factor = 25 ÷ 5 = 5."
    },
    {
     "q": "The perimeter of a triangle is 20 cm. A similar triangle is an enlargement of it with scale factor 4. What is the perimeter of the larger triangle?",
     "o": [
      "80 cm",
      "24 cm",
      "100 cm",
      "76 cm"
     ],
     "a": 0,
     "e": "Lengths multiply by the scale factor: perimeter = 20 × 4 = 80 cm."
    },
    {
     "q": "A small photograph has area 9 cm². It is enlarged with scale factor 3 to make a similar photograph. What is the area of the enlarged photograph?",
     "o": [
      "18 cm²",
      "27 cm²",
      "90 cm²",
      "81 cm²"
     ],
     "a": 3,
     "e": "Areas multiply by the square of the scale factor: 9 × 3² = 9 × 9 = 81 cm²."
    },
    {
     "q": "Triangle ABC is congruent to triangle DEF. Angle A = 64° and angle D corresponds to angle A. What is the size of angle D?",
     "o": [
      "26°",
      "116°",
      "64°",
      "74°"
     ],
     "a": 2,
     "e": "Congruent triangles are exactly the same, so corresponding angles are equal: angle D = angle A."
    },
    {
     "q": "Triangle LMN is similar to triangle PQR. In triangle LMN, angle L = 40° and angle M = 68°. Angle R corresponds to angle N. What is the size of angle R?",
     "o": [
      "108°",
      "62°",
      "72°",
      "82°"
     ],
     "a": 2,
     "e": "Angle N = 180 − 40 − 68 = 72°. Similar triangles have equal corresponding angles, so angle R = angle N = 72°."
    },
    {
     "q": "Quadrilateral ABCD is congruent to quadrilateral WXYZ. Side BC = 11.3 cm and side XY corresponds to BC. What is the length of XY?",
     "o": [
      "22.6 cm",
      "10.8 cm",
      "12.3 cm",
      "11.3 cm"
     ],
     "a": 3,
     "e": "Congruent figures are exactly the same size, so corresponding sides are equal."
    },
    {
     "q": "A rectangle 6 cm wide and 6 cm long is similar to a larger rectangle 12 cm wide. How long is the larger rectangle?",
     "o": [
      "8 cm",
      "10 cm",
      "12 cm",
      "18 cm"
     ],
     "a": 2,
     "e": "Scale factor = 12 ÷ 6 = 2, so the length is 6 × 2 = 12 cm."
    },
    {
     "q": "On a map with scale 1 : 25000, two towns are 5 cm apart. What is the actual distance between the towns?",
     "o": [
      "2.25 km",
      "1.25 km",
      "4.25 km",
      "2.5 km"
     ],
     "a": 1,
     "e": "Real distance = 5 × 25000 = 125000 cm = 1.25 km."
    },
    {
     "q": "A map has scale 1 : 100000. The actual distance between two villages is 4 km. How far apart are they on the map?",
     "o": [
      "8 cm",
      "4 cm",
      "9 cm",
      "6 cm"
     ],
     "a": 1,
     "e": "4 km = 400000 cm; map distance = 400000 ÷ 100000 = 4 cm."
    },
    {
     "q": "A post 2 m tall casts a shadow 1.2 m long. At the same time a tree casts a shadow 9 m long. How tall is the tree?",
     "o": [
      "14 m",
      "30 m",
      "17 m",
      "15 m"
     ],
     "a": 3,
     "e": "The triangles are similar, so height ÷ shadow is the same: tree height = 2 × 9 ÷ 1.2 = 15 m."
    },
    {
     "q": "A model is a reduction of a real object. A length of 4 cm on the real object becomes 2 cm on the model. What is the scale factor of the reduction (model : real)?",
     "o": [
      "1/2",
      "1/3",
      "1",
      "2"
     ],
     "a": 0,
     "e": "Scale factor = 2 ÷ 4 = 1/2."
    },
    {
     "q": "Two similar triangles have corresponding sides 6 cm and 3 cm. Another side of the larger triangle is 9 cm. What is the corresponding side of the smaller triangle?",
     "o": [
      "9 cm",
      "5.5 cm",
      "4 cm",
      "4.5 cm"
     ],
     "a": 3,
     "e": "Scale factor = 3 ÷ 6 = 1/2, so the side is 9 × 1/2 = 4.5 cm."
    },
    {
     "q": "A scale drawing uses the scale 1 cm represents 50 cm. A room is 8 m long. How long is the room on the drawing?",
     "o": [
      "32 cm",
      "21 cm",
      "18 cm",
      "16 cm"
     ],
     "a": 3,
     "e": "8 m = 800 cm; on the drawing this is 800 ÷ 50 = 16 cm."
    },
    {
     "q": "Triangle ABC has sides 7 cm, 10 cm and 6 cm. Triangle PQR is congruent to triangle ABC. What is the perimeter of triangle PQR?",
     "o": [
      "21 cm",
      "46 cm",
      "23 cm",
      "26 cm"
     ],
     "a": 2,
     "e": "Congruent triangles are identical, so the perimeter is the same: 7 + 10 + 6 = 23 cm."
    },
    {
     "q": "Two triangles are congruent by the SSS condition when",
     "o": [
      "all three pairs of corresponding sides are equal",
      "two pairs of corresponding angles and a side are equal",
      "all three pairs of corresponding angles are equal",
      "two pairs of corresponding sides and the included angle are equal"
     ],
     "a": 0,
     "e": "SSS means Side–Side–Side: all three pairs of corresponding sides are equal."
    },
    {
     "q": "The SAS condition for congruent triangles requires",
     "o": [
      "two pairs of equal angles and a side equal",
      "two pairs of equal sides and the angle between them equal",
      "two pairs of equal sides and any other angle equal",
      "three pairs of equal angles"
     ],
     "a": 1,
     "e": "SAS means Side–Angle–Side, and the equal angle must be the one included between the two equal sides."
    },
    {
     "q": "The RHS condition is used to prove that two triangles are congruent. RHS applies only to",
     "o": [
      "isosceles triangles",
      "scalene triangles",
      "right-angled triangles",
      "equilateral triangles"
     ],
     "a": 2,
     "e": "RHS stands for Right angle, Hypotenuse, Side, so both triangles must be right-angled."
    },
    {
     "q": "Two figures are similar when",
     "o": [
      "their areas are equal",
      "their corresponding sides are equal",
      "they have exactly the same size and shape",
      "their corresponding angles are equal and corresponding sides are in the same ratio"
     ],
     "a": 3,
     "e": "Similar figures have the same shape: angles equal and sides in proportion. Equal size as well would make them congruent."
    },
    {
     "q": "In the ASA condition for congruent triangles, the letters stand for",
     "o": [
      "Angle–Side–Side",
      "Angle–Side–Angle",
      "Area–Side–Angle",
      "Angle–Sum–Angle"
     ],
     "a": 1,
     "e": "ASA means two pairs of equal angles with the side between them equal."
    },
    {
     "q": "If two triangles have all three pairs of corresponding angles equal, the triangles must be",
     "o": [
      "right-angled",
      "congruent",
      "the same size",
      "similar"
     ],
     "a": 3,
     "e": "Equal angles give the same shape, so the triangles are similar — but their sizes may differ, so they need not be congruent."
    }
   ]
  },
  {
   "n": 14,
   "title": "Chapter 12 · Practical Geometry and Transformation",
   "mcqs": [
    {
     "q": "The point (7, 7) is reflected in the x-axis. What are the coordinates of its image?",
     "o": [
      "(-7, 7)",
      "(7, 7)",
      "(7, -7)",
      "(-7, -7)"
     ],
     "a": 2,
     "e": "Reflection in the x-axis keeps x the same and changes the sign of y."
    },
    {
     "q": "The point (8, 5) is reflected in the y-axis. What are the coordinates of its image?",
     "o": [
      "(-8, 5)",
      "(8, 5)",
      "(8, -5)",
      "(-8, -5)"
     ],
     "a": 0,
     "e": "Reflection in the y-axis changes the sign of x and keeps y the same."
    },
    {
     "q": "The point (5, 7) is reflected in the line y = x. What are the coordinates of its image?",
     "o": [
      "(7, -5)",
      "(7, 5)",
      "(5, 7)",
      "(-7, -5)"
     ],
     "a": 1,
     "e": "Reflection in the line y = x swaps the x- and y-coordinates."
    },
    {
     "q": "The point (0, 5) is reflected in the line x = 2. What are the coordinates of its image?",
     "o": [
      "(4, -5)",
      "(0, 5)",
      "(4, 5)",
      "(2, 5)"
     ],
     "a": 2,
     "e": "The image is the same distance on the other side of x = 2: new x = 2 × 2 − 0 = 4, y unchanged."
    },
    {
     "q": "The point (1, 4) is reflected in the line y = 3. What are the coordinates of its image?",
     "o": [
      "(1, -1)",
      "(-1, 2)",
      "(1, 2)",
      "(1, 4)"
     ],
     "a": 2,
     "e": "The image is the same distance on the other side of y = 3: new y = 2 × 3 − 4 = 2, x unchanged."
    },
    {
     "q": "The point (3, 4) is translated by the vector (3, 4). What are the coordinates of its image?",
     "o": [
      "(6, 0)",
      "(7, 7)",
      "(6, 8)",
      "(0, 8)"
     ],
     "a": 2,
     "e": "Add the vector to the coordinates: (3 + (3), 4 + (4)) = (6, 8)."
    },
    {
     "q": "The point (5, 1) is translated by the vector (5, -3). What are the coordinates of its image?",
     "o": [
      "(10, 4)",
      "(10, -2)",
      "(0, -2)",
      "(2, 6)"
     ],
     "a": 1,
     "e": "Add the vector to the coordinates: (5 + (5), 1 + (-3)) = (10, -2)."
    },
    {
     "q": "The point (4, 4) is rotated 90° clockwise about the origin. What are the coordinates of its image?",
     "o": [
      "(4, 4)",
      "(-4, 4)",
      "(-4, -4)",
      "(4, -4)"
     ],
     "a": 3,
     "e": "A rotation of 90° clockwise about the origin sends (x, y) to (y, −x)."
    },
    {
     "q": "The point (3, 4) is rotated 90° anticlockwise about the origin. What are the coordinates of its image?",
     "o": [
      "(4, -3)",
      "(-4, 3)",
      "(3, -4)",
      "(-3, -4)"
     ],
     "a": 1,
     "e": "A rotation of 90° anticlockwise about the origin sends (x, y) to (−y, x)."
    },
    {
     "q": "The point (1, 2) is rotated 180° about the origin. What are the coordinates of its image?",
     "o": [
      "(2, -1)",
      "(-2, 1)",
      "(-1, -2)",
      "(1, 2)"
     ],
     "a": 2,
     "e": "A rotation of 180° about the origin changes the sign of both coordinates."
    },
    {
     "q": "The point (5, 5) is rotated 90° clockwise about the centre (3, 2). What are the coordinates of its image?",
     "o": [
      "(5, 5)",
      "(0, 4)",
      "(6, 0)",
      "(1, -1)"
     ],
     "a": 2,
     "e": "Relative to the centre, (x, y) moves by swapping the offsets and changing one sign, then the centre is added back."
    },
    {
     "q": "The point (4, 4) is enlarged with centre the origin and scale factor 3. What are the coordinates of its image?",
     "o": [
      "(12, 4)",
      "(7, 7)",
      "(12, 12)",
      "(4, 12)"
     ],
     "a": 2,
     "e": "Multiply both coordinates by the scale factor."
    },
    {
     "q": "The point (3, 3) is enlarged with centre (1, 1) and scale factor 3. What are the coordinates of its image?",
     "o": [
      "(3, 7)",
      "(9, 9)",
      "(7, 7)",
      "(7, 3)"
     ],
     "a": 2,
     "e": "Measure the offset from the centre, multiply it by the scale factor, then add the centre back."
    },
    {
     "q": "An enlargement with centre the origin maps the point (3, 2) onto (12, 8). What is the scale factor of the enlargement?",
     "o": [
      "5",
      "1/4",
      "8",
      "4"
     ],
     "a": 3,
     "e": "Each coordinate is multiplied by 4: 12 ÷ 3 = 4."
    },
    {
     "q": "A translation maps the point (2, 4) onto (5, 6). Describe the translation.",
     "o": [
      "2 units right and 3 units up",
      "3 units left and 2 units up",
      "3 units right and 2 units down",
      "3 units right and 2 units up"
     ],
     "a": 3,
     "e": "x changes by +3 and y changes by +2, so the translation is: 3 units right and 2 units up."
    },
    {
     "q": "A triangle has vertices (1, 1), (7, 1) and (1, 7). The triangle is reflected in the y-axis. What are the coordinates of the image of the vertex (7, 1)?",
     "o": [
      "(7, 1)",
      "(-7, 1)",
      "(-1, 1)",
      "(7, -1)"
     ],
     "a": 1,
     "e": "Reflection in the y-axis changes the sign of the x-coordinate only."
    },
    {
     "q": "To describe a rotation fully, you must give",
     "o": [
      "only the angle of rotation",
      "only the centre of rotation",
      "the centre, the angle and the direction of rotation",
      "the angle and the new size of the shape"
     ],
     "a": 2,
     "e": "A rotation is described by its centre, its angle and its direction (clockwise or anticlockwise)."
    },
    {
     "q": "To describe an enlargement fully, you must give",
     "o": [
      "only the scale factor",
      "only the centre",
      "the centre and the scale factor",
      "the angle and the centre"
     ],
     "a": 2,
     "e": "An enlargement needs a centre and a scale factor; together they fix the position and size of the image."
    },
    {
     "q": "Which construction finds the perpendicular bisector of a line segment AB?",
     "o": [
      "measuring AB and marking its half-length with a ruler only",
      "drawing a line through A at right angles to AB",
      "drawing one arc centred at the midpoint of AB",
      "drawing equal arcs centred at A and at B that cross above and below the segment, then joining the crossing points"
     ],
     "a": 3,
     "e": "Equal arcs from both endpoints cross at points that are equidistant from A and B; the line through them is the perpendicular bisector."
    },
    {
     "q": "To construct a line through a point P parallel to a given line, the standard method copies",
     "o": [
      "an angle at P equal to the corresponding angle on the given line",
      "a perpendicular distance only",
      "the length of the given line",
      "a triangle onto the line"
     ],
     "a": 0,
     "e": "Drawing an equal corresponding angle at P makes the new line parallel to the given line."
    },
    {
     "q": "A triangle can be constructed uniquely when which set of measurements is given?",
     "o": [
      "the lengths of all three sides (SSS)",
      "one side only",
      "two angles only",
      "any three angles"
     ],
     "a": 0,
     "e": "Three side lengths fix a triangle exactly; three angles alone fix only its shape, not its size."
    },
    {
     "q": "Under a reflection, the image of a shape is",
     "o": [
      "bigger than the object",
      "rotated through 180°",
      "the same size as the object, but flipped over",
      "smaller than the object"
     ],
     "a": 2,
     "e": "Reflection is a congruence transformation: the image is the same size and shape, reversed left-to-right."
    }
   ]
  },
  {
   "n": 15,
   "title": "Chapter 13 · Data Handling",
   "mcqs": [
    {
     "q": "Find the mean of 15, 11, 4, 10.",
     "o": [
      "8",
      "10",
      "40",
      "12"
     ],
     "a": 1,
     "e": "Mean = 40 ÷ 4 = 10."
    },
    {
     "q": "Find the mean of 7, 4, 13, 16.",
     "o": [
      "10",
      "40",
      "12",
      "8"
     ],
     "a": 0,
     "e": "Mean = 40 ÷ 4 = 10."
    },
    {
     "q": "Find the median of 34, 23, 25, 29, 6.",
     "o": [
      "23",
      "25",
      "34",
      "6"
     ],
     "a": 1,
     "e": "In order: 6, 23, 25, 29, 34 — the middle value is 25."
    },
    {
     "q": "Find the median of 14, 33, 17, 47, 25, 11.",
     "o": [
      "24",
      "17",
      "21",
      "25"
     ],
     "a": 2,
     "e": "In order the middle two values are 17 and 25; median = (17 + 25) ÷ 2 = 21."
    },
    {
     "q": "Find the mode of 27, 14, 8, 8, 4, 12, 8.",
     "o": [
      "12",
      "14",
      "8",
      "27"
     ],
     "a": 2,
     "e": "8 appears three times, more than any other value, so the mode is 8."
    },
    {
     "q": "Find the range of 19, 5, 59, 48, 44.",
     "o": [
      "59",
      "54",
      "50",
      "63"
     ],
     "a": 1,
     "e": "Range = highest − lowest = 59 − 5 = 54."
    },
    {
     "q": "The mean of 4 numbers is 14. 3 of the numbers are 6, 9, 5. What is the remaining number?",
     "o": [
      "36",
      "39",
      "14",
      "34"
     ],
     "a": 0,
     "e": "Total of all 4 numbers = 4 × 14 = 56; remaining number = 56 − 20 = 36."
    },
    {
     "q": "A survey recorded how many siblings pupils have: 1 sibling(s) for 1 pupils, 2 sibling(s) for 1 pupils, 3 sibling(s) for 3 pupils, 4 sibling(s) for 3 pupils. What is the mean number of siblings?",
     "o": [
      "4",
      "3",
      "24",
      "8"
     ],
     "a": 1,
     "e": "Mean = (1×1 + 2×1 + 3×3 + 4×3) ÷ 8 = 24 ÷ 8 = 3."
    },
    {
     "q": "The frequency table for goals scored is: 0 goals in 2 matches, 1 goals in 5 matches, 2 goals in 3 matches, 3 goals in 9 matches, 4 goals in 5 matches. What is the modal number of goals?",
     "o": [
      "9",
      "0",
      "3",
      "4"
     ],
     "a": 2,
     "e": "The highest frequency is 9, for 3 goals, so the mode is 3."
    },
    {
     "q": "Marks out of 5 in a quiz were: mark 1 scored by 3 pupils, mark 2 scored by 2 pupils, mark 3 scored by 5 pupils, mark 4 scored by 2 pupils, mark 5 scored by 1 pupils. What is the median mark?",
     "o": [
      "4",
      "1",
      "3",
      "2"
     ],
     "a": 2,
     "e": "There are 13 pupils, so the median is the middle value when all the marks are listed in order: 3."
    },
    {
     "q": "Journey times (minutes) are grouped: 0–10 min for 2 pupils, 10–20 min for 2 pupils, 20–30 min for 2 pupils, 30–40 min for 9 pupils. Using the mid-values of the classes, estimate the mean journey time.",
     "o": [
      "22 min",
      "37 min",
      "27 min",
      "32 min"
     ],
     "a": 2,
     "e": "Mid-values are 5, 15, 25, 35; estimate = 405 ÷ 15 = 27 min."
    },
    {
     "q": "A bar chart shows books read by four classes: 30, 23, 29 and 29 books. How many books were read in all?",
     "o": [
      "101",
      "111",
      "121",
      "30"
     ],
     "a": 1,
     "e": "Total = 30 + 23 + 29 + 29 = 111."
    },
    {
     "q": "A bar chart shows rainfall over four weeks: 27 mm, 16 mm, 44 mm and 25 mm. What is the difference between the wettest and driest weeks?",
     "o": [
      "28 mm",
      "112 mm",
      "44 mm",
      "34 mm"
     ],
     "a": 0,
     "e": "Difference = 44 − 16 = 28 mm."
    },
    {
     "q": "In a survey of 36 pupils, 31 chose football as their favourite sport. In a pie chart of the results, what angle represents football?",
     "o": [
      "340°",
      "370°",
      "155°",
      "310°"
     ],
     "a": 3,
     "e": "Angle = 31 ÷ 36 × 360° = 310°."
    },
    {
     "q": "A pie chart shows the favourite colours of 40 pupils. The sector for red has angle 54°. How many pupils chose red?",
     "o": [
      "11",
      "6",
      "12",
      "34"
     ],
     "a": 1,
     "e": "Number of pupils = 54 ÷ 360 × 40 = 6."
    },
    {
     "q": "A bag contains 20 counters, of which 10 are red and the rest are blue. A counter is picked at random. What is the probability that it is red?",
     "o": [
      "1/20",
      "1/2",
      "11/20",
      "5/11"
     ],
     "a": 1,
     "e": "Probability = 10 ÷ 20 = 1/2."
    },
    {
     "q": "A fair spinner has 10 equal sections numbered 1 to 10. What is the probability of NOT landing on a number less than 4?",
     "o": [
      "1/10",
      "3/10",
      "7/10",
      "2/5"
     ],
     "a": 2,
     "e": "There are 3 numbers less than 4, so 7 numbers are not; probability = 7 ÷ 10 = 7/10."
    },
    {
     "q": "For grouped data, the estimated mean is calculated using",
     "o": [
      "the smallest value of each class",
      "the largest value of each class",
      "the class widths only",
      "the mid-value of each class"
     ],
     "a": 3,
     "e": "Each class is represented by its mid-value when estimating the mean of grouped data."
    },
    {
     "q": "The probability of an event that is certain to happen is",
     "o": [
      "0",
      "1",
      "10",
      "1/2"
     ],
     "a": 1,
     "e": "A certain event always happens, so its probability is 1; an impossible event has probability 0."
    },
    {
     "q": "In a pie chart, the angle of each sector is proportional to",
     "o": [
      "the radius of the circle",
      "the total angle only",
      "the frequency of that category",
      "the number of categories"
     ],
     "a": 2,
     "e": "Sector angle = (frequency ÷ total frequency) × 360°, so it is proportional to the frequency."
    },
    {
     "q": "Which average is most affected by one very large value in the data?",
     "o": [
      "the mean",
      "the range only",
      "the median",
      "the mode"
     ],
     "a": 0,
     "e": "The mean uses every value, so one extreme value pulls it up or down; the median and mode are barely affected."
    },
    {
     "q": "The median of an even number of values is",
     "o": [
      "the lower of the two middle values",
      "the sum of the two middle values",
      "the higher of the two middle values",
      "the mean of the two middle values"
     ],
     "a": 3,
     "e": "With an even count there is no single middle value, so the median is the mean of the two middle values."
    }
   ]
  }
 ]
};
