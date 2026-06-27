function classNames() {
  var classes = [];

  for (var i = 0; i < arguments.length; i++) {
    var arg = arguments[i];
    if (!arg) continue;

    var argType = typeof arg;

    if (argType === 'string' || argType === 'number') {
      classes.push(String(arg));
      continue;
    }

    if (Array.isArray(arg)) {
      var inner = classNames.apply(null, arg);
      if (inner) classes.push(inner);
      continue;
    }

    if (argType === 'object') {
      for (var key in arg) {
        if (Object.prototype.hasOwnProperty.call(arg, key) && arg[key]) {
          classes.push(key);
        }
      }
    }
  }

  return classes.join(' ');
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = classNames;
}

if (typeof window !== 'undefined') {
  window.classNames = classNames;
}
