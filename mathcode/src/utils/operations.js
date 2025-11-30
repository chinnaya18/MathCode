/**
 * Utility functions to perform statistical operations.
 * Each operation returns:
 * {
 *   result: number | string | number[],
 *   steps: string[]
 * }
 */

const formatNumber = (value) => {
  if (typeof value !== "number") return String(value);
  return Number.isInteger(value) ? value.toString() : value.toFixed(4);
};

/* ---------------------- UNGROUPED FUNCTIONS ---------------------- */

const computeMean = (numbers) => {
  const n = numbers.length;
  const sum = numbers.reduce((acc, val) => acc + val, 0);
  const mean = sum / n;

  const steps = [
    `Numbers: ${numbers.join(", ")}`,
    `Step 1: Add all numbers: ${numbers.join(" + ")} = ${formatNumber(sum)}`,
    `Step 2: Count how many numbers there are: n = ${n}`,
    `Step 3: Mean = Sum ÷ n = ${formatNumber(sum)} ÷ ${n} = ${formatNumber(
      mean
    )}`,
  ];

  return { result: mean, steps };
};

const computeMedian = (numbers) => {
  const n = numbers.length;
  const sorted = [...numbers].sort((a, b) => a - b);
  let median;
  let steps = [
    `Numbers: ${numbers.join(", ")}`,
    `Step 1: Sort the numbers in ascending order: ${sorted.join(", ")}`,
  ];

  if (n % 2 === 1) {
    const middleIndex = Math.floor(n / 2);
    median = sorted[middleIndex];
    steps.push(`Odd count → middle value = ${median}`);
  } else {
    const mid1 = n / 2 - 1;
    const mid2 = n / 2;
    median = (sorted[mid1] + sorted[mid2]) / 2;
    steps.push(
      `Even count → median = average of ${sorted[mid1]} and ${sorted[mid2]}`
    );
  }

  return { result: median, steps };
};

const computeMode = (numbers) => {
  const freqMap = new Map();
  numbers.forEach((num) => freqMap.set(num, (freqMap.get(num) || 0) + 1));

  let maxFreq = Math.max(...freqMap.values());
  if (maxFreq <= 1)
    return {
      result: "No mode (all values occur once)",
      steps: ["All values appear only once → no mode."],
    };

  const modes = [...freqMap.entries()]
    .filter(([num, count]) => count === maxFreq)
    .map(([num]) => num);

  return {
    result: modes.length === 1 ? modes[0] : modes,
    steps: [`Most frequent value(s) appear ${maxFreq} time(s): ${modes}`],
  };
};

/* ---------------------- GROUPED FUNCTIONS ---------------------- */

const computeGroupedMean = (table) => {
  let fxSum = 0;
  let totalFreq = 0;
  const steps = [`Grouped Frequency Table:`];

  table.forEach(({ range, midpoint, frequency }) => {
    fxSum += midpoint * frequency;
    totalFreq += frequency;
    steps.push(
      `${range}: midpoint=${midpoint}, f=${frequency}, f*x=${
        midpoint * frequency
      }`
    );
  });

  const mean = fxSum / totalFreq;
  steps.push(`Σf = ${totalFreq}, Σfx = ${fxSum}, Mean = Σfx ÷ Σf = ${mean}`);

  return { result: mean, steps };
};

const computeGroupedMedian = (table) => {
  const N = table.reduce((sum, row) => sum + row.frequency, 0);
  const medianPos = N / 2;
  let cumFreq = 0,
    prev = 0,
    medianClass;

  for (let row of table) {
    if (cumFreq + row.frequency >= medianPos) {
      medianClass = row;
      break;
    }
    cumFreq += row.frequency;
    prev = cumFreq;
  }

  const L = medianClass.lower;
  const f = medianClass.frequency;
  const h = medianClass.upper - medianClass.lower;

  const median = L + ((medianPos - prev) / f) * h;

  return {
    result: median,
    steps: [
      `Total frequency (N) = ${N}`,
      `Median position = N/2 = ${medianPos}`,
      `Median class = ${medianClass.range}`,
      `Formula: Median = L + ((N/2 − c.f previous)/f) × h`,
      `= ${L} + ((${medianPos}−${prev})/${f}) × ${h} = ${median}`,
    ],
  };
};

const computeGroupedMode = (table) => {
  const modalClass = table.reduce((a, b) =>
    b.frequency > a.frequency ? b : a
  );

  const index = table.indexOf(modalClass);
  const fm = modalClass.frequency;
  const f1 = table[index - 1]?.frequency || 0;
  const f2 = table[index + 1]?.frequency || 0;

  const L = modalClass.lower;
  const h = modalClass.upper - modalClass.lower;

  const mode = L + ((fm - f1) / (fm - f1 + (fm - f2))) * h;

  return {
    result: mode,
    steps: [
      `Modal class = ${modalClass.range}`,
      `Previous frequency = ${f1}, Next = ${f2}`,
      `Mode = L + ((fm − f1) / (2fm − f1 − f2)) × h`,
      `= ${mode}`,
    ],
  };
};

/* ---------------------- EXPORT LIST ---------------------- */

export const OPERATIONS = [
  {
    id: "mean",
    name: "Mean (Ungrouped)",
    type: "ungrouped",
    description: "Average value.",
    solve: computeMean,
  },
  {
    id: "median",
    name: "Median (Ungrouped)",
    type: "ungrouped",
    description: "Middle value.",
    solve: computeMedian,
  },
  {
    id: "mode",
    name: "Mode (Ungrouped)",
    type: "ungrouped",
    description: "Most frequent value.",
    solve: computeMode,
  },

  {
    id: "gmean",
    name: "Grouped Mean",
    type: "grouped",
    description: "Mean for grouped data.",
    solve: computeGroupedMean,
  },
  {
    id: "gmedian",
    name: "Grouped Median",
    type: "grouped",
    description: "Median for grouped data.",
    solve: computeGroupedMedian,
  },
  {
    id: "gmode",
    name: "Grouped Mode",
    type: "grouped",
    description: "Mode for grouped data.",
    solve: computeGroupedMode,
  },
];

export const getOperationById = (id) => OPERATIONS.find((op) => op.id === id);
