/* ============================================================
   New Countdown Book 7 — Chapter-wise MCQ Game Bank
   MathsGuru ORIGINAL questions, written fresh in New Countdown
   style (no book text copied). Every answer computed at build
   time and independently re-verified by verify_nc7.py.
   ============================================================ */
window.COUNTDOWN_BANKS = window.COUNTDOWN_BANKS || {};
window.COUNTDOWN_BANKS['nc7'] = {
 "book": "nc7",
 "title": "New Countdown Book 7",
 "chapters": [
  {
   "n": 1,
   "title": "Chapter 1 · Sets",
   "mcqs": [
    {
     "q": "If A = {1, 3, 5, 7, 9} and B = {2, 3, 6, 7, 10}, then A ∪ B is:",
     "o": [
      "{3, 7}",
      "{1, 2, 3, 5, 6, 7, 9, 10}",
      "{1, 3, 5, 7, 9}",
      "{1, 2, 5, 6, 9, 10}"
     ],
     "a": 1,
     "e": "Union collects every element of both sets, each written once."
    },
    {
     "q": "If A = {2, 4, 6, 8, 10, 12} and B = {3, 6, 9, 12, 15}, then A ∩ B is:",
     "o": [
      "{3, 6, 9, 12, 15}",
      "{6, 12}",
      "{6}",
      "{2, 4, 8, 10}"
     ],
     "a": 1,
     "e": "Only 6 and 12 belong to both sets."
    },
    {
     "q": "If A = {5, 10, 15, 20, 25, 30} and B = {10, 20, 30, 40}, then A − B is:",
     "o": [
      "{10, 20, 30}",
      "{5, 15, 25}",
      "{5, 15, 25, 40}",
      "{40}"
     ],
     "a": 1,
     "e": "Keep A's elements that are not in B: 5, 15 and 25."
    },
    {
     "q": "If A = {1, 2, 4, 8} and B = {1, 2, 3, 4, 5, 6, 7, 8}, then B − A is:",
     "o": [
      "{3, 5, 6, 7}",
      "{5, 6, 7, 8}",
      "{3, 5, 6}",
      "{1, 2, 4, 8}"
     ],
     "a": 0,
     "e": "Keep B's elements that are not in A: 3, 5, 6 and 7."
    },
    {
     "q": "If U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10} and A = {1, 3, 5, 7, 9}, then A′ (the complement of A) is:",
     "o": [
      "{2, 4, 6, 8, 10}",
      "{2, 4, 6, 8}",
      "{2, 4, 6, 8, 9, 10}",
      "{1, 3, 5, 7, 9}"
     ],
     "a": 0,
     "e": "The complement holds the elements of U that are not in A."
    },
    {
     "q": "If U = {2, 4, 6, 8, 10, 12, 14, 16, 18, 20} and A = {4, 8, 12, 16}, how many elements are in A′?",
     "o": [
      "5",
      "6",
      "8",
      "7"
     ],
     "a": 1,
     "e": "A′ = {2, 6, 10, 14, 18, 20}, which has 6 elements."
    },
    {
     "q": "In a class survey, 18 students play cricket, 14 play football and 6 play both. How many students play cricket or football (or both)?",
     "o": [
      "28",
      "26",
      "32",
      "22"
     ],
     "a": 1,
     "e": "n(A ∪ B) = 18 + 14 − 6 = 26; the 6 counted twice are subtracted once."
    },
    {
     "q": "Of 23 students who study French, 9 also study German. How many study French only?",
     "o": [
      "23",
      "14",
      "9",
      "16"
     ],
     "a": 1,
     "e": "French only = 23 − 9 = 14."
    },
    {
     "q": "In a class of 40, 17 students like tea, 15 like coffee and 5 like both. How many like neither tea nor coffee?",
     "o": [
      "21",
      "13",
      "16",
      "8"
     ],
     "a": 1,
     "e": "Tea or coffee = 17 + 15 − 5 = 27, so neither = 40 − 27 = 13."
    },
    {
     "q": "28 students take part in art or music. 20 take art and 16 take music. How many take both art and music?",
     "o": [
      "8",
      "10",
      "12",
      "6"
     ],
     "a": 0,
     "e": "Both = 20 + 16 − 28 = 8."
    },
    {
     "q": "How many subsets does the set {p, q, r, s, t} have?",
     "o": [
      "25",
      "16",
      "32",
      "48"
     ],
     "a": 2,
     "e": "A set with 5 elements has 2^5 = 32 subsets."
    },
    {
     "q": "How many proper subsets does a set with 4 elements have?",
     "o": [
      "8",
      "16",
      "12",
      "15"
     ],
     "a": 3,
     "e": "Proper subsets = 2^4 − 1 = 15 (all subsets except the set itself)."
    },
    {
     "q": "The number of distinct elements in {7, 3, 7, 3, 9, 7} is:",
     "o": [
      "3",
      "5",
      "4",
      "6"
     ],
     "a": 0,
     "e": "Repeats count once: the distinct elements are 3, 7 and 9."
    },
    {
     "q": "If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, the set of elements that belong to exactly one of A and B is:",
     "o": [
      "{3, 4}",
      "{1, 2, 5, 6}",
      "{1, 2, 5}",
      "{1, 2, 3, 4, 5, 6}"
     ],
     "a": 1,
     "e": "Remove the shared elements 3 and 4; the rest belong to only one set."
    },
    {
     "q": "If A = {11, 13, 15, 17, 19, 21} and B = {12, 15, 18, 21, 24}, how many elements are in A ∩ B?",
     "o": [
      "2",
      "1",
      "3",
      "5"
     ],
     "a": 0,
     "e": "A ∩ B = {15, 21}, which has 2 elements."
    },
    {
     "q": "Which roster form matches {x | x is a factor of 18}?",
     "o": [
      "{1, 2, 3, 6, 9, 18}",
      "{1, 2, 3, 6, 9}",
      "{1, 2, 3, 4, 6, 9, 18}",
      "{2, 3, 6, 9, 18}"
     ],
     "a": 0,
     "e": "18 is divisible by 1, 2, 3, 6, 9 and 18 — and by nothing else."
    },
    {
     "q": "The set {5, 10, 15, 20} in set-builder form is:",
     "o": [
      "{x | x is an even number less than 21}",
      "{x | x is a multiple of 10 and x ≤ 20}",
      "{x | x is a multiple of 5 and 5 ≤ x ≤ 20}",
      "{x | x is a factor of 20}"
     ],
     "a": 2,
     "e": "5, 10, 15 and 20 are exactly the multiples of 5 from 5 to 20."
    },
    {
     "q": "The complement of A ∪ B, written (A ∪ B)′, is equal to:",
     "o": [
      "A′ ∩ B′",
      "A ∩ B",
      "A′ ∪ B′",
      "A ∪ B"
     ],
     "a": 0,
     "e": "By De Morgan's law, the complement of a union is the intersection of the complements."
    },
    {
     "q": "If A ⊆ B (every element of A is also in B), then A ∪ B equals:",
     "o": [
      "The universal set",
      "A",
      "The empty set",
      "B"
     ],
     "a": 3,
     "e": "A adds nothing new to B, so the union is B itself."
    },
    {
     "q": "A universal set U has 30 elements and a subset A has 12 elements. How many elements are in A′?",
     "o": [
      "30",
      "18",
      "12",
      "20"
     ],
     "a": 1,
     "e": "n(A′) = n(U) − n(A) = 30 − 12 = 18."
    },
    {
     "q": "Sets P and Q are disjoint, with n(P) = 11 and n(Q) = 13. What is n(P ∪ Q)?",
     "o": [
      "26",
      "22",
      "24",
      "13"
     ],
     "a": 2,
     "e": "Disjoint sets share no elements, so n(P ∪ Q) = 11 + 13 = 24."
    },
    {
     "q": "For any set A, A ∩ A′ is:",
     "o": [
      "A",
      "The empty set ∅",
      "A′",
      "The universal set U"
     ],
     "a": 1,
     "e": "No element can be both in A and outside A, so the intersection is empty."
    }
   ]
  },
  {
   "n": 2,
   "title": "Chapter 2 · Rational Numbers",
   "mcqs": [
    {
     "q": "What is 3/8 + 1/4?",
     "o": [
      "5/8",
      "7/8",
      "1/2",
      "4/12"
     ],
     "a": 0,
     "e": "1/4 = 2/8, so 3/8 + 2/8 = 5/8."
    },
    {
     "q": "What is 5/6 + 2/9?",
     "o": [
      "1",
      "17/18",
      "19/18",
      "7/15"
     ],
     "a": 2,
     "e": "LCM of 6 and 9 is 18: 15/18 + 4/18 = 19/18."
    },
    {
     "q": "What is 7/10 − 2/5?",
     "o": [
      "1/2",
      "3/10",
      "1/5",
      "1/10"
     ],
     "a": 1,
     "e": "2/5 = 4/10, so 7/10 − 4/10 = 3/10."
    },
    {
     "q": "What is 1/4 − 3/4?",
     "o": [
      "-1/2",
      "-2/4",
      "-1",
      "1/2"
     ],
     "a": 0,
     "e": "1/4 − 3/4 = −2/4 = −1/2."
    },
    {
     "q": "What is 3/4 × 2/5?",
     "o": [
      "5/9",
      "6/9",
      "3/10",
      "3/5"
     ],
     "a": 2,
     "e": "Multiply numerators and denominators, then simplify: 6/20 = 3/10."
    },
    {
     "q": "What is (−2/3) × 9/10?",
     "o": [
      "-18/13",
      "-3/5",
      "3/5",
      "-1/5"
     ],
     "a": 1,
     "e": "−18/30 simplifies to −3/5; one negative sign makes the product negative."
    },
    {
     "q": "What is 4/5 ÷ 2/3?",
     "o": [
      "8/15",
      "6/5",
      "1",
      "5/6"
     ],
     "a": 1,
     "e": "Multiply by the reciprocal: 4/5 × 3/2 = 12/10 = 6/5."
    },
    {
     "q": "What is 5/8 ÷ 5/2?",
     "o": [
      "25/16",
      "1/4",
      "2",
      "1/2"
     ],
     "a": 1,
     "e": "5/8 × 2/5 = 10/40 = 1/4."
    },
    {
     "q": "The reciprocal of 7/9 is:",
     "o": [
      "7/9",
      "-7/9",
      "1",
      "9/7"
     ],
     "a": 3,
     "e": "Swap numerator and denominator: the reciprocal of 7/9 is 9/7."
    },
    {
     "q": "The reciprocal of 6 is:",
     "o": [
      "6",
      "-6",
      "0",
      "1/6"
     ],
     "a": 3,
     "e": "6 = 6/1, so its reciprocal is 1/6."
    },
    {
     "q": "Which fraction is equivalent to 3/7?",
     "o": [
      "12/28",
      "7/12",
      "12/21",
      "6/7"
     ],
     "a": 0,
     "e": "Multiply numerator and denominator by 4: 3/7 = 12/28."
    },
    {
     "q": "If 4/5 = ?/35, the missing numerator is:",
     "o": [
      "25",
      "28",
      "35",
      "20"
     ],
     "a": 1,
     "e": "The denominator was multiplied by 7, so the numerator is 4 × 7 = 28."
    },
    {
     "q": "18/24 in its lowest terms is:",
     "o": [
      "2/3",
      "6/8",
      "9/12",
      "3/4"
     ],
     "a": 3,
     "e": "Divide numerator and denominator by their HCF, 6: 18/24 = 3/4."
    },
    {
     "q": "Which is the largest: 5/8, 2/3 or 7/12?",
     "o": [
      "5/8",
      "They are all equal",
      "2/3",
      "7/12"
     ],
     "a": 2,
     "e": "With denominator 24 they are 15/24, 16/24 and 14/24, so 2/3 is largest."
    },
    {
     "q": "Which is the smallest: 3/10, 2/5 or 1/4?",
     "o": [
      "3/10",
      "2/5",
      "They are all equal",
      "1/4"
     ],
     "a": 3,
     "e": "With denominator 20 they are 6/20, 8/20 and 5/20, so 1/4 is smallest."
    },
    {
     "q": "A rational number halfway between 1/3 and 1/2 is:",
     "o": [
      "1/4",
      "2/5",
      "5/12",
      "7/12"
     ],
     "a": 2,
     "e": "Halfway value = (1/3 + 1/2) ÷ 2 = (5/6) ÷ 2 = 5/12."
    },
    {
     "q": "17/5 written as a mixed number is:",
     "o": [
      "5 2/3",
      "3 2/5",
      "3 1/5",
      "2 7/5"
     ],
     "a": 1,
     "e": "17 ÷ 5 = 3 remainder 2, so 17/5 = 3 2/5."
    },
    {
     "q": "2 3/7 written as an improper fraction is:",
     "o": [
      "13/7",
      "23/7",
      "17/3",
      "17/7"
     ],
     "a": 3,
     "e": "(2 × 7 + 3)/7 = 17/7."
    },
    {
     "q": "Which statement about rational numbers is correct?",
     "o": [
      "Every integer is a rational number",
      "A rational number cannot be negative",
      "No integer is a rational number",
      "1/0 is a rational number"
     ],
     "a": 0,
     "e": "Any integer n can be written as n/1, and division by zero is not allowed."
    },
    {
     "q": "−12/18 in its lowest terms is:",
     "o": [
      "-6/9",
      "2/3",
      "-3/4",
      "-2/3"
     ],
     "a": 3,
     "e": "Divide numerator and denominator by 6: −12/18 = −2/3."
    },
    {
     "q": "What is 1/2 + 1/3 + 1/6?",
     "o": [
      "2/3",
      "1",
      "11/12",
      "5/6"
     ],
     "a": 1,
     "e": "With denominator 6: 3/6 + 2/6 + 1/6 = 6/6 = 1."
    },
    {
     "q": "On a number line, where does −3/4 lie?",
     "o": [
      "Exactly at −1",
      "Between −2 and −1",
      "Between −1 and 0",
      "Between 0 and 1"
     ],
     "a": 2,
     "e": "−3/4 is greater than −1 and less than 0, so it lies between them."
    }
   ]
  },
  {
   "n": 3,
   "title": "Chapter 3 · Decimal Numbers",
   "mcqs": [
    {
     "q": "What is 12.35 + 7.8?",
     "o": [
      "20.05",
      "21.15",
      "19.115",
      "20.15"
     ],
     "a": 3,
     "e": "Line up the decimal points: 12.35 + 7.80 = 20.15."
    },
    {
     "q": "What is 25.6 − 13.75?",
     "o": [
      "12.15",
      "11.75",
      "11.85",
      "12.85"
     ],
     "a": 2,
     "e": "25.60 − 13.75 = 11.85."
    },
    {
     "q": "What is 4.125 + 2.375?",
     "o": [
      "6.4",
      "6.505",
      "6.5",
      "7.5"
     ],
     "a": 2,
     "e": "4.125 + 2.375 = 6.500 = 6.5."
    },
    {
     "q": "What is 4.5 − 6.25?",
     "o": [
      "-1.25",
      "-2.25",
      "-1.75",
      "1.75"
     ],
     "a": 2,
     "e": "4.50 − 6.25 = −1.75."
    },
    {
     "q": "What is 2.4 × 3?",
     "o": [
      "0.72",
      "6.12",
      "72",
      "7.2"
     ],
     "a": 3,
     "e": "24 × 3 = 72, with one decimal place: 7.2."
    },
    {
     "q": "What is 1.25 × 0.4?",
     "o": [
      "5",
      "4.5",
      "0.05",
      "0.5"
     ],
     "a": 3,
     "e": "125 × 4 = 500, with three decimal places in total: 0.5."
    },
    {
     "q": "What is 0.6 × 0.7?",
     "o": [
      "4.2",
      "0.13",
      "0.042",
      "0.42"
     ],
     "a": 3,
     "e": "6 × 7 = 42, with two decimal places: 0.42."
    },
    {
     "q": "What is 7.2 ÷ 0.8?",
     "o": [
      "8",
      "90",
      "9",
      "0.9"
     ],
     "a": 2,
     "e": "7.2 ÷ 0.8 = 72 ÷ 8 = 9."
    },
    {
     "q": "What is 5.6 ÷ 4?",
     "o": [
      "0.14",
      "1.4",
      "1.6",
      "14"
     ],
     "a": 1,
     "e": "56 ÷ 4 = 14, keeping one decimal place: 1.4."
    },
    {
     "q": "What is 3.47 × 100?",
     "o": [
      "34.7",
      "347",
      "3470",
      "0.347"
     ],
     "a": 1,
     "e": "Multiplying by 100 moves the decimal point 2 places to the right."
    },
    {
     "q": "What is 850 ÷ 1000?",
     "o": [
      "8.5",
      "85",
      "0.085",
      "0.85"
     ],
     "a": 3,
     "e": "Dividing by 1000 moves the decimal point 3 places to the left."
    },
    {
     "q": "What is 0.073 × 10?",
     "o": [
      "7.3",
      "0.0073",
      "73",
      "0.73"
     ],
     "a": 3,
     "e": "Multiplying by 10 moves the decimal point 1 place to the right: 0.73."
    },
    {
     "q": "Round 7.846 to 2 decimal places.",
     "o": [
      "7.85",
      "7.84",
      "7.8",
      "7.846"
     ],
     "a": 0,
     "e": "The third decimal digit is 6, so round up: 7.85."
    },
    {
     "q": "Round 12.68 to 1 decimal place.",
     "o": [
      "13",
      "12.6",
      "12.68",
      "12.7"
     ],
     "a": 3,
     "e": "The second decimal digit is 8, so round up: 12.7."
    },
    {
     "q": "Round 9.5 to the nearest whole number.",
     "o": [
      "9",
      "95",
      "11",
      "10"
     ],
     "a": 3,
     "e": "A half rounds up, so 9.5 rounds to 10."
    },
    {
     "q": "3/8 written as a decimal is:",
     "o": [
      "0.38",
      "0.375",
      "3.8",
      "0.83"
     ],
     "a": 1,
     "e": "3 ÷ 8 = 0.375."
    },
    {
     "q": "7/20 written as a decimal is:",
     "o": [
      "0.35",
      "0.27",
      "0.7",
      "3.5"
     ],
     "a": 0,
     "e": "7/20 = 35/100 = 0.35."
    },
    {
     "q": "0.6 written as a fraction in its lowest terms is:",
     "o": [
      "6/10",
      "3/5",
      "3/10",
      "1/6"
     ],
     "a": 1,
     "e": "0.6 = 6/10 = 3/5."
    },
    {
     "q": "0.75 written as a fraction in its lowest terms is:",
     "o": [
      "7/5",
      "1/4",
      "75/100",
      "3/4"
     ],
     "a": 3,
     "e": "0.75 = 75/100 = 3/4."
    },
    {
     "q": "1.25 written as a fraction in its lowest terms is:",
     "o": [
      "1/4",
      "125/100",
      "5/4",
      "4/5"
     ],
     "a": 2,
     "e": "1.25 = 125/100 = 5/4."
    },
    {
     "q": "Which fraction gives a terminating decimal?",
     "o": [
      "3/16",
      "5/6",
      "1/3",
      "2/7"
     ],
     "a": 0,
     "e": "16 = 2^4 has only 2s as prime factors, so 3/16 = 0.1875 terminates; the others recur."
    },
    {
     "q": "The decimal expansion of 1/3 is:",
     "o": [
      "0.33 exactly",
      "0.333… (recurring)",
      "3.0",
      "0.3 exactly"
     ],
     "a": 1,
     "e": "1 ÷ 3 = 0.333…, with the digit 3 repeating forever."
    }
   ]
  },
  {
   "n": 4,
   "title": "Chapter 4 · Squares and Square Roots",
   "mcqs": [
    {
     "q": "What is 17²?",
     "o": [
      "289",
      "234",
      "272",
      "306"
     ],
     "a": 0,
     "e": "17² = 17 × 17 = 289."
    },
    {
     "q": "What is 25²?",
     "o": [
      "625",
      "650",
      "500",
      "600"
     ],
     "a": 0,
     "e": "25² = 25 × 25 = 625."
    },
    {
     "q": "What is (−9)²?",
     "o": [
      "-81",
      "81",
      "18",
      "-18"
     ],
     "a": 1,
     "e": "(−9)² = (−9) × (−9) = 81; a square is never negative."
    },
    {
     "q": "What is (3/5)²?",
     "o": [
      "3/25",
      "9/5",
      "9/25",
      "6/10"
     ],
     "a": 2,
     "e": "Square the numerator and the denominator: 9/25."
    },
    {
     "q": "What is (7/4)²?",
     "o": [
      "49/16",
      "7/16",
      "49/8",
      "14/16"
     ],
     "a": 0,
     "e": "(7/4)² = 49/16."
    },
    {
     "q": "What is (0.4)²?",
     "o": [
      "0.016",
      "0.8",
      "1.6",
      "0.16"
     ],
     "a": 3,
     "e": "0.4 × 0.4 = 0.16."
    },
    {
     "q": "What is (1.2)²?",
     "o": [
      "14.4",
      "1.44",
      "0.144",
      "2.4"
     ],
     "a": 1,
     "e": "1.2 × 1.2 = 1.44."
    },
    {
     "q": "What is √144?",
     "o": [
      "72",
      "12",
      "11",
      "14"
     ],
     "a": 1,
     "e": "12 × 12 = 144, so √144 = 12."
    },
    {
     "q": "What is √625?",
     "o": [
      "125",
      "30",
      "25",
      "15"
     ],
     "a": 2,
     "e": "25 × 25 = 625, so √625 = 25."
    },
    {
     "q": "What is √(16/25)?",
     "o": [
      "16/5",
      "8/25",
      "4/5",
      "4/25"
     ],
     "a": 2,
     "e": "Take the root of the numerator and of the denominator: 4/5."
    },
    {
     "q": "What is √0.09?",
     "o": [
      "0.9",
      "3",
      "0.3",
      "0.03"
     ],
     "a": 2,
     "e": "0.3 × 0.3 = 0.09, so √0.09 = 0.3."
    },
    {
     "q": "Using prime factorisation, 784 = 2^4 × 7^2. What is √784?",
     "o": [
      "32",
      "14",
      "28",
      "24"
     ],
     "a": 2,
     "e": "Halve each exponent: √784 = 2^2 × 7 = 28."
    },
    {
     "q": "What is √324?",
     "o": [
      "162",
      "22",
      "16",
      "18"
     ],
     "a": 3,
     "e": "18 × 18 = 324, so √324 = 18."
    },
    {
     "q": "√50 lies between which two consecutive whole numbers?",
     "o": [
      "25 and 26",
      "6 and 7",
      "8 and 9",
      "7 and 8"
     ],
     "a": 3,
     "e": "7² = 49 and 8² = 64, and 50 lies between them."
    },
    {
     "q": "√120 lies between which two consecutive whole numbers?",
     "o": [
      "10 and 11",
      "9 and 10",
      "11 and 12",
      "12 and 13"
     ],
     "a": 0,
     "e": "10² = 100 and 11² = 121, and 120 lies between them."
    },
    {
     "q": "Which of these is a perfect square?",
     "o": [
      "180",
      "196",
      "210",
      "250"
     ],
     "a": 1,
     "e": "196 = 14²; the others lie between consecutive squares."
    },
    {
     "q": "What is the smallest perfect square greater than 100?",
     "o": [
      "120",
      "110",
      "144",
      "121"
     ],
     "a": 3,
     "e": "100 = 10², so the next square is 11² = 121."
    },
    {
     "q": "12 = 2² × 3. By what smallest number should 12 be multiplied to make it a perfect square?",
     "o": [
      "4",
      "6",
      "2",
      "3"
     ],
     "a": 3,
     "e": "The factor 3 has an odd exponent, so multiply by 3: 36 = 6²."
    },
    {
     "q": "48 = 2^4 × 3. By what smallest number should 48 be divided to make it a perfect square?",
     "o": [
      "16",
      "6",
      "2",
      "3"
     ],
     "a": 3,
     "e": "Dividing by 3 removes the factor with the odd exponent: 16 = 4²."
    },
    {
     "q": "What is 99²?",
     "o": [
      "9801",
      "9900",
      "9701",
      "9000"
     ],
     "a": 0,
     "e": "99² = (100 − 1)² = 10000 − 200 + 1 = 9801."
    },
    {
     "q": "The square of any whole number ending in 5 always ends in:",
     "o": [
      "25",
      "05",
      "15",
      "50"
     ],
     "a": 0,
     "e": "For example 15² = 225 and 35² = 1225 — both end in 25."
    },
    {
     "q": "A square garden has area 196 m². What is the length of one side?",
     "o": [
      "14",
      "16",
      "12",
      "98"
     ],
     "a": 0,
     "e": "Side = √196 = 14 m, since 14 × 14 = 196."
    }
   ]
  },
  {
   "n": 5,
   "title": "Revision 1 · Numbers",
   "mcqs": [
    {
     "q": "If A = {1, 3, 5, 7, 9} and B = {5, 7, 11}, how many elements are in A ∪ B?",
     "o": [
      "6",
      "7",
      "8",
      "4"
     ],
     "a": 0,
     "e": "A ∪ B = {1, 3, 5, 7, 9, 11}, which has 6 elements."
    },
    {
     "q": "If A = {2, 4, 6, 8, 10, 12} and B = {4, 8, 12, 16}, how many elements are in A ∩ B?",
     "o": [
      "6",
      "2",
      "4",
      "3"
     ],
     "a": 3,
     "e": "The common elements are 4, 8 and 12, so A ∩ B has 3 elements."
    },
    {
     "q": "The universal set is {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12} and A = {2, 4, 6, 8, 10, 12}. How many elements are in the complement of A?",
     "o": [
      "4",
      "10",
      "6",
      "8"
     ],
     "a": 2,
     "e": "The elements not in A are 1, 3, 5, 7, 9 and 11 — 6 elements."
    },
    {
     "q": "If A = {3, 6, 9, 12, 15} and B = {6, 12, 18}, how many elements are in A but not in B?",
     "o": [
      "3",
      "2",
      "4",
      "5"
     ],
     "a": 0,
     "e": "Removing 6 and 12 from A leaves 3, 9 and 15 — 3 elements."
    },
    {
     "q": "A set has 5 elements. How many subsets does it have?",
     "o": [
      "32",
      "10",
      "16",
      "25"
     ],
     "a": 0,
     "e": "A set with n elements has 2^n subsets, so 2^5 = 32."
    },
    {
     "q": "In a class survey, 13 students play cricket, 9 play football and 5 play both. How many students play cricket or football?",
     "o": [
      "12",
      "17",
      "22",
      "19"
     ],
     "a": 1,
     "e": "13 + 9 − 5 = 17; the 5 who play both must not be counted twice."
    },
    {
     "q": "Work out 3/4 + 1/6.",
     "o": [
      "5/6",
      "1 1/6",
      "11/12",
      "1"
     ],
     "a": 2,
     "e": "Using a common denominator gives 11/12."
    },
    {
     "q": "Work out 2/5 + 3/10.",
     "o": [
      "7/10",
      "37/60",
      "19/20",
      "47/60"
     ],
     "a": 0,
     "e": "Using a common denominator gives 7/10."
    },
    {
     "q": "Work out 5/6 − 1/3.",
     "o": [
      "1/2",
      "1/3",
      "2/3",
      "5/6"
     ],
     "a": 0,
     "e": "5/6 − 2/6 = 3/6 = 1/2."
    },
    {
     "q": "Work out 2/3 × 9/10.",
     "o": [
      "3/5",
      "7/10",
      "4/5",
      "1/2"
     ],
     "a": 0,
     "e": "2/3 × 9/10 = 18/30 = 3/5 after cancelling."
    },
    {
     "q": "Work out 4/5 ÷ 2/3.",
     "o": [
      "1 3/5",
      "1 1/5",
      "1 2/5",
      "1"
     ],
     "a": 1,
     "e": "4/5 ÷ 2/3 = 4/5 × 3/2 = 12/10 = 1 1/5."
    },
    {
     "q": "Write 18/24 in its simplest form.",
     "o": [
      "3/4",
      "5/6",
      "1",
      "2/3"
     ],
     "a": 0,
     "e": "Divide numerator and denominator by their HCF, 6: 18/24 = 3/4."
    },
    {
     "q": "Work out 12.75 + 8.5.",
     "o": [
      "22.25",
      "20.25",
      "21.75",
      "21.25"
     ],
     "a": 3,
     "e": "Line up the decimal points: 12.75 + 8.50 = 21.25."
    },
    {
     "q": "Work out 30.4 − 12.75.",
     "o": [
      "16.65",
      "18.15",
      "18.65",
      "17.65"
     ],
     "a": 3,
     "e": "30.40 − 12.75 = 17.65."
    },
    {
     "q": "Work out 2.4 × 3.",
     "o": [
      "6.2",
      "7.2",
      "9.2",
      "8.2"
     ],
     "a": 1,
     "e": "24 × 3 = 72, and there is one decimal place, so 2.4 × 3 = 7.2."
    },
    {
     "q": "Work out 7.2 ÷ 4.",
     "o": [
      "0.8",
      "2.8",
      "2",
      "1.8"
     ],
     "a": 3,
     "e": "72 ÷ 4 = 18, so 7.2 ÷ 4 = 1.8."
    },
    {
     "q": "Write 0.625 as a fraction in its simplest form.",
     "o": [
      "1/2",
      "3/4",
      "7/8",
      "5/8"
     ],
     "a": 3,
     "e": "0.625 = 625/1000, which simplifies to 5/8."
    },
    {
     "q": "What is 14²?",
     "o": [
      "182",
      "196",
      "210",
      "224"
     ],
     "a": 1,
     "e": "14² = 14 × 14 = 196."
    },
    {
     "q": "What is √256?",
     "o": [
      "128",
      "18",
      "14",
      "16"
     ],
     "a": 3,
     "e": "16 × 16 = 256, so √256 = 16."
    },
    {
     "q": "What is √(9/25)?",
     "o": [
      "1",
      "4/5",
      "3/5",
      "2/5"
     ],
     "a": 2,
     "e": "√9 = 3 and √25 = 5, so √(9/25) = 3/5."
    },
    {
     "q": "What is (3/4)²?",
     "o": [
      "11/16",
      "5/8",
      "9/16",
      "1/2"
     ],
     "a": 2,
     "e": "(3/4)² = 3²/4² = 9/16."
    },
    {
     "q": "What is √1.44?",
     "o": [
      "1",
      "1.4",
      "1.2",
      "1.3"
     ],
     "a": 2,
     "e": "1.2 × 1.2 = 1.44, so √1.44 = 1.2."
    }
   ]
  },
  {
   "n": 6,
   "title": "Chapter 5 · Rate, Ratio and Proportion",
   "mcqs": [
    {
     "q": "Write the ratio 18:24 in its simplest form.",
     "o": [
      "4:3",
      "4:4",
      "3:4",
      "3:5"
     ],
     "a": 2,
     "e": "Divide both parts by their HCF, 6, to get 3:4."
    },
    {
     "q": "Write the ratio 25:35 in its simplest form.",
     "o": [
      "7:5",
      "5:7",
      "5:8",
      "6:7"
     ],
     "a": 1,
     "e": "Divide both parts by their HCF, 5, to get 5:7."
    },
    {
     "q": "Write the ratio 14:49 in its simplest form.",
     "o": [
      "7:2",
      "2:8",
      "3:7",
      "2:7"
     ],
     "a": 3,
     "e": "Divide both parts by their HCF, 7, to get 2:7."
    },
    {
     "q": "Write the ratio 12:18:30 in its simplest form.",
     "o": [
      "3:2:5",
      "2:3:4",
      "2:3:5",
      "6:9:15"
     ],
     "a": 2,
     "e": "Divide all three parts by their HCF, 6, to get 2:3:5."
    },
    {
     "q": "Express 750 g : 3 kg as a ratio in its simplest form.",
     "o": [
      "1:3",
      "1:4",
      "4:1",
      "3:4"
     ],
     "a": 1,
     "e": "Convert to the same unit first: 3 kg = 3000 g, and 750:3000 simplifies to 1:4."
    },
    {
     "q": "Find the missing value: 4:7 = 20:__.",
     "o": [
      "35",
      "30",
      "40",
      "42"
     ],
     "a": 0,
     "e": "4 was multiplied by 5 to give 20, so 7 × 5 = 35."
    },
    {
     "q": "Find the missing value: 6:11 = 18:__.",
     "o": [
      "27",
      "33",
      "44",
      "39"
     ],
     "a": 1,
     "e": "6 was multiplied by 3 to give 18, so 11 × 3 = 33."
    },
    {
     "q": "Find the missing value: 5:9 = __:36.",
     "o": [
      "25",
      "29",
      "20",
      "15"
     ],
     "a": 2,
     "e": "9 was multiplied by 4 to give 36, so 5 × 4 = 20."
    },
    {
     "q": "Rs 840 is shared between two friends in the ratio 3:5. How much does the second friend get?",
     "o": [
      "Rs 595",
      "Rs 665",
      "Rs 455",
      "Rs 525"
     ],
     "a": 3,
     "e": "Total parts = 8; one part = Rs 105, so the second share is Rs 525."
    },
    {
     "q": "Rs 1250 is shared between two friends in the ratio 2:3. How much does the first friend get?",
     "o": [
      "Rs 570",
      "Rs 500",
      "Rs 640",
      "Rs 430"
     ],
     "a": 1,
     "e": "Total parts = 5; one part = Rs 250, so the first share is Rs 500."
    },
    {
     "q": "96 marbles are shared in the ratio 5:7. How many marbles are in the smaller share?",
     "o": [
      "40",
      "32",
      "48",
      "56"
     ],
     "a": 0,
     "e": "Total parts = 12; one part = 8 marbles, so the smaller share is 5 × 8 = 40."
    },
    {
     "q": "8 notebooks cost Rs 640. What is the cost of 1 notebook?",
     "o": [
      "Rs 90",
      "Rs 100",
      "Rs 80",
      "Rs 70"
     ],
     "a": 2,
     "e": "640 ÷ 8 = 80, so 1 notebook costs Rs 80."
    },
    {
     "q": "12 litres of petrol cost Rs 1080. What is the cost of 1 litre?",
     "o": [
      "Rs 100",
      "Rs 80",
      "Rs 120",
      "Rs 90"
     ],
     "a": 3,
     "e": "1080 ÷ 12 = 90, so 1 litre costs Rs 90."
    },
    {
     "q": "7 pens cost Rs 210. What is the cost of 12 pens at the same rate?",
     "o": [
      "Rs 320",
      "Rs 440",
      "Rs 360",
      "Rs 400"
     ],
     "a": 2,
     "e": "One pen costs Rs 30, so 12 cost Rs 360."
    },
    {
     "q": "5 kg of apples cost Rs 400. What is the cost of 8 kg at the same rate?",
     "o": [
      "Rs 720",
      "Rs 640",
      "Rs 680",
      "Rs 600"
     ],
     "a": 1,
     "e": "One kg costs Rs 80, so 8 cost Rs 640."
    },
    {
     "q": "A train travels 180 km in 3 hours at a steady speed. What is its speed?",
     "o": [
      "60 km/h",
      "80 km/h",
      "50 km/h",
      "70 km/h"
     ],
     "a": 0,
     "e": "Speed = distance ÷ time = 180 ÷ 3 = 60 km/h."
    },
    {
     "q": "A car travels at 55 km/h for 4 hours. How far does it go?",
     "o": [
      "240 km",
      "220 km",
      "275 km",
      "200 km"
     ],
     "a": 1,
     "e": "Distance = speed × time = 55 × 4 = 220 km."
    },
    {
     "q": "How long does a bus travelling at 90 km/h take to cover 270 km?",
     "o": [
      "4 hours",
      "2 hours",
      "5 hours",
      "3 hours"
     ],
     "a": 3,
     "e": "Time = distance ÷ speed = 270 ÷ 90 = 3 hours."
    },
    {
     "q": "y is directly proportional to x. When x = 3, y = 12. What is y when x = 9?",
     "o": [
      "32",
      "44",
      "40",
      "36"
     ],
     "a": 3,
     "e": "y ÷ x = 12 ÷ 3 = 4, so when x = 9, y = 36."
    },
    {
     "q": "y is directly proportional to x. When x = 5, y = 15. What is y when x = 8?",
     "o": [
      "20",
      "28",
      "32",
      "24"
     ],
     "a": 3,
     "e": "y ÷ x = 15 ÷ 5 = 3, so when x = 8, y = 24."
    },
    {
     "q": "A map has scale 1:25000. A road is 4 cm long on the map. What is its real length?",
     "o": [
      "10 km",
      "2 km",
      "0.5 km",
      "1 km"
     ],
     "a": 3,
     "e": "4 × 25000 = 100000 cm = 1000 m = 1 km."
    },
    {
     "q": "Two quantities are in direct proportion. What happens to the second quantity when the first quantity is doubled?",
     "o": [
      "It is also doubled",
      "It is halved",
      "It increases by 2",
      "It stays the same"
     ],
     "a": 0,
     "e": "In direct proportion both quantities change by the same factor."
    }
   ]
  },
  {
   "n": 7,
   "title": "Chapter 6 · Financial Arithmetic",
   "mcqs": [
    {
     "q": "A shopkeeper buys a bag for Rs 850 and sells it for Rs 1020. What is the profit?",
     "o": [
      "Rs 240",
      "Rs 140",
      "Rs 170",
      "Rs 200"
     ],
     "a": 2,
     "e": "Profit = selling price − cost price = 1020 − 850 = Rs 170."
    },
    {
     "q": "A trader buys a watch for Rs 1200 and sells it for Rs 960. What is the loss?",
     "o": [
      "Rs 200",
      "Rs 240",
      "Rs 300",
      "Rs 280"
     ],
     "a": 1,
     "e": "Loss = cost price − selling price = 1200 − 960 = Rs 240."
    },
    {
     "q": "An article bought for Rs 400 is sold for Rs 500. What is the profit percent?",
     "o": [
      "25%",
      "35%",
      "20%",
      "30%"
     ],
     "a": 0,
     "e": "Profit = Rs 100; 100/400 × 100 = 25%."
    },
    {
     "q": "An article bought for Rs 250 is sold for Rs 300. What is the profit percent?",
     "o": [
      "15%",
      "25%",
      "20%",
      "30%"
     ],
     "a": 2,
     "e": "Profit = Rs 50; 50/250 × 100 = 20%."
    },
    {
     "q": "An article bought for Rs 1000 is sold for Rs 850. What is the loss percent?",
     "o": [
      "25%",
      "10%",
      "15%",
      "20%"
     ],
     "a": 2,
     "e": "Loss = Rs 150; 150/1000 × 100 = 15%."
    },
    {
     "q": "An article costs Rs 800. It is sold at a profit of 15%. What is the selling price?",
     "o": [
      "Rs 920",
      "Rs 1000",
      "Rs 960",
      "Rs 880"
     ],
     "a": 0,
     "e": "Profit = 15% of 800 = Rs 120, so the selling price is 800 + 120 = Rs 920."
    },
    {
     "q": "An article costs Rs 1500. It is sold at a loss of 10%. What is the selling price?",
     "o": [
      "Rs 1450",
      "Rs 1350",
      "Rs 1300",
      "Rs 1400"
     ],
     "a": 1,
     "e": "Loss = 10% of 1500 = Rs 150, so the selling price is 1500 − 150 = Rs 1350."
    },
    {
     "q": "An article is sold for Rs 900 at a profit of 25%. What was its cost price?",
     "o": [
      "Rs 675",
      "Rs 720",
      "Rs 765",
      "Rs 810"
     ],
     "a": 1,
     "e": "The selling price is 125% of the cost price, so the cost price is 900 × 100/125 = Rs 720."
    },
    {
     "q": "The marked price of a jacket is Rs 2000 and a discount of 15% is given. How much is the discount?",
     "o": [
      "Rs 300",
      "Rs 400",
      "Rs 250",
      "Rs 350"
     ],
     "a": 0,
     "e": "Discount = 15% of 2000 = Rs 300."
    },
    {
     "q": "The marked price of an article is Rs 2500. After a discount of 20%, what does the customer pay?",
     "o": [
      "Rs 2100",
      "Rs 2200",
      "Rs 2000",
      "Rs 1900"
     ],
     "a": 2,
     "e": "The customer pays 80% of Rs 2500 = Rs 2000."
    },
    {
     "q": "The marked price of an article is Rs 1200. After a discount of 25%, what does the customer pay?",
     "o": [
      "Rs 1000",
      "Rs 800",
      "Rs 900",
      "Rs 1100"
     ],
     "a": 2,
     "e": "The customer pays 75% of Rs 1200 = Rs 900."
    },
    {
     "q": "A television costs Rs 4000 before tax. Sales tax of 5% is added. How much is the tax?",
     "o": [
      "Rs 160",
      "Rs 300",
      "Rs 200",
      "Rs 240"
     ],
     "a": 2,
     "e": "Tax = 5% of 4000 = Rs 200."
    },
    {
     "q": "An item is priced at Rs 6000 before tax. With GST of 5% added, what is the total price?",
     "o": [
      "Rs 6450",
      "Rs 6150",
      "Rs 6300",
      "Rs 6600"
     ],
     "a": 2,
     "e": "Total = 105% of Rs 6000 = Rs 6300."
    },
    {
     "q": "An item is priced at Rs 2500 before tax. With GST of 10% added, what is the total price?",
     "o": [
      "Rs 2750",
      "Rs 2900",
      "Rs 3050",
      "Rs 2600"
     ],
     "a": 0,
     "e": "Total = 110% of Rs 2500 = Rs 2750."
    },
    {
     "q": "Find the simple interest on Rs 5000 at 6% per year for 3 years.",
     "o": [
      "Rs 800",
      "Rs 900",
      "Rs 1200",
      "Rs 1000"
     ],
     "a": 1,
     "e": "Interest = P × R × T ÷ 100 = 5000 × 6 × 3 ÷ 100 = Rs 900."
    },
    {
     "q": "Find the simple interest on Rs 12000 at 5% per year for 2 years.",
     "o": [
      "Rs 1300",
      "Rs 1500",
      "Rs 1200",
      "Rs 1100"
     ],
     "a": 2,
     "e": "Interest = P × R × T ÷ 100 = 12000 × 5 × 2 ÷ 100 = Rs 1200."
    },
    {
     "q": "Rs 4000 is invested at 5% simple interest per year for 3 years. What is the total amount at the end?",
     "o": [
      "Rs 4600",
      "Rs 4400",
      "Rs 4800",
      "Rs 5000"
     ],
     "a": 0,
     "e": "Interest = Rs 600, so the amount is 4000 + 600 = Rs 4600."
    },
    {
     "q": "Rs 8000 is invested at 4% simple interest per year for 2 years. What is the total amount at the end?",
     "o": [
      "Rs 8840",
      "Rs 8440",
      "Rs 9040",
      "Rs 8640"
     ],
     "a": 3,
     "e": "Interest = Rs 640, so the amount is 8000 + 640 = Rs 8640."
    },
    {
     "q": "A phone has a marked price of Rs 2000. A discount of 10% is given, and then GST of 5% is added to the reduced price. What is the final price?",
     "o": [
      "Rs 1980",
      "Rs 2000",
      "Rs 1890",
      "Rs 1800"
     ],
     "a": 2,
     "e": "After discount: 2000 × 90% = Rs 1800. After GST: 1800 × 105% = Rs 1890."
    },
    {
     "q": "A salesman earns 4% commission on sales of Rs 50000. How much commission does he earn?",
     "o": [
      "Rs 2500",
      "Rs 2200",
      "Rs 1800",
      "Rs 2000"
     ],
     "a": 3,
     "e": "Commission = 4% of 50000 = Rs 2000."
    },
    {
     "q": "Profit percent and loss percent are always calculated on which price?",
     "o": [
      "The cost price",
      "The selling price",
      "Either price",
      "The marked price"
     ],
     "a": 0,
     "e": "Profit % and loss % always use the cost price as the base."
    },
    {
     "q": "A discount on an article is always calculated on which price?",
     "o": [
      "The cost price",
      "The selling price",
      "The marked price",
      "The profit"
     ],
     "a": 2,
     "e": "Discount is a reduction on the marked (labelled) price."
    }
   ]
  },
  {
   "n": 8,
   "title": "Revision 2 · Arithmetic",
   "mcqs": [
    {
     "q": "Write the ratio 21:28 in its simplest form.",
     "o": [
      "4:4",
      "4:3",
      "3:4",
      "3:5"
     ],
     "a": 2,
     "e": "Divide both parts by their HCF, 7, to get 3:4."
    },
    {
     "q": "Write the ratio 9:12:15 in its simplest form.",
     "o": [
      "4:3:5",
      "9:4:5",
      "3:4:5",
      "3:4:6"
     ],
     "a": 2,
     "e": "Divide all three parts by their HCF, 3, to get 3:4:5."
    },
    {
     "q": "Find the missing value: 3:8 = 15:__.",
     "o": [
      "40",
      "35",
      "48",
      "45"
     ],
     "a": 0,
     "e": "3 was multiplied by 5 to give 15, so 8 × 5 = 40."
    },
    {
     "q": "Find the missing value: 4:11 = __:33.",
     "o": [
      "15",
      "9",
      "12",
      "19"
     ],
     "a": 2,
     "e": "11 was multiplied by 3 to give 33, so 4 × 3 = 12."
    },
    {
     "q": "Rs 720 is shared between two brothers in the ratio 4:5. How much does the second brother get?",
     "o": [
      "Rs 400",
      "Rs 520",
      "Rs 340",
      "Rs 460"
     ],
     "a": 0,
     "e": "Total parts = 9; one part = Rs 80, so the second share is 5 × 80 = Rs 400."
    },
    {
     "q": "150 cm of ribbon is cut in the ratio 2:3. How long is the longer piece?",
     "o": [
      "105",
      "75",
      "90",
      "120"
     ],
     "a": 2,
     "e": "Total parts = 5; one part = 30 cm, so the longer piece is 3 × 30 = 90."
    },
    {
     "q": "9 pens cost Rs 270. What is the cost of 5 pens at the same rate?",
     "o": [
      "Rs 210",
      "Rs 150",
      "Rs 120",
      "Rs 180"
     ],
     "a": 1,
     "e": "One pen costs Rs 30, so 5 pens cost Rs 150."
    },
    {
     "q": "15 kg of rice costs Rs 900. What is the cost of 1 kg?",
     "o": [
      "Rs 70",
      "Rs 50",
      "Rs 60",
      "Rs 80"
     ],
     "a": 2,
     "e": "900 ÷ 15 = 60, so 1 kg costs Rs 60."
    },
    {
     "q": "A cyclist covers 260 km in 4 hours at a steady speed. What is the speed?",
     "o": [
      "70 km/h",
      "60 km/h",
      "80 km/h",
      "65 km/h"
     ],
     "a": 3,
     "e": "Speed = distance ÷ time = 260 ÷ 4 = 65 km/h."
    },
    {
     "q": "y is directly proportional to x. When x = 4, y = 20. What is y when x = 9?",
     "o": [
      "45",
      "55",
      "40",
      "50"
     ],
     "a": 0,
     "e": "y ÷ x = 20 ÷ 4 = 5, so when x = 9, y = 45."
    },
    {
     "q": "A:B = 3:5 and B:C = 5:7. What is A:B:C?",
     "o": [
      "5:5:7",
      "3:5:7",
      "3:7:5",
      "3:5:5"
     ],
     "a": 1,
     "e": "The B value is 5 in both ratios, so A:B:C = 3:5:7."
    },
    {
     "q": "What is 30% of Rs 700?",
     "o": [
      "Rs 240",
      "Rs 210",
      "Rs 180",
      "Rs 280"
     ],
     "a": 1,
     "e": "30% of 700 = 30/100 × 700 = Rs 210."
    },
    {
     "q": "An article bought for Rs 600 is sold for Rs 750. What is the profit percent?",
     "o": [
      "35%",
      "20%",
      "25%",
      "30%"
     ],
     "a": 2,
     "e": "Profit = Rs 150; 150/600 × 100 = 25%."
    },
    {
     "q": "An article bought for Rs 800 is sold for Rs 680. What is the loss percent?",
     "o": [
      "15%",
      "20%",
      "10%",
      "25%"
     ],
     "a": 0,
     "e": "Loss = Rs 120; 120/800 × 100 = 15%."
    },
    {
     "q": "A cycle is bought for Rs 950 and sold for Rs 1140. What is the profit?",
     "o": [
      "Rs 150",
      "Rs 230",
      "Rs 280",
      "Rs 190"
     ],
     "a": 3,
     "e": "Profit = 1140 − 950 = Rs 190."
    },
    {
     "q": "The marked price of a fan is Rs 1800. After a discount of 10%, what does the customer pay?",
     "o": [
      "Rs 1800",
      "Rs 1710",
      "Rs 1530",
      "Rs 1620"
     ],
     "a": 3,
     "e": "The customer pays 90% of Rs 1800 = Rs 1620."
    },
    {
     "q": "A shop offers a discount of 20% on a shirt marked at Rs 1500. How much is the discount?",
     "o": [
      "Rs 300",
      "Rs 400",
      "Rs 350",
      "Rs 250"
     ],
     "a": 0,
     "e": "Discount = 20% of 1500 = Rs 300."
    },
    {
     "q": "A heater is priced at Rs 3000 before tax. With GST of 5% added, what is the total price?",
     "o": [
      "Rs 3050",
      "Rs 3150",
      "Rs 3350",
      "Rs 3250"
     ],
     "a": 1,
     "e": "Total = 105% of Rs 3000 = Rs 3150."
    },
    {
     "q": "Find the simple interest on Rs 6000 at 5% per year for 2 years.",
     "o": [
      "Rs 500",
      "Rs 600",
      "Rs 700",
      "Rs 800"
     ],
     "a": 1,
     "e": "Interest = 6000 × 5 × 2 ÷ 100 = Rs 600."
    },
    {
     "q": "Rs 5000 is invested at 4% simple interest per year for 3 years. What is the total amount at the end?",
     "o": [
      "Rs 6000",
      "Rs 5600",
      "Rs 5800",
      "Rs 5400"
     ],
     "a": 1,
     "e": "Interest = Rs 600, so the amount is 5000 + 600 = Rs 5600."
    },
    {
     "q": "A toy is sold for Rs 1250 at a profit of 25%. What was its cost price?",
     "o": [
      "Rs 1100",
      "Rs 900",
      "Rs 1000",
      "Rs 1250"
     ],
     "a": 2,
     "e": "The selling price is 125% of the cost price, so the cost price is 1250 × 100/125 = Rs 1000."
    },
    {
     "q": "In the ratio 7:9, the first term, 7, is called what?",
     "o": [
      "The antecedent",
      "The mean term",
      "The consequent",
      "The unit rate"
     ],
     "a": 0,
     "e": "The first term of a ratio is the antecedent; the second term is the consequent."
    }
   ]
  },
  {
   "n": 9,
   "title": "Chapter 7 · Algebraic Polynomials",
   "mcqs": [
    {
     "q": "What is the degree of the polynomial 5x^3 + 2x - 7?",
     "o": [
      "3",
      "2",
      "5",
      "7"
     ],
     "a": 0,
     "e": "The degree is the highest power of x. Here the highest power is x^3, so the degree is 3."
    },
    {
     "q": "What is the degree of the polynomial 4x^2 - x^4 + 3?",
     "o": [
      "6",
      "2",
      "4",
      "3"
     ],
     "a": 2,
     "e": "Write the terms in order: -x^4 + 4x^2 + 3. The highest power is x^4, so the degree is 4."
    },
    {
     "q": "In the polynomial 3x^2 - 5x + 2, the coefficient of x^2 is",
     "o": [
      "5",
      "-5",
      "3",
      "2"
     ],
     "a": 2,
     "e": "The coefficient is the number multiplying that term: 3 multiplies x^2."
    },
    {
     "q": "In the polynomial x - 6x^2 + 2, the coefficient of x^2 is",
     "o": [
      "6",
      "2",
      "-6",
      "1"
     ],
     "a": 2,
     "e": "The x^2 term is -6x^2, so its coefficient is -6 (the sign is part of the coefficient)."
    },
    {
     "q": "How many terms are there in the polynomial 3x^2 + 2x - 5?",
     "o": [
      "2",
      "5",
      "4",
      "3"
     ],
     "a": 3,
     "e": "The terms are 3x^2, 2x and -5: three terms, separated by + and - signs."
    },
    {
     "q": "How many terms are there in the polynomial 7x^3 - 2x^2 - x + 4?",
     "o": [
      "3",
      "4",
      "2",
      "5"
     ],
     "a": 1,
     "e": "The terms are 7x^3, -2x^2, -x and 4: four terms."
    },
    {
     "q": "The constant term of the polynomial 4x^2 + 3x - 9 is",
     "o": [
      "4",
      "9",
      "3",
      "-9"
     ],
     "a": 3,
     "e": "The constant term is the term with no letter in it: -9."
    },
    {
     "q": "If x = 3, find the value of the polynomial 2x + 5.",
     "o": [
      "16",
      "11",
      "10",
      "21"
     ],
     "a": 1,
     "e": "Substitute x = 3: 2 x 3 + 5 = 6 + 5 = 11."
    },
    {
     "q": "If x = 2, find the value of x^2 - 3x + 1.",
     "o": [
      "1",
      "-1",
      "-3",
      "3"
     ],
     "a": 1,
     "e": "Substitute x = 2: 4 - 6 + 1 = -1."
    },
    {
     "q": "If x = -1, find the value of 3x^2 + 2.",
     "o": [
      "8",
      "1",
      "5",
      "-1"
     ],
     "a": 2,
     "e": "Substitute x = -1: 3 x (-1)^2 + 2 = 3 x 1 + 2 = 5. Note (-1)^2 = 1."
    },
    {
     "q": "Add the polynomials: (3x + 5) + (2x - 3)",
     "o": [
      "5x + 2",
      "5x + 8",
      "x + 2",
      "5x - 2"
     ],
     "a": 0,
     "e": "Collect like terms: 3x + 2x = 5x and 5 - 3 = 2."
    },
    {
     "q": "Add the polynomials: (4x^2 + x - 2) + (x^2 - 3x + 6)",
     "o": [
      "3x^2 - 2x + 4",
      "5x^2 - 2x - 4",
      "5x^2 + 4x + 4",
      "5x^2 - 2x + 4"
     ],
     "a": 3,
     "e": "Collect like terms: 4x^2 + x^2 = 5x^2, x - 3x = -2x and -2 + 6 = 4."
    },
    {
     "q": "Subtract the polynomials: (5x + 7) - (2x + 3)",
     "o": [
      "7x + 4",
      "3x + 10",
      "3x - 4",
      "3x + 4"
     ],
     "a": 3,
     "e": "Subtract term by term: 5x - 2x = 3x and 7 - 3 = 4."
    },
    {
     "q": "Subtract the polynomials: (6x^2 - 4x) - (2x^2 + x)",
     "o": [
      "4x^2 + 5x",
      "4x^2 - 5x",
      "4x^2 - 3x",
      "8x^2 - 5x"
     ],
     "a": 1,
     "e": "Subtract term by term: 6x^2 - 2x^2 = 4x^2 and -4x - x = -5x."
    },
    {
     "q": "Multiply: 3x(2x + 5)",
     "o": [
      "6x^2 - 15x",
      "5x^2 + 15x",
      "6x^2 + 15x",
      "6x^2 + 8x"
     ],
     "a": 2,
     "e": "Multiply each term inside the bracket by 3x: 3x x 2x = 6x^2 and 3x x 5 = 15x."
    },
    {
     "q": "Multiply: -2x(x - 4)",
     "o": [
      "-2x^2 + 4x",
      "-2x^2 + 8x",
      "-2x^2 - 8x",
      "2x^2 + 8x"
     ],
     "a": 1,
     "e": "Multiply each term by -2x: -2x x x = -2x^2 and -2x x (-4) = +8x."
    },
    {
     "q": "Multiply: 3x^2 × 2x^3",
     "o": [
      "5x^5",
      "6x^5",
      "6x^6",
      "6x^3"
     ],
     "a": 1,
     "e": "Multiply the coefficients: 3 x 2 = 6. Add the powers: x^2 x x^3 = x^5."
    },
    {
     "q": "Simplify: 5x + 3y - 2x + y",
     "o": [
      "3x + 4y",
      "3x + 3y",
      "3x + 2y",
      "7x + 4y"
     ],
     "a": 0,
     "e": "Collect x terms: 5x - 2x = 3x. Collect y terms: 3y + y = 4y."
    },
    {
     "q": "Simplify: 4x^2 + 3x - x^2 + 5x",
     "o": [
      "3x^2 + 8x",
      "3x^2 + 2x",
      "5x^2 + 8x",
      "4x^2 + 8x"
     ],
     "a": 0,
     "e": "Collect like terms: 4x^2 - x^2 = 3x^2 and 3x + 5x = 8x."
    },
    {
     "q": "A polynomial with exactly two terms is called a",
     "o": [
      "Trinomial",
      "Constant",
      "Monomial",
      "Binomial"
     ],
     "a": 3,
     "e": "Bi- means two: a binomial has two terms, like 3x + 5."
    },
    {
     "q": "Which pair of terms are like terms?",
     "o": [
      "5x and 5",
      "3x and 3y",
      "4x^2 and -3x^2",
      "4x^2 and 4x"
     ],
     "a": 2,
     "e": "Like terms have exactly the same letter part: both are x^2 terms."
    },
    {
     "q": "A polynomial of degree 2 is called a",
     "o": [
      "Quadratic polynomial",
      "Linear polynomial",
      "Constant polynomial",
      "Cubic polynomial"
     ],
     "a": 0,
     "e": "Degree 1 is linear, degree 2 is quadratic and degree 3 is cubic."
    }
   ]
  },
  {
   "n": 10,
   "title": "Chapter 8 · Algebraic Identities",
   "mcqs": [
    {
     "q": "Expand using the identity: (x + 3)^2",
     "o": [
      "x^2 + 6x + 6",
      "x^2 + 6x + 9",
      "x^2 + 9",
      "x^2 + 3x + 9"
     ],
     "a": 1,
     "e": "(a + b)^2 = a^2 + 2ab + b^2, so (x + 3)^2 = x^2 + 2 x x x 3 + 9 = x^2 + 6x + 9."
    },
    {
     "q": "Expand using the identity: (x - 4)^2",
     "o": [
      "x^2 + 8x + 16",
      "x^2 - 8x + 16",
      "x^2 - 4x + 16",
      "x^2 - 16"
     ],
     "a": 1,
     "e": "(a - b)^2 = a^2 - 2ab + b^2, so (x - 4)^2 = x^2 - 8x + 16."
    },
    {
     "q": "Expand using the identity: (2x + 1)^2",
     "o": [
      "4x^2 + 2x + 1",
      "4x^2 + 1",
      "2x^2 + 4x + 1",
      "4x^2 + 4x + 1"
     ],
     "a": 3,
     "e": "(2x + 1)^2 = (2x)^2 + 2 x 2x x 1 + 1 = 4x^2 + 4x + 1."
    },
    {
     "q": "Expand using the identity: (3x - 2)^2",
     "o": [
      "9x^2 - 12x + 4",
      "9x^2 + 12x + 4",
      "9x^2 - 4",
      "3x^2 - 12x + 4"
     ],
     "a": 0,
     "e": "(3x - 2)^2 = (3x)^2 - 2 x 3x x 2 + 4 = 9x^2 - 12x + 4."
    },
    {
     "q": "Expand using the identity: (x + 5)(x - 5)",
     "o": [
      "x^2 - 5",
      "x^2 - 25",
      "x^2 - 10x - 25",
      "x^2 + 25"
     ],
     "a": 1,
     "e": "(a + b)(a - b) = a^2 - b^2, so (x + 5)(x - 5) = x^2 - 25."
    },
    {
     "q": "Expand using the identity: (2x + 3)(2x - 3)",
     "o": [
      "2x^2 - 9",
      "4x^2 - 12x - 9",
      "4x^2 - 9",
      "4x^2 + 9"
     ],
     "a": 2,
     "e": "(2x + 3)(2x - 3) = (2x)^2 - 3^2 = 4x^2 - 9."
    },
    {
     "q": "Expand: (x + 2)(x + 7)",
     "o": [
      "x^2 + 14",
      "x^2 + 9x + 14",
      "x^2 + 9x + 9",
      "x^2 + 5x + 14"
     ],
     "a": 1,
     "e": "(x + a)(x + b) = x^2 + (a + b)x + ab: x^2 + (2 + 7)x + 2 x 7 = x^2 + 9x + 14."
    },
    {
     "q": "Expand: (x - 3)(x + 5)",
     "o": [
      "x^2 + 8x - 15",
      "x^2 + 2x + 15",
      "x^2 + 2x - 15",
      "x^2 - 2x - 15"
     ],
     "a": 2,
     "e": "(x - 3)(x + 5) = x^2 + (-3 + 5)x + (-3)(5) = x^2 + 2x - 15."
    },
    {
     "q": "Use the identity (100 + 2)^2 to calculate 102^2.",
     "o": [
      "10004",
      "10404",
      "10400",
      "10204"
     ],
     "a": 1,
     "e": "102^2 = 100^2 + 2 x 100 x 2 + 2^2 = 10000 + 400 + 4 = 10404."
    },
    {
     "q": "Use the identity (100 - 1)^2 to calculate 99^2.",
     "o": [
      "9801",
      "9800",
      "9901",
      "10001"
     ],
     "a": 0,
     "e": "99^2 = 100^2 - 2 x 100 x 1 + 1^2 = 10000 - 200 + 1 = 9801."
    },
    {
     "q": "Use the identity (100 + 5)^2 to calculate 105^2.",
     "o": [
      "11525",
      "10225",
      "11025",
      "11005"
     ],
     "a": 2,
     "e": "105^2 = 100^2 + 2 x 100 x 5 + 5^2 = 10000 + 1000 + 25 = 11025."
    },
    {
     "q": "Use the identity (50 + 1)(50 - 1) to calculate 51 × 49.",
     "o": [
      "2599",
      "2500",
      "2499",
      "2401"
     ],
     "a": 2,
     "e": "51 x 49 = 50^2 - 1^2 = 2500 - 1 = 2499."
    },
    {
     "q": "Use the identity (100 + 3)(100 - 3) to calculate 103 × 97.",
     "o": [
      "9991",
      "9909",
      "9999",
      "10000"
     ],
     "a": 0,
     "e": "103 x 97 = 100^2 - 3^2 = 10000 - 9 = 9991."
    },
    {
     "q": "Use the identity (50 - 2)^2 to calculate 48^2.",
     "o": [
      "2404",
      "2304",
      "2504",
      "2340"
     ],
     "a": 1,
     "e": "48^2 = 50^2 - 2 x 50 x 2 + 2^2 = 2500 - 200 + 4 = 2304."
    },
    {
     "q": "In the expansion of (x + 6)^2, the coefficient of x is",
     "o": [
      "36",
      "3",
      "12",
      "6"
     ],
     "a": 2,
     "e": "(x + 6)^2 = x^2 + 12x + 36. The middle term is 2 x x x 6 = 12x, so the coefficient is 12."
    },
    {
     "q": "Expand using the identity: (y + 3)^2",
     "o": [
      "y^2 - 6y + 9",
      "y^2 + 3y + 9",
      "y^2 + 6y + 9",
      "y^2 + 9"
     ],
     "a": 2,
     "e": "(y + 3)^2 = y^2 + 2 x y x 3 + 9 = y^2 + 6y + 9."
    },
    {
     "q": "Expand: (x - 1)(x - 6)",
     "o": [
      "x^2 + 7x + 6",
      "x^2 - 5x + 6",
      "x^2 - 7x + 6",
      "x^2 - 7x - 6"
     ],
     "a": 2,
     "e": "(x - 1)(x - 6) = x^2 + (-1 - 6)x + (-1)(-6) = x^2 - 7x + 6."
    },
    {
     "q": "Expand using the identity: (4x - 1)^2",
     "o": [
      "16x^2 - 4x + 1",
      "4x^2 - 8x + 1",
      "16x^2 + 1",
      "16x^2 - 8x + 1"
     ],
     "a": 3,
     "e": "(4x - 1)^2 = (4x)^2 - 2 x 4x x 1 + 1 = 16x^2 - 8x + 1."
    },
    {
     "q": "Expand: (x + 8)(x - 3)",
     "o": [
      "x^2 - 5x - 24",
      "x^2 + 5x + 24",
      "x^2 + 5x - 24",
      "x^2 + 11x - 24"
     ],
     "a": 2,
     "e": "(x + 8)(x - 3) = x^2 + (8 - 3)x + (8)(-3) = x^2 + 5x - 24."
    },
    {
     "q": "The identity (a + b)^2 is equal to",
     "o": [
      "a^2 + b^2",
      "2a^2 + 2b^2",
      "a^2 - 2ab + b^2",
      "a^2 + 2ab + b^2"
     ],
     "a": 3,
     "e": "Squaring a sum gives three terms: a^2, the middle term 2ab, and b^2."
    },
    {
     "q": "The identity (a + b)(a - b) is equal to",
     "o": [
      "a^2 - b^2",
      "a^2 - 2ab - b^2",
      "(a - b)^2",
      "a^2 + b^2"
     ],
     "a": 0,
     "e": "The middle terms cancel: (a + b)(a - b) = a^2 - b^2, a difference of two squares."
    },
    {
     "q": "Which identity is most useful for calculating 101 × 99?",
     "o": [
      "101 × 99 = 101 × 100 + 99",
      "(100 - 1)^2 = 100^2 - 2 × 100 + 1",
      "(100 + 1)^2 = 100^2 + 2 × 100 + 1",
      "(100 + 1)(100 - 1) = 100^2 - 1^2"
     ],
     "a": 3,
     "e": "101 and 99 are 1 more and 1 less than 100, so the difference-of-squares identity applies."
    }
   ]
  },
  {
   "n": 11,
   "title": "Chapter 9 · Factorisation of Algebraic Expressions",
   "mcqs": [
    {
     "q": "Factorise fully: 6x + 9",
     "o": [
      "3(2x + 3)",
      "3(3x + 3)",
      "6(x + 3)",
      "3(2x + 9)"
     ],
     "a": 0,
     "e": "The HCF of 6x and 9 is 3. Taking 3 out: 6x + 9 = 3(2x + 3)."
    },
    {
     "q": "Factorise fully: 4x^2 + 8x",
     "o": [
      "4x(x + 8)",
      "4x(x + 2)",
      "4x(2x + 2)",
      "2x(2x + 8)"
     ],
     "a": 1,
     "e": "The HCF of 4x^2 and 8x is 4x. Taking 4x out: 4x(x + 2)."
    },
    {
     "q": "Factorise fully: 10x - 15",
     "o": [
      "5(2x - 3)",
      "10(x - 5)",
      "5(2x + 3)",
      "5(2x - 15)"
     ],
     "a": 0,
     "e": "The HCF of 10x and 15 is 5. Taking 5 out: 5(2x - 3)."
    },
    {
     "q": "Factorise fully: 3x^2 - 6x",
     "o": [
      "3x(x - 2)",
      "3(x^2 - 2)",
      "x(3x - 2)",
      "3x(x - 6)"
     ],
     "a": 0,
     "e": "The HCF of 3x^2 and 6x is 3x. Taking 3x out: 3x(x - 2)."
    },
    {
     "q": "Factorise fully: 12x + 18y",
     "o": [
      "6(3x + 2y)",
      "18(2x + 3y)",
      "6(2x + 3y)",
      "12(x + 3y)"
     ],
     "a": 2,
     "e": "The HCF of 12x and 18y is 6. Taking 6 out: 6(2x + 3y)."
    },
    {
     "q": "Factorise fully: 8x^3 + 4x^2",
     "o": [
      "4x^2(2x + 4)",
      "4x(2x^2 + 1)",
      "8x^2(x + 1)",
      "4x^2(2x + 1)"
     ],
     "a": 3,
     "e": "The HCF of 8x^3 and 4x^2 is 4x^2. Taking 4x^2 out: 4x^2(2x + 1)."
    },
    {
     "q": "Factorise by grouping: xy + 2x + y + 2",
     "o": [
      "(x + 1)(y + 2)",
      "(x + 2)(y + 1)",
      "(x + 1)(y - 2)",
      "(x - 1)(y + 2)"
     ],
     "a": 0,
     "e": "Group: x(y + 2) + 1(y + 2) = (x + 1)(y + 2)."
    },
    {
     "q": "Factorise by grouping: xy - 3x + 2y - 6",
     "o": [
      "(x - 2)(y - 3)",
      "(x + 2)(y - 3)",
      "(x - 3)(y + 2)",
      "(x + 2)(y + 3)"
     ],
     "a": 1,
     "e": "Group: x(y - 3) + 2(y - 3) = (x + 2)(y - 3)."
    },
    {
     "q": "Factorise by grouping: px + qx + py + qy",
     "o": [
      "(p + q)(x + y)",
      "(p + x)(q + y)",
      "(p + q)(x - y)",
      "(p - q)(x + y)"
     ],
     "a": 0,
     "e": "Group: x(p + q) + y(p + q) = (p + q)(x + y)."
    },
    {
     "q": "Factorise by grouping: 2xy + 4x + y + 2",
     "o": [
      "(2x + 1)(y + 2)",
      "(x + 1)(2y + 2)",
      "(2x + 1)(y - 2)",
      "(2x + 2)(y + 1)"
     ],
     "a": 0,
     "e": "Group: 2x(y + 2) + 1(y + 2) = (2x + 1)(y + 2)."
    },
    {
     "q": "Factorise fully: x^2 - 16",
     "o": [
      "(x + 4)(x - 4)",
      "(x + 4)^2",
      "(x - 4)^2",
      "(x + 8)(x - 2)"
     ],
     "a": 0,
     "e": "x^2 - 16 = x^2 - 4^2, a difference of two squares: (x + 4)(x - 4)."
    },
    {
     "q": "Factorise fully: x^2 - 49",
     "o": [
      "(x + 7)^2",
      "(x + 49)(x - 1)",
      "(x + 7)(x - 7)",
      "(x - 7)^2"
     ],
     "a": 2,
     "e": "x^2 - 49 = x^2 - 7^2, a difference of two squares: (x + 7)(x - 7)."
    },
    {
     "q": "Factorise fully: 9x^2 - 25",
     "o": [
      "(3x - 5)^2",
      "(3x + 25)(3x - 1)",
      "(9x + 5)(x - 5)",
      "(3x + 5)(3x - 5)"
     ],
     "a": 3,
     "e": "9x^2 - 25 = (3x)^2 - 5^2, a difference of two squares: (3x + 5)(3x - 5)."
    },
    {
     "q": "Factorise fully: 4x^2 - 1",
     "o": [
      "(2x + 1)(2x - 1)",
      "(2x + 1)^2",
      "(4x + 1)(x - 1)",
      "(2x - 1)^2"
     ],
     "a": 0,
     "e": "4x^2 - 1 = (2x)^2 - 1^2, a difference of two squares: (2x + 1)(2x - 1)."
    },
    {
     "q": "Factorise fully: y^2 - 81",
     "o": [
      "(y + 27)(y - 3)",
      "(y + 9)^2",
      "(y - 9)^2",
      "(y + 9)(y - 9)"
     ],
     "a": 3,
     "e": "y^2 - 81 = y^2 - 9^2, a difference of two squares: (y + 9)(y - 9)."
    },
    {
     "q": "Factorise fully: x^2 + 6x + 9",
     "o": [
      "(x + 3)(x - 3)",
      "(x - 3)^2",
      "(x + 3)^2",
      "(x + 9)^2"
     ],
     "a": 2,
     "e": "x^2 + 6x + 9 = x^2 + 2 x x x 3 + 3^2, a perfect square: (x + 3)^2."
    },
    {
     "q": "Factorise fully: x^2 - 10x + 25",
     "o": [
      "(x - 25)^2",
      "(x - 5)(x + 5)",
      "(x - 5)^2",
      "(x + 5)^2"
     ],
     "a": 2,
     "e": "x^2 - 10x + 25 = x^2 - 2 x x x 5 + 5^2, a perfect square: (x - 5)^2."
    },
    {
     "q": "Factorise fully: 4x^2 + 12x + 9",
     "o": [
      "(4x + 3)^2",
      "(2x - 3)^2",
      "(2x + 9)^2",
      "(2x + 3)^2"
     ],
     "a": 3,
     "e": "4x^2 + 12x + 9 = (2x)^2 + 2 x 2x x 3 + 3^2, a perfect square: (2x + 3)^2."
    },
    {
     "q": "Factorise fully: x^2 + 5x + 6",
     "o": [
      "(x + 2)(x - 3)",
      "(x - 2)(x - 3)",
      "(x + 2)(x + 3)",
      "(x + 1)(x + 6)"
     ],
     "a": 2,
     "e": "Find two numbers that multiply to 6 and add to 5: 2 and 3. So (x + 2)(x + 3)."
    },
    {
     "q": "Factorise fully: x^2 - 7x + 12",
     "o": [
      "(x - 2)(x - 6)",
      "(x - 3)(x + 4)",
      "(x - 3)(x - 4)",
      "(x + 3)(x + 4)"
     ],
     "a": 2,
     "e": "Find two numbers that multiply to 12 and add to -7: -3 and -4. So (x - 3)(x - 4)."
    },
    {
     "q": "Factorise fully: x^2 + 2x - 15",
     "o": [
      "(x + 5)(x + 3)",
      "(x - 5)(x + 3)",
      "(x + 5)(x - 3)",
      "(x - 5)(x - 3)"
     ],
     "a": 2,
     "e": "Find two numbers that multiply to -15 and add to 2: 5 and -3. So (x + 5)(x - 3)."
    },
    {
     "q": "Which of these expressions is a difference of two squares?",
     "o": [
      "x^2 - 5x",
      "x^2 + 25",
      "x^2 - 25",
      "(x - 5)^2"
     ],
     "a": 2,
     "e": "A difference of two squares is one square subtracted from another: x^2 - 5^2."
    }
   ]
  },
  {
   "n": 12,
   "title": "Chapter 10 · Linear Equations",
   "mcqs": [
    {
     "q": "Solve the equation: x + 8 = 15",
     "o": [
      "x = 8",
      "x = 7",
      "x = 15",
      "x = 23"
     ],
     "a": 1,
     "e": "Subtract 8 from both sides: x = 15 - 8 = 7."
    },
    {
     "q": "Solve the equation: x - 6 = 11",
     "o": [
      "x = 17",
      "x = 6",
      "x = 5",
      "x = -17"
     ],
     "a": 0,
     "e": "Add 6 to both sides: x = 11 + 6 = 17."
    },
    {
     "q": "Solve the equation: 5x = 35",
     "o": [
      "x = 175",
      "x = 30",
      "x = 40",
      "x = 7"
     ],
     "a": 3,
     "e": "Divide both sides by 5: x = 35/5 = 7."
    },
    {
     "q": "Solve the equation: x/3 = 7",
     "o": [
      "x = 21",
      "x = 4",
      "x = 10",
      "x = 63"
     ],
     "a": 0,
     "e": "Multiply both sides by 3: x = 7 x 3 = 21."
    },
    {
     "q": "Solve the equation: 9x = 54",
     "o": [
      "x = 63",
      "x = 9",
      "x = 6",
      "x = 45"
     ],
     "a": 2,
     "e": "Divide both sides by 9: x = 54/9 = 6."
    },
    {
     "q": "Solve the equation: 2x + 5 = 17",
     "o": [
      "x = 11",
      "x = 6",
      "x = 5",
      "x = 22"
     ],
     "a": 1,
     "e": "Subtract 5: 2x = 12. Divide by 2: x = 6."
    },
    {
     "q": "Solve the equation: 3x - 4 = 20",
     "o": [
      "x = 16",
      "x = 6",
      "x = 24",
      "x = 8"
     ],
     "a": 3,
     "e": "Add 4: 3x = 24. Divide by 3: x = 8."
    },
    {
     "q": "Solve the equation: 5x + 3 = 28",
     "o": [
      "x = 6",
      "x = 25",
      "x = 31",
      "x = 5"
     ],
     "a": 3,
     "e": "Subtract 3: 5x = 25. Divide by 5: x = 5."
    },
    {
     "q": "Solve the equation: x/2 + 3 = 9",
     "o": [
      "x = 6",
      "x = 12",
      "x = 24",
      "x = 3"
     ],
     "a": 1,
     "e": "Subtract 3: x/2 = 6. Multiply by 2: x = 12."
    },
    {
     "q": "Solve the equation: 7 - 2x = 1",
     "o": [
      "x = 3",
      "x = 6",
      "x = 4",
      "x = -3"
     ],
     "a": 0,
     "e": "Subtract 7: -2x = -6. Divide by -2: x = 3."
    },
    {
     "q": "Solve the equation: 4x - 9 = 2x + 5",
     "o": [
      "x = 2",
      "x = 7",
      "x = -7",
      "x = 14"
     ],
     "a": 1,
     "e": "Collect x terms: 4x - 2x = 5 + 9, so 2x = 14 and x = 7."
    },
    {
     "q": "Solve the equation: 2(x + 3) = 16",
     "o": [
      "x = 13",
      "x = 8",
      "x = 5",
      "x = 6"
     ],
     "a": 2,
     "e": "Divide by 2: x + 3 = 8. Subtract 3: x = 5."
    },
    {
     "q": "Solve the equation: 3(x - 2) = 21",
     "o": [
      "x = 23",
      "x = 5",
      "x = 7",
      "x = 9"
     ],
     "a": 3,
     "e": "Divide by 3: x - 2 = 7. Add 2: x = 9."
    },
    {
     "q": "Solve the equation: 5(2x - 1) = 35",
     "o": [
      "x = 4",
      "x = 40",
      "x = 3",
      "x = 7"
     ],
     "a": 0,
     "e": "Expand: 10x - 5 = 35. Add 5: 10x = 40. Divide by 10: x = 4."
    },
    {
     "q": "Solve the equation: 4(x - 1) - 2 = 18",
     "o": [
      "x = 24",
      "x = 4",
      "x = 6",
      "x = 5"
     ],
     "a": 2,
     "e": "Expand: 4x - 4 - 2 = 18, so 4x - 6 = 18. Add 6: 4x = 24, so x = 6."
    },
    {
     "q": "Solve the equation: (x + 2)/3 = 4",
     "o": [
      "x = 10",
      "x = 6",
      "x = 14",
      "x = 2"
     ],
     "a": 0,
     "e": "Multiply by 3: x + 2 = 12. Subtract 2: x = 10."
    },
    {
     "q": "Solve the equation: 2x/5 = 8",
     "o": [
      "x = 40",
      "x = 10",
      "x = 20",
      "x = 16"
     ],
     "a": 2,
     "e": "Multiply both sides by 5: 2x = 40. Divide by 2: x = 20."
    },
    {
     "q": "Solve the equation: x/4 - 2 = 6",
     "o": [
      "x = 8",
      "x = 24",
      "x = 32",
      "x = 16"
     ],
     "a": 2,
     "e": "Add 2: x/4 = 8. Multiply by 4: x = 32."
    },
    {
     "q": "A number is multiplied by 4 and then 3 is added. The result is 27. Form the equation 4x + 3 = 27 and solve it to find the number.",
     "o": [
      "x = 30",
      "x = 6",
      "x = 9",
      "x = 24"
     ],
     "a": 1,
     "e": "Subtract 3: 4x = 24. Divide by 4: x = 6."
    },
    {
     "q": "The original price of a bag is Rs x. After a discount of Rs 50 it sells for Rs 230. Solve x - 50 = 230 to find the original price.",
     "o": [
      "x = 280",
      "x = 180",
      "x = 50",
      "x = 230"
     ],
     "a": 0,
     "e": "Add 50 to both sides: x = 230 + 50 = 280, so the bag originally cost Rs 280."
    },
    {
     "q": "Half of a number, plus 4, equals 11. Form the equation x/2 + 4 = 11 and solve it to find the number.",
     "o": [
      "x = 22",
      "x = 30",
      "x = 7",
      "x = 14"
     ],
     "a": 3,
     "e": "Subtract 4: x/2 = 7. Multiply by 2: x = 14."
    },
    {
     "q": "To solve the equation 3x = 18, you should",
     "o": [
      "Divide both sides by 3",
      "Multiply both sides by 3",
      "Subtract 3 from both sides",
      "Add 3 to both sides"
     ],
     "a": 0,
     "e": "Dividing by 3 is the inverse of multiplying by 3: x = 18/3 = 6."
    }
   ]
  },
  {
   "n": 13,
   "title": "Revision 3 · Algebra",
   "mcqs": [
    {
     "q": "What is the value of 3x + 5 when x = 4?",
     "o": [
      "14",
      "12",
      "20",
      "17"
     ],
     "a": 3,
     "e": "Substitute x = 4: 3 × 4 + 5 = 12 + 5 = 17."
    },
    {
     "q": "What is the value of x² + 2x + 1 when x = 3?",
     "o": [
      "18",
      "14",
      "12",
      "16"
     ],
     "a": 3,
     "e": "Substitute x = 3: 9 + 6 + 1 = 16."
    },
    {
     "q": "What is the value of 2x² − x when x = 5?",
     "o": [
      "55",
      "50",
      "45",
      "40"
     ],
     "a": 2,
     "e": "Substitute x = 5: 2 × 25 − 5 = 50 − 5 = 45."
    },
    {
     "q": "Solve the equation 5x = 35.",
     "o": [
      "7",
      "5",
      "8",
      "6"
     ],
     "a": 0,
     "e": "Divide both sides by 5: x = 35 ÷ 5 = 7."
    },
    {
     "q": "Solve the equation 3x + 4 = 19.",
     "o": [
      "4",
      "7",
      "6",
      "5"
     ],
     "a": 3,
     "e": "3x = 19 − 4 = 15, so x = 15 ÷ 3 = 5."
    },
    {
     "q": "Solve the equation 2x − 7 = 9.",
     "o": [
      "1",
      "8",
      "7",
      "9"
     ],
     "a": 1,
     "e": "2x = 9 + 7 = 16, so x = 16 ÷ 2 = 8."
    },
    {
     "q": "Solve the equation x ÷ 3 = 6.",
     "o": [
      "3",
      "2",
      "18",
      "9"
     ],
     "a": 2,
     "e": "Multiply both sides by 3: x = 6 × 3 = 18."
    },
    {
     "q": "In the expansion of (x + 3)(x + 5), what is the coefficient of x?",
     "o": [
      "3",
      "15",
      "5",
      "8"
     ],
     "a": 3,
     "e": "(x + 3)(x + 5) = x² + (3 + 5)x + 15, so the coefficient of x is 8."
    },
    {
     "q": "In the expansion of (x + 3)(x + 5), what is the constant term?",
     "o": [
      "15",
      "5",
      "3",
      "8"
     ],
     "a": 0,
     "e": "The constant term is 3 × 5 = 15."
    },
    {
     "q": "What is the constant term in the expansion of (x + 6)²?",
     "o": [
      "12",
      "36",
      "6",
      "18"
     ],
     "a": 1,
     "e": "(x + 6)² = x² + 12x + 36, so the constant term is 6² = 36."
    },
    {
     "q": "What is the coefficient of x in the expansion of (x + 7)²?",
     "o": [
      "21",
      "7",
      "14",
      "49"
     ],
     "a": 2,
     "e": "(x + 7)² = x² + 2 × 7x + 49, so the coefficient of x is 14."
    },
    {
     "q": "Using the difference of squares, what is 9² − 4²?",
     "o": [
      "25",
      "65",
      "45",
      "77"
     ],
     "a": 1,
     "e": "9² − 4² = 81 − 16 = 65."
    },
    {
     "q": "When (4x + 3) + (2x + 5) is simplified, what is the coefficient of x?",
     "o": [
      "4",
      "6",
      "8",
      "2"
     ],
     "a": 1,
     "e": "Add the like terms: 4x + 2x = 6x."
    },
    {
     "q": "When (3x + 7) + (5x + 2) is simplified, what is the constant term?",
     "o": [
      "9",
      "2",
      "5",
      "7"
     ],
     "a": 0,
     "e": "Add the constant terms: 7 + 2 = 9."
    },
    {
     "q": "When (7x + 10) − (3x + 4) is simplified, what is the coefficient of x?",
     "o": [
      "3",
      "7",
      "4",
      "10"
     ],
     "a": 2,
     "e": "Subtract the like terms: 7x − 3x = 4x."
    },
    {
     "q": "Factorising, 8x + 12 = 4(2x + __). What number goes in the blank?",
     "o": [
      "6",
      "12",
      "3",
      "4"
     ],
     "a": 2,
     "e": "12 ÷ 4 = 3, so 8x + 12 = 4(2x + 3)."
    },
    {
     "q": "What is the degree of the polynomial 5x⁴ + 3x² − x + 2?",
     "o": [
      "5",
      "3",
      "4",
      "2"
     ],
     "a": 2,
     "e": "The degree is the highest power of x, which is 4."
    },
    {
     "q": "How many terms are there in the expression 4a + 7b − 3?",
     "o": [
      "3",
      "4",
      "1",
      "2"
     ],
     "a": 0,
     "e": "The terms 4a, 7b and −3 are separated by + and − signs, so there are 3 terms."
    },
    {
     "q": "A polynomial with exactly one term is called:",
     "o": [
      "A trinomial",
      "A binomial",
      "An equation",
      "A monomial"
     ],
     "a": 3,
     "e": "Mono- means one, so a one-term polynomial is a monomial."
    },
    {
     "q": "Factorisation is the reverse process of:",
     "o": [
      "Estimation",
      "Substitution",
      "Simplification of fractions",
      "Expansion"
     ],
     "a": 3,
     "e": "Expanding brackets multiplies out; factorising puts the brackets back."
    },
    {
     "q": "Which pair consists of like terms?",
     "o": [
      "3x and −5x",
      "3x and 3y",
      "4x and 4x²",
      "2a and 2"
     ],
     "a": 0,
     "e": "Like terms have exactly the same variable part: 3x and −5x are both in x."
    },
    {
     "q": "An identity is an equation that is:",
     "o": [
      "True for every value of the variable",
      "True only when the variable is 0",
      "True for only one value of the variable",
      "Never true"
     ],
     "a": 0,
     "e": "Unlike an ordinary equation, an identity holds for all values."
    }
   ]
  },
  {
   "n": 14,
   "title": "Chapter 11 · Lines and Angles",
   "mcqs": [
    {
     "q": "What is the complement of 42°?",
     "o": [
      "58°",
      "48°",
      "38°",
      "138°"
     ],
     "a": 1,
     "e": "Complementary angles add to 90°: 90° − 42° = 48°."
    },
    {
     "q": "What is the supplement of 127°?",
     "o": [
      "63°",
      "53°",
      "73°",
      "43°"
     ],
     "a": 1,
     "e": "Supplementary angles add to 180°: 180° − 127° = 53°."
    },
    {
     "q": "What is the complement of 71°?",
     "o": [
      "19°",
      "9°",
      "109°",
      "29°"
     ],
     "a": 0,
     "e": "90° − 71° = 19°."
    },
    {
     "q": "What is the supplement of 89°?",
     "o": [
      "81°",
      "91°",
      "101°",
      "11°"
     ],
     "a": 1,
     "e": "180° − 89° = 91°."
    },
    {
     "q": "Three angles on a straight line are 55°, 65° and x°. What is x?",
     "o": [
      "70°",
      "50°",
      "120°",
      "60°"
     ],
     "a": 3,
     "e": "Angles on a straight line add to 180°: x = 180° − 55° − 65° = 60°."
    },
    {
     "q": "Angles around a point are 100°, 110°, 90° and x°. What is x?",
     "o": [
      "60°",
      "80°",
      "70°",
      "50°"
     ],
     "a": 0,
     "e": "Angles at a point add to 360°: x = 360° − 100° − 110° − 90° = 60°."
    },
    {
     "q": "Two straight lines cross. One angle formed is 134°. What is the angle vertically opposite it?",
     "o": [
      "46°",
      "134°",
      "124°",
      "56°"
     ],
     "a": 1,
     "e": "Vertically opposite angles are equal, so it is also 134°."
    },
    {
     "q": "A transversal cuts two parallel lines. One corresponding angle is 68°. What is the corresponding angle in the matching position on the other line?",
     "o": [
      "112°",
      "58°",
      "68°",
      "78°"
     ],
     "a": 2,
     "e": "Corresponding angles between parallel lines are equal."
    },
    {
     "q": "A transversal cuts two parallel lines and one alternate interior angle is 112°. What is the other alternate interior angle?",
     "o": [
      "122°",
      "102°",
      "68°",
      "112°"
     ],
     "a": 3,
     "e": "Alternate interior angles between parallel lines are equal."
    },
    {
     "q": "Two interior angles lie on the same side of a transversal cutting parallel lines. One is 95°. What is the other?",
     "o": [
      "75°",
      "95°",
      "85°",
      "105°"
     ],
     "a": 2,
     "e": "Co-interior angles add to 180°: 180° − 95° = 85°."
    },
    {
     "q": "The smaller angle at a point on a diagram is 75°. What is the reflex angle at the same point?",
     "o": [
      "75°",
      "105°",
      "285°",
      "255°"
     ],
     "a": 2,
     "e": "Angles at a point add to 360°: 360° − 75° = 285°."
    },
    {
     "q": "Two supplementary angles are in the ratio 4 : 5. What is the larger angle?",
     "o": [
      "120°",
      "90°",
      "80°",
      "100°"
     ],
     "a": 3,
     "e": "The parts add to 180°; the larger share is 5/9 × 180° = 100°."
    },
    {
     "q": "Two complementary angles are in the ratio 1 : 2. What is the larger angle?",
     "o": [
      "30°",
      "45°",
      "90°",
      "60°"
     ],
     "a": 3,
     "e": "The parts add to 90°; the larger share is 2/3 × 90° = 60°."
    },
    {
     "q": "A ray bisects an angle of 148°. What is the size of each part?",
     "o": [
      "74°",
      "64°",
      "84°",
      "148°"
     ],
     "a": 0,
     "e": "A bisector halves the angle: 148° ÷ 2 = 74°."
    },
    {
     "q": "An angle is twice its complement. What is the angle?",
     "o": [
      "90°",
      "30°",
      "60°",
      "45°"
     ],
     "a": 2,
     "e": "If the complement is c, then 2c + c = 90°, so c = 30° and the angle is 2 × 30° = 60°."
    },
    {
     "q": "Two angles on a straight line are in the ratio 1 : 3. What is the larger angle?",
     "o": [
      "90°",
      "45°",
      "135°",
      "120°"
     ],
     "a": 2,
     "e": "The parts add to 180°; the larger share is 3/4 × 180° = 135°."
    },
    {
     "q": "A ray bisects an angle of 96°. What is the size of each part?",
     "o": [
      "42°",
      "48°",
      "52°",
      "96°"
     ],
     "a": 1,
     "e": "96° ÷ 2 = 48°."
    },
    {
     "q": "Adjacent angles are two angles that share:",
     "o": [
      "A common vertex and a common arm",
      "Only a common area",
      "A common area but no vertex",
      "No common point at all"
     ],
     "a": 0,
     "e": "Adjacent angles sit side by side at the same vertex, sharing one arm."
    },
    {
     "q": "When two straight lines cross, the angles opposite each other are:",
     "o": [
      "Supplementary only",
      "Always right angles",
      "Complementary",
      "Equal"
     ],
     "a": 3,
     "e": "Vertically opposite angles formed by crossing lines are always equal."
    },
    {
     "q": "A pair of angles whose sum is 90° is called:",
     "o": [
      "Supplementary angles",
      "Vertically opposite angles",
      "Adjacent angles",
      "Complementary angles"
     ],
     "a": 3,
     "e": "Complementary angles add up to 90°."
    },
    {
     "q": "Two parallel lines in the same plane:",
     "o": [
      "Never meet",
      "Meet at one point",
      "Always cross at 90°",
      "Meet at two points"
     ],
     "a": 0,
     "e": "Parallel lines stay the same distance apart and never meet."
    },
    {
     "q": "A transversal is a line that:",
     "o": [
      "Joins two vertices of a triangle",
      "Divides a circle into two equal parts",
      "Cuts two or more other lines",
      "Has no endpoints at all"
     ],
     "a": 2,
     "e": "A transversal crosses across other lines, forming corresponding and alternate angles."
    }
   ]
  },
  {
   "n": 15,
   "title": "Chapter 12 · Practical Geometry",
   "mcqs": [
    {
     "q": "The perpendicular bisector of a 16 cm segment meets it at its midpoint. How far is the midpoint from each end?",
     "o": [
      "32 cm",
      "16 cm",
      "4 cm",
      "8 cm"
     ],
     "a": 3,
     "e": "The midpoint halves the segment: 16 ÷ 2 = 8 cm."
    },
    {
     "q": "An angle of 92° is bisected in a construction. How big is each of the two angles formed?",
     "o": [
      "48°",
      "92°",
      "46°",
      "44°"
     ],
     "a": 2,
     "e": "An angle bisector halves the angle: 92° ÷ 2 = 46°."
    },
    {
     "q": "An angle of 170° is bisected. How big is each of the two angles formed?",
     "o": [
      "170°",
      "90°",
      "85°",
      "80°"
     ],
     "a": 2,
     "e": "170° ÷ 2 = 85°."
    },
    {
     "q": "The perpendicular bisector of a 20 cm segment is drawn. How long is each part of the segment?",
     "o": [
      "20 cm",
      "40 cm",
      "10 cm",
      "5 cm"
     ],
     "a": 2,
     "e": "A bisector halves the segment: 20 ÷ 2 = 10 cm."
    },
    {
     "q": "An angle of 120° is bisected, and then each half is bisected again. How big is each smallest angle?",
     "o": [
      "60°",
      "15°",
      "30°",
      "40°"
     ],
     "a": 2,
     "e": "Bisecting twice divides by 4: 120° ÷ 4 = 30°."
    },
    {
     "q": "Two sides of a triangle are 5 cm and 7 cm. The third side is a whole number of centimetres. What is the greatest length it can be?",
     "o": [
      "10 cm",
      "13 cm",
      "11 cm",
      "12 cm"
     ],
     "a": 2,
     "e": "The third side must be less than 5 + 7 = 12 cm, so the greatest whole-number length is 11 cm."
    },
    {
     "q": "Two sides of a triangle are 6 cm and 10 cm. The third side is a whole number of centimetres. What is the smallest length it can be?",
     "o": [
      "3 cm",
      "4 cm",
      "5 cm",
      "6 cm"
     ],
     "a": 2,
     "e": "The third side must be greater than 10 − 6 = 4 cm, so the smallest whole-number length is 5 cm."
    },
    {
     "q": "Which set of lengths can be the sides of a triangle?",
     "o": [
      "3 cm, 4 cm, 9 cm",
      "2 cm, 5 cm, 8 cm",
      "6 cm, 7 cm, 11 cm",
      "4 cm, 4 cm, 9 cm"
     ],
     "a": 2,
     "e": "The two shorter lengths must add to more than the longest: 6 + 7 = 13 > 11."
    },
    {
     "q": "Which set of lengths can NOT be the sides of a triangle?",
     "o": [
      "7 cm, 8 cm, 12 cm",
      "5 cm, 6 cm, 9 cm",
      "4 cm, 5 cm, 10 cm",
      "6 cm, 6 cm, 10 cm"
     ],
     "a": 2,
     "e": "4 + 5 = 9, which is not greater than 10, so these lengths cannot close a triangle."
    },
    {
     "q": "Which instrument is used to draw the arcs in a geometrical construction?",
     "o": [
      "A compass",
      "A protractor",
      "A ruler alone",
      "A set square"
     ],
     "a": 0,
     "e": "A compass holds a fixed opening and draws arcs and circles."
    },
    {
     "q": "To construct the perpendicular bisector of a segment, the first arcs are drawn from:",
     "o": [
      "The midpoint only, with any small radius",
      "Both endpoints of the segment, with radius more than half its length",
      "A point off the segment",
      "One endpoint only, with radius equal to the whole segment"
     ],
     "a": 1,
     "e": "Arcs of equal radius greater than half the length, centred at each endpoint, cross above and below the segment."
    },
    {
     "q": "To construct the bisector of an angle, the first arc is drawn with its centre at:",
     "o": [
      "The vertex of the angle",
      "Any point outside the angle",
      "The end of the longer arm",
      "The midpoint of one arm"
     ],
     "a": 0,
     "e": "The first arc is centred at the vertex and cuts both arms of the angle."
    },
    {
     "q": "A triangle is to be constructed from three given side lengths (SSS). Which instruments are mainly needed?",
     "o": [
      "A set square only",
      "A compass and a ruler",
      "A divider only",
      "A protractor only"
     ],
     "a": 1,
     "e": "The ruler draws the base and the compass transfers each given side length as an arc."
    },
    {
     "q": "An angle of 60° is commonly constructed by first drawing:",
     "o": [
      "Two perpendicular lines",
      "A semicircle and joining its ends",
      "Arcs of the same radius, as for an equilateral triangle",
      "A full circle only"
     ],
     "a": 2,
     "e": "Keeping one compass opening and stepping the radius around gives the 60° angle of an equilateral triangle."
    },
    {
     "q": "Which instrument is used to measure a given angle to check a construction?",
     "o": [
      "A compass",
      "A divider",
      "A protractor",
      "A ruler"
     ],
     "a": 2,
     "e": "A protractor is marked in degrees for measuring angles."
    },
    {
     "q": "The triangle inequality rule says that in any triangle, the sum of any two sides must be:",
     "o": [
      "Greater than the third side",
      "Less than the third side",
      "Equal to the third side",
      "Equal to 180"
     ],
     "a": 0,
     "e": "If the sum were not greater, the two sides could not meet to close the triangle."
    },
    {
     "q": "Every point on the perpendicular bisector of a segment is:",
     "o": [
      "On the segment itself",
      "Twice as far from one endpoint as the other",
      "Equidistant from the segment's endpoints",
      "At the midpoint of the segment"
     ],
     "a": 2,
     "e": "Points on the perpendicular bisector are the same distance from both endpoints."
    },
    {
     "q": "Giving only the three angles (AAA) of a triangle does NOT fix its size because:",
     "o": [
      "Angles cannot be measured",
      "A triangle cannot have three given angles",
      "Many triangles of different sizes can have the same three angles",
      "Three angles always add to more than 180°"
     ],
     "a": 2,
     "e": "AAA fixes the shape but not the size; the triangles are similar, not necessarily congruent."
    },
    {
     "q": "To copy a given angle at a new point, the main instrument used to transfer the opening of the angle is:",
     "o": [
      "A string",
      "A protractor",
      "A compass",
      "A set square"
     ],
     "a": 2,
     "e": "Arcs drawn with a compass copy the angle's opening without measuring it in degrees."
    },
    {
     "q": "In a ruler-and-compass construction, the ruler is used mainly to:",
     "o": [
      "Measure angles in degrees",
      "Draw straight lines and join points",
      "Measure lengths in centimetres",
      "Draw arcs"
     ],
     "a": 1,
     "e": "In classical constructions the ruler is unmarked: it draws straight lines, while the compass handles lengths."
    },
    {
     "q": "Only one side length of a triangle is given, with no angles. How many different triangles can be drawn?",
     "o": [
      "Exactly two",
      "Infinitely many",
      "Exactly one",
      "None"
     ],
     "a": 1,
     "e": "The other two sides and the angles can vary freely, so infinitely many triangles fit the data."
    },
    {
     "q": "To construct a line perpendicular to a given line at a point on it, you can first:",
     "o": [
      "Bisect any nearby angle",
      "Draw any circle around the point",
      "Join the point to any point off the line",
      "Draw equal arcs on the line on both sides of the point"
     ],
     "a": 3,
     "e": "Equal arcs either side of the point set up a segment whose perpendicular bisector passes through the point."
    }
   ]
  },
  {
   "n": 16,
   "title": "Chapter 13 · Circles",
   "mcqs": [
    {
     "q": "A circle has radius 9 cm. What is its diameter?",
     "o": [
      "18 cm",
      "27 cm",
      "4.5 cm",
      "9 cm"
     ],
     "a": 0,
     "e": "The diameter is twice the radius: 2 × 9 = 18 cm."
    },
    {
     "q": "A circle has diameter 26 cm. What is its radius?",
     "o": [
      "52 cm",
      "12 cm",
      "26 cm",
      "13 cm"
     ],
     "a": 3,
     "e": "The radius is half the diameter: 26 ÷ 2 = 13 cm."
    },
    {
     "q": "Using π = 22/7, what is the circumference of a circle of radius 7 cm?",
     "o": [
      "88 cm",
      "44 cm",
      "154 cm",
      "22 cm"
     ],
     "a": 1,
     "e": "Circumference = 2πr = 2 × 22/7 × 7 = 44 cm."
    },
    {
     "q": "Using π = 22/7, what is the circumference of a circle of radius 14 cm?",
     "o": [
      "616 cm",
      "176 cm",
      "44 cm",
      "88 cm"
     ],
     "a": 3,
     "e": "Circumference = 2 × 22/7 × 14 = 88 cm."
    },
    {
     "q": "Using π = 22/7, what is the circumference of a circle of diameter 21 cm?",
     "o": [
      "42 cm",
      "66 cm",
      "132 cm",
      "33 cm"
     ],
     "a": 1,
     "e": "Circumference = πd = 22/7 × 21 = 66 cm."
    },
    {
     "q": "Using π = 22/7, what is the area of a circle of radius 7 cm?",
     "o": [
      "154 sq cm",
      "308 sq cm",
      "44 sq cm",
      "77 sq cm"
     ],
     "a": 0,
     "e": "Area = πr² = 22/7 × 7 × 7 = 154 sq cm."
    },
    {
     "q": "Using π = 22/7, what is the area of a circle of radius 14 cm?",
     "o": [
      "1232 sq cm",
      "308 sq cm",
      "616 sq cm",
      "88 sq cm"
     ],
     "a": 2,
     "e": "Area = 22/7 × 14 × 14 = 616 sq cm."
    },
    {
     "q": "Using π = 22/7, what is the area of a circle of radius 21 cm?",
     "o": [
      "132 sq cm",
      "1386 sq cm",
      "2772 sq cm",
      "693 sq cm"
     ],
     "a": 1,
     "e": "Area = 22/7 × 21 × 21 = 1386 sq cm."
    },
    {
     "q": "Using π = 22/7, what is the perimeter of a semicircle of radius 7 cm?",
     "o": [
      "29 cm",
      "36 cm",
      "44 cm",
      "22 cm"
     ],
     "a": 1,
     "e": "Perimeter = πr + 2r = 22 + 14 = 36 cm (curved part plus the diameter)."
    },
    {
     "q": "Using π = 22/7, what is the area of a semicircle of radius 14 cm?",
     "o": [
      "154 sq cm",
      "308 sq cm",
      "88 sq cm",
      "616 sq cm"
     ],
     "a": 1,
     "e": "Area of the full circle is 616 sq cm, so the semicircle is half of it: 308 sq cm."
    },
    {
     "q": "A circle has circumference 44 cm. Using π = 22/7, what is its radius?",
     "o": [
      "14 cm",
      "7 cm",
      "3.5 cm",
      "22 cm"
     ],
     "a": 1,
     "e": "r = C ÷ (2π) = 44 × 7 ÷ 44 = 7 cm."
    },
    {
     "q": "A circle has circumference 66 cm. Using π = 22/7, what is its diameter?",
     "o": [
      "7 cm",
      "21 cm",
      "42 cm",
      "14 cm"
     ],
     "a": 1,
     "e": "d = C ÷ π = 66 × 7 ÷ 22 = 21 cm."
    },
    {
     "q": "Using π = 22/7, what is the area of a sector with angle 90° in a circle of radius 14 cm?",
     "o": [
      "616 sq cm",
      "77 sq cm",
      "154 sq cm",
      "308 sq cm"
     ],
     "a": 2,
     "e": "A 90° sector is a quarter of the circle: 616 ÷ 4 = 154 sq cm."
    },
    {
     "q": "Using π = 22/7, what is the area of a sector with angle 180° in a circle of radius 7 cm?",
     "o": [
      "308 sq cm",
      "154 sq cm",
      "77 sq cm",
      "44 sq cm"
     ],
     "a": 2,
     "e": "A 180° sector is a semicircle: half of 154 sq cm is 77 sq cm."
    },
    {
     "q": "A circle has radius 15 cm. What is its diameter?",
     "o": [
      "45 cm",
      "15 cm",
      "30 cm",
      "7.5 cm"
     ],
     "a": 2,
     "e": "Diameter = 2 × 15 = 30 cm."
    },
    {
     "q": "A circle has diameter 9 cm. What is its radius?",
     "o": [
      "3 cm",
      "4 1/2 cm",
      "9 cm",
      "18 cm"
     ],
     "a": 1,
     "e": "Radius = 9 ÷ 2 = 4 1/2 cm."
    },
    {
     "q": "A chord of a circle is a line segment that:",
     "o": [
      "Joins the centre to a point on the circle",
      "Touches the circle at exactly one point",
      "Joins two points on the circle",
      "Lies entirely outside the circle"
     ],
     "a": 2,
     "e": "A chord has both endpoints on the circle."
    },
    {
     "q": "The longest chord of a circle is its:",
     "o": [
      "Diameter",
      "Arc",
      "Radius",
      "Sector"
     ],
     "a": 0,
     "e": "The diameter passes through the centre and is the longest possible chord."
    },
    {
     "q": "A sector of a circle is the region enclosed by:",
     "o": [
      "One radius and a tangent",
      "Two chords and an arc",
      "Two radii and an arc",
      "The diameter only"
     ],
     "a": 2,
     "e": "A sector is like a slice of pie: two radii with the arc between them."
    },
    {
     "q": "An arc of a circle is:",
     "o": [
      "A part of the circumference",
      "A point at the centre",
      "A straight line across the circle",
      "The whole area inside the circle"
     ],
     "a": 0,
     "e": "An arc is a portion of the circle's boundary curve."
    },
    {
     "q": "Every point on a circle is the same distance from the centre. That distance is called the:",
     "o": [
      "Radius",
      "Diameter",
      "Chord",
      "Arc"
     ],
     "a": 0,
     "e": "The radius is the fixed distance from the centre to the circle."
    },
    {
     "q": "A tangent to a circle touches the circle at:",
     "o": [
      "No point at all",
      "Every point",
      "Exactly two points",
      "Exactly one point"
     ],
     "a": 3,
     "e": "A tangent just grazes the circle, meeting it at a single point."
    }
   ]
  },
  {
   "n": 17,
   "title": "Revision 4 · Geometry",
   "mcqs": [
    {
     "q": "What is the complement of an angle of 37°?",
     "o": [
      "63°",
      "43°",
      "143°",
      "53°"
     ],
     "a": 3,
     "e": "Complementary angles add up to 90°: 90 − 37 = 53°."
    },
    {
     "q": "What is the supplement of an angle of 118°?",
     "o": [
      "62°",
      "72°",
      "52°",
      "28°"
     ],
     "a": 0,
     "e": "Supplementary angles add up to 180°: 180 − 118 = 62°."
    },
    {
     "q": "Three angles on a straight line measure 65° and 48°, and the third is unknown. What is the third angle?",
     "o": [
      "67°",
      "57°",
      "77°",
      "113°"
     ],
     "a": 0,
     "e": "Angles on a straight line add up to 180°: 180 − 65 − 48 = 67°."
    },
    {
     "q": "Angles around a point measure 120°, 95° and 80°. What is the fourth angle?",
     "o": [
      "65°",
      "55°",
      "75°",
      "85°"
     ],
     "a": 0,
     "e": "Angles around a point add up to 360°: 360 − 120 − 95 − 80 = 65°."
    },
    {
     "q": "Two angles of a triangle are 54° and 68°. What is the third angle?",
     "o": [
      "58°",
      "122°",
      "48°",
      "62°"
     ],
     "a": 0,
     "e": "Angles of a triangle add up to 180°: 180 − 54 − 68 = 58°."
    },
    {
     "q": "An exterior angle of a triangle is formed at one vertex. The two opposite interior angles are 42° and 71°. What is the exterior angle?",
     "o": [
      "103°",
      "123°",
      "113°",
      "29°"
     ],
     "a": 2,
     "e": "An exterior angle equals the sum of the two opposite interior angles: 42 + 71 = 113°."
    },
    {
     "q": "An isosceles triangle has a vertex angle of 40°. What is each base angle?",
     "o": [
      "40°",
      "80°",
      "70°",
      "60°"
     ],
     "a": 2,
     "e": "Base angles are equal: (180 − 40) ÷ 2 = 140 ÷ 2 = 70°."
    },
    {
     "q": "Each base angle of an isosceles triangle is 65°. What is the vertex angle?",
     "o": [
      "60°",
      "40°",
      "50°",
      "55°"
     ],
     "a": 2,
     "e": "Vertex angle = 180 − 65 − 65 = 50°."
    },
    {
     "q": "Two parallel lines are cut by a transversal. One corresponding angle is 124°. What is the size of the corresponding angle in the matching position at the other line?",
     "o": [
      "124°",
      "134°",
      "56°",
      "114°"
     ],
     "a": 0,
     "e": "Corresponding angles between parallel lines are equal, so it is 124°."
    },
    {
     "q": "Two parallel lines are cut by a transversal. One alternate interior angle is 73°. What is the size of the other alternate interior angle?",
     "o": [
      "107°",
      "73°",
      "83°",
      "63°"
     ],
     "a": 1,
     "e": "Alternate interior angles between parallel lines are equal, so it is 73°."
    },
    {
     "q": "Two parallel lines are cut by a transversal. A co-interior angle is 105°. What is the size of the co-interior angle on the same side?",
     "o": [
      "65°",
      "85°",
      "75°",
      "105°"
     ],
     "a": 2,
     "e": "Co-interior angles are supplementary: 180 − 105 = 75°."
    },
    {
     "q": "The radius of a circle is 9 cm. What is its diameter?",
     "o": [
      "27 cm",
      "9 cm",
      "18 cm",
      "4.5 cm"
     ],
     "a": 2,
     "e": "Diameter = 2 × radius = 2 × 9 = 18 cm."
    },
    {
     "q": "The diameter of a circle is 26 cm. What is its radius?",
     "o": [
      "13 cm",
      "26 cm",
      "6.5 cm",
      "52 cm"
     ],
     "a": 0,
     "e": "Radius = diameter ÷ 2 = 26 ÷ 2 = 13 cm."
    },
    {
     "q": "Using π = 22/7, what is the circumference of a circle of radius 21 cm?",
     "o": [
      "132 cm",
      "1386 cm",
      "121 cm",
      "66 cm"
     ],
     "a": 0,
     "e": "Circumference = 2 × 22/7 × 21 = 132 cm."
    },
    {
     "q": "Using π = 22/7, what is the area of a circle of radius 14 cm?",
     "o": [
      "154 cm²",
      "616 cm²",
      "88 cm²",
      "308 cm²"
     ],
     "a": 1,
     "e": "Area = 22/7 × 14 × 14 = 616 cm²."
    },
    {
     "q": "Using π = 22/7, what is the perimeter of a semicircle of radius 7 cm?",
     "o": [
      "44 cm",
      "36 cm",
      "22 cm",
      "29 cm"
     ],
     "a": 1,
     "e": "Perimeter = (22/7 × 7) + 2 × 7 = 22 + 14 = 36 cm."
    },
    {
     "q": "Three angles of a quadrilateral are 95°, 80° and 105°. What is the fourth angle?",
     "o": [
      "80°",
      "100°",
      "90°",
      "70°"
     ],
     "a": 0,
     "e": "Angles of a quadrilateral add up to 360°: 360 − 95 − 80 − 105 = 80°."
    },
    {
     "q": "The angle in a semicircle is always",
     "o": [
      "a right angle",
      "a reflex angle",
      "an obtuse angle",
      "an acute angle"
     ],
     "a": 0,
     "e": "The angle in a semicircle is a right angle (90°)."
    },
    {
     "q": "To bisect an angle accurately, the main instrument used with a ruler is",
     "o": [
      "a set square",
      "a divider only",
      "a protractor only",
      "a pair of compasses"
     ],
     "a": 3,
     "e": "An angle bisector is constructed with a pair of compasses and a ruler."
    },
    {
     "q": "Every point on the perpendicular bisector of a line segment is",
     "o": [
      "closer to the left endpoint",
      "at the midpoint of the segment",
      "equidistant from the two endpoints",
      "on the segment itself"
     ],
     "a": 2,
     "e": "Each point on the perpendicular bisector is the same distance from both endpoints."
    },
    {
     "q": "Each angle of an equilateral triangle measures",
     "o": [
      "120°",
      "90°",
      "60°",
      "45°"
     ],
     "a": 2,
     "e": "The angles add up to 180° and are all equal: 180 ÷ 3 = 60°."
    },
    {
     "q": "Two parallel lines in the same plane",
     "o": [
      "never meet",
      "meet at two points",
      "always cross",
      "meet at one point"
     ],
     "a": 0,
     "e": "Parallel lines stay the same distance apart and never meet."
    }
   ]
  },
  {
   "n": 18,
   "title": "Chapter 14 · Perimeter and Area",
   "mcqs": [
    {
     "q": "What is the perimeter of a rectangle 15 cm long and 9 cm wide?",
     "o": [
      "135 cm",
      "24 cm",
      "54 cm",
      "48 cm"
     ],
     "a": 3,
     "e": "Perimeter = 2 × (15 + 9) = 2 × 24 = 48 cm."
    },
    {
     "q": "What is the area of a rectangle 14 cm by 8 cm?",
     "o": [
      "120 cm²",
      "96 cm²",
      "112 cm²",
      "44 cm²"
     ],
     "a": 2,
     "e": "Area = 14 × 8 = 112 cm²."
    },
    {
     "q": "What is the perimeter of a square of side 13 cm?",
     "o": [
      "65 cm",
      "39 cm",
      "52 cm",
      "169 cm"
     ],
     "a": 2,
     "e": "Perimeter = 4 × 13 = 52 cm."
    },
    {
     "q": "What is the area of a square of side 15 cm?",
     "o": [
      "60 cm²",
      "250 cm²",
      "225 cm²",
      "200 cm²"
     ],
     "a": 2,
     "e": "Area = 15 × 15 = 225 cm²."
    },
    {
     "q": "A triangle has base 14 cm and height 9 cm. What is its area?",
     "o": [
      "56 cm²",
      "126 cm²",
      "63 cm²",
      "72 cm²"
     ],
     "a": 2,
     "e": "Area = ½ × 14 × 9 = 63 cm²."
    },
    {
     "q": "A parallelogram has base 18 cm and height 7 cm. What is its area?",
     "o": [
      "112 cm²",
      "50 cm²",
      "136 cm²",
      "126 cm²"
     ],
     "a": 3,
     "e": "Area = base × height = 18 × 7 = 126 cm²."
    },
    {
     "q": "A trapezium has parallel sides 8 cm and 14 cm and height 5 cm. What is its area?",
     "o": [
      "55 cm²",
      "110 cm²",
      "48 cm²",
      "65 cm²"
     ],
     "a": 0,
     "e": "Area = ½ × (8 + 14) × 5 = 11 × 5 = 55 cm²."
    },
    {
     "q": "Using π = 22/7, what is the area of a circle of radius 21 cm?",
     "o": [
      "132 cm²",
      "1386 cm²",
      "462 cm²",
      "693 cm²"
     ],
     "a": 1,
     "e": "Area = 22/7 × 21 × 21 = 1386 cm²."
    },
    {
     "q": "Using π = 22/7, what is the circumference of a circle of diameter 28 cm?",
     "o": [
      "44 cm",
      "176 cm",
      "616 cm",
      "88 cm"
     ],
     "a": 3,
     "e": "Circumference = 22/7 × 28 = 88 cm."
    },
    {
     "q": "The area of a rectangle is 96 cm² and its width is 8 cm. What is its length?",
     "o": [
      "13 cm",
      "12 cm",
      "11 cm",
      "16 cm"
     ],
     "a": 1,
     "e": "Length = 96 ÷ 8 = 12 cm."
    },
    {
     "q": "The perimeter of a square is 60 cm. What is the length of one side?",
     "o": [
      "20 cm",
      "15 cm",
      "30 cm",
      "12 cm"
     ],
     "a": 1,
     "e": "Side = 60 ÷ 4 = 15 cm."
    },
    {
     "q": "Express 3.6 m in centimetres.",
     "o": [
      "3600 cm",
      "360 cm",
      "36 cm",
      "300 cm"
     ],
     "a": 1,
     "e": "1 m = 100 cm, so 3.6 m = 3.6 × 100 = 360 cm."
    },
    {
     "q": "Express 60,000 cm² in square metres.",
     "o": [
      "60 m²",
      "0.6 m²",
      "600 m²",
      "6 m²"
     ],
     "a": 3,
     "e": "1 m² = 10,000 cm², so 60,000 cm² = 60,000 ÷ 10,000 = 6 m²."
    },
    {
     "q": "An L-shaped room is made of a rectangle 12 m by 7 m joined to a rectangle 5 m by 4 m, with no overlap. What is the total area of the room?",
     "o": [
      "104 m²",
      "114 m²",
      "84 m²",
      "94 m²"
     ],
     "a": 0,
     "e": "Areas are 12 × 7 = 84 m² and 5 × 4 = 20 m²; total = 84 + 20 = 104 m²."
    },
    {
     "q": "A rectangular sheet is 16 cm by 11 cm. A square of side 6 cm is cut out of it. What area is left?",
     "o": [
      "176 cm²",
      "140 cm²",
      "130 cm²",
      "150 cm²"
     ],
     "a": 1,
     "e": "Area left = 16 × 11 − 6 × 6 = 176 − 36 = 140 cm²."
    },
    {
     "q": "The area of a triangle is 48 cm² and its height is 8 cm. What is its base?",
     "o": [
      "6 cm",
      "14 cm",
      "10 cm",
      "12 cm"
     ],
     "a": 3,
     "e": "Base = 2 × area ÷ height = 2 × 48 ÷ 8 = 12 cm."
    },
    {
     "q": "A rectangular plot is 18 m long and 11 m wide. Fencing costs Rs 75 per metre. What is the total cost of fencing it?",
     "o": [
      "Rs 4200",
      "Rs 14850",
      "Rs 3600",
      "Rs 4350"
     ],
     "a": 3,
     "e": "Perimeter = 2 × (18 + 11) = 58 m; cost = 58 × 75 = Rs 4350."
    },
    {
     "q": "Which formula gives the area of a parallelogram?",
     "o": [
      "base + height",
      "½ × base × height",
      "2 × (base + height)",
      "base × height"
     ],
     "a": 3,
     "e": "Area of a parallelogram = base × height."
    },
    {
     "q": "1 m² is equal to how many cm²?",
     "o": [
      "100 cm²",
      "1,000 cm²",
      "100,000 cm²",
      "10,000 cm²"
     ],
     "a": 3,
     "e": "1 m² = 100 cm × 100 cm = 10,000 cm²."
    },
    {
     "q": "Which formula gives the area of a trapezium?",
     "o": [
      "sum of all sides",
      "½ × (sum of parallel sides) × height",
      "(sum of parallel sides) × height",
      "½ × base × height"
     ],
     "a": 1,
     "e": "Area of a trapezium = ½ × (sum of the parallel sides) × height."
    },
    {
     "q": "The perimeter of a circle is called its",
     "o": [
      "diameter",
      "circumference",
      "radius",
      "area"
     ],
     "a": 1,
     "e": "The distance around a circle is its circumference."
    },
    {
     "q": "Area is always measured in",
     "o": [
      "plain units",
      "square units",
      "cubic units",
      "litres"
     ],
     "a": 1,
     "e": "Area measures surface, so it is given in square units such as cm² or m²."
    }
   ]
  },
  {
   "n": 19,
   "title": "Chapter 15 · Volume and Surface Area",
   "mcqs": [
    {
     "q": "What is the volume of a cube of edge 6 cm?",
     "o": [
      "36 cm³",
      "108 cm³",
      "216 cm³",
      "180 cm³"
     ],
     "a": 2,
     "e": "Volume = 6 × 6 × 6 = 216 cm³."
    },
    {
     "q": "What is the volume of a cuboid 8 cm long, 5 cm wide and 3 cm high?",
     "o": [
      "120 cm³",
      "100 cm³",
      "140 cm³",
      "110 cm³"
     ],
     "a": 0,
     "e": "Volume = 8 × 5 × 3 = 120 cm³."
    },
    {
     "q": "What is the total surface area of a cube of edge 5 cm?",
     "o": [
      "125 cm²",
      "150 cm²",
      "100 cm²",
      "175 cm²"
     ],
     "a": 1,
     "e": "Total surface area = 6 × 5 × 5 = 150 cm²."
    },
    {
     "q": "What is the total surface area of a cuboid 6 cm by 4 cm by 2 cm?",
     "o": [
      "76 cm²",
      "48 cm²",
      "98 cm²",
      "88 cm²"
     ],
     "a": 3,
     "e": "Surface area = 2 × (24 + 8 + 12) = 2 × 44 = 88 cm²."
    },
    {
     "q": "A cuboid has volume 360 cm³, length 9 cm and width 5 cm. What is its height?",
     "o": [
      "6 cm",
      "9 cm",
      "8 cm",
      "7 cm"
     ],
     "a": 2,
     "e": "Height = 360 ÷ (9 × 5) = 360 ÷ 45 = 8 cm."
    },
    {
     "q": "The volume of a cube is 343 cm³. What is the length of one edge?",
     "o": [
      "8 cm",
      "49 cm",
      "7 cm",
      "6 cm"
     ],
     "a": 2,
     "e": "7 × 7 × 7 = 343, so the edge is 7 cm."
    },
    {
     "q": "The total surface area of a cube is 486 cm². What is the length of one edge?",
     "o": [
      "8 cm",
      "81 cm",
      "9 cm",
      "10 cm"
     ],
     "a": 2,
     "e": "Area of one face = 486 ÷ 6 = 81 cm², so the edge is 9 cm."
    },
    {
     "q": "Express 8500 cm³ in litres.",
     "o": [
      "0.85 litres",
      "8.5 litres",
      "85 litres",
      "850 litres"
     ],
     "a": 1,
     "e": "8500 ÷ 1000 = 8.5 litres."
    },
    {
     "q": "Express 3.75 litres in cubic centimetres.",
     "o": [
      "3750 cm³",
      "37.5 cm³",
      "37,500 cm³",
      "375 cm³"
     ],
     "a": 0,
     "e": "1 litre = 1000 cm³, so 3.75 litres = 3750 cm³."
    },
    {
     "q": "A tank is 50 cm long, 40 cm wide and 25 cm deep. How many litres of water does it hold when full?",
     "o": [
      "500 litres",
      "25 litres",
      "5 litres",
      "50 litres"
     ],
     "a": 3,
     "e": "Volume = 50 × 40 × 25 = 50,000 cm³ = 50 litres."
    },
    {
     "q": "An open box (no lid) is 10 cm long, 8 cm wide and 5 cm deep. What is the area of the material used to make it?",
     "o": [
      "240 cm²",
      "280 cm²",
      "260 cm²",
      "340 cm²"
     ],
     "a": 2,
     "e": "Area = base + 4 sides = 10 × 8 + 2 × (10 × 5) + 2 × (8 × 5) = 80 + 100 + 80 = 260 cm²."
    },
    {
     "q": "Two solid cubes, of edges 4 cm and 3 cm, are melted together. What is the total volume of the metal?",
     "o": [
      "91 cm³",
      "27 cm³",
      "81 cm³",
      "64 cm³"
     ],
     "a": 0,
     "e": "Total volume = 4³ + 3³ = 64 + 27 = 91 cm³."
    },
    {
     "q": "A closed cuboid box is 5 cm by 3 cm by 4 cm. Painting it costs Rs 20 per cm² of surface. What is the total painting cost?",
     "o": [
      "Rs 1600",
      "Rs 1880",
      "Rs 2000",
      "Rs 1200"
     ],
     "a": 1,
     "e": "Surface area = 2 × (15 + 12 + 20) = 94 cm²; cost = 94 × 20 = Rs 1880."
    },
    {
     "q": "Unit cubes are arranged 5 along the length, 3 along the width and 4 layers high. How many cubes are there in all?",
     "o": [
      "60",
      "45",
      "80",
      "12"
     ],
     "a": 0,
     "e": "Number of cubes = 5 × 3 × 4 = 60."
    },
    {
     "q": "A cuboid has volume 240 cm³, length 8 cm and height 6 cm. What is its width?",
     "o": [
      "8 cm",
      "6 cm",
      "4 cm",
      "5 cm"
     ],
     "a": 3,
     "e": "Width = 240 ÷ (8 × 6) = 240 ÷ 48 = 5 cm."
    },
    {
     "q": "What is the volume of a cube of edge 11 cm?",
     "o": [
      "1331 cm³",
      "1330 cm³",
      "121 cm³",
      "726 cm³"
     ],
     "a": 0,
     "e": "Volume = 11 × 11 × 11 = 1331 cm³."
    },
    {
     "q": "What is the total surface area of a cuboid 9 cm by 4 cm by 3 cm?",
     "o": [
      "162 cm²",
      "108 cm²",
      "150 cm²",
      "138 cm²"
     ],
     "a": 2,
     "e": "Surface area = 2 × (36 + 12 + 27) = 2 × 75 = 150 cm²."
    },
    {
     "q": "Volume is measured in which unit?",
     "o": [
      "cm²",
      "cm",
      "litres only",
      "cm³"
     ],
     "a": 3,
     "e": "Volume is measured in cubic units such as cm³."
    },
    {
     "q": "How many edges does a cuboid have?",
     "o": [
      "12",
      "8",
      "16",
      "6"
     ],
     "a": 0,
     "e": "A cuboid has 12 edges."
    },
    {
     "q": "Total surface area is measured in which unit?",
     "o": [
      "cm³",
      "metres",
      "cm",
      "cm²"
     ],
     "a": 3,
     "e": "Surface area is an area, so it is measured in cm²."
    },
    {
     "q": "The volume of a cuboid is",
     "o": [
      "2 × (length + breadth) × height",
      "length × breadth",
      "length × breadth × height",
      "length + breadth + height"
     ],
     "a": 2,
     "e": "Volume of a cuboid = length × breadth × height."
    },
    {
     "q": "The capacity of a container is usually measured in",
     "o": [
      "kilograms",
      "cm²",
      "litres",
      "metres"
     ],
     "a": 2,
     "e": "Capacity (how much liquid a container holds) is measured in litres."
    }
   ]
  },
  {
   "n": 20,
   "title": "Revision 5 · Mensuration",
   "mcqs": [
    {
     "q": "What is the area of a rectangular field 19 m by 12 m?",
     "o": [
      "218 m²",
      "240 m²",
      "228 m²",
      "62 m²"
     ],
     "a": 2,
     "e": "Area = 19 × 12 = 228 m²."
    },
    {
     "q": "What is the perimeter of a square garden of side 17 m?",
     "o": [
      "289 m",
      "68 m",
      "85 m",
      "51 m"
     ],
     "a": 1,
     "e": "Perimeter = 4 × 17 = 68 m."
    },
    {
     "q": "What is the perimeter of a triangle with sides 9 cm, 12 cm and 15 cm?",
     "o": [
      "38 cm",
      "33 cm",
      "42 cm",
      "36 cm"
     ],
     "a": 3,
     "e": "Perimeter = 9 + 12 + 15 = 36 cm."
    },
    {
     "q": "The area of a parallelogram is 84 cm² and its base is 12 cm. What is its height?",
     "o": [
      "8 cm",
      "6 cm",
      "9 cm",
      "7 cm"
     ],
     "a": 3,
     "e": "Height = area ÷ base = 84 ÷ 12 = 7 cm."
    },
    {
     "q": "A trapezium has sides 8 cm, 10 cm, 8 cm and 14 cm. What is its perimeter?",
     "o": [
      "36 cm",
      "40 cm",
      "44 cm",
      "48 cm"
     ],
     "a": 1,
     "e": "Perimeter = 8 + 10 + 8 + 14 = 40 cm."
    },
    {
     "q": "Using π = 3.14, what is the area of a circle of radius 10 cm?",
     "o": [
      "157 cm²",
      "314 cm²",
      "62.8 cm²",
      "31.4 cm²"
     ],
     "a": 1,
     "e": "Area = 3.14 × 10 × 10 = 314 cm²."
    },
    {
     "q": "Using π = 3.14, what is the circumference of a circle of diameter 20 cm?",
     "o": [
      "125.6 cm",
      "62.8 cm",
      "31.4 cm",
      "314 cm"
     ],
     "a": 1,
     "e": "Circumference = 3.14 × 20 = 62.8 cm."
    },
    {
     "q": "What is the volume of a cuboid 11 cm long, 6 cm wide and 4 cm high?",
     "o": [
      "254 cm³",
      "240 cm³",
      "264 cm³",
      "284 cm³"
     ],
     "a": 2,
     "e": "Volume = 11 × 6 × 4 = 264 cm³."
    },
    {
     "q": "What is the total surface area of a cube of edge 8 cm?",
     "o": [
      "512 cm²",
      "256 cm²",
      "384 cm²",
      "320 cm²"
     ],
     "a": 2,
     "e": "Surface area = 6 × 8 × 8 = 384 cm²."
    },
    {
     "q": "Express 2.75 m² in square centimetres.",
     "o": [
      "2750 cm²",
      "275 cm²",
      "27500 cm²",
      "275000 cm²"
     ],
     "a": 2,
     "e": "1 m² = 10,000 cm², so 2.75 m² = 27,500 cm²."
    },
    {
     "q": "Express 850 cm in metres.",
     "o": [
      "8.5 m",
      "85 m",
      "8500 m",
      "0.85 m"
     ],
     "a": 0,
     "e": "850 ÷ 100 = 8.5 m."
    },
    {
     "q": "A garden is 18 m by 12 m. A path 2 m wide is built around it, outside the garden. What is the area of the path?",
     "o": [
      "120 m²",
      "152 m²",
      "136 m²",
      "216 m²"
     ],
     "a": 2,
     "e": "Outer rectangle = 22 m by 16 m = 352 m²; path = 352 − 216 = 136 m²."
    },
    {
     "q": "A floor is 5 m long and 4 m wide. Square tiles of side 25 cm are used to cover it. How many tiles are needed?",
     "o": [
      "320",
      "160",
      "400",
      "80"
     ],
     "a": 0,
     "e": "Floor area = 500 × 400 = 200,000 cm²; one tile = 625 cm²; tiles = 200,000 ÷ 625 = 320."
    },
    {
     "q": "The perimeter of a square is 36 cm. What is its area?",
     "o": [
      "81 cm²",
      "36 cm²",
      "90 cm²",
      "72 cm²"
     ],
     "a": 0,
     "e": "Side = 36 ÷ 4 = 9 cm; area = 9 × 9 = 81 cm²."
    },
    {
     "q": "The perimeter of a rectangle is 54 cm and its length is 16 cm. What is its width?",
     "o": [
      "12 cm",
      "10 cm",
      "11 cm",
      "27 cm"
     ],
     "a": 2,
     "e": "Width = 54 ÷ 2 − 16 = 27 − 16 = 11 cm."
    },
    {
     "q": "A tank is 80 cm long, 50 cm wide and 30 cm deep. How many litres of water does it hold when full?",
     "o": [
      "120 litres",
      "12 litres",
      "60 litres",
      "1200 litres"
     ],
     "a": 0,
     "e": "Volume = 80 × 50 × 30 = 120,000 cm³ = 120 litres."
    },
    {
     "q": "Using π = 22/7, what is the area of a semicircle of radius 14 cm?",
     "o": [
      "462 cm²",
      "308 cm²",
      "154 cm²",
      "616 cm²"
     ],
     "a": 1,
     "e": "Area of the full circle = 22/7 × 14 × 14 = 616 cm²; semicircle = 616 ÷ 2 = 308 cm²."
    },
    {
     "q": "The cost of fencing a field depends on its",
     "o": [
      "perimeter",
      "diagonal",
      "area",
      "volume"
     ],
     "a": 0,
     "e": "Fencing runs along the boundary, so its cost depends on the perimeter."
    },
    {
     "q": "The number of tiles needed to cover a floor depends on the floor's",
     "o": [
      "volume",
      "height",
      "perimeter",
      "area"
     ],
     "a": 3,
     "e": "Tiles cover a surface, so the number needed depends on the area."
    },
    {
     "q": "1 litre is equal to how many cm³?",
     "o": [
      "10,000 cm³",
      "100 cm³",
      "1000 cm³",
      "10 cm³"
     ],
     "a": 2,
     "e": "1 litre = 1000 cm³."
    },
    {
     "q": "The circumference of a circle of radius r is",
     "o": [
      "2r",
      "πr",
      "2πr",
      "πr²"
     ],
     "a": 2,
     "e": "Circumference = 2πr; πr² is the area."
    },
    {
     "q": "The amount of space occupied by a solid is its",
     "o": [
      "perimeter",
      "volume",
      "surface area",
      "area"
     ],
     "a": 1,
     "e": "The space a solid occupies is its volume."
    }
   ]
  },
  {
   "n": 21,
   "title": "Chapter 16 · Data Handling",
   "mcqs": [
    {
     "q": "Find the mean of 6, 8, 10, 12 and 14.",
     "o": [
      "10",
      "50",
      "11",
      "9"
     ],
     "a": 0,
     "e": "Mean = (6 + 8 + 10 + 12 + 14) ÷ 5 = 50 ÷ 5 = 10."
    },
    {
     "q": "Find the mean of 12, 15, 18, 21, 24 and 30.",
     "o": [
      "120",
      "20",
      "19",
      "21"
     ],
     "a": 1,
     "e": "Mean = 120 ÷ 6 = 20."
    },
    {
     "q": "A pupil scores 7, 9, 10 and 14 marks in four tests. What is the mean score?",
     "o": [
      "10",
      "40",
      "9",
      "11"
     ],
     "a": 0,
     "e": "Mean = (7 + 9 + 10 + 14) ÷ 4 = 40 ÷ 4 = 10."
    },
    {
     "q": "Find the median of 14, 6, 19, 9 and 11.",
     "o": [
      "9",
      "12",
      "11",
      "14"
     ],
     "a": 2,
     "e": "In order: 6, 9, 11, 14, 19 — the middle value is 11."
    },
    {
     "q": "Find the median of 5, 9, 13 and 17.",
     "o": [
      "12",
      "9",
      "11",
      "13"
     ],
     "a": 2,
     "e": "The middle two values are 9 and 13; median = (9 + 13) ÷ 2 = 11."
    },
    {
     "q": "Find the median of 22, 28, 30, 36, 40 and 44.",
     "o": [
      "33",
      "36",
      "34",
      "30"
     ],
     "a": 0,
     "e": "The middle two values are 30 and 36; median = (30 + 36) ÷ 2 = 33."
    },
    {
     "q": "Find the mode of 9, 12, 9, 15, 9, 18 and 12.",
     "o": [
      "18",
      "12",
      "15",
      "9"
     ],
     "a": 3,
     "e": "9 appears three times, more than any other value, so the mode is 9."
    },
    {
     "q": "Find the mode of 25, 30, 25, 35, 30, 25 and 40.",
     "o": [
      "40",
      "35",
      "25",
      "30"
     ],
     "a": 2,
     "e": "25 appears three times, so the mode is 25."
    },
    {
     "q": "Find the range of 18, 35, 12, 47 and 29.",
     "o": [
      "35",
      "29",
      "59",
      "47"
     ],
     "a": 0,
     "e": "Range = highest − lowest = 47 − 12 = 35."
    },
    {
     "q": "The temperatures recorded on six days were 24°, 31°, 27°, 35°, 22° and 29°. What is the range of the temperatures?",
     "o": [
      "57°",
      "11°",
      "13°",
      "35°"
     ],
     "a": 2,
     "e": "Range = 35 − 22 = 13°."
    },
    {
     "q": "The mean of 5 numbers is 12. Four of the numbers add up to 42. What is the fifth number?",
     "o": [
      "15",
      "20",
      "12",
      "18"
     ],
     "a": 3,
     "e": "Total of all 5 numbers = 5 × 12 = 60; fifth number = 60 − 42 = 18."
    },
    {
     "q": "A bar graph shows cars sold in four months: 14, 22, 18 and 26. How many cars were sold in all?",
     "o": [
      "90",
      "26",
      "80",
      "70"
     ],
     "a": 2,
     "e": "Total = 14 + 22 + 18 + 26 = 80."
    },
    {
     "q": "A bar graph shows rainfall in four weeks: 45 mm, 28 mm, 52 mm and 19 mm. What is the difference between the wettest and driest weeks?",
     "o": [
      "33 mm",
      "71 mm",
      "52 mm",
      "24 mm"
     ],
     "a": 0,
     "e": "Difference = 52 − 19 = 33 mm."
    },
    {
     "q": "A bar graph shows 10, 16, 20 and 14 pupils in four clubs. What is the mean number of pupils per club?",
     "o": [
      "14",
      "15",
      "60",
      "16"
     ],
     "a": 1,
     "e": "Mean = (10 + 16 + 20 + 14) ÷ 4 = 60 ÷ 4 = 15."
    },
    {
     "q": "A bag has 4 green counters and 8 white counters. What is the probability of picking a green counter?",
     "o": [
      "1/2",
      "2/3",
      "1/4",
      "1/3"
     ],
     "a": 3,
     "e": "Probability = 4 ÷ 12 = 1/3."
    },
    {
     "q": "A box has 15 pens, of which 9 are blue. A pen is picked at random. What is the probability that it is blue?",
     "o": [
      "3/4",
      "1/3",
      "2/5",
      "3/5"
     ],
     "a": 3,
     "e": "Probability = 9 ÷ 15 = 3/5."
    },
    {
     "q": "Cards numbered 1 to 12 are placed in a box. What is the probability of picking a card with a prime number?",
     "o": [
      "1/2",
      "5/12",
      "1/3",
      "7/12"
     ],
     "a": 1,
     "e": "The prime numbers are 2, 3, 5, 7 and 11 — 5 cards out of 12, so the probability is 5/12."
    },
    {
     "q": "The median of a set of data is",
     "o": [
      "the middle value when the data is arranged in order",
      "the largest value",
      "the value that appears most often",
      "the sum of all the values"
     ],
     "a": 0,
     "e": "The median is the middle value of the ordered data."
    },
    {
     "q": "The mode of a set of data is",
     "o": [
      "the value that appears most often",
      "the average value",
      "the middle value",
      "the smallest value"
     ],
     "a": 0,
     "e": "The mode is the value that appears most often."
    },
    {
     "q": "The probability of an event that cannot happen is",
     "o": [
      "0",
      "2",
      "1",
      "1/2"
     ],
     "a": 0,
     "e": "An impossible event has probability 0; a certain event has probability 1."
    },
    {
     "q": "The range of a set of data is found by",
     "o": [
      "sum of values ÷ number of values",
      "highest value − lowest value",
      "highest value + lowest value",
      "middle value only"
     ],
     "a": 1,
     "e": "Range = highest value − lowest value."
    },
    {
     "q": "The mean of a set of data is found by",
     "o": [
      "middle value only",
      "largest value ÷ smallest value",
      "most common value",
      "sum of values ÷ number of values"
     ],
     "a": 3,
     "e": "Mean = sum of all values ÷ number of values."
    }
   ]
  }
 ]
};
