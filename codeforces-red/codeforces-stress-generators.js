(function (root) {
  "use strict";

  const LIMITS = Object.freeze({
    arrayLength: 10000,
    matrixCells: 10000,
    stringLength: 100000,
    vertices: 5000,
    graphVertices: 2000,
    graphEdges: 8000,
    value: 1000000000
  });

  function integer(value, fallback, minimum, maximum, name) {
    const number = value === undefined ? fallback : Number(value);
    if (!Number.isSafeInteger(number) || number < minimum || number > maximum) {
      throw new RangeError(name + " must be an integer from " + minimum + " to " + maximum + ".");
    }
    return number;
  }

  function bounds(spec, prefix, defaults, minimum, maximum) {
    const min = integer(spec["min" + prefix], defaults[0], minimum, maximum, "min" + prefix);
    const max = integer(spec["max" + prefix], defaults[1], min, maximum, "max" + prefix);
    return [min, max];
  }

  function requireRandomInt(context) {
    if (!context || typeof context.randomInt !== "function") {
      throw new TypeError("A seeded randomInt function is required.");
    }
    return context.randomInt;
  }

  function createArray(spec) {
    const [minLength, maxLength] = bounds(spec, "Length", [1, 100], 1, LIMITS.arrayLength);
    const [minValue, maxValue] = bounds(spec, "Value", [-100, 100], -LIMITS.value, LIMITS.value);
    const includeLength = spec.includeLength !== false;
    return ({ randomInt }) => {
      const random = requireRandomInt({ randomInt });
      const length = random(minLength, maxLength);
      const values = Array.from({ length }, () => random(minValue, maxValue));
      return (includeLength ? length + "\n" : "") + values.join(" ") + "\n";
    };
  }

  function createMatrix(spec) {
    const [minRows, maxRows] = bounds(spec, "Rows", [1, 10], 1, 1000);
    const [minColumns, maxColumns] = bounds(spec, "Columns", [1, 10], 1, 1000);
    if (maxRows * maxColumns > LIMITS.matrixCells) {
      throw new RangeError("The maximum matrix size may not exceed " + LIMITS.matrixCells + " cells.");
    }
    const [minValue, maxValue] = bounds(spec, "Value", [-100, 100], -LIMITS.value, LIMITS.value);
    return ({ randomInt }) => {
      const random = requireRandomInt({ randomInt });
      const rows = random(minRows, maxRows);
      const columns = random(minColumns, maxColumns);
      const lines = [rows + " " + columns];
      for (let row = 0; row < rows; row += 1) {
        lines.push(Array.from({ length: columns }, () => random(minValue, maxValue)).join(" "));
      }
      return lines.join("\n") + "\n";
    };
  }

  function createString(spec) {
    const [minLength, maxLength] = bounds(spec, "Length", [1, 64], 1, LIMITS.stringLength);
    const alphabet = Array.from(spec.alphabet === undefined ? "abcdefghijklmnopqrstuvwxyz" : String(spec.alphabet));
    if (alphabet.length === 0 || alphabet.length > 64
      || alphabet.some(character => /\s/.test(character))
      || new Set(alphabet).size !== alphabet.length) {
      throw new RangeError("The string alphabet must contain 1–64 unique non-whitespace characters.");
    }
    const includeLength = spec.includeLength === true;
    return ({ randomInt }) => {
      const random = requireRandomInt({ randomInt });
      const length = random(minLength, maxLength);
      let value = "";
      for (let index = 0; index < length; index += 1) {
        value += alphabet[random(0, alphabet.length - 1)];
      }
      return (includeLength ? length + "\n" : "") + value + "\n";
    };
  }

  function createTree(spec) {
    const [minVertices, maxVertices] = bounds(spec, "Vertices", [2, 20], 2, LIMITS.vertices);
    const shuffleEdges = spec.shuffleEdges === true;
    return ({ randomInt }) => {
      const random = requireRandomInt({ randomInt });
      const vertices = random(minVertices, maxVertices);
      const edges = [];
      for (let vertex = 2; vertex <= vertices; vertex += 1) {
        edges.push([random(1, vertex - 1), vertex]);
      }
      if (shuffleEdges) {
        for (let index = edges.length - 1; index > 0; index -= 1) {
          const other = random(0, index);
          [edges[index], edges[other]] = [edges[other], edges[index]];
        }
      }
      return [String(vertices), ...edges.map(edge => edge.join(" "))].join("\n") + "\n";
    };
  }

  function pairAt(index, vertices, directed) {
    if (directed) {
      const from = Math.floor(index / (vertices - 1));
      const offset = index % (vertices - 1);
      return [from + 1, (offset >= from ? offset + 2 : offset + 1)];
    }
    const prefix = row => row * (2 * vertices - row - 1) / 2;
    let low = 0;
    let high = vertices - 1;
    while (low + 1 < high) {
      const middle = Math.floor((low + high) / 2);
      if (prefix(middle) <= index) low = middle;
      else high = middle;
    }
    return [low + 1, low + 2 + index - prefix(low)];
  }

  function sampleUnique(total, count, randomInt) {
    const selected = new Set();
    for (let index = total - count; index < total; index += 1) {
      const candidate = randomInt(0, index);
      selected.add(selected.has(candidate) ? index : candidate);
    }
    return Array.from(selected).sort((left, right) => left - right);
  }

  function createGraph(spec) {
    const [minVertices, maxVertices] = bounds(spec, "Vertices", [2, 20], 2, LIMITS.graphVertices);
    const [minEdges, maxEdges] = bounds(spec, "Edges", [1, 40], 0, LIMITS.graphEdges);
    const directed = spec.directed === true;
    const weighted = spec.weighted === true;
    const [minWeight, maxWeight] = bounds(spec, "Weight", [1, 100], -LIMITS.value, LIMITS.value);
    return ({ randomInt }) => {
      const random = requireRandomInt({ randomInt });
      const vertices = random(minVertices, maxVertices);
      const possible = directed ? vertices * (vertices - 1) : vertices * (vertices - 1) / 2;
      const upper = Math.min(maxEdges, possible);
      if (minEdges > upper) {
        throw new RangeError("The selected vertex count cannot support the configured minimum edge count.");
      }
      const edgeCount = random(minEdges, upper);
      const indices = sampleUnique(possible, edgeCount, random);
      const lines = [vertices + " " + edgeCount];
      for (const index of indices) {
        const edge = pairAt(index, vertices, directed);
        if (weighted) edge.push(random(minWeight, maxWeight));
        lines.push(edge.join(" "));
      }
      return lines.join("\n") + "\n";
    };
  }

  function createInputGenerator(spec) {
    if (!spec || typeof spec !== "object" || Array.isArray(spec)) {
      throw new TypeError("A structured generator configuration is required.");
    }
    switch (spec.type) {
      case "array": return createArray(spec);
      case "matrix": return createMatrix(spec);
      case "string": return createString(spec);
      case "tree": return createTree(spec);
      case "graph": return createGraph(spec);
      default: throw new TypeError("Unsupported generator type: " + String(spec.type));
    }
  }

  root.LimitlessCodeforcesStressGenerators = Object.freeze({
    createInputGenerator,
    limits: LIMITS
  });
})(window);
