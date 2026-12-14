/**
 * Linear Recurrence Solver with Constant Coefficients
 * Standard 2nd order homogeneous:
 * a(n) = c1*a(n-1) + c2*a(n-2)
 * Characteristic eq: r^2 - c1*r - c2 = 0
 * 
 * Also general arbitrary order linear generator:
 * a(n) = sum_{i=1}^k c_i a(n-i) + f(n)
 */

export function solveSecondOrderHomogeneous(c1, c2, a0, a1) {
  // Characteristic equation: r^2 - c1*r - c2 = 0
  // Disc = c1^2 + 4*c2
  const disc = c1 * c1 + 4 * c2;
  
  if (disc > 0.0000000001) {
    // Two distinct real roots
    const r1 = (c1 + Math.sqrt(disc)) / 2;
    const r2 = (c1 - Math.sqrt(disc)) / 2;

    // a(0) = A + B = a0  => B = a0 - A
    // a(1) = A*r1 + B*r2 = a1
    // A*r1 + (a0 - A)*r2 = a1 => A(r1 - r2) = a1 - a0*r2
    const A = (a1 - a0 * r2) / (r1 - r2);
    const B = a0 - A;

    return {
      type: "distinct_real",
      roots: [r1, r2],
      constants: [A, B],
      charEq: `r^2 - (${c1})r - (${c2}) = 0`,
      factored: `(r - ${r1.toFixed(3).replace(/\.000$/, '')})(r - ${r2.toFixed(3).replace(/\.000$/, '')}) = 0`,
      generalSolution: `a(n) = A \\cdot (${r1.toFixed(3).replace(/\.000$/, '')})^n + B \\cdot (${r2.toFixed(3).replace(/\.000$/, '')})^n`,
      particularSolution: `a(n) = (${A.toFixed(3).replace(/\.000$/, '')}) \\cdot (${r1.toFixed(3).replace(/\.000$/, '')})^n + (${B.toFixed(3).replace(/\.000$/, '')}) \\cdot (${r2.toFixed(3).replace(/\.000$/, '')})^n`,
      evaluate: (n) => A * Math.pow(r1, n) + B * Math.pow(r2, n)
    };
  } else if (Math.abs(disc) <= 0.0000000001) {
    // Single repeated real root
    const r = c1 / 2;
    // a(0) = A = a0
    // a(1) = (A + B)*r = a1 => A + B = a1/r => B = (a1/r) - A
    const A = a0;
    const B = r !== 0 ? (a1 / r) - A : 0;

    return {
      type: "repeated_real",
      roots: [r],
      constants: [A, B],
      charEq: `r^2 - (${c1})r - (${c2}) = 0`,
      factored: `(r - ${r.toFixed(3).replace(/\.000$/, '')})^2 = 0`,
      generalSolution: `a(n) = (A + B \\cdot n) \\cdot (${r.toFixed(3).replace(/\.000$/, '')})^n`,
      particularSolution: `a(n) = (${A.toFixed(3).replace(/\.000$/, '')} + ${B.toFixed(3).replace(/\.000$/, '')} \\cdot n) \\cdot (${r.toFixed(3).replace(/\.000$/, '')})^n`,
      evaluate: (n) => (A + B * n) * Math.pow(r, n)
    };
  } else {
    // Complex roots
    const realPart = c1 / 2;
    const imagPart = Math.sqrt(-disc) / 2;
    const R = Math.sqrt(realPart * realPart + imagPart * imagPart);
    const theta = Math.atan2(imagPart, realPart);

    return {
      type: "complex",
      roots: [`${realPart.toFixed(3)} ± ${imagPart.toFixed(3)}i`],
      charEq: `r^2 - (${c1})r - (${c2}) = 0`,
      explanation: `Discriminant = ${disc.toFixed(3)} < 0. Characteristic roots are complex conjugates: r = ${realPart.toFixed(3)} ± ${imagPart.toFixed(3)}i. The solution exhibits oscillatory harmonic behavior r^n(A*cos(n*θ) + B*sin(n*θ)).`,
      evaluate: null
    };
  }
}

export function generateLinearSequence(coefficients, initialTerms, numTerms, forcingFunc = null) {
  // coefficients = [c1, c2, ...] where a(n) = c1*a(n-1) + c2*a(n-2) + ...
  const k = coefficients.length;
  if (initialTerms.length < k) {
    throw new Error(`Require at least ${k} initial terms for order ${k} recurrence`);
  }

  const seq = [...initialTerms];
  const explanations = initialTerms.map((val, idx) => ({
    n: idx,
    value: val,
    formula: `Initial condition a(${idx}) = ${val}`
  }));

  for (let n = k; n < numTerms; n++) {
    let sum = 0;
    let parts = [];
    for (let j = 0; j < k; j++) {
      const c = coefficients[j];
      const prevVal = seq[n - 1 - j];
      sum += c * prevVal;
      parts.push(`${c > 0 && j > 0 ? '+' : ''}${c}·a(${n - 1 - j})[${prevVal}]`);
    }
    let forcingVal = 0;
    if (forcingFunc) {
      forcingVal = forcingFunc(n);
      sum += forcingVal;
      parts.push(`+ f(${n})[${forcingVal}]`);
    }
    seq.push(sum);
    explanations.push({
      n,
      value: sum,
      formula: `a(${n}) = ${parts.join(' ')} = ${sum}`
    });
  }

  return { sequence: seq, steps: explanations };
}
