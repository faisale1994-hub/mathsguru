/* ============================================================
   Maths Wise Book 8 — Unit-wise MCQ Game Bank
   MathsGuru ORIGINAL questions, written fresh in Maths Wise
   style (no book text copied). Every answer computed at build
   time and independently re-verified by verify_mw8.py.
   ============================================================ */
window.MATHSWISE_BANKS = window.MATHSWISE_BANKS || {};
window.MATHSWISE_BANKS['mw8'] = {
 "book": "mw8",
 "title": "Maths Wise Book 8",
 "chapters": [
  {
   "n": 1,
   "title": "Unit 1 · Sets",
   "mcqs": [
    {
     "q": "If A = {1, 2, 3} and B = {3, 4, 5}, which statement is true?",
     "o": [
      "A and B are equal sets",
      "A is a subset of B",
      "A and B are overlapping sets",
      "A and B are disjoint sets"
     ],
     "a": 2,
     "e": "3 belongs to both sets, so the sets overlap; neither contains the other."
    },
    {
     "q": "The power set of a set A is:",
     "o": [
      "the set of all subsets of A",
      "the set A itself",
      "the largest subset of A",
      "the set of all elements of A"
     ],
     "a": 0,
     "e": "The power set P(A) collects every subset of A, including ∅ and A itself."
    },
    {
     "q": "Which of the following is the correct De Morgan law?",
     "o": [
      "(A ∪ B)′ = A ∩ B",
      "(A ∪ B)′ = A′ ∪ B′",
      "(A ∩ B)′ = A′ ∩ B′",
      "(A ∪ B)′ = A′ ∩ B′"
     ],
     "a": 3,
     "e": "De Morgan: the complement of a union is the intersection of the complements."
    },
    {
     "q": "If B ⊆ A, then A ∩ B equals:",
     "o": [
      "∅",
      "A − B",
      "B",
      "A"
     ],
     "a": 2,
     "e": "Every element of B is already in A, so the common part is B itself."
    },
    {
     "q": "A set that contains every set under discussion is called:",
     "o": [
      "the universal set",
      "a power set",
      "an empty set",
      "a singleton set"
     ],
     "a": 0,
     "e": "The universal set U contains all the elements being considered."
    },
    {
     "q": "If A ∩ B = ∅, the sets A and B are called:",
     "o": [
      "disjoint sets",
      "equal sets",
      "overlapping sets",
      "equivalent sets"
     ],
     "a": 0,
     "e": "Disjoint sets have no element in common, so their intersection is empty."
    },
    {
     "q": "How many subsets does a set with 4 elements have?",
     "o": [
      "8",
      "12",
      "16",
      "32"
     ],
     "a": 2,
     "e": "A set with n elements has 2^n subsets: 2^4 = 16."
    },
    {
     "q": "How many elements are in the power set of a set with 5 elements?",
     "o": [
      "32",
      "64",
      "25",
      "16"
     ],
     "a": 0,
     "e": "The power set has 2^n members: 2^5 = 32."
    },
    {
     "q": "How many proper subsets does a set with 4 elements have?",
     "o": [
      "15",
      "14",
      "8",
      "16"
     ],
     "a": 0,
     "e": "Proper subsets exclude the set itself: 2^4 − 1 = 15."
    },
    {
     "q": "What is n(A) for A = {letters of the word 'BANANA', without repetition}?",
     "o": [
      "4",
      "6",
      "5",
      "3"
     ],
     "a": 3,
     "e": "The distinct letters are B, A and N — three elements."
    },
    {
     "q": "If A = {2, 4, 6, 8, 10} and B = {4, 8, 12, 14}, how many elements are in A ∪ B?",
     "o": [
      "5",
      "7",
      "6",
      "8"
     ],
     "a": 1,
     "e": "A ∪ B = {2, 4, 6, 8, 10, 12, 14} — seven elements; 4 and 8 are written only once."
    },
    {
     "q": "If X = {a, b, c, d} and Y = {c, d, e, f}, how many elements are in X ∩ Y?",
     "o": [
      "6",
      "3",
      "4",
      "2"
     ],
     "a": 3,
     "e": "The common elements are c and d — two elements."
    },
    {
     "q": "If P = {1, 2, 3, 4, 5, 6} and Q = {2, 4, 6, 8}, how many elements are in P − Q?",
     "o": [
      "5",
      "3",
      "2",
      "4"
     ],
     "a": 1,
     "e": "Remove 2, 4 and 6 from P: P − Q = {1, 3, 5} — three elements."
    },
    {
     "q": "Let U = {1, 2, …, 10} and A = {1, 3, 5, 7, 9}. How many elements are in A′?",
     "o": [
      "6",
      "5",
      "4",
      "10"
     ],
     "a": 1,
     "e": "A′ = {2, 4, 6, 8, 10} — five elements."
    },
    {
     "q": "In a group of 40 students, 25 study Maths (M), 20 study Science (S) and n(M ∪ S) = 35. How many study both subjects?",
     "o": [
      "10",
      "20",
      "15",
      "5"
     ],
     "a": 0,
     "e": "n(M ∩ S) = n(M) + n(S) − n(M ∪ S) = 25 + 20 − 35 = 10."
    },
    {
     "q": "Let U = {1, 2, 3, 4, 5, 6}, A = {1, 2, 3} and B = {2, 3, 4}. How many elements of U are in neither A nor B?",
     "o": [
      "2",
      "4",
      "1",
      "3"
     ],
     "a": 0,
     "e": "A ∪ B = {1, 2, 3, 4}; the elements of U outside it are 5 and 6 — two elements."
    },
    {
     "q": "If A = {x, y, z} and B = {w, x, y, z}, how many elements are in A ∪ B?",
     "o": [
      "5",
      "3",
      "4",
      "7"
     ],
     "a": 2,
     "e": "A ∪ B = {w, x, y, z} — four elements; A is a subset of B."
    },
    {
     "q": "What is the cardinal number of the set of prime numbers between 10 and 20?",
     "o": [
      "4",
      "3",
      "6",
      "5"
     ],
     "a": 0,
     "e": "The primes are 11, 13, 17 and 19 — four elements."
    },
    {
     "q": "If n(A) = 12, n(B) = 8 and n(A ∪ B) = 15, what is n(A ∩ B)?",
     "o": [
      "25",
      "20",
      "17",
      "5"
     ],
     "a": 3,
     "e": "n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = 12 + 8 − 15 = 5."
    },
    {
     "q": "How many subsets does the empty set have?",
     "o": [
      "4",
      "2",
      "0",
      "1"
     ],
     "a": 3,
     "e": "The empty set has 2^0 = 1 subset — itself."
    },
    {
     "q": "If A = {multiples of 3 up to 15} and B = {multiples of 5 up to 15}, how many elements are in A ∩ B?",
     "o": [
      "2",
      "1",
      "3",
      "5"
     ],
     "a": 1,
     "e": "A = {3, 6, 9, 12, 15}, B = {5, 10, 15}; the only common element is 15."
    },
    {
     "q": "Let U = {2, 4, 6, 8, 10, 12} and B = {4, 8, 12}. How many elements are in B′?",
     "o": [
      "6",
      "3",
      "4",
      "2"
     ],
     "a": 1,
     "e": "B′ = {2, 6, 10} — three elements."
    }
   ]
  },
  {
   "n": 2,
   "title": "Unit 2 · Real Numbers",
   "mcqs": [
    {
     "q": "Which of the following is an irrational number?",
     "o": [
      "3/4",
      "√49",
      "√7",
      "0.666…"
     ],
     "a": 2,
     "e": "√7 cannot be written as a fraction of integers; 0.666… is recurring and √49 = 7."
    },
    {
     "q": "The number 0.121212… (recurring) is:",
     "o": [
      "an integer",
      "rational, because it is a recurring decimal",
      "irrational, because it has no pattern",
      "irrational, because it never ends"
     ],
     "a": 1,
     "e": "Every terminating or recurring decimal is a rational number."
    },
    {
     "q": "Which statement about real numbers is true?",
     "o": [
      "√4 is irrational",
      "All real numbers are rational",
      "Every rational and every irrational number is a real number",
      "π is a rational number"
     ],
     "a": 2,
     "e": "The real numbers are made of the rational and irrational numbers together."
    },
    {
     "q": "The scientific notation of 0.0004351 is:",
     "o": [
      "4.351 × 10^−4",
      "43.51 × 10^−5",
      "4.351 × 10^4",
      "4.351 × 10^−3"
     ],
     "a": 0,
     "e": "Move the decimal point 4 places to the right: 0.0004351 = 4.351 × 10^−4."
    },
    {
     "q": "Between which two consecutive integers does √50 lie?",
     "o": [
      "7 and 8",
      "6 and 7",
      "5 and 6",
      "8 and 9"
     ],
     "a": 0,
     "e": "7² = 49 and 8² = 64, so √50 lies between 7 and 8."
    },
    {
     "q": "The value of (1101)₂ in base 10 is:",
     "o": [
      "13",
      "9",
      "15",
      "11"
     ],
     "a": 0,
     "e": "(1101)₂ = 8 + 4 + 0 + 1 = 13."
    },
    {
     "q": "What is 27²?",
     "o": [
      "729",
      "629",
      "529",
      "829"
     ],
     "a": 0,
     "e": "27² = 27 × 27 = 729."
    },
    {
     "q": "What is √576?",
     "o": [
      "22",
      "26",
      "28",
      "24"
     ],
     "a": 3,
     "e": "24 × 24 = 576, so √576 = 24."
    },
    {
     "q": "What is 9³?",
     "o": [
      "719",
      "243",
      "81",
      "729"
     ],
     "a": 3,
     "e": "9³ = 9 × 9 × 9 = 729."
    },
    {
     "q": "What is ∛1728?",
     "o": [
      "18",
      "14",
      "16",
      "12"
     ],
     "a": 3,
     "e": "12 × 12 × 12 = 1728, so ∛1728 = 12."
    },
    {
     "q": "Write 45 in base 2.",
     "o": [
      "101101",
      "101011",
      "110101",
      "100101"
     ],
     "a": 0,
     "e": "45 = 32 + 8 + 4 + 1, so in binary 45 = (101101)₂."
    },
    {
     "q": "Write 100 in base 8.",
     "o": [
      "124",
      "134",
      "144",
      "154"
     ],
     "a": 2,
     "e": "100 = 1×64 + 4×8 + 4, so 100 = (144)₈."
    },
    {
     "q": "What is (243)₅ in base 10?",
     "o": [
      "63",
      "73",
      "53",
      "83"
     ],
     "a": 1,
     "e": "(243)₅ = 2×25 + 4×5 + 3 = 50 + 20 + 3 = 73."
    },
    {
     "q": "Round 47.385 to 2 decimal places.",
     "o": [
      "47.35",
      "47.4",
      "47.38",
      "47.39"
     ],
     "a": 3,
     "e": "The third decimal is 5, so round the second up: 47.385 ≈ 47.39."
    },
    {
     "q": "Round 6.2749 to 3 decimal places.",
     "o": [
      "6.27",
      "6.28",
      "6.274",
      "6.275"
     ],
     "a": 3,
     "e": "The fourth decimal is 9, so round up: 6.2749 ≈ 6.275."
    },
    {
     "q": "Between which two consecutive integers does √130 lie?",
     "o": [
      "12 and 13",
      "11 and 12",
      "10 and 11",
      "11 and 13"
     ],
     "a": 1,
     "e": "11² = 121 and 12² = 144, so √130 lies between 11 and 12."
    },
    {
     "q": "What is the reciprocal of 4/9?",
     "o": [
      "5/4",
      "9/4",
      "4/9",
      "9/5"
     ],
     "a": 1,
     "e": "The reciprocal of a fraction swaps numerator and denominator: 4/9 → 9/4."
    },
    {
     "q": "What is 16²?",
     "o": [
      "256",
      "216",
      "246",
      "266"
     ],
     "a": 0,
     "e": "16² = 16 × 16 = 256."
    },
    {
     "q": "What is √961?",
     "o": [
      "29",
      "41",
      "31",
      "33"
     ],
     "a": 2,
     "e": "31 × 31 = 961, so √961 = 31."
    },
    {
     "q": "What is ∛512?",
     "o": [
      "7",
      "8",
      "9",
      "16"
     ],
     "a": 1,
     "e": "8 × 8 × 8 = 512, so ∛512 = 8."
    },
    {
     "q": "What is (10110)₂ in base 10?",
     "o": [
      "22",
      "18",
      "24",
      "20"
     ],
     "a": 0,
     "e": "(10110)₂ = 16 + 0 + 4 + 2 + 0 = 22."
    },
    {
     "q": "What is 12³?",
     "o": [
      "1,428",
      "1,728",
      "1,628",
      "144"
     ],
     "a": 1,
     "e": "12³ = 12 × 12 × 12 = 1,728."
    }
   ]
  },
  {
   "n": 3,
   "title": "Unit 3 · Proportions",
   "mcqs": [
    {
     "q": "If the cost of pens rises when more pens are bought, cost and number of pens are:",
     "o": [
      "equal",
      "inversely proportional",
      "not related",
      "directly proportional"
     ],
     "a": 3,
     "e": "Both quantities increase together, so they are in direct proportion."
    },
    {
     "q": "If y is inversely proportional to x, then as x doubles, y:",
     "o": [
      "halves",
      "stays the same",
      "increases by 2",
      "doubles"
     ],
     "a": 0,
     "e": "For inverse proportion xy = k stays constant, so doubling x halves y."
    },
    {
     "q": "Two quantities are in inverse proportion when:",
     "o": [
      "their sum stays constant",
      "their difference stays constant",
      "their ratio stays constant",
      "their product stays constant"
     ],
     "a": 3,
     "e": "In inverse proportion x × y = k, a constant product."
    },
    {
     "q": "If 1 : 2 = x : 10, the value of x is found from the rule:",
     "o": [
      "sum of extremes = sum of means",
      "product of extremes = product of means",
      "means are always double the extremes",
      "extremes are always equal"
     ],
     "a": 1,
     "e": "In a proportion a : b = c : d, a × d = b × c."
    },
    {
     "q": "Which pair is in inverse proportion?",
     "o": [
      "side of a square and its perimeter",
      "hours worked and wages earned at a fixed rate",
      "speed of a car and time taken for a fixed journey",
      "number of books and their total cost"
     ],
     "a": 2,
     "e": "For a fixed distance, more speed means less time — an inverse proportion."
    },
    {
     "q": "y is directly proportional to x. When x = 4, y = 20. Find y when x = 7.",
     "o": [
      "32",
      "35",
      "40",
      "28"
     ],
     "a": 1,
     "e": "k = y/x = 20/4 = 5, so y = 5 × 7 = 35."
    },
    {
     "q": "y is directly proportional to x. When x = 6, y = 15. Find y when x = 10.",
     "o": [
      "20",
      "25",
      "21",
      "30"
     ],
     "a": 1,
     "e": "k = 15/6 = 2.5, so y = 2.5 × 10 = 25."
    },
    {
     "q": "y is inversely proportional to x. When x = 3, y = 12. Find y when x = 9.",
     "o": [
      "36",
      "3",
      "4",
      "6"
     ],
     "a": 2,
     "e": "k = xy = 36, so y = 36/9 = 4."
    },
    {
     "q": "y is inversely proportional to x. When x = 5, y = 8. Find y when x = 4.",
     "o": [
      "8",
      "10",
      "6.4",
      "12"
     ],
     "a": 1,
     "e": "k = xy = 40, so y = 40/4 = 10."
    },
    {
     "q": "8 workers can build a wall in 15 days. How long will 12 workers take (same rate)?",
     "o": [
      "22.5 days",
      "12 days",
      "9 days",
      "10 days"
     ],
     "a": 3,
     "e": "Workers × days is constant: 8 × 15 = 120, so 120/12 = 10 days."
    },
    {
     "q": "A job takes 6 men 20 days. How many days will 15 men take?",
     "o": [
      "10 days",
      "8 days",
      "12 days",
      "50 days"
     ],
     "a": 1,
     "e": "Total work = 6 × 20 = 120 man-days; 120/15 = 8 days."
    },
    {
     "q": "If 5 : 8 = 15 : x, what is x?",
     "o": [
      "24",
      "30",
      "18",
      "20"
     ],
     "a": 0,
     "e": "5x = 8 × 15 = 120, so x = 24."
    },
    {
     "q": "If 3 : x = 9 : 21, what is x?",
     "o": [
      "9",
      "12",
      "6",
      "7"
     ],
     "a": 3,
     "e": "9x = 3 × 21 = 63, so x = 7."
    },
    {
     "q": "7 identical books cost Rs 840. What do 12 such books cost?",
     "o": [
      "Rs 1,200",
      "Rs 1,440",
      "Rs 1,560",
      "Rs 1,260"
     ],
     "a": 1,
     "e": "One book costs 840/7 = Rs 120; 12 books cost 12 × 120 = Rs 1,440."
    },
    {
     "q": "A car uses 9 litres of petrol for 126 km. How many litres for 210 km at the same rate?",
     "o": [
      "14",
      "12",
      "15",
      "18"
     ],
     "a": 2,
     "e": "Petrol per km = 9/126 = 1/14 litre; for 210 km: 210/14 = 15 litres."
    },
    {
     "q": "20 men dig a trench in 12 days working on 1 trench. How many days will 16 men take to dig 2 such trenches?",
     "o": [
      "24 days",
      "19.2 days",
      "15 days",
      "30 days"
     ],
     "a": 3,
     "e": "Days = (20 × 12 × 2)/(16 × 1) = 480/16 = 30 days (compound proportion)."
    },
    {
     "q": "If 30 men drink 12 gallons of water in 4 days, how many gallons will 50 men drink in 30 days?",
     "o": [
      "100 gallons",
      "150 gallons",
      "120 gallons",
      "200 gallons"
     ],
     "a": 1,
     "e": "Gallons = 12 × (50/30) × (30/4) = 150 gallons (compound proportion)."
    },
    {
     "q": "y is directly proportional to x. When x = 9, y = 27. Find y when x = 13.",
     "o": [
      "42",
      "36",
      "33",
      "39"
     ],
     "a": 3,
     "e": "k = 27/9 = 3, so y = 3 × 13 = 39."
    },
    {
     "q": "A tap fills a tank in 8 hours. How long do 4 identical taps take together?",
     "o": [
      "4 hours",
      "2 hours",
      "1 hour",
      "32 hours"
     ],
     "a": 1,
     "e": "Taps × time is constant: 1 × 8 = 8, so 8/4 = 2 hours."
    },
    {
     "q": "If 4 : 7 = x : 35, what is x?",
     "o": [
      "20",
      "24",
      "16",
      "28"
     ],
     "a": 0,
     "e": "7x = 4 × 35 = 140, so x = 20."
    },
    {
     "q": "y is inversely proportional to x. When x = 8, y = 6. Find y when x = 12.",
     "o": [
      "3",
      "4.5",
      "4",
      "9"
     ],
     "a": 2,
     "e": "k = xy = 48, so y = 48/12 = 4."
    },
    {
     "q": "15 machines produce 900 parts in a day. How many parts do 25 machines produce?",
     "o": [
      "1,250",
      "1,350",
      "1,500",
      "1,800"
     ],
     "a": 2,
     "e": "One machine makes 900/15 = 60 parts; 25 × 60 = 1,500 parts."
    }
   ]
  },
  {
   "n": 4,
   "title": "Unit 4 · Financial Arithmetic",
   "mcqs": [
    {
     "q": "Profit percentage is always calculated on:",
     "o": [
      "the selling price",
      "the cost price",
      "the marked price",
      "the discount"
     ],
     "a": 1,
     "e": "Profit % = (profit ÷ cost price) × 100."
    },
    {
     "q": "If an article is sold at a loss, then:",
     "o": [
      "selling price > cost price",
      "selling price < cost price",
      "selling price = marked price",
      "selling price = cost price"
     ],
     "a": 1,
     "e": "A loss happens when the selling price is less than the cost price."
    },
    {
     "q": "Simple interest is calculated by the formula:",
     "o": [
      "I = P + RT",
      "I = PT/R",
      "I = PRT/100",
      "I = PR/T"
     ],
     "a": 2,
     "e": "I = (principal × rate × time)/100."
    },
    {
     "q": "A discount is a reduction given on:",
     "o": [
      "the marked price",
      "the profit",
      "the cost price",
      "the interest"
     ],
     "a": 0,
     "e": "Shops give discount on the marked (list) price."
    },
    {
     "q": "An insurance premium is:",
     "o": [
      "a tax on the policy",
      "the profit of the insurance company",
      "the amount the company pays after an accident",
      "the amount paid to the insurance company for cover"
     ],
     "a": 3,
     "e": "The premium is the regular payment that keeps the insurance cover active."
    },
    {
     "q": "An article bought for Rs 450 is sold for Rs 540. What is the profit?",
     "o": [
      "Rs 80",
      "Rs 110",
      "Rs 100",
      "Rs 90"
     ],
     "a": 3,
     "e": "Profit = SP − CP = 540 − 450 = Rs 90."
    },
    {
     "q": "A cycle bought for Rs 6,000 is sold for Rs 5,400. What is the loss?",
     "o": [
      "Rs 600",
      "Rs 700",
      "Rs 500",
      "Rs 660"
     ],
     "a": 0,
     "e": "Loss = CP − SP = 6,000 − 5,400 = Rs 600."
    },
    {
     "q": "A shopkeeper buys a bag for Rs 800 and sells it for Rs 920. What is his profit percentage?",
     "o": [
      "15%",
      "12%",
      "20%",
      "13%"
     ],
     "a": 0,
     "e": "Profit = 120; profit % = 120/800 × 100 = 15%."
    },
    {
     "q": "A radio bought for Rs 2,500 is sold for Rs 2,250. What is the loss percentage?",
     "o": [
      "12%",
      "11%",
      "10%",
      "9%"
     ],
     "a": 2,
     "e": "Loss = 250; loss % = 250/2,500 × 100 = 10%."
    },
    {
     "q": "A jacket has a marked price of Rs 2,000 and is sold at 15% discount. What is the selling price?",
     "o": [
      "Rs 1,700",
      "Rs 1,800",
      "Rs 1,650",
      "Rs 1,750"
     ],
     "a": 0,
     "e": "Discount = 15% of 2,000 = Rs 300; SP = 2,000 − 300 = Rs 1,700."
    },
    {
     "q": "Find the simple interest on Rs 5,000 at 6% per annum for 3 years.",
     "o": [
      "Rs 900",
      "Rs 1,000",
      "Rs 950",
      "Rs 800"
     ],
     "a": 0,
     "e": "I = PRT/100 = (5,000 × 6 × 3)/100 = Rs 900."
    },
    {
     "q": "Find the simple interest on Rs 12,000 at 5% per annum for 4 years.",
     "o": [
      "Rs 2,000",
      "Rs 3,000",
      "Rs 2,400",
      "Rs 2,600"
     ],
     "a": 2,
     "e": "I = (12,000 × 5 × 4)/100 = Rs 2,400."
    },
    {
     "q": "Rs 8,000 is deposited at 7.5% simple interest for 2 years. What is the total amount after 2 years?",
     "o": [
      "Rs 9,200",
      "Rs 9,000",
      "Rs 8,600",
      "Rs 9,400"
     ],
     "a": 0,
     "e": "Interest = (8,000 × 7.5 × 2)/100 = Rs 1,200; amount = 8,000 + 1,200 = Rs 9,200."
    },
    {
     "q": "A computer costs Rs 60,000. Sales tax of 5% is charged. How much tax is paid?",
     "o": [
      "Rs 3,000",
      "Rs 6,000",
      "Rs 3,500",
      "Rs 2,500"
     ],
     "a": 0,
     "e": "Tax = 5% of 60,000 = Rs 3,000."
    },
    {
     "q": "A watch bought for Rs 1,250 is sold for Rs 1,500. What is the profit percentage?",
     "o": [
      "15%",
      "25%",
      "20%",
      "16%"
     ],
     "a": 2,
     "e": "Profit = 250; profit % = 250/1,250 × 100 = 20%."
    },
    {
     "q": "A shirt marked at Rs 950 is sold at 20% discount. What is the selling price?",
     "o": [
      "Rs 800",
      "Rs 720",
      "Rs 760",
      "Rs 750"
     ],
     "a": 2,
     "e": "Discount = 20% of 950 = Rs 190; SP = 950 − 190 = Rs 760."
    },
    {
     "q": "Find the simple interest on Rs 4,500 at 8% per annum for 5 years.",
     "o": [
      "Rs 1,500",
      "Rs 1,800",
      "Rs 1,600",
      "Rs 2,000"
     ],
     "a": 1,
     "e": "I = (4,500 × 8 × 5)/100 = Rs 1,800."
    },
    {
     "q": "A trader buys 50 kg of rice for Rs 4,000 and sells it all for Rs 4,600. What is his profit?",
     "o": [
      "Rs 550",
      "Rs 500",
      "Rs 700",
      "Rs 600"
     ],
     "a": 3,
     "e": "Profit = 4,600 − 4,000 = Rs 600."
    },
    {
     "q": "A phone bought for Rs 18,000 is sold for Rs 15,300. What is the loss percentage?",
     "o": [
      "10%",
      "18%",
      "12%",
      "15%"
     ],
     "a": 3,
     "e": "Loss = 2,700; loss % = 2,700/18,000 × 100 = 15%."
    },
    {
     "q": "Rs 20,000 is borrowed at 9% simple interest for 3 years. What amount is repaid in total?",
     "o": [
      "Rs 25,400",
      "Rs 26,000",
      "Rs 23,600",
      "Rs 24,500"
     ],
     "a": 0,
     "e": "Interest = (20,000 × 9 × 3)/100 = Rs 5,400; amount = Rs 25,400."
    },
    {
     "q": "A bag costs Rs 1,600 and GST of 10% is added. How much GST is charged?",
     "o": [
      "Rs 160",
      "Rs 100",
      "Rs 150",
      "Rs 200"
     ],
     "a": 0,
     "e": "GST = 10% of 1,600 = Rs 160."
    },
    {
     "q": "A book bought for Rs 320 is sold for Rs 400. What is the profit percentage?",
     "o": [
      "20%",
      "30%",
      "25%",
      "22%"
     ],
     "a": 2,
     "e": "Profit = 80; profit % = 80/320 × 100 = 25%."
    }
   ]
  },
  {
   "n": 5,
   "title": "Unit 5 · Laws of Indices/Exponents and Polynomials",
   "mcqs": [
    {
     "q": "a^m × a^n equals:",
     "o": [
      "a^(m−n)",
      "a^(m×n)",
      "a^(m+n)",
      "(a×a)^(m+n)"
     ],
     "a": 2,
     "e": "When multiplying powers of the same base, add the exponents."
    },
    {
     "q": "The degree of the polynomial 4x³ − 2x + 7 is:",
     "o": [
      "2",
      "3",
      "7",
      "4"
     ],
     "a": 1,
     "e": "The degree is the highest power of x, which is 3."
    },
    {
     "q": "Which of these is a monomial?",
     "o": [
      "3x − y",
      "x² + x + 1",
      "x + 2",
      "7x²"
     ],
     "a": 3,
     "e": "A monomial has exactly one term; 7x² is a single term."
    },
    {
     "q": "The value of any non-zero number raised to the power 0 is:",
     "o": [
      "0",
      "1",
      "the number itself",
      "undefined"
     ],
     "a": 1,
     "e": "a^0 = 1 for every a ≠ 0."
    },
    {
     "q": "The polynomial 5x² + 3x − 2 is called a:",
     "o": [
      "monomial",
      "trinomial",
      "binomial",
      "constant"
     ],
     "a": 1,
     "e": "It has three terms, so it is a trinomial."
    },
    {
     "q": "In the expression 6x⁴, the coefficient of x⁴ is:",
     "o": [
      "6",
      "4",
      "24",
      "x⁴"
     ],
     "a": 0,
     "e": "The coefficient is the number multiplying the variable part: 6."
    },
    {
     "q": "What is 2^6?",
     "o": [
      "48",
      "64",
      "32",
      "128"
     ],
     "a": 1,
     "e": "2^6 = 2×2×2×2×2×2 = 64."
    },
    {
     "q": "What is 3^4?",
     "o": [
      "27",
      "81",
      "64",
      "243"
     ],
     "a": 1,
     "e": "3^4 = 3×3×3×3 = 81."
    },
    {
     "q": "x^5 × x^3, written as a single power of x, has exponent:",
     "o": [
      "8",
      "2",
      "7",
      "15"
     ],
     "a": 0,
     "e": "Add the exponents: 5 + 3 = 8."
    },
    {
     "q": "(y^3)^4, written as a single power of y, has exponent:",
     "o": [
      "7",
      "12",
      "9",
      "34"
     ],
     "a": 1,
     "e": "Multiply the exponents: 3 × 4 = 12."
    },
    {
     "q": "a^9 ÷ a^4, written as a single power of a, has exponent:",
     "o": [
      "13",
      "4",
      "36",
      "5"
     ],
     "a": 3,
     "e": "Subtract the exponents: 9 − 4 = 5."
    },
    {
     "q": "What is the value of 5^(2+3)?",
     "o": [
      "3,125",
      "625",
      "125",
      "15,625"
     ],
     "a": 0,
     "e": "5^5 = 5×5×5×5×5 = 3,125."
    },
    {
     "q": "Write 2^−3 as a fraction.",
     "o": [
      "8",
      "1/8",
      "1/6",
      "−8"
     ],
     "a": 1,
     "e": "A negative power gives a reciprocal: 2^−3 = 1/2³ = 1/8."
    },
    {
     "q": "Write 10^−2 as a fraction.",
     "o": [
      "1/20",
      "100",
      "−100",
      "1/100"
     ],
     "a": 3,
     "e": "10^−2 = 1/10² = 1/100."
    },
    {
     "q": "Find the value of 2x² + 3x − 1 when x = 3.",
     "o": [
      "32",
      "20",
      "24",
      "26"
     ],
     "a": 3,
     "e": "2(9) + 3(3) − 1 = 18 + 9 − 1 = 26."
    },
    {
     "q": "Find the value of x² − 4x + 5 when x = 2.",
     "o": [
      "3",
      "1",
      "5",
      "−1"
     ],
     "a": 1,
     "e": "4 − 8 + 5 = 1."
    },
    {
     "q": "When (3x² + 2x + 5) is added to (4x² − 3x + 1), what is the coefficient of x² in the answer?",
     "o": [
      "8",
      "12",
      "6",
      "7"
     ],
     "a": 3,
     "e": "Add the x² coefficients: 3 + 4 = 7."
    },
    {
     "q": "When (5x + 7) is added to (2x − 3), what is the coefficient of x in the answer?",
     "o": [
      "3",
      "5",
      "10",
      "7"
     ],
     "a": 3,
     "e": "Add the x coefficients: 5 + 2 = 7."
    },
    {
     "q": "What is 4^3?",
     "o": [
      "48",
      "64",
      "81",
      "36"
     ],
     "a": 1,
     "e": "4^3 = 4×4×4 = 64."
    },
    {
     "q": "What is the value of 2^(4+2)?",
     "o": [
      "128",
      "32",
      "24",
      "64"
     ],
     "a": 3,
     "e": "2^6 = 64."
    },
    {
     "q": "p^7 × p^2, written as a single power of p, has exponent:",
     "o": [
      "14",
      "5",
      "8",
      "9"
     ],
     "a": 3,
     "e": "Add the exponents: 7 + 2 = 9."
    },
    {
     "q": "Find the value of 3x² − x + 2 when x = 4.",
     "o": [
      "42",
      "46",
      "50",
      "38"
     ],
     "a": 1,
     "e": "3(16) − 4 + 2 = 48 − 4 + 2 = 46."
    }
   ]
  },
  {
   "n": 6,
   "title": "Unit 6 · Algebraic Identities",
   "mcqs": [
    {
     "q": "(a + b)² equals:",
     "o": [
      "a² + b²",
      "a² − 2ab + b²",
      "a² + 2ab + b²",
      "2a² + 2b²"
     ],
     "a": 2,
     "e": "Square the first, double the product, square the second."
    },
    {
     "q": "(a − b)(a + b) equals:",
     "o": [
      "a² + b²",
      "a² − b²",
      "2ab",
      "(a − b)²"
     ],
     "a": 1,
     "e": "This is the difference of two squares identity."
    },
    {
     "q": "Which expression is a perfect square trinomial?",
     "o": [
      "x² + 9",
      "x² + 6x + 8",
      "x² + 6x + 9",
      "x² + 5x + 9"
     ],
     "a": 2,
     "e": "x² + 6x + 9 = (x + 3)² because 2 × x × 3 = 6x and 3² = 9."
    },
    {
     "q": "Factorising x² − 16 gives:",
     "o": [
      "(x − 4)²",
      "(x + 2)(x − 8)",
      "(x + 16)(x − 16)",
      "(x + 4)(x − 4)"
     ],
     "a": 3,
     "e": "x² − 16 is a difference of squares: (x + 4)(x − 4)."
    },
    {
     "q": "(a + b)³ begins with the terms:",
     "o": [
      "a³ + 3a²b + 3ab² + b³",
      "a³ + 3ab + b³",
      "a³ + b³",
      "a³ − 3a²b + 3ab² − b³"
     ],
     "a": 0,
     "e": "The cube of a sum has all positive terms: a³ + 3a²b + 3ab² + b³."
    },
    {
     "q": "Factorising 3x + 6xy gives:",
     "o": [
      "6x(1 + y)",
      "3x(1 + 2y)",
      "x(3 + 6y)",
      "3(x + 2y)"
     ],
     "a": 1,
     "e": "The common factor of both terms is 3x: 3x(1 + 2y)."
    },
    {
     "q": "Use the identity (a + b)² to find 102².",
     "o": [
      "10,204",
      "10,404",
      "11,404",
      "10,400"
     ],
     "a": 1,
     "e": "102² = (100 + 2)² = 10,000 + 400 + 4 = 10,404."
    },
    {
     "q": "Use the identity (a − b)² to find 98².",
     "o": [
      "9,504",
      "9,600",
      "9,704",
      "9,604"
     ],
     "a": 3,
     "e": "98² = (100 − 2)² = 10,000 − 400 + 4 = 9,604."
    },
    {
     "q": "Use the identity (a − b)² to find 97².",
     "o": [
      "9,400",
      "9,499",
      "9,309",
      "9,409"
     ],
     "a": 3,
     "e": "97² = (100 − 3)² = 10,000 − 600 + 9 = 9,409."
    },
    {
     "q": "Find 51 × 49 using the difference of squares.",
     "o": [
      "2,449",
      "2,599",
      "2,499",
      "2,500"
     ],
     "a": 2,
     "e": "51 × 49 = (50 + 1)(50 − 1) = 50² − 1² = 2,500 − 1 = 2,499."
    },
    {
     "q": "Find 72 × 68 using the difference of squares.",
     "o": [
      "4,796",
      "4,896",
      "4,996",
      "4,900"
     ],
     "a": 1,
     "e": "72 × 68 = (70 + 2)(70 − 2) = 70² − 2² = 4,900 − 4 = 4,896."
    },
    {
     "q": "Use the identity (a + b)³ to find 11³.",
     "o": [
      "1,431",
      "1,331",
      "1,221",
      "1,301"
     ],
     "a": 1,
     "e": "11³ = (10 + 1)³ = 1,000 + 300 + 30 + 1 = 1,331."
    },
    {
     "q": "In the expansion of (2x + 3)², what is the coefficient of x?",
     "o": [
      "18",
      "12",
      "6",
      "24"
     ],
     "a": 1,
     "e": "(2x + 3)² = 4x² + 12x + 9; the middle term is 2 × 2x × 3 = 12x."
    },
    {
     "q": "In the expansion of (3x + 2)², what is the coefficient of x?",
     "o": [
      "12",
      "36",
      "6",
      "18"
     ],
     "a": 0,
     "e": "(3x + 2)² = 9x² + 12x + 4; the middle term is 2 × 3x × 2 = 12x."
    },
    {
     "q": "If x + 1/x = 5, find x² + 1/x².",
     "o": [
      "23",
      "21",
      "25",
      "27"
     ],
     "a": 0,
     "e": "x² + 1/x² = (x + 1/x)² − 2 = 25 − 2 = 23."
    },
    {
     "q": "If x + 1/x = 4, find x² + 1/x².",
     "o": [
      "16",
      "18",
      "14",
      "12"
     ],
     "a": 2,
     "e": "x² + 1/x² = (x + 1/x)² − 2 = 16 − 2 = 14."
    },
    {
     "q": "Use the identity (a + b)² to find 103².",
     "o": [
      "10,609",
      "11,609",
      "10,509",
      "10,600"
     ],
     "a": 0,
     "e": "103² = (100 + 3)² = 10,000 + 600 + 9 = 10,609."
    },
    {
     "q": "Find 105 × 95 using the difference of squares.",
     "o": [
      "10,000",
      "9,875",
      "9,900",
      "9,975"
     ],
     "a": 3,
     "e": "105 × 95 = (100 + 5)(100 − 5) = 10,000 − 25 = 9,975."
    },
    {
     "q": "Use the identity (a + b)³ to find 21³.",
     "o": [
      "8,261",
      "9,161",
      "9,361",
      "9,261"
     ],
     "a": 3,
     "e": "21³ = (20 + 1)³ = 8,000 + 1,200 + 60 + 1 = 9,261."
    },
    {
     "q": "Use the identity (a − b)² to find 199².",
     "o": [
      "39,501",
      "39,601",
      "39,600",
      "40,601"
     ],
     "a": 1,
     "e": "199² = (200 − 1)² = 40,000 − 400 + 1 = 39,601."
    },
    {
     "q": "In the expansion of (x + 5)², what is the coefficient of x?",
     "o": [
      "20",
      "25",
      "5",
      "10"
     ],
     "a": 3,
     "e": "(x + 5)² = x² + 10x + 25; the middle term is 2 × x × 5 = 10x."
    },
    {
     "q": "Find 63 × 57 using the difference of squares.",
     "o": [
      "3,491",
      "3,691",
      "3,591",
      "3,600"
     ],
     "a": 2,
     "e": "63 × 57 = (60 + 3)(60 − 3) = 3,600 − 9 = 3,591."
    }
   ]
  },
  {
   "n": 7,
   "title": "Unit 7 · Simultaneous Linear Equations",
   "mcqs": [
    {
     "q": "To solve simultaneous equations by elimination, we:",
     "o": [
      "guess values of x and y",
      "multiply the answers together",
      "add or subtract the equations to remove one unknown",
      "always draw both graphs"
     ],
     "a": 2,
     "e": "Elimination removes one variable so the other can be found directly."
    },
    {
     "q": "The solution of a pair of simultaneous equations is shown on a graph by:",
     "o": [
      "the point where the two lines cross",
      "where the lines meet the y-axis",
      "the lengths of the lines",
      "the highest point of each line"
     ],
     "a": 0,
     "e": "The crossing point has coordinates satisfying both equations."
    },
    {
     "q": "If x + y = 10 and x − y = 4, the quickest first step is to:",
     "o": [
      "replace x by 10 in both",
      "multiply the equations",
      "add the two equations to eliminate y",
      "draw a graph"
     ],
     "a": 2,
     "e": "Adding gives 2x = 14, so x = 7, then y = 3."
    },
    {
     "q": "The inequality 2x < 10 has solution:",
     "o": [
      "x < 5",
      "x > 5",
      "x ≤ 5",
      "x < 20"
     ],
     "a": 0,
     "e": "Divide both sides by 2: x < 5."
    },
    {
     "q": "When both sides of an inequality are multiplied by a negative number:",
     "o": [
      "the answer is always negative",
      "the inequality sign reverses",
      "the sign stays the same",
      "the inequality becomes an equation"
     ],
     "a": 1,
     "e": "Multiplying or dividing by a negative number flips the inequality sign."
    },
    {
     "q": "Solve: x + y = 7 and x − y = 3.",
     "o": [
      "x = 5, y = 2",
      "x = 5, y = 3",
      "x = 4, y = 3",
      "x = 2, y = 5"
     ],
     "a": 0,
     "e": "Add: 2x = 10, so x = 5; then y = 7 − 5 = 2. Check: 5 − 2 = 3 ✓"
    },
    {
     "q": "Solve: x + y = 11 and x − y = 5.",
     "o": [
      "x = 3, y = 8",
      "x = 7, y = 4",
      "x = 8, y = 3",
      "x = 8, y = 2"
     ],
     "a": 2,
     "e": "Add: 2x = 16, so x = 8; then y = 11 − 8 = 3. Check: 8 − 3 = 5 ✓"
    },
    {
     "q": "Solve: 2x + y = 11 and x + y = 7.",
     "o": [
      "x = 4, y = 4",
      "x = 4, y = 3",
      "x = 3, y = 4",
      "x = 5, y = 2"
     ],
     "a": 1,
     "e": "Subtract: x = 4; then y = 7 − 4 = 3. Check: 2(4) + 3 = 11 ✓"
    },
    {
     "q": "Solve: 3x + 2y = 16 and x + y = 6.",
     "o": [
      "x = 2, y = 4",
      "x = 3, y = 3",
      "x = 4, y = 2",
      "x = 4, y = 3"
     ],
     "a": 2,
     "e": "From the second, y = 6 − x; substitute: 3x + 2(6 − x) = 16 gives x = 4, y = 2. Check: 12 + 4 = 16 ✓"
    },
    {
     "q": "Solve: 2x + 3y = 12 and x − y = 1.",
     "o": [
      "x = 3, y = 2",
      "x = 3, y = 1",
      "x = 4, y = 2",
      "x = 2, y = 3"
     ],
     "a": 0,
     "e": "From the second, x = y + 1; substitute: 2(y + 1) + 3y = 12 gives y = 2, x = 3. Check: 6 + 6 = 12 ✓"
    },
    {
     "q": "Solve: 5x − y = 9 and x + y = 9.",
     "o": [
      "x = 6, y = 3",
      "x = 3, y = 6",
      "x = 2, y = 7",
      "x = 3, y = 5"
     ],
     "a": 1,
     "e": "Add: 6x = 18, so x = 3; then y = 9 − 3 = 6. Check: 15 − 6 = 9 ✓"
    },
    {
     "q": "Two numbers have sum 40 and difference 12. What are the numbers?",
     "o": [
      "30 and 10",
      "28 and 12",
      "26 and 14",
      "24 and 16"
     ],
     "a": 2,
     "e": "Larger = (40 + 12)/2 = 26; smaller = (40 − 12)/2 = 14."
    },
    {
     "q": "Two numbers have sum 65 and difference 15. What are the numbers?",
     "o": [
      "40 and 25",
      "42 and 23",
      "35 and 30",
      "45 and 20"
     ],
     "a": 0,
     "e": "Larger = (65 + 15)/2 = 40; smaller = (65 − 15)/2 = 25."
    },
    {
     "q": "Solve the inequality: 3x + 4 < 19.",
     "o": [
      "x < 7",
      "x < 15",
      "x < 5",
      "x > 5"
     ],
     "a": 2,
     "e": "3x < 15, so x < 5."
    },
    {
     "q": "Solve the inequality: 2x − 6 > 8.",
     "o": [
      "x > 14",
      "x > 7",
      "x > 1",
      "x < 7"
     ],
     "a": 1,
     "e": "2x > 14, so x > 7."
    },
    {
     "q": "Solve the inequality: 5x + 3 ≤ 28.",
     "o": [
      "x < 5",
      "x ≤ 25",
      "x ≤ 6",
      "x ≤ 5"
     ],
     "a": 3,
     "e": "5x ≤ 25, so x ≤ 5."
    },
    {
     "q": "Solve: 2x + y = 9 and x + 3y = 12.",
     "o": [
      "x = 3, y = 4",
      "x = 2, y = 5",
      "x = 4, y = 1",
      "x = 3, y = 3"
     ],
     "a": 3,
     "e": "Double the second equation: 2x + 6y = 24; subtract the first: 5y = 15, so y = 3; then 2x + 3 = 9 gives x = 3. Check: 3 + 3(3) = 12 ✓"
    },
    {
     "q": "Solve: 4x + y = 18 and 2x + y = 10.",
     "o": [
      "x = 4, y = 2",
      "x = 2, y = 4",
      "x = 4, y = 4",
      "x = 3, y = 6"
     ],
     "a": 0,
     "e": "Subtract: 2x = 8, so x = 4; then y = 10 − 8 = 2. Check: 16 + 2 = 18 ✓"
    },
    {
     "q": "Two numbers have sum 100 and difference 36. What are the numbers?",
     "o": [
      "72 and 28",
      "64 and 36",
      "68 and 32",
      "70 and 30"
     ],
     "a": 2,
     "e": "Larger = (100 + 36)/2 = 68; smaller = (100 − 36)/2 = 32."
    },
    {
     "q": "Solve the inequality: 4x − 5 ≥ 11.",
     "o": [
      "x ≥ 4",
      "x ≥ 1.5",
      "x > 4",
      "x ≥ 16"
     ],
     "a": 0,
     "e": "4x ≥ 16, so x ≥ 4."
    },
    {
     "q": "Solve: 2x − y = 4 and x + y = 8.",
     "o": [
      "x = 4, y = 2",
      "x = 4, y = 4",
      "x = 6, y = 2",
      "x = 3, y = 5"
     ],
     "a": 1,
     "e": "Add: 3x = 12, so x = 4; then y = 8 − 4 = 4. Check: 8 − 4 = 4 ✓"
    },
    {
     "q": "Solve: 3x + y = 14 and x − y = 2.",
     "o": [
      "x = 5, y = −1",
      "x = 2, y = 4",
      "x = 4, y = 2",
      "x = 4, y = 6"
     ],
     "a": 2,
     "e": "Add: 4x = 16, so x = 4; then y = 14 − 12 = 2. Check: 4 − 2 = 2 ✓"
    }
   ]
  },
  {
   "n": 8,
   "title": "Unit 8 · Mensuration",
   "mcqs": [
    {
     "q": "The volume of a cone is:",
     "o": [
      "⅓πr²h",
      "πr²h",
      "⅓πr²",
      "2πr²h"
     ],
     "a": 0,
     "e": "A cone holds exactly one third of the cylinder on the same base and height."
    },
    {
     "q": "The total surface area of a sphere of radius r is:",
     "o": [
      "4πr²",
      "πr²",
      "2πr²",
      "6πr²"
     ],
     "a": 0,
     "e": "Surface area of a sphere = 4πr²."
    },
    {
     "q": "Pythagoras' theorem applies to:",
     "o": [
      "all triangles",
      "obtuse triangles only",
      "equilateral triangles only",
      "right-angled triangles only"
     ],
     "a": 3,
     "e": "hyp² = perp² + base² holds only in a right-angled triangle."
    },
    {
     "q": "The circumference of a circle with diameter 14 cm (π = 22/7) is:",
     "o": [
      "22 cm",
      "154 cm",
      "88 cm",
      "44 cm"
     ],
     "a": 3,
     "e": "C = πd = (22/7) × 14 = 44 cm."
    },
    {
     "q": "1 m³ is equal to:",
     "o": [
      "10,000 litres",
      "1 litre",
      "1,000 litres",
      "100 litres"
     ],
     "a": 2,
     "e": "1 cubic metre holds 1,000 litres."
    },
    {
     "q": "Find the area of a rectangle 15 cm long and 8 cm wide.",
     "o": [
      "120 cm²",
      "46 cm²",
      "23 cm²",
      "110 cm²"
     ],
     "a": 0,
     "e": "Area = 15 × 8 = 120 cm²."
    },
    {
     "q": "Find the perimeter of a rectangle 12 m by 9 m.",
     "o": [
      "42 m",
      "36 m",
      "108 m",
      "21 m"
     ],
     "a": 0,
     "e": "Perimeter = 2(12 + 9) = 42 m."
    },
    {
     "q": "Find the area of a triangle with base 14 cm and height 9 cm.",
     "o": [
      "126 cm²",
      "63 cm²",
      "72 cm²",
      "56 cm²"
     ],
     "a": 1,
     "e": "Area = ½ × 14 × 9 = 63 cm²."
    },
    {
     "q": "Find the circumference of a circle of radius 7 cm (π = 22/7).",
     "o": [
      "44 cm",
      "88 cm",
      "22 cm",
      "154 cm"
     ],
     "a": 0,
     "e": "C = 2πr = 2 × (22/7) × 7 = 44 cm."
    },
    {
     "q": "Find the area of a circle of radius 7 cm (π = 22/7).",
     "o": [
      "77 cm²",
      "44 cm²",
      "616 cm²",
      "154 cm²"
     ],
     "a": 3,
     "e": "Area = πr² = (22/7) × 49 = 154 cm²."
    },
    {
     "q": "Find the area of a circle of radius 14 cm (π = 22/7).",
     "o": [
      "1,232 cm²",
      "88 cm²",
      "616 cm²",
      "308 cm²"
     ],
     "a": 2,
     "e": "Area = (22/7) × 14² = (22/7) × 196 = 616 cm²."
    },
    {
     "q": "Find the volume of a cuboid 10 cm × 6 cm × 4 cm.",
     "o": [
      "120 cm³",
      "480 cm³",
      "240 cm³",
      "200 cm³"
     ],
     "a": 2,
     "e": "Volume = 10 × 6 × 4 = 240 cm³."
    },
    {
     "q": "Find the volume of a cube of side 9 cm.",
     "o": [
      "729 cm³",
      "243 cm³",
      "486 cm³",
      "81 cm³"
     ],
     "a": 0,
     "e": "Volume = 9³ = 729 cm³."
    },
    {
     "q": "Find the total surface area of a cube of side 5 cm.",
     "o": [
      "125 cm²",
      "75 cm²",
      "150 cm²",
      "100 cm²"
     ],
     "a": 2,
     "e": "Surface area = 6 × 5² = 6 × 25 = 150 cm²."
    },
    {
     "q": "Find the volume of a cylinder of radius 7 cm and height 10 cm (π = 22/7).",
     "o": [
      "440 cm³",
      "770 cm³",
      "1,540 cm³",
      "1,430 cm³"
     ],
     "a": 2,
     "e": "V = πr²h = (22/7) × 49 × 10 = 1,540 cm³."
    },
    {
     "q": "Find the volume of a cone of radius 7 cm and height 6 cm (π = 22/7).",
     "o": [
      "308 cm³",
      "154 cm³",
      "616 cm³",
      "924 cm³"
     ],
     "a": 0,
     "e": "V = ⅓πr²h = ⅓ × (22/7) × 49 × 6 = 308 cm³."
    },
    {
     "q": "Find the volume of a sphere of radius 21 cm (π = 22/7).",
     "o": [
      "38,808 cm³",
      "12,936 cm³",
      "19,404 cm³",
      "9,702 cm³"
     ],
     "a": 0,
     "e": "V = 4/3 πr³ = 4/3 × (22/7) × 21³ = 4/3 × (22/7) × 9,261 = 38,808 cm³."
    },
    {
     "q": "A right-angled triangle has legs 6 cm and 8 cm. Find the hypotenuse.",
     "o": [
      "12 cm",
      "14 cm",
      "10 cm",
      "9 cm"
     ],
     "a": 2,
     "e": "hyp² = 6² + 8² = 100, so hyp = 10 cm."
    },
    {
     "q": "A ladder leans on a wall with its foot 9 m from the wall and reaches 12 m up. How long is the ladder?",
     "o": [
      "13 m",
      "18 m",
      "21 m",
      "15 m"
     ],
     "a": 3,
     "e": "Length² = 9² + 12² = 225, so the ladder is 15 m."
    },
    {
     "q": "Find the circumference of a circle of radius 21 cm (π = 22/7).",
     "o": [
      "264 cm",
      "66 cm",
      "1,386 cm",
      "132 cm"
     ],
     "a": 3,
     "e": "C = 2 × (22/7) × 21 = 132 cm."
    },
    {
     "q": "Find the volume of a cylinder of radius 14 cm and height 5 cm (π = 22/7).",
     "o": [
      "440 cm³",
      "2,200 cm³",
      "3,080 cm³",
      "1,540 cm³"
     ],
     "a": 2,
     "e": "V = (22/7) × 196 × 5 = 3,080 cm³."
    },
    {
     "q": "Find the area of a triangle with base 20 m and height 7 m.",
     "o": [
      "140 m²",
      "90 m²",
      "27 m²",
      "70 m²"
     ],
     "a": 3,
     "e": "Area = ½ × 20 × 7 = 70 m²."
    }
   ]
  },
  {
   "n": 9,
   "title": "Unit 9 · Geometry",
   "mcqs": [
    {
     "q": "Two triangles are congruent under the RHS condition when:",
     "o": [
      "two angles and a side are equal",
      "the areas are equal",
      "the hypotenuse and one side of one equal those of the other (right-angled triangles)",
      "all three angles are equal"
     ],
     "a": 2,
     "e": "RHS: Right angle, Hypotenuse and one Side equal."
    },
    {
     "q": "A shape is reflected in a vertical mirror line. The image is:",
     "o": [
      "bigger than the object",
      "the same size, flipped top-to-bottom",
      "rotated by 180°",
      "the same size, flipped left-to-right"
     ],
     "a": 3,
     "e": "Reflection keeps size and flips the shape in the mirror line."
    },
    {
     "q": "An enlargement with scale factor 3 makes every length:",
     "o": [
      "3 cm longer",
      "9 times as long",
      "one third as long",
      "3 times as long"
     ],
     "a": 3,
     "e": "Lengths multiply by the scale factor; areas multiply by its square."
    },
    {
     "q": "The diagonals of a rhombus:",
     "o": [
      "never bisect each other",
      "are parallel",
      "are always equal",
      "bisect each other at right angles"
     ],
     "a": 3,
     "e": "Rhombus diagonals cross at 90° and halve each other."
    },
    {
     "q": "In similar triangles, corresponding angles are:",
     "o": [
      "always 90°",
      "in the same ratio as the sides",
      "supplementary",
      "equal"
     ],
     "a": 3,
     "e": "Similar shapes have equal angles and sides in the same ratio."
    },
    {
     "q": "A rotation is fully described by giving:",
     "o": [
      "a mirror line",
      "centre only",
      "angle only",
      "centre, angle and direction"
     ],
     "a": 3,
     "e": "A rotation needs a centre, an angle and a direction (clockwise/anticlockwise)."
    },
    {
     "q": "Two angles of a triangle are 47° and 68°. What is the third angle?",
     "o": [
      "55°",
      "85°",
      "65°",
      "75°"
     ],
     "a": 2,
     "e": "Angles in a triangle add to 180°: 180 − 47 − 68 = 65°."
    },
    {
     "q": "Two angles of a triangle are 90° and 35°. What is the third angle?",
     "o": [
      "75°",
      "45°",
      "65°",
      "55°"
     ],
     "a": 3,
     "e": "180 − 90 − 35 = 55°."
    },
    {
     "q": "What is the sum of the interior angles of a hexagon?",
     "o": [
      "720°",
      "360°",
      "540°",
      "900°"
     ],
     "a": 0,
     "e": "(n − 2) × 180° = 4 × 180° = 720°."
    },
    {
     "q": "What is the sum of the interior angles of a pentagon?",
     "o": [
      "540°",
      "720°",
      "450°",
      "360°"
     ],
     "a": 0,
     "e": "(5 − 2) × 180° = 540°."
    },
    {
     "q": "What is each interior angle of a regular octagon?",
     "o": [
      "135°",
      "108°",
      "144°",
      "120°"
     ],
     "a": 0,
     "e": "Sum = (8 − 2) × 180° = 1,080°; each angle = 1,080/8 = 135°."
    },
    {
     "q": "What is each exterior angle of a regular hexagon?",
     "o": [
      "45°",
      "30°",
      "120°",
      "60°"
     ],
     "a": 3,
     "e": "Exterior angles sum to 360°: 360/6 = 60°."
    },
    {
     "q": "What is each exterior angle of a regular pentagon?",
     "o": [
      "60°",
      "72°",
      "54°",
      "108°"
     ],
     "a": 1,
     "e": "360/5 = 72°."
    },
    {
     "q": "What is the supplement of 115°?",
     "o": [
      "85°",
      "65°",
      "75°",
      "245°"
     ],
     "a": 1,
     "e": "Supplementary angles add to 180°: 180 − 115 = 65°."
    },
    {
     "q": "What is the complement of 38°?",
     "o": [
      "62°",
      "52°",
      "142°",
      "42°"
     ],
     "a": 1,
     "e": "Complementary angles add to 90°: 90 − 38 = 52°."
    },
    {
     "q": "Three angles of a quadrilateral are 85°, 95° and 110°. What is the fourth angle?",
     "o": [
      "60°",
      "80°",
      "70°",
      "90°"
     ],
     "a": 2,
     "e": "Angles in a quadrilateral add to 360°: 360 − 85 − 95 − 110 = 70°."
    },
    {
     "q": "Two similar triangles have corresponding sides 6 cm and 9 cm. A side of length 8 cm in the first matches a side in the second. How long is it?",
     "o": [
      "11",
      "10",
      "12",
      "14"
     ],
     "a": 2,
     "e": "Scale factor = 9/6 = 1.5; 8 × 1.5 = 12."
    },
    {
     "q": "A photograph 5 cm wide is enlarged with scale factor 4. How wide is the enlargement?",
     "o": [
      "20",
      "9",
      "25",
      "16"
     ],
     "a": 0,
     "e": "5 × 4 = 20."
    },
    {
     "q": "What is each interior angle of a regular hexagon?",
     "o": [
      "108°",
      "135°",
      "60°",
      "120°"
     ],
     "a": 3,
     "e": "Sum = (6 − 2) × 180° = 720°; each = 720/6 = 120°."
    },
    {
     "q": "Two angles of a triangle are 73° and 57°. What is the third angle?",
     "o": [
      "70°",
      "50°",
      "40°",
      "60°"
     ],
     "a": 1,
     "e": "180 − 73 − 57 = 50°."
    },
    {
     "q": "Three angles of a quadrilateral are 100°, 80° and 75°. What is the fourth angle?",
     "o": [
      "105°",
      "95°",
      "85°",
      "115°"
     ],
     "a": 0,
     "e": "360 − 100 − 80 − 75 = 105°."
    },
    {
     "q": "A map scale enlarges a 7 cm road by scale factor 3. How long is the road on the enlargement?",
     "o": [
      "24",
      "18",
      "21",
      "10"
     ],
     "a": 2,
     "e": "7 × 3 = 21."
    }
   ]
  },
  {
   "n": 10,
   "title": "Unit 10 · Data Handling",
   "mcqs": [
    {
     "q": "The mode of a data set is:",
     "o": [
      "the middle value",
      "the average value",
      "the largest value",
      "the value that occurs most often"
     ],
     "a": 3,
     "e": "Mode is the most frequent value in the data."
    },
    {
     "q": "To find the median of an even number of values, we:",
     "o": [
      "take the mean of the two middle values",
      "take the smaller middle value",
      "take the larger middle value",
      "add all the values"
     ],
     "a": 0,
     "e": "With an even count, the median is the average of the two central values."
    },
    {
     "q": "A pie chart shows the share of a category by:",
     "o": [
      "the height of a line",
      "the length of a bar",
      "the size of a picture",
      "the angle of its sector"
     ],
     "a": 3,
     "e": "Each sector's angle is the category's fraction of 360°."
    },
    {
     "q": "The range of a data set is:",
     "o": [
      "the middle value",
      "largest value + smallest value",
      "largest value − smallest value",
      "sum ÷ count"
     ],
     "a": 2,
     "e": "Range measures the spread: max − min."
    },
    {
     "q": "Which average is most affected by one very large value?",
     "o": [
      "the median",
      "the range only",
      "the mean",
      "the mode"
     ],
     "a": 2,
     "e": "The mean uses every value, so an extreme value pulls it strongly."
    },
    {
     "q": "Find the mean of 4, 8, 6, 10, 12.",
     "o": [
      "8",
      "10",
      "7.5",
      "9"
     ],
     "a": 0,
     "e": "Sum = 40; mean = 40/5 = 8."
    },
    {
     "q": "Find the mean of 12, 18, 24, 30, 36, 48.",
     "o": [
      "30",
      "25",
      "27.5",
      "28"
     ],
     "a": 3,
     "e": "Sum = 168; mean = 168/6 = 28."
    },
    {
     "q": "Find the median of 3, 7, 9, 12, 15.",
     "o": [
      "7",
      "12",
      "10",
      "9"
     ],
     "a": 3,
     "e": "The middle value of the ordered list is 9."
    },
    {
     "q": "Find the median of 4, 8, 10, 14.",
     "o": [
      "8",
      "10",
      "11",
      "9"
     ],
     "a": 3,
     "e": "The two middle values are 8 and 10; median = (8 + 10)/2 = 9."
    },
    {
     "q": "Find the mode of 5, 7, 5, 9, 5, 11, 7.",
     "o": [
      "5",
      "11",
      "7",
      "9"
     ],
     "a": 0,
     "e": "5 occurs three times — more than any other value."
    },
    {
     "q": "Find the mode of 12, 15, 12, 18, 15, 12, 20.",
     "o": [
      "12",
      "18",
      "20",
      "15"
     ],
     "a": 0,
     "e": "12 occurs three times; 15 occurs twice."
    },
    {
     "q": "Find the range of 18, 25, 9, 31, 14, 22.",
     "o": [
      "22",
      "13",
      "20",
      "25"
     ],
     "a": 0,
     "e": "Range = 31 − 9 = 22."
    },
    {
     "q": "In a pie chart of 40 students, 10 choose cricket. What angle represents cricket?",
     "o": [
      "10°",
      "100°",
      "45°",
      "90°"
     ],
     "a": 3,
     "e": "Angle = (10/40) × 360° = 90°."
    },
    {
     "q": "A pie chart is drawn for 60 workers; 15 are drivers. What is the sector angle for drivers?",
     "o": [
      "60°",
      "120°",
      "90°",
      "75°"
     ],
     "a": 2,
     "e": "Angle = (15/60) × 360° = 90°."
    },
    {
     "q": "A frequency table has frequencies 6, 9, 12, 8 and 5. How many items were counted in total?",
     "o": [
      "40",
      "35",
      "30",
      "45"
     ],
     "a": 0,
     "e": "Total frequency = 6 + 9 + 12 + 8 + 5 = 40."
    },
    {
     "q": "Find the mean of 7, 7, 9, 11, 11, 15.",
     "o": [
      "9",
      "10",
      "12",
      "11"
     ],
     "a": 1,
     "e": "Sum = 60; mean = 60/6 = 10."
    },
    {
     "q": "Find the median of 20, 6, 16, 10, 26, 30.",
     "o": [
      "20",
      "17",
      "18",
      "16"
     ],
     "a": 2,
     "e": "Ordered: 6, 10, 16, 20, 26, 30; median = (16 + 20)/2 = 18."
    },
    {
     "q": "Find the range of temperatures 12°, 19°, 23°, 15°, 28°, 17°.",
     "o": [
      "16",
      "11",
      "12",
      "19"
     ],
     "a": 0,
     "e": "Range = 28 − 12 = 16."
    },
    {
     "q": "Of 90 surveyed people, 30 prefer tea. In a pie chart, what angle shows tea?",
     "o": [
      "150°",
      "30°",
      "120°",
      "90°"
     ],
     "a": 2,
     "e": "Angle = (30/90) × 360° = 120°."
    },
    {
     "q": "Find the mean of 2.5, 3.5, 4.0, 6.0.",
     "o": [
      "4.5",
      "3.5",
      "4",
      "5"
     ],
     "a": 2,
     "e": "Sum = 16; mean = 16/4 = 4."
    },
    {
     "q": "Find the median of 8, 3, 10, 6, 14, 12, 4.",
     "o": [
      "6",
      "10",
      "8",
      "7"
     ],
     "a": 2,
     "e": "Ordered: 3, 4, 6, 8, 10, 12, 14; the middle value is 8."
    },
    {
     "q": "A class has frequencies 4, 11, 9, 6 for four houses. What is the total number of students?",
     "o": [
      "32",
      "30",
      "26",
      "28"
     ],
     "a": 1,
     "e": "Total = 4 + 11 + 9 + 6 = 30."
    }
   ]
  },
  {
   "n": 11,
   "title": "Unit 11 · Model Examination Paper",
   "mcqs": [
    {
     "q": "If A = {first five odd numbers} and B = {first five prime numbers}, then A ∩ B is:",
     "o": [
      "{1, 2, 3, 4, 5}",
      "{1, 3, 5}",
      "{3, 5, 7}",
      "{1, 5, 7, 9, 11}"
     ],
     "a": 2,
     "e": "A = {1, 3, 5, 7, 9} and B = {2, 3, 5, 7, 11}; the common elements are 3, 5 and 7."
    },
    {
     "q": "Which of the following is an irrational number?",
     "o": [
      "√196",
      "√12",
      "22/7",
      "0.434343…"
     ],
     "a": 1,
     "e": "√12 = 2√3 is irrational; √196 = 14, 0.4343… is recurring and 22/7 is a fraction."
    },
    {
     "q": "The volume of a cube is 216 cm³. The length of its side is:",
     "o": [
      "4 cm",
      "36 cm",
      "6 cm",
      "6 cm³"
     ],
     "a": 2,
     "e": "side³ = 216, and 6³ = 216, so the side is 6 cm."
    },
    {
     "q": "Mahmood is 5 years older than his sister Faiza and their ages add to 27. If Faiza is x, the equation is:",
     "o": [
      "x(x + 5) = 27",
      "x + 5 = 27",
      "x + (x + 5) = 27",
      "2x + 27 = 5"
     ],
     "a": 2,
     "e": "Mahmood's age is x + 5, and the total is 27."
    },
    {
     "q": "Which identity expands (m + n)²?",
     "o": [
      "2m² + 2n²",
      "m² − 2mn + n²",
      "m² + n²",
      "m² + 2mn + n²"
     ],
     "a": 3,
     "e": "Square of a sum: first² + twice the product + second²."
    },
    {
     "q": "If A = {2, 4, 6, 8, 10} and B = {1, 2, 3, 4}, how many elements are in A ∪ B?",
     "o": [
      "8",
      "7",
      "6",
      "5"
     ],
     "a": 1,
     "e": "A ∪ B = {1, 2, 3, 4, 6, 8, 10} — seven elements."
    },
    {
     "q": "What is √784?",
     "o": [
      "32",
      "26",
      "24",
      "28"
     ],
     "a": 3,
     "e": "28 × 28 = 784."
    },
    {
     "q": "A pen bought for Rs 60 is sold for Rs 75. What is the profit percentage?",
     "o": [
      "30%",
      "15%",
      "20%",
      "25%"
     ],
     "a": 3,
     "e": "Profit = 15; 15/60 × 100 = 25%."
    },
    {
     "q": "Find the area of a circle of radius 7 cm (π = 22/7).",
     "o": [
      "616 cm²",
      "154 cm²",
      "77 cm²",
      "44 cm²"
     ],
     "a": 1,
     "e": "Area = (22/7) × 49 = 154 cm²."
    },
    {
     "q": "What is 5^3?",
     "o": [
      "225",
      "75",
      "15",
      "125"
     ],
     "a": 3,
     "e": "5³ = 5 × 5 × 5 = 125."
    },
    {
     "q": "y ∝ x, and y = 24 when x = 6. Find y when x = 9.",
     "o": [
      "36",
      "40",
      "30",
      "32"
     ],
     "a": 0,
     "e": "k = 24/6 = 4, so y = 4 × 9 = 36."
    },
    {
     "q": "Solve: x + y = 13 and x − y = 7.",
     "o": [
      "x = 3, y = 10",
      "x = 10, y = 4",
      "x = 9, y = 4",
      "x = 10, y = 3"
     ],
     "a": 3,
     "e": "Add: 2x = 20, so x = 10; then y = 13 − 10 = 3. Check: 10 − 3 = 7 ✓"
    },
    {
     "q": "Find the mean of 6, 9, 12, 15, 18.",
     "o": [
      "15",
      "13",
      "11",
      "12"
     ],
     "a": 3,
     "e": "Sum = 60; mean = 60/5 = 12."
    },
    {
     "q": "Two angles of a triangle are 55° and 65°. Find the third angle.",
     "o": [
      "70°",
      "80°",
      "50°",
      "60°"
     ],
     "a": 3,
     "e": "180 − 55 − 65 = 60°."
    },
    {
     "q": "What is √1,225?",
     "o": [
      "25",
      "35",
      "33",
      "45"
     ],
     "a": 1,
     "e": "35 × 35 = 1,225."
    },
    {
     "q": "A jacket bought for Rs 1,600 is sold for Rs 2,000. What is the profit percentage?",
     "o": [
      "25%",
      "20%",
      "40%",
      "22%"
     ],
     "a": 0,
     "e": "Profit = 400; 400/1,600 × 100 = 25%."
    },
    {
     "q": "Find the median of 11, 4, 9, 7, 13.",
     "o": [
      "7",
      "9",
      "11",
      "8"
     ],
     "a": 1,
     "e": "Ordered: 4, 7, 9, 11, 13; the middle value is 9."
    },
    {
     "q": "What is 2^8?",
     "o": [
      "128",
      "256",
      "64",
      "512"
     ],
     "a": 1,
     "e": "2^8 = 256."
    },
    {
     "q": "Find the area of a circle of radius 14 cm (π = 22/7).",
     "o": [
      "1,232 cm²",
      "88 cm²",
      "616 cm²",
      "308 cm²"
     ],
     "a": 2,
     "e": "Area = (22/7) × 196 = 616 cm²."
    },
    {
     "q": "Solve: 2x + y = 13 and x + y = 8.",
     "o": [
      "x = 4, y = 5",
      "x = 5, y = 5",
      "x = 5, y = 3",
      "x = 3, y = 5"
     ],
     "a": 2,
     "e": "Subtract: x = 5; then y = 8 − 5 = 3. Check: 10 + 3 = 13 ✓"
    },
    {
     "q": "y ∝ x, and y = 45 when x = 5. Find y when x = 8.",
     "o": [
      "64",
      "72",
      "60",
      "81"
     ],
     "a": 1,
     "e": "k = 45/5 = 9, so y = 9 × 8 = 72."
    },
    {
     "q": "Find the mean of 10, 14, 18, 22, 26, 30.",
     "o": [
      "20",
      "22",
      "24",
      "18"
     ],
     "a": 0,
     "e": "Sum = 120; mean = 120/6 = 20."
    }
   ]
  }
 ]
};
