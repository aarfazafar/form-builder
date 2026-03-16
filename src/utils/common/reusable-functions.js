/**
 * @version 0.0.1
 * Updated On : January 17, 2026
 * Create all common method and functions
 */

/**
 * DeepClone method to copy data instance, instead of JSON.stringify
 * @param {*} item
 * @returns
 */
export const deepClone = item => {
  if (!item) {
    return item;
  } // null, undefined values check

  var types = [Number, String, Boolean],
    result;

  // normalizing primitives if someone did new String('aaa'), or new Number('444');
  types.forEach(function (type) {
    if (item instanceof type) {
      result = type(item);
    }
  });

  if (typeof result == 'undefined') {
    if (Object.prototype.toString.call(item) === '[object Array]') {
      result = [];
      item.forEach(function (child, index, array) {
        result[index] = deepClone(child);
      });
    } else if (typeof item == 'object') {
      // testing that this is DOM
      if (item.nodeType && typeof item.cloneNode == 'function') {
        result = item.cloneNode(true);
      } else if (!item.prototype) {
        // check that this is a literal
        if (item instanceof Date) {
          result = new Date(item);
        } else {
          // it is an object literal
          result = {};
          for (var i in item) {
            result[i] = deepClone(item[i]);
          }
        }
      } else {
        // depending what you would like here,
        // just keep the reference, or create new object
        if (false && item.constructor) {
        } else {
          result = item;
        }
      }
    } else {
      result = item;
    }
  }

  return result;
};

export const getLocalStorageData = (key) => {
  // Ensure we're in the browser environment
  if (typeof window !== "undefined") {
    const storedData = localStorage.getItem(key);

    if (storedData) {
      return JSON.parse(storedData);
    }
  }
  return null;
};
