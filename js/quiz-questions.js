// Quiz Questions Generator
// Returns an array of 30 questions with 4 options each and correctIndex
// Structure: { text: string, options: string[], correctIndex: number }

(function(){
  function randInt(min, max) { // inclusive
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function makeOptions(correct, deltas) {
    const opts = new Set([correct]);
    let k = 0;
    while (opts.size < 4) {
      const d = deltas[k % deltas.length];
      const sign = (k % 2 === 0) ? 1 : -1;
      const val = correct + sign * d;
      if (val !== correct && val >= -999999 && val <= 999999) opts.add(val);
      k++;
      if (k > 50) break;
    }
    const out = Array.from(opts).map(String);
    return shuffle(out);
  }

  // Abacus Generators per level
  const abacusGenerators = {
    1: () => { // single digit +/-
      const a = randInt(1, 9);
      const b = randInt(1, 9);
      const op = Math.random() < 0.5 ? '+' : '-';
      const text = `${a} ${op} ${b} = ?`;
      const correct = op === '+' ? a + b : a - b;
      const options = makeOptions(correct, [1,2,3,4]);
      const correctIndex = options.indexOf(String(correct));
      return { text, options, correctIndex };
    },
    2: () => { // two-digit +/-
      const a = randInt(10, 99);
      const b = randInt(10, 99);
      const op = Math.random() < 0.5 ? '+' : '-';
      const text = `${a} ${op} ${b} = ?`;
      const correct = op === '+' ? a + b : a - b;
      const options = makeOptions(correct, [5,10,12,15]);
      return { text, options, correctIndex: options.indexOf(String(correct)) };
    },
    3: () => { // three-digit +/- (and small * intro)
      if (Math.random() < 0.8) {
        const a = randInt(100, 999);
        const b = randInt(100, 999);
        const op = Math.random() < 0.5 ? '+' : '-';
        const text = `${a} ${op} ${b} = ?`;
        const correct = op === '+' ? a + b : a - b;
        const options = makeOptions(correct, [10,25,50,100]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else {
        const a = randInt(10, 99);
        const b = randInt(2, 9);
        const text = `${a} × ${b} = ?`;
        const correct = a * b;
        const options = makeOptions(correct, [5,10,20,30]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      }
    },
    4: () => { // four-digit +/- and 2x/3x multiplication intro, division intro
      const mode = Math.random();
      if (mode < 0.6) {
        const a = randInt(1000, 9999);
        const b = randInt(1000, 9999);
        const op = Math.random() < 0.5 ? '+' : '-';
        const text = `${a} ${op} ${b} = ?`;
        const correct = op === '+' ? a + b : a - b;
        const options = makeOptions(correct, [50,100,250,500]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else if (mode < 0.85) {
        const a = randInt(100, 999);
        const b = randInt(10, 99);
        const text = `${a} × ${b} = ?`;
        const correct = a * b;
        const options = makeOptions(correct, [50,100,250,500]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else {
        const a = randInt(200, 999);
        const b = randInt(2, 9);
        const text = `${a} ÷ ${b} = ? (integer part)`;
        const correct = Math.floor(a / b);
        const options = makeOptions(correct, [1,2,3,4]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      }
    },
    5: () => { // five-digit +/-; 3x2, 4x2; division mastery; decimals intro
      const mode = Math.random();
      if (mode < 0.5) {
        const a = randInt(10000, 99999);
        const b = randInt(10000, 99999);
        const op = Math.random() < 0.5 ? '+' : '-';
        const text = `${a} ${op} ${b} = ?`;
        const correct = op === '+' ? a + b : a - b;
        const options = makeOptions(correct, [100,250,500,1000]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else if (mode < 0.8) {
        const a = randInt(100, 999);
        const b = randInt(10, 99);
        const text = `${a} × ${b} = ?`;
        const correct = a * b;
        const options = makeOptions(correct, [100,200,500,1000]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else {
        const a = randInt(1000, 9999);
        const b = randInt(2, 25);
        const text = `${a} ÷ ${b} = ? (integer part)`;
        const correct = Math.floor(a / b);
        const options = makeOptions(correct, [2,5,10,25]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      }
    },
    6: () => { // larger ops, roots intro
      const mode = Math.random();
      if (mode < 0.6) {
        const a = randInt(100000, 999999);
        const b = randInt(100000, 999999);
        const op = Math.random() < 0.5 ? '+' : '-';
        const text = `${a} ${op} ${b} = ?`;
        const correct = op === '+' ? a + b : a - b;
        const options = makeOptions(correct, [500,1000,2500,5000]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else if (mode < 0.85) {
        const n = randInt(100, 400);
        const text = `√${n} ≈ ? (nearest integer)`;
        const correct = Math.round(Math.sqrt(n));
        const options = makeOptions(correct, [1,2,3,4]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else {
        const a = randInt(2000, 9999);
        const b = randInt(20, 99);
        const text = `${a} × ${b} = ?`;
        const correct = a * b;
        const options = makeOptions(correct, [500,1000,2500,5000]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      }
    },
    7: () => { // percentages, fractions
      const mode = Math.random();
      if (mode < 0.5) {
        const base = randInt(100, 1000);
        const p = [5,10,12,15,20,25,30,40,50][randInt(0,8)];
        const text = `${p}% of ${base} = ?`;
        const correct = Math.round(base * p / 100);
        const options = makeOptions(correct, [5,10,15,25]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else {
        const a = randInt(1, 9);
        const b = randInt(a+1, 12);
        const c = randInt(10, 99);
        const text = `${a}/${b} of ${c} ≈ ? (nearest integer)`;
        const correct = Math.round((a / b) * c);
        const options = makeOptions(correct, [1,2,3,4]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      }
    },
    8: () => { // mixed mastery
      const types = [
        () => { const a=randInt(10000,99999), b=randInt(10000,99999),op=Math.random()<0.5?'+':'-'; const t=`${a} ${op} ${b} = ?`; const c=op==='+'?a+b:a-b; const o=makeOptions(c,[250,500,1000,2500]); return {text:t,options:o,correctIndex:o.indexOf(String(c))}; },
        () => { const a=randInt(1000,9999),b=randInt(100,999); const t=`${a} × ${b} = ?`; const c=a*b; const o=makeOptions(c,[500,1000,2500,5000]); return {text:t,options:o,correctIndex:o.indexOf(String(c))}; },
        () => { const a=randInt(1000,9999),b=randInt(2,99); const t=`${a} ÷ ${b} = ? (integer part)`; const c=Math.floor(a/b); const o=makeOptions(c,[2,5,10,25]); return {text:t,options:o,correctIndex:o.indexOf(String(c))}; },
        () => { const n=randInt(100,999); const t=`√${n} ≈ ? (nearest integer)`; const c=Math.round(Math.sqrt(n)); const o=makeOptions(c,[1,2,3,4]); return {text:t,options:o,correctIndex:o.indexOf(String(c))}; }
      ];
      return types[randInt(0, types.length-1)]();
    }
  };

  // Vedic Generators per level
  const vedicGenerators = {
    1: () => { // near base 10/100 multiplications, complements
      const mode = Math.random();
      if (mode < 0.6) {
        const base = Math.random() < 0.5 ? 10 : 100;
        const a = base + randInt(-3, 3);
        const b = base + randInt(-3, 3);
        const text = `${a} × ${b} = ?`;
        const correct = a * b;
        const options = makeOptions(correct, [5,10,20,30]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else {
        const n = randInt(10, 99);
        const c = 10 - (n % 10);
        const text = `Complement to next ten of ${n} = ?`;
        const correct = c === 10 ? 0 : c;
        const options = makeOptions(correct, [1,2,3,4]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      }
    },
    2: () => { // vertically & crosswise, squares ending in 5
      const mode = Math.random();
      if (mode < 0.7) {
        const a = randInt(100, 999);
        const b = randInt(100, 999);
        const text = `${a} × ${b} = ?`;
        const correct = a * b;
        const options = makeOptions(correct, [50,100,250,500]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else {
        const k = randInt(1, 99);
        const n = 10*k + 5;
        const text = `${n}² = ?`;
        const correct = n * n;
        const options = makeOptions(correct, [50,100,250,500]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      }
    },
    3: () => { // fractions/decimals/percentages
      const mode = Math.random();
      if (mode < 0.4) {
        const a = randInt(1, 9), b = randInt(a+1, 12);
        const text = `${a}/${b} of 120 = ?`;
        const correct = Math.round((a/b)*120);
        const options = makeOptions(correct, [1,2,3,4]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else if (mode < 0.7) {
        const a = randInt(10, 999);
        const p = randInt(5, 50);
        const text = `${p}% of ${a} = ?`;
        const correct = Math.round(a*p/100);
        const options = makeOptions(correct, [5,10,25,50]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else {
        const a = randInt(100, 999), b = randInt(10, 99);
        const text = `${a}.${b} rounded to one decimal = ?`;
        const val = parseFloat(`${a}.${b}`);
        const correct = Math.round(val*10)/10;
        const options = makeOptions(correct, [0.1,0.2,0.3,0.5]);
        return { text, options: options.map(v=>String(v)), correctIndex: options.indexOf(String(correct)) };
      }
    },
    4: () => { // equations, geometry values basic
      const mode = Math.random();
      if (mode < 0.5) {
        const x = randInt(2, 9);
        const a = randInt(2, 10);
        const b = randInt(2, 10);
        const text = `${a}x + ${b} = ${a*x + b}.  x = ?`;
        const correct = x;
        const options = makeOptions(correct, [1,2,3,4]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else {
        const r = randInt(3, 20);
        const text = `Circle area with r=${r} (π≈3.14) ≈ ?`;
        const correct = Math.round(3.14*r*r);
        const options = makeOptions(correct, [5,10,25,50]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      }
    },
    5: () => { // calculus intro, sequences
      const mode = Math.random();
      if (mode < 0.5) {
        const a = randInt(1, 20);
        const n = randInt(5, 15);
        const text = `AP sum: a=${a}, d=2, n=${n}.  Sₙ = ?`;
        const correct = n/2 * (2*a + (n-1)*2);
        const options = makeOptions(correct, [5,10,25,50]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else {
        const k = randInt(1, 9);
        const text = `d/dx (x^${k+1}) at x=1 = ?`;
        const correct = k+1;
        const options = makeOptions(correct, [1,2,3,4]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      }
    },
    6: () => { // advanced calc / integration basics
      const mode = Math.random();
      if (mode < 0.5) {
        const a = randInt(1, 9);
        const b = randInt(a+1, 12);
        const text = `∫ x^${a} dx from 0 to 1 = ?`;
        const correct = 1/(a+1);
        const options = makeOptions(correct, [0.1,0.2,0.25,0.5]).map(v=>String(v));
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      } else {
        const a = randInt(2, 9);
        const text = `d/dx (sin(${a}x)) at x=0 = ?`;
        const correct = a; // cos(0)=1
        const options = makeOptions(correct, [1,2,3,4]);
        return { text, options, correctIndex: options.indexOf(String(correct)) };
      }
    }
  };

  function generateAbacus(level) {
    const arr = [];
    while (arr.length < 30) arr.push(abacusGenerators[level]());
    return arr;
  }

  function generateVedic(level) {
    const arr = [];
    while (arr.length < 30) arr.push(vedicGenerators[level]());
    return arr;
  }

  function getQuizTitle(course, level) {
    if (course === 'abacus') {
      const names = {
        1: 'Abacus Level 1 • Foundation',
        2: 'Abacus Level 2 • Elementary',
        3: 'Abacus Level 3 • Intermediate',
        4: 'Abacus Level 4 • Pre-Advanced',
        5: 'Abacus Level 5 • Advanced',
        6: 'Abacus Level 6 • Expert',
        7: 'Abacus Level 7 • Master',
        8: 'Abacus Level 8 • Grand Master'
      };
      return names[level] || `Abacus Level ${level}`;
    }
    if (course === 'vedic') {
      const names = {
        1: 'Vedic Math Level 1 • Foundation',
        2: 'Vedic Math Level 2 • Intermediate',
        3: 'Vedic Math Level 3 • Advanced',
        4: 'Vedic Math Level 4 • Expert',
        5: 'Vedic Math Level 5 • Master',
        6: 'Vedic Math Level 6 • Grand Master'
      };
      return names[level] || `Vedic Math Level ${level}`;
    }
    return 'Quiz';
  }

  function generateQuizQuestions(course, level) {
    if (course === 'abacus') return generateAbacus(level);
    if (course === 'vedic') return generateVedic(level);
    return [];
  }

  window.getQuizTitle = getQuizTitle;
  window.generateQuizQuestions = generateQuizQuestions;
})();

