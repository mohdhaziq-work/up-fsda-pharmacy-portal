/* Zero-Dependency ISO/IEC 18004 QR Code Generator (Byte Mode, Error Correction Level M, Versions 1 to 10)
 * Produces genuinely scannable vector SVG QR codes offline with zero external CDN dependencies.
 */

(function () {
  'use strict';

  /* Level M capacity & RS block layout for Versions 1..10:
   * [totalDataCodewords, ecCodewordsPerBlock, group1Blocks, group1Data, group2Blocks, group2Data]
   */
  var VERSION_TABLE_M = {
    1:  [16,  10, 1, 16, 0, 0],
    2:  [28,  16, 1, 28, 0, 0],
    3:  [44,  26, 1, 44, 0, 0],
    4:  [64,  18, 2, 32, 0, 0],
    5:  [86,  24, 2, 43, 0, 0],
    6:  [108, 16, 4, 27, 0, 0],
    7:  [124, 18, 4, 31, 0, 0],
    8:  [154, 22, 2, 38, 2, 39],
    9:  [182, 22, 3, 36, 2, 37],
    10: [216, 26, 4, 43, 1, 44]
  };

  var ALIGNMENT_CENTERS = {
    1:  [],
    2:  [6, 18],
    3:  [6, 22],
    4:  [6, 26],
    5:  [6, 30],
    6:  [6, 34],
    7:  [6, 22, 38],
    8:  [6, 24, 42],
    9:  [6, 26, 46],
    10: [6, 28, 50]
  };

  /* GF(256) exp / log tables with primitive polynomial x^8 + x^4 + x^3 + x^2 + 1 (0x11D) */
  var GF_EXP = new Array(512);
  var GF_LOG = new Array(256);
  (function initGf() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      GF_EXP[j] = GF_EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = GF_EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecLen) {
    var gen = rsGeneratorPoly(ecLen);
    var rem = new Array(ecLen).fill(0);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ rem[0];
      rem.shift();
      rem.push(0);
      if (factor !== 0) {
        for (var j = 0; j < ecLen; j++) {
          rem[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.prototype.slice.call(new TextEncoder().encode(str));
    }
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 128) out.push(c);
      else if (c < 2048) {
        out.push(0xc0 | (c >> 6));
        out.push(0x80 | (c & 0x3f));
      } else {
        out.push(0xe0 | (c >> 12));
        out.push(0x80 | ((c >> 6) & 0x3f));
        out.push(0x80 | (c & 0x3f));
      }
    }
    return out;
  }

  function chooseVersion(byteLen) {
    for (var v = 1; v <= 10; v++) {
      var capBytes = VERSION_TABLE_M[v][0];
      var countBits = v < 10 ? 8 : 16;
      var neededBits = 4 + countBits + byteLen * 8;
      if (neededBits <= capBytes * 8) {
        return v;
      }
    }
    return 10;
  }

  function pushBits(arr, val, len) {
    for (var i = len - 1; i >= 0; i--) {
      arr.push((val >>> i) & 1);
    }
  }

  function buildCodewords(bytes, version) {
    var spec = VERSION_TABLE_M[version];
    var totalDataCw = spec[0];
    var ecPerBlock = spec[1];
    var g1Blocks = spec[2];
    var g1Data = spec[3];
    var g2Blocks = spec[4];
    var g2Data = spec[5];

    var bits = [];
    // Mode indicator: Byte (0100)
    pushBits(bits, 0x4, 4);
    var countBits = version < 10 ? 8 : 16;
    var maxBytes = Math.floor((totalDataCw * 8 - 4 - countBits) / 8);
    var payload = bytes.slice(0, maxBytes);
    pushBits(bits, payload.length, countBits);

    for (var i = 0; i < payload.length; i++) {
      pushBits(bits, payload[i], 8);
    }

    // Terminator (up to 4 zero bits)
    var maxBits = totalDataCw * 8;
    var termLen = Math.min(4, maxBits - bits.length);
    for (var t = 0; t < termLen; t++) bits.push(0);

    // Pad to byte boundary
    while (bits.length % 8 !== 0) bits.push(0);

    var dataCw = [];
    for (var b = 0; b < bits.length; b += 8) {
      var byteVal = 0;
      for (var k = 0; k < 8; k++) byteVal = (byteVal << 1) | bits[b + k];
      dataCw.push(byteVal);
    }

    // Pad codewords 0xEC, 0x11
    var padIdx = 0;
    while (dataCw.length < totalDataCw) {
      dataCw.push(padIdx % 2 === 0 ? 0xec : 0x11);
      padIdx++;
    }

    // Split into RS blocks
    var dataBlocks = [];
    var ecBlocks = [];
    var offset = 0;
    for (var b1 = 0; b1 < g1Blocks; b1++) {
      var blk1 = dataCw.slice(offset, offset + g1Data);
      offset += g1Data;
      dataBlocks.push(blk1);
      ecBlocks.push(rsComputeRemainder(blk1, ecPerBlock));
    }
    for (var b2 = 0; b2 < g2Blocks; b2++) {
      var blk2 = dataCw.slice(offset, offset + g2Data);
      offset += g2Data;
      dataBlocks.push(blk2);
      ecBlocks.push(rsComputeRemainder(blk2, ecPerBlock));
    }

    // Interleave data codewords, then EC codewords
    var finalCw = [];
    var maxDataLen = Math.max(g1Data, g2Data);
    for (var col = 0; col < maxDataLen; col++) {
      for (var bi = 0; bi < dataBlocks.length; bi++) {
        if (col < dataBlocks[bi].length) finalCw.push(dataBlocks[bi][col]);
      }
    }
    for (var ecCol = 0; ecCol < ecPerBlock; ecCol++) {
      for (var ei = 0; ei < ecBlocks.length; ei++) {
        finalCw.push(ecBlocks[ei][ecCol]);
      }
    }
    return finalCw;
  }

  function createMatrix(size) {
    var m = new Array(size);
    for (var r = 0; r < size; r++) m[r] = new Array(size).fill(null);
    return m;
  }

  function setFinder(matrix, reserved, top, left) {
    var size = matrix.length;
    for (var dr = -1; dr <= 7; dr++) {
      for (var dc = -1; dc <= 7; dc++) {
        var r = top + dr;
        var c = left + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        var isDark =
          (dr >= 0 && dr <= 6 && (dc === 0 || dc === 6)) ||
          (dc >= 0 && dc <= 6 && (dr === 0 || dr === 6)) ||
          (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4);
        matrix[r][c] = isDark ? 1 : 0;
        reserved[r][c] = true;
      }
    }
  }

  function setAlignment(matrix, reserved, centerR, centerC) {
    for (var dr = -2; dr <= 2; dr++) {
      for (var dc = -2; dc <= 2; dc++) {
        var dist = Math.max(Math.abs(dr), Math.abs(dc));
        matrix[centerR + dr][centerC + dc] = dist === 2 || dist === 0 ? 1 : 0;
        reserved[centerR + dr][centerC + dc] = true;
      }
    }
  }

  function computeFormatBits(maskPattern) {
    // EC Level M = 00 (2 bits), maskPattern = 3 bits
    var data = (0x00 << 3) | (maskPattern & 0x7);
    var rem = data;
    for (var i = 0; i < 10; i++) {
      rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    }
    var bits = ((data << 10) | rem) ^ 0x5412;
    return bits;
  }

  function computeVersionBits(version) {
    var rem = version;
    for (var i = 0; i < 12; i++) {
      rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    }
    return (version << 12) | rem;
  }

  function placeFormatBits(matrix, reserved, maskPattern) {
    var size = matrix.length;
    var bits = computeFormatBits(maskPattern);

    // Top-left copy: MSB (bit 14) at (8,0) down to LSB (bit 0) at (0,8)
    for (var i = 0; i <= 5; i++) {
      matrix[8][i] = (bits >>> (14 - i)) & 1;
      reserved[8][i] = true;
    }
    matrix[8][7] = (bits >>> 8) & 1; reserved[8][7] = true;
    matrix[8][8] = (bits >>> 7) & 1; reserved[8][8] = true;
    matrix[7][8] = (bits >>> 6) & 1; reserved[7][8] = true;
    for (var j = 0; j <= 5; j++) {
      matrix[5 - j][8] = (bits >>> (5 - j)) & 1;
      reserved[5 - j][8] = true;
    }

    // Second copy: bottom-left vertical (bits 14..8) and top-right horizontal (bits 7..0)
    for (var k = 0; k < 7; k++) {
      matrix[size - 1 - k][8] = (bits >>> (14 - k)) & 1;
      reserved[size - 1 - k][8] = true;
    }
    for (var m = 0; m < 8; m++) {
      matrix[8][size - 8 + m] = (bits >>> (7 - m)) & 1;
      reserved[8][size - 8 + m] = true;
    }

    // Fixed dark module
    matrix[size - 8][8] = 1;
    reserved[size - 8][8] = true;
  }

  function placeVersionBits(matrix, reserved, version) {
    if (version < 7) return;
    var size = matrix.length;
    var bits = computeVersionBits(version);
    for (var i = 0; i < 18; i++) {
      var bit = (bits >>> i) & 1;
      var a = Math.floor(i / 3);
      var b = (i % 3) + size - 11;
      matrix[a][b] = bit;
      reserved[a][b] = true;
      matrix[b][a] = bit;
      reserved[b][a] = true;
    }
  }

  function maskCondition(pattern, r, c) {
    switch (pattern) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function evaluatePenalty(matrix) {
    var size = matrix.length;
    var penalty = 0;

    // Rule 1: 5+ consecutive same-color modules in row/col
    for (var r = 0; r < size; r++) {
      var runRow = 1;
      var runCol = 1;
      for (var c = 1; c < size; c++) {
        if (matrix[r][c] === matrix[r][c - 1]) {
          runRow++;
          if (runRow === 5) penalty += 3;
          else if (runRow > 5) penalty += 1;
        } else {
          runRow = 1;
        }
        if (matrix[c][r] === matrix[c - 1][r]) {
          runCol++;
          if (runCol === 5) penalty += 3;
          else if (runCol > 5) penalty += 1;
        } else {
          runCol = 1;
        }
      }
    }

    // Rule 2: 2x2 blocks
    for (var r2 = 0; r2 < size - 1; r2++) {
      for (var c2 = 0; c2 < size - 1; c2++) {
        var v = matrix[r2][c2];
        if (v === matrix[r2][c2 + 1] && v === matrix[r2 + 1][c2] && v === matrix[r2 + 1][c2 + 1]) {
          penalty += 3;
        }
      }
    }

    // Rule 4: dark ratio balance
    var dark = 0;
    for (var r4 = 0; r4 < size; r4++) {
      for (var c4 = 0; c4 < size; c4++) {
        if (matrix[r4][c4]) dark++;
      }
    }
    var pct = (dark * 100) / (size * size);
    var k = Math.floor(Math.abs(pct - 50) / 5);
    penalty += k * 10;

    return penalty;
  }

  function generateMatrix(text) {
    var bytes = utf8Bytes(String(text || 'https://example.com'));
    var version = chooseVersion(bytes.length);
    var size = version * 4 + 17;
    var codewords = buildCodewords(bytes, version);

    var base = createMatrix(size);
    var reserved = createMatrix(size);

    // Finder patterns
    setFinder(base, reserved, 0, 0);
    setFinder(base, reserved, 0, size - 7);
    setFinder(base, reserved, size - 7, 0);

    // Alignment patterns
    var centers = ALIGNMENT_CENTERS[version] || [];
    for (var i = 0; i < centers.length; i++) {
      for (var j = 0; j < centers.length; j++) {
        var cr = centers[i];
        var cc = centers[j];
        if (reserved[cr][cc]) continue;
        setAlignment(base, reserved, cr, cc);
      }
    }

    // Timing patterns
    for (var t = 8; t < size - 8; t++) {
      if (!reserved[6][t]) {
        base[6][t] = t % 2 === 0 ? 1 : 0;
        reserved[6][t] = true;
      }
      if (!reserved[t][6]) {
        base[t][6] = t % 2 === 0 ? 1 : 0;
        reserved[t][6] = true;
      }
    }

    // Reserve format & version areas before data placement
    placeFormatBits(base, reserved, 0);
    placeVersionBits(base, reserved, version);

    // Place data bits in upward/downward 2-column zigzag
    var bitIdx = 0;
    var totalBits = codewords.length * 8;
    var upward = true;
    for (var col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--; // Skip vertical timing column
      for (var step = 0; step < size; step++) {
        var row = upward ? size - 1 - step : step;
        for (var dx = 0; dx < 2; dx++) {
          var cc2 = col - dx;
          if (!reserved[row][cc2]) {
            var bit = 0;
            if (bitIdx < totalBits) {
              var cw = codewords[bitIdx >>> 3];
              bit = (cw >>> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            base[row][cc2] = bit;
          }
        }
      }
      upward = !upward;
    }

    // Pick lowest-penalty mask pattern (0..7)
    var bestMatrix = null;
    var bestPenalty = Infinity;

    for (var mask = 0; mask < 8; mask++) {
      var candidate = createMatrix(size);
      var candReserved = createMatrix(size);
      for (var r = 0; r < size; r++) {
        for (var c = 0; c < size; c++) {
          candReserved[r][c] = reserved[r][c];
          if (reserved[r][c]) {
            candidate[r][c] = base[r][c];
          } else {
            candidate[r][c] = maskCondition(mask, r, c) ? (base[r][c] ^ 1) : base[r][c];
          }
        }
      }
      placeFormatBits(candidate, candReserved, mask);
      placeVersionBits(candidate, candReserved, version);

      var score = evaluatePenalty(candidate);
      if (score < bestPenalty) {
        bestPenalty = score;
        bestMatrix = candidate;
      }
    }

    return {
      version: version,
      size: size,
      matrix: bestMatrix
    };
  }

  function toSvg(text, options) {
    var opts = options || {};
    var quiet = typeof opts.quietZone === 'number' ? opts.quietZone : 4;
    var fg = opts.fg || '#111C1C';
    var bg = opts.bg || '#FFFFFF';
    var label = opts.ariaLabel || ('QR code for ' + text);

    var qr = generateMatrix(text);
    var dim = qr.size + quiet * 2;
    var paths = [];

    for (var r = 0; r < qr.size; r++) {
      for (var c = 0; c < qr.size; c++) {
        if (qr.matrix[r][c]) {
          paths.push('M' + (c + quiet) + ',' + (r + quiet) + 'h1v1h-1z');
        }
      }
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      dim +
      ' ' +
      dim +
      '" shape-rendering="crispEdges" role="img" aria-label="' +
      String(label).replace(/"/g, '&quot;') +
      '">' +
      '<rect width="' +
      dim +
      '" height="' +
      dim +
      '" fill="' +
      bg +
      '"/>' +
      '<path d="' +
      paths.join('') +
      '" fill="' +
      fg +
      '"/>' +
      '</svg>'
    );
  }

  window.QRCodeSVG = {
    generateMatrix: generateMatrix,
    toSvg: toSvg
  };
})();
