import { multiply } from "./multiply.mjs";
import { divide } from "./divide.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function float_arrays_span_rms(arrays, start, size) {
  "$plain arrays start size";
  "The root mean square of size samples from start, taken across every one of arrays together - how loud that stretch of sound is when arrays are its channels, 0 to 1.";
  arguments_assert(arguments, 3);
  let sum = 0;
  for (let samples of arrays) {
    for (let sample of samples.subarray(start, start + size)) {
      sum += multiply(sample, sample);
    }
  }
  let bottom = multiply(size, arrays.length);
  let divided = divide(sum, bottom);
  let r = Math.sqrt(divided);
  return r;
}
