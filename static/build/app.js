function Rb(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var md = { exports: {} }, qi = {}, hd = { exports: {} }, Qe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xm;
function jb() {
  if (Xm) return Qe;
  Xm = 1;
  var e = Symbol.for("react.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), l = Symbol.for("react.profiler"), o = Symbol.for("react.provider"), d = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), b = Symbol.iterator;
  function g(V) {
    return V === null || typeof V != "object" ? null : (V = b && V[b] || V["@@iterator"], typeof V == "function" ? V : null);
  }
  var y = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, C = Object.assign, L = {};
  function M(V, z, be) {
    this.props = V, this.context = z, this.refs = L, this.updater = be || y;
  }
  M.prototype.isReactComponent = {}, M.prototype.setState = function(V, z) {
    if (typeof V != "object" && typeof V != "function" && V != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, V, z, "setState");
  }, M.prototype.forceUpdate = function(V) {
    this.updater.enqueueForceUpdate(this, V, "forceUpdate");
  };
  function N() {
  }
  N.prototype = M.prototype;
  function x(V, z, be) {
    this.props = V, this.context = z, this.refs = L, this.updater = be || y;
  }
  var S = x.prototype = new N();
  S.constructor = x, C(S, M.prototype), S.isPureReactComponent = !0;
  var T = Array.isArray, E = Object.prototype.hasOwnProperty, R = { current: null }, $ = { key: !0, ref: !0, __self: !0, __source: !0 };
  function A(V, z, be) {
    var oe, ae = {}, I = null, B = null;
    if (z != null) for (oe in z.ref !== void 0 && (B = z.ref), z.key !== void 0 && (I = "" + z.key), z) E.call(z, oe) && !$.hasOwnProperty(oe) && (ae[oe] = z[oe]);
    var D = arguments.length - 2;
    if (D === 1) ae.children = be;
    else if (1 < D) {
      for (var W = Array(D), le = 0; le < D; le++) W[le] = arguments[le + 2];
      ae.children = W;
    }
    if (V && V.defaultProps) for (oe in D = V.defaultProps, D) ae[oe] === void 0 && (ae[oe] = D[oe]);
    return { $$typeof: e, type: V, key: I, ref: B, props: ae, _owner: R.current };
  }
  function F(V, z) {
    return { $$typeof: e, type: V.type, key: z, ref: V.ref, props: V.props, _owner: V._owner };
  }
  function j(V) {
    return typeof V == "object" && V !== null && V.$$typeof === e;
  }
  function U(V) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + V.replace(/[=:]/g, function(be) {
      return z[be];
    });
  }
  var Q = /\/+/g;
  function P(V, z) {
    return typeof V == "object" && V !== null && V.key != null ? U("" + V.key) : z.toString(36);
  }
  function G(V, z, be, oe, ae) {
    var I = typeof V;
    (I === "undefined" || I === "boolean") && (V = null);
    var B = !1;
    if (V === null) B = !0;
    else switch (I) {
      case "string":
      case "number":
        B = !0;
        break;
      case "object":
        switch (V.$$typeof) {
          case e:
          case n:
            B = !0;
        }
    }
    if (B) return B = V, ae = ae(B), V = oe === "" ? "." + P(B, 0) : oe, T(ae) ? (be = "", V != null && (be = V.replace(Q, "$&/") + "/"), G(ae, z, be, "", function(le) {
      return le;
    })) : ae != null && (j(ae) && (ae = F(ae, be + (!ae.key || B && B.key === ae.key ? "" : ("" + ae.key).replace(Q, "$&/") + "/") + V)), z.push(ae)), 1;
    if (B = 0, oe = oe === "" ? "." : oe + ":", T(V)) for (var D = 0; D < V.length; D++) {
      I = V[D];
      var W = oe + P(I, D);
      B += G(I, z, be, W, ae);
    }
    else if (W = g(V), typeof W == "function") for (V = W.call(V), D = 0; !(I = V.next()).done; ) I = I.value, W = oe + P(I, D++), B += G(I, z, be, W, ae);
    else if (I === "object") throw z = String(V), Error("Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(V).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead.");
    return B;
  }
  function de(V, z, be) {
    if (V == null) return V;
    var oe = [], ae = 0;
    return G(V, oe, "", "", function(I) {
      return z.call(be, I, ae++);
    }), oe;
  }
  function Z(V) {
    if (V._status === -1) {
      var z = V._result;
      z = z(), z.then(function(be) {
        (V._status === 0 || V._status === -1) && (V._status = 1, V._result = be);
      }, function(be) {
        (V._status === 0 || V._status === -1) && (V._status = 2, V._result = be);
      }), V._status === -1 && (V._status = 0, V._result = z);
    }
    if (V._status === 1) return V._result.default;
    throw V._result;
  }
  var re = { current: null }, X = { transition: null }, se = { ReactCurrentDispatcher: re, ReactCurrentBatchConfig: X, ReactCurrentOwner: R };
  function te() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Qe.Children = { map: de, forEach: function(V, z, be) {
    de(V, function() {
      z.apply(this, arguments);
    }, be);
  }, count: function(V) {
    var z = 0;
    return de(V, function() {
      z++;
    }), z;
  }, toArray: function(V) {
    return de(V, function(z) {
      return z;
    }) || [];
  }, only: function(V) {
    if (!j(V)) throw Error("React.Children.only expected to receive a single React element child.");
    return V;
  } }, Qe.Component = M, Qe.Fragment = r, Qe.Profiler = l, Qe.PureComponent = x, Qe.StrictMode = a, Qe.Suspense = m, Qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = se, Qe.act = te, Qe.cloneElement = function(V, z, be) {
    if (V == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + V + ".");
    var oe = C({}, V.props), ae = V.key, I = V.ref, B = V._owner;
    if (z != null) {
      if (z.ref !== void 0 && (I = z.ref, B = R.current), z.key !== void 0 && (ae = "" + z.key), V.type && V.type.defaultProps) var D = V.type.defaultProps;
      for (W in z) E.call(z, W) && !$.hasOwnProperty(W) && (oe[W] = z[W] === void 0 && D !== void 0 ? D[W] : z[W]);
    }
    var W = arguments.length - 2;
    if (W === 1) oe.children = be;
    else if (1 < W) {
      D = Array(W);
      for (var le = 0; le < W; le++) D[le] = arguments[le + 2];
      oe.children = D;
    }
    return { $$typeof: e, type: V.type, key: ae, ref: I, props: oe, _owner: B };
  }, Qe.createContext = function(V) {
    return V = { $$typeof: d, _currentValue: V, _currentValue2: V, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, V.Provider = { $$typeof: o, _context: V }, V.Consumer = V;
  }, Qe.createElement = A, Qe.createFactory = function(V) {
    var z = A.bind(null, V);
    return z.type = V, z;
  }, Qe.createRef = function() {
    return { current: null };
  }, Qe.forwardRef = function(V) {
    return { $$typeof: f, render: V };
  }, Qe.isValidElement = j, Qe.lazy = function(V) {
    return { $$typeof: v, _payload: { _status: -1, _result: V }, _init: Z };
  }, Qe.memo = function(V, z) {
    return { $$typeof: p, type: V, compare: z === void 0 ? null : z };
  }, Qe.startTransition = function(V) {
    var z = X.transition;
    X.transition = {};
    try {
      V();
    } finally {
      X.transition = z;
    }
  }, Qe.unstable_act = te, Qe.useCallback = function(V, z) {
    return re.current.useCallback(V, z);
  }, Qe.useContext = function(V) {
    return re.current.useContext(V);
  }, Qe.useDebugValue = function() {
  }, Qe.useDeferredValue = function(V) {
    return re.current.useDeferredValue(V);
  }, Qe.useEffect = function(V, z) {
    return re.current.useEffect(V, z);
  }, Qe.useId = function() {
    return re.current.useId();
  }, Qe.useImperativeHandle = function(V, z, be) {
    return re.current.useImperativeHandle(V, z, be);
  }, Qe.useInsertionEffect = function(V, z) {
    return re.current.useInsertionEffect(V, z);
  }, Qe.useLayoutEffect = function(V, z) {
    return re.current.useLayoutEffect(V, z);
  }, Qe.useMemo = function(V, z) {
    return re.current.useMemo(V, z);
  }, Qe.useReducer = function(V, z, be) {
    return re.current.useReducer(V, z, be);
  }, Qe.useRef = function(V) {
    return re.current.useRef(V);
  }, Qe.useState = function(V) {
    return re.current.useState(V);
  }, Qe.useSyncExternalStore = function(V, z, be) {
    return re.current.useSyncExternalStore(V, z, be);
  }, Qe.useTransition = function() {
    return re.current.useTransition();
  }, Qe.version = "18.3.1", Qe;
}
var Zm;
function Iu() {
  return Zm || (Zm = 1, hd.exports = jb()), hd.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jm;
function Nb() {
  if (Jm) return qi;
  Jm = 1;
  var e = Iu(), n = Symbol.for("react.element"), r = Symbol.for("react.fragment"), a = Object.prototype.hasOwnProperty, l = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, o = { key: !0, ref: !0, __self: !0, __source: !0 };
  function d(f, m, p) {
    var v, b = {}, g = null, y = null;
    p !== void 0 && (g = "" + p), m.key !== void 0 && (g = "" + m.key), m.ref !== void 0 && (y = m.ref);
    for (v in m) a.call(m, v) && !o.hasOwnProperty(v) && (b[v] = m[v]);
    if (f && f.defaultProps) for (v in m = f.defaultProps, m) b[v] === void 0 && (b[v] = m[v]);
    return { $$typeof: n, type: f, key: g, ref: y, props: b, _owner: l.current };
  }
  return qi.Fragment = r, qi.jsx = d, qi.jsxs = d, qi;
}
var eh;
function Ib() {
  return eh || (eh = 1, md.exports = Nb()), md.exports;
}
var w = Ib(), ee = Iu();
const Du = /* @__PURE__ */ Rb(ee);
var $o = {}, gd = { exports: {} }, fn = {}, vd = { exports: {} }, yd = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var th;
function Db() {
  return th || (th = 1, (function(e) {
    function n(X, se) {
      var te = X.length;
      X.push(se);
      e: for (; 0 < te; ) {
        var V = te - 1 >>> 1, z = X[V];
        if (0 < l(z, se)) X[V] = se, X[te] = z, te = V;
        else break e;
      }
    }
    function r(X) {
      return X.length === 0 ? null : X[0];
    }
    function a(X) {
      if (X.length === 0) return null;
      var se = X[0], te = X.pop();
      if (te !== se) {
        X[0] = te;
        e: for (var V = 0, z = X.length, be = z >>> 1; V < be; ) {
          var oe = 2 * (V + 1) - 1, ae = X[oe], I = oe + 1, B = X[I];
          if (0 > l(ae, te)) I < z && 0 > l(B, ae) ? (X[V] = B, X[I] = te, V = I) : (X[V] = ae, X[oe] = te, V = oe);
          else if (I < z && 0 > l(B, te)) X[V] = B, X[I] = te, V = I;
          else break e;
        }
      }
      return se;
    }
    function l(X, se) {
      var te = X.sortIndex - se.sortIndex;
      return te !== 0 ? te : X.id - se.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var o = performance;
      e.unstable_now = function() {
        return o.now();
      };
    } else {
      var d = Date, f = d.now();
      e.unstable_now = function() {
        return d.now() - f;
      };
    }
    var m = [], p = [], v = 1, b = null, g = 3, y = !1, C = !1, L = !1, M = typeof setTimeout == "function" ? setTimeout : null, N = typeof clearTimeout == "function" ? clearTimeout : null, x = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function S(X) {
      for (var se = r(p); se !== null; ) {
        if (se.callback === null) a(p);
        else if (se.startTime <= X) a(p), se.sortIndex = se.expirationTime, n(m, se);
        else break;
        se = r(p);
      }
    }
    function T(X) {
      if (L = !1, S(X), !C) if (r(m) !== null) C = !0, Z(E);
      else {
        var se = r(p);
        se !== null && re(T, se.startTime - X);
      }
    }
    function E(X, se) {
      C = !1, L && (L = !1, N(A), A = -1), y = !0;
      var te = g;
      try {
        for (S(se), b = r(m); b !== null && (!(b.expirationTime > se) || X && !U()); ) {
          var V = b.callback;
          if (typeof V == "function") {
            b.callback = null, g = b.priorityLevel;
            var z = V(b.expirationTime <= se);
            se = e.unstable_now(), typeof z == "function" ? b.callback = z : b === r(m) && a(m), S(se);
          } else a(m);
          b = r(m);
        }
        if (b !== null) var be = !0;
        else {
          var oe = r(p);
          oe !== null && re(T, oe.startTime - se), be = !1;
        }
        return be;
      } finally {
        b = null, g = te, y = !1;
      }
    }
    var R = !1, $ = null, A = -1, F = 5, j = -1;
    function U() {
      return !(e.unstable_now() - j < F);
    }
    function Q() {
      if ($ !== null) {
        var X = e.unstable_now();
        j = X;
        var se = !0;
        try {
          se = $(!0, X);
        } finally {
          se ? P() : (R = !1, $ = null);
        }
      } else R = !1;
    }
    var P;
    if (typeof x == "function") P = function() {
      x(Q);
    };
    else if (typeof MessageChannel < "u") {
      var G = new MessageChannel(), de = G.port2;
      G.port1.onmessage = Q, P = function() {
        de.postMessage(null);
      };
    } else P = function() {
      M(Q, 0);
    };
    function Z(X) {
      $ = X, R || (R = !0, P());
    }
    function re(X, se) {
      A = M(function() {
        X(e.unstable_now());
      }, se);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(X) {
      X.callback = null;
    }, e.unstable_continueExecution = function() {
      C || y || (C = !0, Z(E));
    }, e.unstable_forceFrameRate = function(X) {
      0 > X || 125 < X ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : F = 0 < X ? Math.floor(1e3 / X) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return g;
    }, e.unstable_getFirstCallbackNode = function() {
      return r(m);
    }, e.unstable_next = function(X) {
      switch (g) {
        case 1:
        case 2:
        case 3:
          var se = 3;
          break;
        default:
          se = g;
      }
      var te = g;
      g = se;
      try {
        return X();
      } finally {
        g = te;
      }
    }, e.unstable_pauseExecution = function() {
    }, e.unstable_requestPaint = function() {
    }, e.unstable_runWithPriority = function(X, se) {
      switch (X) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          X = 3;
      }
      var te = g;
      g = X;
      try {
        return se();
      } finally {
        g = te;
      }
    }, e.unstable_scheduleCallback = function(X, se, te) {
      var V = e.unstable_now();
      switch (typeof te == "object" && te !== null ? (te = te.delay, te = typeof te == "number" && 0 < te ? V + te : V) : te = V, X) {
        case 1:
          var z = -1;
          break;
        case 2:
          z = 250;
          break;
        case 5:
          z = 1073741823;
          break;
        case 4:
          z = 1e4;
          break;
        default:
          z = 5e3;
      }
      return z = te + z, X = { id: v++, callback: se, priorityLevel: X, startTime: te, expirationTime: z, sortIndex: -1 }, te > V ? (X.sortIndex = te, n(p, X), r(m) === null && X === r(p) && (L ? (N(A), A = -1) : L = !0, re(T, te - V))) : (X.sortIndex = z, n(m, X), C || y || (C = !0, Z(E))), X;
    }, e.unstable_shouldYield = U, e.unstable_wrapCallback = function(X) {
      var se = g;
      return function() {
        var te = g;
        g = se;
        try {
          return X.apply(this, arguments);
        } finally {
          g = te;
        }
      };
    };
  })(yd)), yd;
}
var nh;
function Ob() {
  return nh || (nh = 1, vd.exports = Db()), vd.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sh;
function Vb() {
  if (sh) return fn;
  sh = 1;
  var e = Iu(), n = Ob();
  function r(t) {
    for (var s = "https://reactjs.org/docs/error-decoder.html?invariant=" + t, i = 1; i < arguments.length; i++) s += "&args[]=" + encodeURIComponent(arguments[i]);
    return "Minified React error #" + t + "; visit " + s + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var a = /* @__PURE__ */ new Set(), l = {};
  function o(t, s) {
    d(t, s), d(t + "Capture", s);
  }
  function d(t, s) {
    for (l[t] = s, t = 0; t < s.length; t++) a.add(s[t]);
  }
  var f = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, p = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, b = {};
  function g(t) {
    return m.call(b, t) ? !0 : m.call(v, t) ? !1 : p.test(t) ? b[t] = !0 : (v[t] = !0, !1);
  }
  function y(t, s, i, c) {
    if (i !== null && i.type === 0) return !1;
    switch (typeof s) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return c ? !1 : i !== null ? !i.acceptsBooleans : (t = t.toLowerCase().slice(0, 5), t !== "data-" && t !== "aria-");
      default:
        return !1;
    }
  }
  function C(t, s, i, c) {
    if (s === null || typeof s > "u" || y(t, s, i, c)) return !0;
    if (c) return !1;
    if (i !== null) switch (i.type) {
      case 3:
        return !s;
      case 4:
        return s === !1;
      case 5:
        return isNaN(s);
      case 6:
        return isNaN(s) || 1 > s;
    }
    return !1;
  }
  function L(t, s, i, c, u, h, _) {
    this.acceptsBooleans = s === 2 || s === 3 || s === 4, this.attributeName = c, this.attributeNamespace = u, this.mustUseProperty = i, this.propertyName = t, this.type = s, this.sanitizeURL = h, this.removeEmptyString = _;
  }
  var M = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t) {
    M[t] = new L(t, 0, !1, t, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(t) {
    var s = t[0];
    M[s] = new L(s, 1, !1, t[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(t) {
    M[t] = new L(t, 2, !1, t.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(t) {
    M[t] = new L(t, 2, !1, t, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t) {
    M[t] = new L(t, 3, !1, t.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(t) {
    M[t] = new L(t, 3, !0, t, null, !1, !1);
  }), ["capture", "download"].forEach(function(t) {
    M[t] = new L(t, 4, !1, t, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(t) {
    M[t] = new L(t, 6, !1, t, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(t) {
    M[t] = new L(t, 5, !1, t.toLowerCase(), null, !1, !1);
  });
  var N = /[\-:]([a-z])/g;
  function x(t) {
    return t[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t) {
    var s = t.replace(
      N,
      x
    );
    M[s] = new L(s, 1, !1, t, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t) {
    var s = t.replace(N, x);
    M[s] = new L(s, 1, !1, t, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(t) {
    var s = t.replace(N, x);
    M[s] = new L(s, 1, !1, t, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(t) {
    M[t] = new L(t, 1, !1, t.toLowerCase(), null, !1, !1);
  }), M.xlinkHref = new L("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(t) {
    M[t] = new L(t, 1, !1, t.toLowerCase(), null, !0, !0);
  });
  function S(t, s, i, c) {
    var u = M.hasOwnProperty(s) ? M[s] : null;
    (u !== null ? u.type !== 0 : c || !(2 < s.length) || s[0] !== "o" && s[0] !== "O" || s[1] !== "n" && s[1] !== "N") && (C(s, i, u, c) && (i = null), c || u === null ? g(s) && (i === null ? t.removeAttribute(s) : t.setAttribute(s, "" + i)) : u.mustUseProperty ? t[u.propertyName] = i === null ? u.type === 3 ? !1 : "" : i : (s = u.attributeName, c = u.attributeNamespace, i === null ? t.removeAttribute(s) : (u = u.type, i = u === 3 || u === 4 && i === !0 ? "" : "" + i, c ? t.setAttributeNS(c, s, i) : t.setAttribute(s, i))));
  }
  var T = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, E = Symbol.for("react.element"), R = Symbol.for("react.portal"), $ = Symbol.for("react.fragment"), A = Symbol.for("react.strict_mode"), F = Symbol.for("react.profiler"), j = Symbol.for("react.provider"), U = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), P = Symbol.for("react.suspense"), G = Symbol.for("react.suspense_list"), de = Symbol.for("react.memo"), Z = Symbol.for("react.lazy"), re = Symbol.for("react.offscreen"), X = Symbol.iterator;
  function se(t) {
    return t === null || typeof t != "object" ? null : (t = X && t[X] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var te = Object.assign, V;
  function z(t) {
    if (V === void 0) try {
      throw Error();
    } catch (i) {
      var s = i.stack.trim().match(/\n( *(at )?)/);
      V = s && s[1] || "";
    }
    return `
` + V + t;
  }
  var be = !1;
  function oe(t, s) {
    if (!t || be) return "";
    be = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (s) if (s = function() {
        throw Error();
      }, Object.defineProperty(s.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(s, []);
        } catch (J) {
          var c = J;
        }
        Reflect.construct(t, [], s);
      } else {
        try {
          s.call();
        } catch (J) {
          c = J;
        }
        t.call(s.prototype);
      }
      else {
        try {
          throw Error();
        } catch (J) {
          c = J;
        }
        t();
      }
    } catch (J) {
      if (J && c && typeof J.stack == "string") {
        for (var u = J.stack.split(`
`), h = c.stack.split(`
`), _ = u.length - 1, O = h.length - 1; 1 <= _ && 0 <= O && u[_] !== h[O]; ) O--;
        for (; 1 <= _ && 0 <= O; _--, O--) if (u[_] !== h[O]) {
          if (_ !== 1 || O !== 1)
            do
              if (_--, O--, 0 > O || u[_] !== h[O]) {
                var q = `
` + u[_].replace(" at new ", " at ");
                return t.displayName && q.includes("<anonymous>") && (q = q.replace("<anonymous>", t.displayName)), q;
              }
            while (1 <= _ && 0 <= O);
          break;
        }
      }
    } finally {
      be = !1, Error.prepareStackTrace = i;
    }
    return (t = t ? t.displayName || t.name : "") ? z(t) : "";
  }
  function ae(t) {
    switch (t.tag) {
      case 5:
        return z(t.type);
      case 16:
        return z("Lazy");
      case 13:
        return z("Suspense");
      case 19:
        return z("SuspenseList");
      case 0:
      case 2:
      case 15:
        return t = oe(t.type, !1), t;
      case 11:
        return t = oe(t.type.render, !1), t;
      case 1:
        return t = oe(t.type, !0), t;
      default:
        return "";
    }
  }
  function I(t) {
    if (t == null) return null;
    if (typeof t == "function") return t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case $:
        return "Fragment";
      case R:
        return "Portal";
      case F:
        return "Profiler";
      case A:
        return "StrictMode";
      case P:
        return "Suspense";
      case G:
        return "SuspenseList";
    }
    if (typeof t == "object") switch (t.$$typeof) {
      case U:
        return (t.displayName || "Context") + ".Consumer";
      case j:
        return (t._context.displayName || "Context") + ".Provider";
      case Q:
        var s = t.render;
        return t = t.displayName, t || (t = s.displayName || s.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
      case de:
        return s = t.displayName || null, s !== null ? s : I(t.type) || "Memo";
      case Z:
        s = t._payload, t = t._init;
        try {
          return I(t(s));
        } catch {
        }
    }
    return null;
  }
  function B(t) {
    var s = t.type;
    switch (t.tag) {
      case 24:
        return "Cache";
      case 9:
        return (s.displayName || "Context") + ".Consumer";
      case 10:
        return (s._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return t = s.render, t = t.displayName || t.name || "", s.displayName || (t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return s;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return I(s);
      case 8:
        return s === A ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof s == "function") return s.displayName || s.name || null;
        if (typeof s == "string") return s;
    }
    return null;
  }
  function D(t) {
    switch (typeof t) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function W(t) {
    var s = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (s === "checkbox" || s === "radio");
  }
  function le(t) {
    var s = W(t) ? "checked" : "value", i = Object.getOwnPropertyDescriptor(t.constructor.prototype, s), c = "" + t[s];
    if (!t.hasOwnProperty(s) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var u = i.get, h = i.set;
      return Object.defineProperty(t, s, { configurable: !0, get: function() {
        return u.call(this);
      }, set: function(_) {
        c = "" + _, h.call(this, _);
      } }), Object.defineProperty(t, s, { enumerable: i.enumerable }), { getValue: function() {
        return c;
      }, setValue: function(_) {
        c = "" + _;
      }, stopTracking: function() {
        t._valueTracker = null, delete t[s];
      } };
    }
  }
  function ve(t) {
    t._valueTracker || (t._valueTracker = le(t));
  }
  function ie(t) {
    if (!t) return !1;
    var s = t._valueTracker;
    if (!s) return !0;
    var i = s.getValue(), c = "";
    return t && (c = W(t) ? t.checked ? "true" : "false" : t.value), t = c, t !== i ? (s.setValue(t), !0) : !1;
  }
  function he(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Se(t, s) {
    var i = s.checked;
    return te({}, s, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: i ?? t._wrapperState.initialChecked });
  }
  function je(t, s) {
    var i = s.defaultValue == null ? "" : s.defaultValue, c = s.checked != null ? s.checked : s.defaultChecked;
    i = D(s.value != null ? s.value : i), t._wrapperState = { initialChecked: c, initialValue: i, controlled: s.type === "checkbox" || s.type === "radio" ? s.checked != null : s.value != null };
  }
  function we(t, s) {
    s = s.checked, s != null && S(t, "checked", s, !1);
  }
  function Ze(t, s) {
    we(t, s);
    var i = D(s.value), c = s.type;
    if (i != null) c === "number" ? (i === 0 && t.value === "" || t.value != i) && (t.value = "" + i) : t.value !== "" + i && (t.value = "" + i);
    else if (c === "submit" || c === "reset") {
      t.removeAttribute("value");
      return;
    }
    s.hasOwnProperty("value") ? De(t, s.type, i) : s.hasOwnProperty("defaultValue") && De(t, s.type, D(s.defaultValue)), s.checked == null && s.defaultChecked != null && (t.defaultChecked = !!s.defaultChecked);
  }
  function Fe(t, s, i) {
    if (s.hasOwnProperty("value") || s.hasOwnProperty("defaultValue")) {
      var c = s.type;
      if (!(c !== "submit" && c !== "reset" || s.value !== void 0 && s.value !== null)) return;
      s = "" + t._wrapperState.initialValue, i || s === t.value || (t.value = s), t.defaultValue = s;
    }
    i = t.name, i !== "" && (t.name = ""), t.defaultChecked = !!t._wrapperState.initialChecked, i !== "" && (t.name = i);
  }
  function De(t, s, i) {
    (s !== "number" || he(t.ownerDocument) !== t) && (i == null ? t.defaultValue = "" + t._wrapperState.initialValue : t.defaultValue !== "" + i && (t.defaultValue = "" + i));
  }
  var Ae = Array.isArray;
  function qe(t, s, i, c) {
    if (t = t.options, s) {
      s = {};
      for (var u = 0; u < i.length; u++) s["$" + i[u]] = !0;
      for (i = 0; i < t.length; i++) u = s.hasOwnProperty("$" + t[i].value), t[i].selected !== u && (t[i].selected = u), u && c && (t[i].defaultSelected = !0);
    } else {
      for (i = "" + D(i), s = null, u = 0; u < t.length; u++) {
        if (t[u].value === i) {
          t[u].selected = !0, c && (t[u].defaultSelected = !0);
          return;
        }
        s !== null || t[u].disabled || (s = t[u]);
      }
      s !== null && (s.selected = !0);
    }
  }
  function We(t, s) {
    if (s.dangerouslySetInnerHTML != null) throw Error(r(91));
    return te({}, s, { value: void 0, defaultValue: void 0, children: "" + t._wrapperState.initialValue });
  }
  function Ge(t, s) {
    var i = s.value;
    if (i == null) {
      if (i = s.children, s = s.defaultValue, i != null) {
        if (s != null) throw Error(r(92));
        if (Ae(i)) {
          if (1 < i.length) throw Error(r(93));
          i = i[0];
        }
        s = i;
      }
      s == null && (s = ""), i = s;
    }
    t._wrapperState = { initialValue: D(i) };
  }
  function Be(t, s) {
    var i = D(s.value), c = D(s.defaultValue);
    i != null && (i = "" + i, i !== t.value && (t.value = i), s.defaultValue == null && t.defaultValue !== i && (t.defaultValue = i)), c != null && (t.defaultValue = "" + c);
  }
  function Xe(t) {
    var s = t.textContent;
    s === t._wrapperState.initialValue && s !== "" && s !== null && (t.value = s);
  }
  function He(t) {
    switch (t) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function st(t, s) {
    return t == null || t === "http://www.w3.org/1999/xhtml" ? He(s) : t === "http://www.w3.org/2000/svg" && s === "foreignObject" ? "http://www.w3.org/1999/xhtml" : t;
  }
  var rt, _t = (function(t) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(s, i, c, u) {
      MSApp.execUnsafeLocalFunction(function() {
        return t(s, i, c, u);
      });
    } : t;
  })(function(t, s) {
    if (t.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in t) t.innerHTML = s;
    else {
      for (rt = rt || document.createElement("div"), rt.innerHTML = "<svg>" + s.valueOf().toString() + "</svg>", s = rt.firstChild; t.firstChild; ) t.removeChild(t.firstChild);
      for (; s.firstChild; ) t.appendChild(s.firstChild);
    }
  });
  function Mt(t, s) {
    if (s) {
      var i = t.firstChild;
      if (i && i === t.lastChild && i.nodeType === 3) {
        i.nodeValue = s;
        return;
      }
    }
    t.textContent = s;
  }
  var Ut = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, Jt = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ut).forEach(function(t) {
    Jt.forEach(function(s) {
      s = s + t.charAt(0).toUpperCase() + t.substring(1), Ut[s] = Ut[t];
    });
  });
  function Ne(t, s, i) {
    return s == null || typeof s == "boolean" || s === "" ? "" : i || typeof s != "number" || s === 0 || Ut.hasOwnProperty(t) && Ut[t] ? ("" + s).trim() : s + "px";
  }
  function Me(t, s) {
    t = t.style;
    for (var i in s) if (s.hasOwnProperty(i)) {
      var c = i.indexOf("--") === 0, u = Ne(i, s[i], c);
      i === "float" && (i = "cssFloat"), c ? t.setProperty(i, u) : t[i] = u;
    }
  }
  var Ke = te({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Re(t, s) {
    if (s) {
      if (Ke[t] && (s.children != null || s.dangerouslySetInnerHTML != null)) throw Error(r(137, t));
      if (s.dangerouslySetInnerHTML != null) {
        if (s.children != null) throw Error(r(60));
        if (typeof s.dangerouslySetInnerHTML != "object" || !("__html" in s.dangerouslySetInnerHTML)) throw Error(r(61));
      }
      if (s.style != null && typeof s.style != "object") throw Error(r(62));
    }
  }
  function ut(t, s) {
    if (t.indexOf("-") === -1) return typeof s.is == "string";
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Ue = null;
  function lt(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var fe = null, ye = null, Ie = null;
  function Ye(t) {
    if (t = Ei(t)) {
      if (typeof fe != "function") throw Error(r(280));
      var s = t.stateNode;
      s && (s = Va(s), fe(t.stateNode, t.type, s));
    }
  }
  function St(t) {
    ye ? Ie ? Ie.push(t) : Ie = [t] : ye = t;
  }
  function gn() {
    if (ye) {
      var t = ye, s = Ie;
      if (Ie = ye = null, Ye(t), s) for (t = 0; t < s.length; t++) Ye(s[t]);
    }
  }
  function Gn(t, s) {
    return t(s);
  }
  function Rn() {
  }
  var an = !1;
  function xs(t, s, i) {
    if (an) return t(s, i);
    an = !0;
    try {
      return Gn(t, s, i);
    } finally {
      an = !1, (ye !== null || Ie !== null) && (Rn(), gn());
    }
  }
  function _n(t, s) {
    var i = t.stateNode;
    if (i === null) return null;
    var c = Va(i);
    if (c === null) return null;
    i = c[s];
    e: switch (s) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (c = !c.disabled) || (t = t.type, c = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !c;
        break e;
      default:
        t = !1;
    }
    if (t) return null;
    if (i && typeof i != "function") throw Error(r(231, s, typeof i));
    return i;
  }
  var at = !1;
  if (f) try {
    var Wt = {};
    Object.defineProperty(Wt, "passive", { get: function() {
      at = !0;
    } }), window.addEventListener("test", Wt, Wt), window.removeEventListener("test", Wt, Wt);
  } catch {
    at = !1;
  }
  function Bt(t, s, i, c, u, h, _, O, q) {
    var J = Array.prototype.slice.call(arguments, 3);
    try {
      s.apply(i, J);
    } catch (pe) {
      this.onError(pe);
    }
  }
  var Pe = !1, Kn = null, ct = !1, Sn = null, Ws = { onError: function(t) {
    Pe = !0, Kn = t;
  } };
  function jn(t, s, i, c, u, h, _, O, q) {
    Pe = !1, Kn = null, Bt.apply(Ws, arguments);
  }
  function is(t, s, i, c, u, h, _, O, q) {
    if (jn.apply(this, arguments), Pe) {
      if (Pe) {
        var J = Kn;
        Pe = !1, Kn = null;
      } else throw Error(r(198));
      ct || (ct = !0, Sn = J);
    }
  }
  function Yn(t) {
    var s = t, i = t;
    if (t.alternate) for (; s.return; ) s = s.return;
    else {
      t = s;
      do
        s = t, (s.flags & 4098) !== 0 && (i = s.return), t = s.return;
      while (t);
    }
    return s.tag === 3 ? i : null;
  }
  function ii(t) {
    if (t.tag === 13) {
      var s = t.memoizedState;
      if (s === null && (t = t.alternate, t !== null && (s = t.memoizedState)), s !== null) return s.dehydrated;
    }
    return null;
  }
  function ai(t) {
    if (Yn(t) !== t) throw Error(r(188));
  }
  function va(t) {
    var s = t.alternate;
    if (!s) {
      if (s = Yn(t), s === null) throw Error(r(188));
      return s !== t ? null : t;
    }
    for (var i = t, c = s; ; ) {
      var u = i.return;
      if (u === null) break;
      var h = u.alternate;
      if (h === null) {
        if (c = u.return, c !== null) {
          i = c;
          continue;
        }
        break;
      }
      if (u.child === h.child) {
        for (h = u.child; h; ) {
          if (h === i) return ai(u), t;
          if (h === c) return ai(u), s;
          h = h.sibling;
        }
        throw Error(r(188));
      }
      if (i.return !== c.return) i = u, c = h;
      else {
        for (var _ = !1, O = u.child; O; ) {
          if (O === i) {
            _ = !0, i = u, c = h;
            break;
          }
          if (O === c) {
            _ = !0, c = u, i = h;
            break;
          }
          O = O.sibling;
        }
        if (!_) {
          for (O = h.child; O; ) {
            if (O === i) {
              _ = !0, i = h, c = u;
              break;
            }
            if (O === c) {
              _ = !0, c = h, i = u;
              break;
            }
            O = O.sibling;
          }
          if (!_) throw Error(r(189));
        }
      }
      if (i.alternate !== c) throw Error(r(190));
    }
    if (i.tag !== 3) throw Error(r(188));
    return i.stateNode.current === i ? t : s;
  }
  function gr(t) {
    return t = va(t), t !== null ? ya(t) : null;
  }
  function ya(t) {
    if (t.tag === 5 || t.tag === 6) return t;
    for (t = t.child; t !== null; ) {
      var s = ya(t);
      if (s !== null) return s;
      t = t.sibling;
    }
    return null;
  }
  var vr = n.unstable_scheduleCallback, Gs = n.unstable_cancelCallback, oi = n.unstable_shouldYield, on = n.unstable_requestPaint, dt = n.unstable_now, li = n.unstable_getCurrentPriorityLevel, yr = n.unstable_ImmediatePriority, $p = n.unstable_UserBlockingPriority, ba = n.unstable_NormalPriority, G0 = n.unstable_LowPriority, Cp = n.unstable_IdlePriority, ka = null, Qn = null;
  function K0(t) {
    if (Qn && typeof Qn.onCommitFiberRoot == "function") try {
      Qn.onCommitFiberRoot(ka, t, void 0, (t.current.flags & 128) === 128);
    } catch {
    }
  }
  var Nn = Math.clz32 ? Math.clz32 : X0, Y0 = Math.log, Q0 = Math.LN2;
  function X0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Y0(t) / Q0 | 0) | 0;
  }
  var xa = 64, wa = 4194304;
  function ci(t) {
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return t & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return t;
    }
  }
  function _a(t, s) {
    var i = t.pendingLanes;
    if (i === 0) return 0;
    var c = 0, u = t.suspendedLanes, h = t.pingedLanes, _ = i & 268435455;
    if (_ !== 0) {
      var O = _ & ~u;
      O !== 0 ? c = ci(O) : (h &= _, h !== 0 && (c = ci(h)));
    } else _ = i & ~u, _ !== 0 ? c = ci(_) : h !== 0 && (c = ci(h));
    if (c === 0) return 0;
    if (s !== 0 && s !== c && (s & u) === 0 && (u = c & -c, h = s & -s, u >= h || u === 16 && (h & 4194240) !== 0)) return s;
    if ((c & 4) !== 0 && (c |= i & 16), s = t.entangledLanes, s !== 0) for (t = t.entanglements, s &= c; 0 < s; ) i = 31 - Nn(s), u = 1 << i, c |= t[i], s &= ~u;
    return c;
  }
  function Z0(t, s) {
    switch (t) {
      case 1:
      case 2:
      case 4:
        return s + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return s + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function J0(t, s) {
    for (var i = t.suspendedLanes, c = t.pingedLanes, u = t.expirationTimes, h = t.pendingLanes; 0 < h; ) {
      var _ = 31 - Nn(h), O = 1 << _, q = u[_];
      q === -1 ? ((O & i) === 0 || (O & c) !== 0) && (u[_] = Z0(O, s)) : q <= s && (t.expiredLanes |= O), h &= ~O;
    }
  }
  function Nl(t) {
    return t = t.pendingLanes & -1073741825, t !== 0 ? t : t & 1073741824 ? 1073741824 : 0;
  }
  function Ep() {
    var t = xa;
    return xa <<= 1, (xa & 4194240) === 0 && (xa = 64), t;
  }
  function Il(t) {
    for (var s = [], i = 0; 31 > i; i++) s.push(t);
    return s;
  }
  function di(t, s, i) {
    t.pendingLanes |= s, s !== 536870912 && (t.suspendedLanes = 0, t.pingedLanes = 0), t = t.eventTimes, s = 31 - Nn(s), t[s] = i;
  }
  function e1(t, s) {
    var i = t.pendingLanes & ~s;
    t.pendingLanes = s, t.suspendedLanes = 0, t.pingedLanes = 0, t.expiredLanes &= s, t.mutableReadLanes &= s, t.entangledLanes &= s, s = t.entanglements;
    var c = t.eventTimes;
    for (t = t.expirationTimes; 0 < i; ) {
      var u = 31 - Nn(i), h = 1 << u;
      s[u] = 0, c[u] = -1, t[u] = -1, i &= ~h;
    }
  }
  function Dl(t, s) {
    var i = t.entangledLanes |= s;
    for (t = t.entanglements; i; ) {
      var c = 31 - Nn(i), u = 1 << c;
      u & s | t[c] & s && (t[c] |= s), i &= ~u;
    }
  }
  var it = 0;
  function Mp(t) {
    return t &= -t, 1 < t ? 4 < t ? (t & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Pp, Ol, Lp, Tp, Ap, Vl = !1, Sa = [], ws = null, _s = null, Ss = null, ui = /* @__PURE__ */ new Map(), pi = /* @__PURE__ */ new Map(), $s = [], t1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Rp(t, s) {
    switch (t) {
      case "focusin":
      case "focusout":
        ws = null;
        break;
      case "dragenter":
      case "dragleave":
        _s = null;
        break;
      case "mouseover":
      case "mouseout":
        Ss = null;
        break;
      case "pointerover":
      case "pointerout":
        ui.delete(s.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        pi.delete(s.pointerId);
    }
  }
  function fi(t, s, i, c, u, h) {
    return t === null || t.nativeEvent !== h ? (t = { blockedOn: s, domEventName: i, eventSystemFlags: c, nativeEvent: h, targetContainers: [u] }, s !== null && (s = Ei(s), s !== null && Ol(s)), t) : (t.eventSystemFlags |= c, s = t.targetContainers, u !== null && s.indexOf(u) === -1 && s.push(u), t);
  }
  function n1(t, s, i, c, u) {
    switch (s) {
      case "focusin":
        return ws = fi(ws, t, s, i, c, u), !0;
      case "dragenter":
        return _s = fi(_s, t, s, i, c, u), !0;
      case "mouseover":
        return Ss = fi(Ss, t, s, i, c, u), !0;
      case "pointerover":
        var h = u.pointerId;
        return ui.set(h, fi(ui.get(h) || null, t, s, i, c, u)), !0;
      case "gotpointercapture":
        return h = u.pointerId, pi.set(h, fi(pi.get(h) || null, t, s, i, c, u)), !0;
    }
    return !1;
  }
  function jp(t) {
    var s = Ks(t.target);
    if (s !== null) {
      var i = Yn(s);
      if (i !== null) {
        if (s = i.tag, s === 13) {
          if (s = ii(i), s !== null) {
            t.blockedOn = s, Ap(t.priority, function() {
              Lp(i);
            });
            return;
          }
        } else if (s === 3 && i.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = i.tag === 3 ? i.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function $a(t) {
    if (t.blockedOn !== null) return !1;
    for (var s = t.targetContainers; 0 < s.length; ) {
      var i = Fl(t.domEventName, t.eventSystemFlags, s[0], t.nativeEvent);
      if (i === null) {
        i = t.nativeEvent;
        var c = new i.constructor(i.type, i);
        Ue = c, i.target.dispatchEvent(c), Ue = null;
      } else return s = Ei(i), s !== null && Ol(s), t.blockedOn = i, !1;
      s.shift();
    }
    return !0;
  }
  function Np(t, s, i) {
    $a(t) && i.delete(s);
  }
  function s1() {
    Vl = !1, ws !== null && $a(ws) && (ws = null), _s !== null && $a(_s) && (_s = null), Ss !== null && $a(Ss) && (Ss = null), ui.forEach(Np), pi.forEach(Np);
  }
  function mi(t, s) {
    t.blockedOn === s && (t.blockedOn = null, Vl || (Vl = !0, n.unstable_scheduleCallback(n.unstable_NormalPriority, s1)));
  }
  function hi(t) {
    function s(u) {
      return mi(u, t);
    }
    if (0 < Sa.length) {
      mi(Sa[0], t);
      for (var i = 1; i < Sa.length; i++) {
        var c = Sa[i];
        c.blockedOn === t && (c.blockedOn = null);
      }
    }
    for (ws !== null && mi(ws, t), _s !== null && mi(_s, t), Ss !== null && mi(Ss, t), ui.forEach(s), pi.forEach(s), i = 0; i < $s.length; i++) c = $s[i], c.blockedOn === t && (c.blockedOn = null);
    for (; 0 < $s.length && (i = $s[0], i.blockedOn === null); ) jp(i), i.blockedOn === null && $s.shift();
  }
  var br = T.ReactCurrentBatchConfig, Ca = !0;
  function r1(t, s, i, c) {
    var u = it, h = br.transition;
    br.transition = null;
    try {
      it = 1, Bl(t, s, i, c);
    } finally {
      it = u, br.transition = h;
    }
  }
  function i1(t, s, i, c) {
    var u = it, h = br.transition;
    br.transition = null;
    try {
      it = 4, Bl(t, s, i, c);
    } finally {
      it = u, br.transition = h;
    }
  }
  function Bl(t, s, i, c) {
    if (Ca) {
      var u = Fl(t, s, i, c);
      if (u === null) rc(t, s, c, Ea, i), Rp(t, c);
      else if (n1(u, t, s, i, c)) c.stopPropagation();
      else if (Rp(t, c), s & 4 && -1 < t1.indexOf(t)) {
        for (; u !== null; ) {
          var h = Ei(u);
          if (h !== null && Pp(h), h = Fl(t, s, i, c), h === null && rc(t, s, c, Ea, i), h === u) break;
          u = h;
        }
        u !== null && c.stopPropagation();
      } else rc(t, s, c, null, i);
    }
  }
  var Ea = null;
  function Fl(t, s, i, c) {
    if (Ea = null, t = lt(c), t = Ks(t), t !== null) if (s = Yn(t), s === null) t = null;
    else if (i = s.tag, i === 13) {
      if (t = ii(s), t !== null) return t;
      t = null;
    } else if (i === 3) {
      if (s.stateNode.current.memoizedState.isDehydrated) return s.tag === 3 ? s.stateNode.containerInfo : null;
      t = null;
    } else s !== t && (t = null);
    return Ea = t, null;
  }
  function Ip(t) {
    switch (t) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (li()) {
          case yr:
            return 1;
          case $p:
            return 4;
          case ba:
          case G0:
            return 16;
          case Cp:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Cs = null, ql = null, Ma = null;
  function Dp() {
    if (Ma) return Ma;
    var t, s = ql, i = s.length, c, u = "value" in Cs ? Cs.value : Cs.textContent, h = u.length;
    for (t = 0; t < i && s[t] === u[t]; t++) ;
    var _ = i - t;
    for (c = 1; c <= _ && s[i - c] === u[h - c]; c++) ;
    return Ma = u.slice(t, 1 < c ? 1 - c : void 0);
  }
  function Pa(t) {
    var s = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && s === 13 && (t = 13)) : t = s, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function La() {
    return !0;
  }
  function Op() {
    return !1;
  }
  function vn(t) {
    function s(i, c, u, h, _) {
      this._reactName = i, this._targetInst = u, this.type = c, this.nativeEvent = h, this.target = _, this.currentTarget = null;
      for (var O in t) t.hasOwnProperty(O) && (i = t[O], this[O] = i ? i(h) : h[O]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? La : Op, this.isPropagationStopped = Op, this;
    }
    return te(s.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var i = this.nativeEvent;
      i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = La);
    }, stopPropagation: function() {
      var i = this.nativeEvent;
      i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = La);
    }, persist: function() {
    }, isPersistent: La }), s;
  }
  var kr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(t) {
    return t.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, zl = vn(kr), gi = te({}, kr, { view: 0, detail: 0 }), a1 = vn(gi), Hl, Ul, vi, Ta = te({}, gi, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Gl, button: 0, buttons: 0, relatedTarget: function(t) {
    return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
  }, movementX: function(t) {
    return "movementX" in t ? t.movementX : (t !== vi && (vi && t.type === "mousemove" ? (Hl = t.screenX - vi.screenX, Ul = t.screenY - vi.screenY) : Ul = Hl = 0, vi = t), Hl);
  }, movementY: function(t) {
    return "movementY" in t ? t.movementY : Ul;
  } }), Vp = vn(Ta), o1 = te({}, Ta, { dataTransfer: 0 }), l1 = vn(o1), c1 = te({}, gi, { relatedTarget: 0 }), Wl = vn(c1), d1 = te({}, kr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), u1 = vn(d1), p1 = te({}, kr, { clipboardData: function(t) {
    return "clipboardData" in t ? t.clipboardData : window.clipboardData;
  } }), f1 = vn(p1), m1 = te({}, kr, { data: 0 }), Bp = vn(m1), h1 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, g1 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, v1 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function y1(t) {
    var s = this.nativeEvent;
    return s.getModifierState ? s.getModifierState(t) : (t = v1[t]) ? !!s[t] : !1;
  }
  function Gl() {
    return y1;
  }
  var b1 = te({}, gi, { key: function(t) {
    if (t.key) {
      var s = h1[t.key] || t.key;
      if (s !== "Unidentified") return s;
    }
    return t.type === "keypress" ? (t = Pa(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? g1[t.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Gl, charCode: function(t) {
    return t.type === "keypress" ? Pa(t) : 0;
  }, keyCode: function(t) {
    return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
  }, which: function(t) {
    return t.type === "keypress" ? Pa(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
  } }), k1 = vn(b1), x1 = te({}, Ta, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Fp = vn(x1), w1 = te({}, gi, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Gl }), _1 = vn(w1), S1 = te({}, kr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), $1 = vn(S1), C1 = te({}, Ta, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), E1 = vn(C1), M1 = [9, 13, 27, 32], Kl = f && "CompositionEvent" in window, yi = null;
  f && "documentMode" in document && (yi = document.documentMode);
  var P1 = f && "TextEvent" in window && !yi, qp = f && (!Kl || yi && 8 < yi && 11 >= yi), zp = " ", Hp = !1;
  function Up(t, s) {
    switch (t) {
      case "keyup":
        return M1.indexOf(s.keyCode) !== -1;
      case "keydown":
        return s.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Wp(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var xr = !1;
  function L1(t, s) {
    switch (t) {
      case "compositionend":
        return Wp(s);
      case "keypress":
        return s.which !== 32 ? null : (Hp = !0, zp);
      case "textInput":
        return t = s.data, t === zp && Hp ? null : t;
      default:
        return null;
    }
  }
  function T1(t, s) {
    if (xr) return t === "compositionend" || !Kl && Up(t, s) ? (t = Dp(), Ma = ql = Cs = null, xr = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(s.ctrlKey || s.altKey || s.metaKey) || s.ctrlKey && s.altKey) {
          if (s.char && 1 < s.char.length) return s.char;
          if (s.which) return String.fromCharCode(s.which);
        }
        return null;
      case "compositionend":
        return qp && s.locale !== "ko" ? null : s.data;
      default:
        return null;
    }
  }
  var A1 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Gp(t) {
    var s = t && t.nodeName && t.nodeName.toLowerCase();
    return s === "input" ? !!A1[t.type] : s === "textarea";
  }
  function Kp(t, s, i, c) {
    St(c), s = Ia(s, "onChange"), 0 < s.length && (i = new zl("onChange", "change", null, i, c), t.push({ event: i, listeners: s }));
  }
  var bi = null, ki = null;
  function R1(t) {
    ff(t, 0);
  }
  function Aa(t) {
    var s = Cr(t);
    if (ie(s)) return t;
  }
  function j1(t, s) {
    if (t === "change") return s;
  }
  var Yp = !1;
  if (f) {
    var Yl;
    if (f) {
      var Ql = "oninput" in document;
      if (!Ql) {
        var Qp = document.createElement("div");
        Qp.setAttribute("oninput", "return;"), Ql = typeof Qp.oninput == "function";
      }
      Yl = Ql;
    } else Yl = !1;
    Yp = Yl && (!document.documentMode || 9 < document.documentMode);
  }
  function Xp() {
    bi && (bi.detachEvent("onpropertychange", Zp), ki = bi = null);
  }
  function Zp(t) {
    if (t.propertyName === "value" && Aa(ki)) {
      var s = [];
      Kp(s, ki, t, lt(t)), xs(R1, s);
    }
  }
  function N1(t, s, i) {
    t === "focusin" ? (Xp(), bi = s, ki = i, bi.attachEvent("onpropertychange", Zp)) : t === "focusout" && Xp();
  }
  function I1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown") return Aa(ki);
  }
  function D1(t, s) {
    if (t === "click") return Aa(s);
  }
  function O1(t, s) {
    if (t === "input" || t === "change") return Aa(s);
  }
  function V1(t, s) {
    return t === s && (t !== 0 || 1 / t === 1 / s) || t !== t && s !== s;
  }
  var In = typeof Object.is == "function" ? Object.is : V1;
  function xi(t, s) {
    if (In(t, s)) return !0;
    if (typeof t != "object" || t === null || typeof s != "object" || s === null) return !1;
    var i = Object.keys(t), c = Object.keys(s);
    if (i.length !== c.length) return !1;
    for (c = 0; c < i.length; c++) {
      var u = i[c];
      if (!m.call(s, u) || !In(t[u], s[u])) return !1;
    }
    return !0;
  }
  function Jp(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function ef(t, s) {
    var i = Jp(t);
    t = 0;
    for (var c; i; ) {
      if (i.nodeType === 3) {
        if (c = t + i.textContent.length, t <= s && c >= s) return { node: i, offset: s - t };
        t = c;
      }
      e: {
        for (; i; ) {
          if (i.nextSibling) {
            i = i.nextSibling;
            break e;
          }
          i = i.parentNode;
        }
        i = void 0;
      }
      i = Jp(i);
    }
  }
  function tf(t, s) {
    return t && s ? t === s ? !0 : t && t.nodeType === 3 ? !1 : s && s.nodeType === 3 ? tf(t, s.parentNode) : "contains" in t ? t.contains(s) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(s) & 16) : !1 : !1;
  }
  function nf() {
    for (var t = window, s = he(); s instanceof t.HTMLIFrameElement; ) {
      try {
        var i = typeof s.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) t = s.contentWindow;
      else break;
      s = he(t.document);
    }
    return s;
  }
  function Xl(t) {
    var s = t && t.nodeName && t.nodeName.toLowerCase();
    return s && (s === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || s === "textarea" || t.contentEditable === "true");
  }
  function B1(t) {
    var s = nf(), i = t.focusedElem, c = t.selectionRange;
    if (s !== i && i && i.ownerDocument && tf(i.ownerDocument.documentElement, i)) {
      if (c !== null && Xl(i)) {
        if (s = c.start, t = c.end, t === void 0 && (t = s), "selectionStart" in i) i.selectionStart = s, i.selectionEnd = Math.min(t, i.value.length);
        else if (t = (s = i.ownerDocument || document) && s.defaultView || window, t.getSelection) {
          t = t.getSelection();
          var u = i.textContent.length, h = Math.min(c.start, u);
          c = c.end === void 0 ? h : Math.min(c.end, u), !t.extend && h > c && (u = c, c = h, h = u), u = ef(i, h);
          var _ = ef(
            i,
            c
          );
          u && _ && (t.rangeCount !== 1 || t.anchorNode !== u.node || t.anchorOffset !== u.offset || t.focusNode !== _.node || t.focusOffset !== _.offset) && (s = s.createRange(), s.setStart(u.node, u.offset), t.removeAllRanges(), h > c ? (t.addRange(s), t.extend(_.node, _.offset)) : (s.setEnd(_.node, _.offset), t.addRange(s)));
        }
      }
      for (s = [], t = i; t = t.parentNode; ) t.nodeType === 1 && s.push({ element: t, left: t.scrollLeft, top: t.scrollTop });
      for (typeof i.focus == "function" && i.focus(), i = 0; i < s.length; i++) t = s[i], t.element.scrollLeft = t.left, t.element.scrollTop = t.top;
    }
  }
  var F1 = f && "documentMode" in document && 11 >= document.documentMode, wr = null, Zl = null, wi = null, Jl = !1;
  function sf(t, s, i) {
    var c = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    Jl || wr == null || wr !== he(c) || (c = wr, "selectionStart" in c && Xl(c) ? c = { start: c.selectionStart, end: c.selectionEnd } : (c = (c.ownerDocument && c.ownerDocument.defaultView || window).getSelection(), c = { anchorNode: c.anchorNode, anchorOffset: c.anchorOffset, focusNode: c.focusNode, focusOffset: c.focusOffset }), wi && xi(wi, c) || (wi = c, c = Ia(Zl, "onSelect"), 0 < c.length && (s = new zl("onSelect", "select", null, s, i), t.push({ event: s, listeners: c }), s.target = wr)));
  }
  function Ra(t, s) {
    var i = {};
    return i[t.toLowerCase()] = s.toLowerCase(), i["Webkit" + t] = "webkit" + s, i["Moz" + t] = "moz" + s, i;
  }
  var _r = { animationend: Ra("Animation", "AnimationEnd"), animationiteration: Ra("Animation", "AnimationIteration"), animationstart: Ra("Animation", "AnimationStart"), transitionend: Ra("Transition", "TransitionEnd") }, ec = {}, rf = {};
  f && (rf = document.createElement("div").style, "AnimationEvent" in window || (delete _r.animationend.animation, delete _r.animationiteration.animation, delete _r.animationstart.animation), "TransitionEvent" in window || delete _r.transitionend.transition);
  function ja(t) {
    if (ec[t]) return ec[t];
    if (!_r[t]) return t;
    var s = _r[t], i;
    for (i in s) if (s.hasOwnProperty(i) && i in rf) return ec[t] = s[i];
    return t;
  }
  var af = ja("animationend"), of = ja("animationiteration"), lf = ja("animationstart"), cf = ja("transitionend"), df = /* @__PURE__ */ new Map(), uf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Es(t, s) {
    df.set(t, s), o(s, [t]);
  }
  for (var tc = 0; tc < uf.length; tc++) {
    var nc = uf[tc], q1 = nc.toLowerCase(), z1 = nc[0].toUpperCase() + nc.slice(1);
    Es(q1, "on" + z1);
  }
  Es(af, "onAnimationEnd"), Es(of, "onAnimationIteration"), Es(lf, "onAnimationStart"), Es("dblclick", "onDoubleClick"), Es("focusin", "onFocus"), Es("focusout", "onBlur"), Es(cf, "onTransitionEnd"), d("onMouseEnter", ["mouseout", "mouseover"]), d("onMouseLeave", ["mouseout", "mouseover"]), d("onPointerEnter", ["pointerout", "pointerover"]), d("onPointerLeave", ["pointerout", "pointerover"]), o("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), o("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), o("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), o("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), o("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), o("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var _i = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), H1 = new Set("cancel close invalid load scroll toggle".split(" ").concat(_i));
  function pf(t, s, i) {
    var c = t.type || "unknown-event";
    t.currentTarget = i, is(c, s, void 0, t), t.currentTarget = null;
  }
  function ff(t, s) {
    s = (s & 4) !== 0;
    for (var i = 0; i < t.length; i++) {
      var c = t[i], u = c.event;
      c = c.listeners;
      e: {
        var h = void 0;
        if (s) for (var _ = c.length - 1; 0 <= _; _--) {
          var O = c[_], q = O.instance, J = O.currentTarget;
          if (O = O.listener, q !== h && u.isPropagationStopped()) break e;
          pf(u, O, J), h = q;
        }
        else for (_ = 0; _ < c.length; _++) {
          if (O = c[_], q = O.instance, J = O.currentTarget, O = O.listener, q !== h && u.isPropagationStopped()) break e;
          pf(u, O, J), h = q;
        }
      }
    }
    if (ct) throw t = Sn, ct = !1, Sn = null, t;
  }
  function ht(t, s) {
    var i = s[dc];
    i === void 0 && (i = s[dc] = /* @__PURE__ */ new Set());
    var c = t + "__bubble";
    i.has(c) || (mf(s, t, 2, !1), i.add(c));
  }
  function sc(t, s, i) {
    var c = 0;
    s && (c |= 4), mf(i, t, c, s);
  }
  var Na = "_reactListening" + Math.random().toString(36).slice(2);
  function Si(t) {
    if (!t[Na]) {
      t[Na] = !0, a.forEach(function(i) {
        i !== "selectionchange" && (H1.has(i) || sc(i, !1, t), sc(i, !0, t));
      });
      var s = t.nodeType === 9 ? t : t.ownerDocument;
      s === null || s[Na] || (s[Na] = !0, sc("selectionchange", !1, s));
    }
  }
  function mf(t, s, i, c) {
    switch (Ip(s)) {
      case 1:
        var u = r1;
        break;
      case 4:
        u = i1;
        break;
      default:
        u = Bl;
    }
    i = u.bind(null, s, i, t), u = void 0, !at || s !== "touchstart" && s !== "touchmove" && s !== "wheel" || (u = !0), c ? u !== void 0 ? t.addEventListener(s, i, { capture: !0, passive: u }) : t.addEventListener(s, i, !0) : u !== void 0 ? t.addEventListener(s, i, { passive: u }) : t.addEventListener(s, i, !1);
  }
  function rc(t, s, i, c, u) {
    var h = c;
    if ((s & 1) === 0 && (s & 2) === 0 && c !== null) e: for (; ; ) {
      if (c === null) return;
      var _ = c.tag;
      if (_ === 3 || _ === 4) {
        var O = c.stateNode.containerInfo;
        if (O === u || O.nodeType === 8 && O.parentNode === u) break;
        if (_ === 4) for (_ = c.return; _ !== null; ) {
          var q = _.tag;
          if ((q === 3 || q === 4) && (q = _.stateNode.containerInfo, q === u || q.nodeType === 8 && q.parentNode === u)) return;
          _ = _.return;
        }
        for (; O !== null; ) {
          if (_ = Ks(O), _ === null) return;
          if (q = _.tag, q === 5 || q === 6) {
            c = h = _;
            continue e;
          }
          O = O.parentNode;
        }
      }
      c = c.return;
    }
    xs(function() {
      var J = h, pe = lt(i), me = [];
      e: {
        var ue = df.get(t);
        if (ue !== void 0) {
          var _e = zl, Ee = t;
          switch (t) {
            case "keypress":
              if (Pa(i) === 0) break e;
            case "keydown":
            case "keyup":
              _e = k1;
              break;
            case "focusin":
              Ee = "focus", _e = Wl;
              break;
            case "focusout":
              Ee = "blur", _e = Wl;
              break;
            case "beforeblur":
            case "afterblur":
              _e = Wl;
              break;
            case "click":
              if (i.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              _e = Vp;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _e = l1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _e = _1;
              break;
            case af:
            case of:
            case lf:
              _e = u1;
              break;
            case cf:
              _e = $1;
              break;
            case "scroll":
              _e = a1;
              break;
            case "wheel":
              _e = E1;
              break;
            case "copy":
            case "cut":
            case "paste":
              _e = f1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              _e = Fp;
          }
          var Le = (s & 4) !== 0, Ct = !Le && t === "scroll", K = Le ? ue !== null ? ue + "Capture" : null : ue;
          Le = [];
          for (var H = J, Y; H !== null; ) {
            Y = H;
            var ge = Y.stateNode;
            if (Y.tag === 5 && ge !== null && (Y = ge, K !== null && (ge = _n(H, K), ge != null && Le.push($i(H, ge, Y)))), Ct) break;
            H = H.return;
          }
          0 < Le.length && (ue = new _e(ue, Ee, null, i, pe), me.push({ event: ue, listeners: Le }));
        }
      }
      if ((s & 7) === 0) {
        e: {
          if (ue = t === "mouseover" || t === "pointerover", _e = t === "mouseout" || t === "pointerout", ue && i !== Ue && (Ee = i.relatedTarget || i.fromElement) && (Ks(Ee) || Ee[as])) break e;
          if ((_e || ue) && (ue = pe.window === pe ? pe : (ue = pe.ownerDocument) ? ue.defaultView || ue.parentWindow : window, _e ? (Ee = i.relatedTarget || i.toElement, _e = J, Ee = Ee ? Ks(Ee) : null, Ee !== null && (Ct = Yn(Ee), Ee !== Ct || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (_e = null, Ee = J), _e !== Ee)) {
            if (Le = Vp, ge = "onMouseLeave", K = "onMouseEnter", H = "mouse", (t === "pointerout" || t === "pointerover") && (Le = Fp, ge = "onPointerLeave", K = "onPointerEnter", H = "pointer"), Ct = _e == null ? ue : Cr(_e), Y = Ee == null ? ue : Cr(Ee), ue = new Le(ge, H + "leave", _e, i, pe), ue.target = Ct, ue.relatedTarget = Y, ge = null, Ks(pe) === J && (Le = new Le(K, H + "enter", Ee, i, pe), Le.target = Y, Le.relatedTarget = Ct, ge = Le), Ct = ge, _e && Ee) t: {
              for (Le = _e, K = Ee, H = 0, Y = Le; Y; Y = Sr(Y)) H++;
              for (Y = 0, ge = K; ge; ge = Sr(ge)) Y++;
              for (; 0 < H - Y; ) Le = Sr(Le), H--;
              for (; 0 < Y - H; ) K = Sr(K), Y--;
              for (; H--; ) {
                if (Le === K || K !== null && Le === K.alternate) break t;
                Le = Sr(Le), K = Sr(K);
              }
              Le = null;
            }
            else Le = null;
            _e !== null && hf(me, ue, _e, Le, !1), Ee !== null && Ct !== null && hf(me, Ct, Ee, Le, !0);
          }
        }
        e: {
          if (ue = J ? Cr(J) : window, _e = ue.nodeName && ue.nodeName.toLowerCase(), _e === "select" || _e === "input" && ue.type === "file") var Te = j1;
          else if (Gp(ue)) if (Yp) Te = O1;
          else {
            Te = I1;
            var Oe = N1;
          }
          else (_e = ue.nodeName) && _e.toLowerCase() === "input" && (ue.type === "checkbox" || ue.type === "radio") && (Te = D1);
          if (Te && (Te = Te(t, J))) {
            Kp(me, Te, i, pe);
            break e;
          }
          Oe && Oe(t, ue, J), t === "focusout" && (Oe = ue._wrapperState) && Oe.controlled && ue.type === "number" && De(ue, "number", ue.value);
        }
        switch (Oe = J ? Cr(J) : window, t) {
          case "focusin":
            (Gp(Oe) || Oe.contentEditable === "true") && (wr = Oe, Zl = J, wi = null);
            break;
          case "focusout":
            wi = Zl = wr = null;
            break;
          case "mousedown":
            Jl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Jl = !1, sf(me, i, pe);
            break;
          case "selectionchange":
            if (F1) break;
          case "keydown":
          case "keyup":
            sf(me, i, pe);
        }
        var Ve;
        if (Kl) e: {
          switch (t) {
            case "compositionstart":
              var ze = "onCompositionStart";
              break e;
            case "compositionend":
              ze = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ze = "onCompositionUpdate";
              break e;
          }
          ze = void 0;
        }
        else xr ? Up(t, i) && (ze = "onCompositionEnd") : t === "keydown" && i.keyCode === 229 && (ze = "onCompositionStart");
        ze && (qp && i.locale !== "ko" && (xr || ze !== "onCompositionStart" ? ze === "onCompositionEnd" && xr && (Ve = Dp()) : (Cs = pe, ql = "value" in Cs ? Cs.value : Cs.textContent, xr = !0)), Oe = Ia(J, ze), 0 < Oe.length && (ze = new Bp(ze, t, null, i, pe), me.push({ event: ze, listeners: Oe }), Ve ? ze.data = Ve : (Ve = Wp(i), Ve !== null && (ze.data = Ve)))), (Ve = P1 ? L1(t, i) : T1(t, i)) && (J = Ia(J, "onBeforeInput"), 0 < J.length && (pe = new Bp("onBeforeInput", "beforeinput", null, i, pe), me.push({ event: pe, listeners: J }), pe.data = Ve));
      }
      ff(me, s);
    });
  }
  function $i(t, s, i) {
    return { instance: t, listener: s, currentTarget: i };
  }
  function Ia(t, s) {
    for (var i = s + "Capture", c = []; t !== null; ) {
      var u = t, h = u.stateNode;
      u.tag === 5 && h !== null && (u = h, h = _n(t, i), h != null && c.unshift($i(t, h, u)), h = _n(t, s), h != null && c.push($i(t, h, u))), t = t.return;
    }
    return c;
  }
  function Sr(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5);
    return t || null;
  }
  function hf(t, s, i, c, u) {
    for (var h = s._reactName, _ = []; i !== null && i !== c; ) {
      var O = i, q = O.alternate, J = O.stateNode;
      if (q !== null && q === c) break;
      O.tag === 5 && J !== null && (O = J, u ? (q = _n(i, h), q != null && _.unshift($i(i, q, O))) : u || (q = _n(i, h), q != null && _.push($i(i, q, O)))), i = i.return;
    }
    _.length !== 0 && t.push({ event: s, listeners: _ });
  }
  var U1 = /\r\n?/g, W1 = /\u0000|\uFFFD/g;
  function gf(t) {
    return (typeof t == "string" ? t : "" + t).replace(U1, `
`).replace(W1, "");
  }
  function Da(t, s, i) {
    if (s = gf(s), gf(t) !== s && i) throw Error(r(425));
  }
  function Oa() {
  }
  var ic = null, ac = null;
  function oc(t, s) {
    return t === "textarea" || t === "noscript" || typeof s.children == "string" || typeof s.children == "number" || typeof s.dangerouslySetInnerHTML == "object" && s.dangerouslySetInnerHTML !== null && s.dangerouslySetInnerHTML.__html != null;
  }
  var lc = typeof setTimeout == "function" ? setTimeout : void 0, G1 = typeof clearTimeout == "function" ? clearTimeout : void 0, vf = typeof Promise == "function" ? Promise : void 0, K1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof vf < "u" ? function(t) {
    return vf.resolve(null).then(t).catch(Y1);
  } : lc;
  function Y1(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function cc(t, s) {
    var i = s, c = 0;
    do {
      var u = i.nextSibling;
      if (t.removeChild(i), u && u.nodeType === 8) if (i = u.data, i === "/$") {
        if (c === 0) {
          t.removeChild(u), hi(s);
          return;
        }
        c--;
      } else i !== "$" && i !== "$?" && i !== "$!" || c++;
      i = u;
    } while (i);
    hi(s);
  }
  function Ms(t) {
    for (; t != null; t = t.nextSibling) {
      var s = t.nodeType;
      if (s === 1 || s === 3) break;
      if (s === 8) {
        if (s = t.data, s === "$" || s === "$!" || s === "$?") break;
        if (s === "/$") return null;
      }
    }
    return t;
  }
  function yf(t) {
    t = t.previousSibling;
    for (var s = 0; t; ) {
      if (t.nodeType === 8) {
        var i = t.data;
        if (i === "$" || i === "$!" || i === "$?") {
          if (s === 0) return t;
          s--;
        } else i === "/$" && s++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  var $r = Math.random().toString(36).slice(2), Xn = "__reactFiber$" + $r, Ci = "__reactProps$" + $r, as = "__reactContainer$" + $r, dc = "__reactEvents$" + $r, Q1 = "__reactListeners$" + $r, X1 = "__reactHandles$" + $r;
  function Ks(t) {
    var s = t[Xn];
    if (s) return s;
    for (var i = t.parentNode; i; ) {
      if (s = i[as] || i[Xn]) {
        if (i = s.alternate, s.child !== null || i !== null && i.child !== null) for (t = yf(t); t !== null; ) {
          if (i = t[Xn]) return i;
          t = yf(t);
        }
        return s;
      }
      t = i, i = t.parentNode;
    }
    return null;
  }
  function Ei(t) {
    return t = t[Xn] || t[as], !t || t.tag !== 5 && t.tag !== 6 && t.tag !== 13 && t.tag !== 3 ? null : t;
  }
  function Cr(t) {
    if (t.tag === 5 || t.tag === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Va(t) {
    return t[Ci] || null;
  }
  var uc = [], Er = -1;
  function Ps(t) {
    return { current: t };
  }
  function gt(t) {
    0 > Er || (t.current = uc[Er], uc[Er] = null, Er--);
  }
  function pt(t, s) {
    Er++, uc[Er] = t.current, t.current = s;
  }
  var Ls = {}, Gt = Ps(Ls), ln = Ps(!1), Ys = Ls;
  function Mr(t, s) {
    var i = t.type.contextTypes;
    if (!i) return Ls;
    var c = t.stateNode;
    if (c && c.__reactInternalMemoizedUnmaskedChildContext === s) return c.__reactInternalMemoizedMaskedChildContext;
    var u = {}, h;
    for (h in i) u[h] = s[h];
    return c && (t = t.stateNode, t.__reactInternalMemoizedUnmaskedChildContext = s, t.__reactInternalMemoizedMaskedChildContext = u), u;
  }
  function cn(t) {
    return t = t.childContextTypes, t != null;
  }
  function Ba() {
    gt(ln), gt(Gt);
  }
  function bf(t, s, i) {
    if (Gt.current !== Ls) throw Error(r(168));
    pt(Gt, s), pt(ln, i);
  }
  function kf(t, s, i) {
    var c = t.stateNode;
    if (s = s.childContextTypes, typeof c.getChildContext != "function") return i;
    c = c.getChildContext();
    for (var u in c) if (!(u in s)) throw Error(r(108, B(t) || "Unknown", u));
    return te({}, i, c);
  }
  function Fa(t) {
    return t = (t = t.stateNode) && t.__reactInternalMemoizedMergedChildContext || Ls, Ys = Gt.current, pt(Gt, t), pt(ln, ln.current), !0;
  }
  function xf(t, s, i) {
    var c = t.stateNode;
    if (!c) throw Error(r(169));
    i ? (t = kf(t, s, Ys), c.__reactInternalMemoizedMergedChildContext = t, gt(ln), gt(Gt), pt(Gt, t)) : gt(ln), pt(ln, i);
  }
  var os = null, qa = !1, pc = !1;
  function wf(t) {
    os === null ? os = [t] : os.push(t);
  }
  function Z1(t) {
    qa = !0, wf(t);
  }
  function Ts() {
    if (!pc && os !== null) {
      pc = !0;
      var t = 0, s = it;
      try {
        var i = os;
        for (it = 1; t < i.length; t++) {
          var c = i[t];
          do
            c = c(!0);
          while (c !== null);
        }
        os = null, qa = !1;
      } catch (u) {
        throw os !== null && (os = os.slice(t + 1)), vr(yr, Ts), u;
      } finally {
        it = s, pc = !1;
      }
    }
    return null;
  }
  var Pr = [], Lr = 0, za = null, Ha = 0, $n = [], Cn = 0, Qs = null, ls = 1, cs = "";
  function Xs(t, s) {
    Pr[Lr++] = Ha, Pr[Lr++] = za, za = t, Ha = s;
  }
  function _f(t, s, i) {
    $n[Cn++] = ls, $n[Cn++] = cs, $n[Cn++] = Qs, Qs = t;
    var c = ls;
    t = cs;
    var u = 32 - Nn(c) - 1;
    c &= ~(1 << u), i += 1;
    var h = 32 - Nn(s) + u;
    if (30 < h) {
      var _ = u - u % 5;
      h = (c & (1 << _) - 1).toString(32), c >>= _, u -= _, ls = 1 << 32 - Nn(s) + u | i << u | c, cs = h + t;
    } else ls = 1 << h | i << u | c, cs = t;
  }
  function fc(t) {
    t.return !== null && (Xs(t, 1), _f(t, 1, 0));
  }
  function mc(t) {
    for (; t === za; ) za = Pr[--Lr], Pr[Lr] = null, Ha = Pr[--Lr], Pr[Lr] = null;
    for (; t === Qs; ) Qs = $n[--Cn], $n[Cn] = null, cs = $n[--Cn], $n[Cn] = null, ls = $n[--Cn], $n[Cn] = null;
  }
  var yn = null, bn = null, yt = !1, Dn = null;
  function Sf(t, s) {
    var i = Ln(5, null, null, 0);
    i.elementType = "DELETED", i.stateNode = s, i.return = t, s = t.deletions, s === null ? (t.deletions = [i], t.flags |= 16) : s.push(i);
  }
  function $f(t, s) {
    switch (t.tag) {
      case 5:
        var i = t.type;
        return s = s.nodeType !== 1 || i.toLowerCase() !== s.nodeName.toLowerCase() ? null : s, s !== null ? (t.stateNode = s, yn = t, bn = Ms(s.firstChild), !0) : !1;
      case 6:
        return s = t.pendingProps === "" || s.nodeType !== 3 ? null : s, s !== null ? (t.stateNode = s, yn = t, bn = null, !0) : !1;
      case 13:
        return s = s.nodeType !== 8 ? null : s, s !== null ? (i = Qs !== null ? { id: ls, overflow: cs } : null, t.memoizedState = { dehydrated: s, treeContext: i, retryLane: 1073741824 }, i = Ln(18, null, null, 0), i.stateNode = s, i.return = t, t.child = i, yn = t, bn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function hc(t) {
    return (t.mode & 1) !== 0 && (t.flags & 128) === 0;
  }
  function gc(t) {
    if (yt) {
      var s = bn;
      if (s) {
        var i = s;
        if (!$f(t, s)) {
          if (hc(t)) throw Error(r(418));
          s = Ms(i.nextSibling);
          var c = yn;
          s && $f(t, s) ? Sf(c, i) : (t.flags = t.flags & -4097 | 2, yt = !1, yn = t);
        }
      } else {
        if (hc(t)) throw Error(r(418));
        t.flags = t.flags & -4097 | 2, yt = !1, yn = t;
      }
    }
  }
  function Cf(t) {
    for (t = t.return; t !== null && t.tag !== 5 && t.tag !== 3 && t.tag !== 13; ) t = t.return;
    yn = t;
  }
  function Ua(t) {
    if (t !== yn) return !1;
    if (!yt) return Cf(t), yt = !0, !1;
    var s;
    if ((s = t.tag !== 3) && !(s = t.tag !== 5) && (s = t.type, s = s !== "head" && s !== "body" && !oc(t.type, t.memoizedProps)), s && (s = bn)) {
      if (hc(t)) throw Ef(), Error(r(418));
      for (; s; ) Sf(t, s), s = Ms(s.nextSibling);
    }
    if (Cf(t), t.tag === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      e: {
        for (t = t.nextSibling, s = 0; t; ) {
          if (t.nodeType === 8) {
            var i = t.data;
            if (i === "/$") {
              if (s === 0) {
                bn = Ms(t.nextSibling);
                break e;
              }
              s--;
            } else i !== "$" && i !== "$!" && i !== "$?" || s++;
          }
          t = t.nextSibling;
        }
        bn = null;
      }
    } else bn = yn ? Ms(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Ef() {
    for (var t = bn; t; ) t = Ms(t.nextSibling);
  }
  function Tr() {
    bn = yn = null, yt = !1;
  }
  function vc(t) {
    Dn === null ? Dn = [t] : Dn.push(t);
  }
  var J1 = T.ReactCurrentBatchConfig;
  function Mi(t, s, i) {
    if (t = i.ref, t !== null && typeof t != "function" && typeof t != "object") {
      if (i._owner) {
        if (i = i._owner, i) {
          if (i.tag !== 1) throw Error(r(309));
          var c = i.stateNode;
        }
        if (!c) throw Error(r(147, t));
        var u = c, h = "" + t;
        return s !== null && s.ref !== null && typeof s.ref == "function" && s.ref._stringRef === h ? s.ref : (s = function(_) {
          var O = u.refs;
          _ === null ? delete O[h] : O[h] = _;
        }, s._stringRef = h, s);
      }
      if (typeof t != "string") throw Error(r(284));
      if (!i._owner) throw Error(r(290, t));
    }
    return t;
  }
  function Wa(t, s) {
    throw t = Object.prototype.toString.call(s), Error(r(31, t === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : t));
  }
  function Mf(t) {
    var s = t._init;
    return s(t._payload);
  }
  function Pf(t) {
    function s(K, H) {
      if (t) {
        var Y = K.deletions;
        Y === null ? (K.deletions = [H], K.flags |= 16) : Y.push(H);
      }
    }
    function i(K, H) {
      if (!t) return null;
      for (; H !== null; ) s(K, H), H = H.sibling;
      return null;
    }
    function c(K, H) {
      for (K = /* @__PURE__ */ new Map(); H !== null; ) H.key !== null ? K.set(H.key, H) : K.set(H.index, H), H = H.sibling;
      return K;
    }
    function u(K, H) {
      return K = Vs(K, H), K.index = 0, K.sibling = null, K;
    }
    function h(K, H, Y) {
      return K.index = Y, t ? (Y = K.alternate, Y !== null ? (Y = Y.index, Y < H ? (K.flags |= 2, H) : Y) : (K.flags |= 2, H)) : (K.flags |= 1048576, H);
    }
    function _(K) {
      return t && K.alternate === null && (K.flags |= 2), K;
    }
    function O(K, H, Y, ge) {
      return H === null || H.tag !== 6 ? (H = ld(Y, K.mode, ge), H.return = K, H) : (H = u(H, Y), H.return = K, H);
    }
    function q(K, H, Y, ge) {
      var Te = Y.type;
      return Te === $ ? pe(K, H, Y.props.children, ge, Y.key) : H !== null && (H.elementType === Te || typeof Te == "object" && Te !== null && Te.$$typeof === Z && Mf(Te) === H.type) ? (ge = u(H, Y.props), ge.ref = Mi(K, H, Y), ge.return = K, ge) : (ge = vo(Y.type, Y.key, Y.props, null, K.mode, ge), ge.ref = Mi(K, H, Y), ge.return = K, ge);
    }
    function J(K, H, Y, ge) {
      return H === null || H.tag !== 4 || H.stateNode.containerInfo !== Y.containerInfo || H.stateNode.implementation !== Y.implementation ? (H = cd(Y, K.mode, ge), H.return = K, H) : (H = u(H, Y.children || []), H.return = K, H);
    }
    function pe(K, H, Y, ge, Te) {
      return H === null || H.tag !== 7 ? (H = ir(Y, K.mode, ge, Te), H.return = K, H) : (H = u(H, Y), H.return = K, H);
    }
    function me(K, H, Y) {
      if (typeof H == "string" && H !== "" || typeof H == "number") return H = ld("" + H, K.mode, Y), H.return = K, H;
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case E:
            return Y = vo(H.type, H.key, H.props, null, K.mode, Y), Y.ref = Mi(K, null, H), Y.return = K, Y;
          case R:
            return H = cd(H, K.mode, Y), H.return = K, H;
          case Z:
            var ge = H._init;
            return me(K, ge(H._payload), Y);
        }
        if (Ae(H) || se(H)) return H = ir(H, K.mode, Y, null), H.return = K, H;
        Wa(K, H);
      }
      return null;
    }
    function ue(K, H, Y, ge) {
      var Te = H !== null ? H.key : null;
      if (typeof Y == "string" && Y !== "" || typeof Y == "number") return Te !== null ? null : O(K, H, "" + Y, ge);
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case E:
            return Y.key === Te ? q(K, H, Y, ge) : null;
          case R:
            return Y.key === Te ? J(K, H, Y, ge) : null;
          case Z:
            return Te = Y._init, ue(
              K,
              H,
              Te(Y._payload),
              ge
            );
        }
        if (Ae(Y) || se(Y)) return Te !== null ? null : pe(K, H, Y, ge, null);
        Wa(K, Y);
      }
      return null;
    }
    function _e(K, H, Y, ge, Te) {
      if (typeof ge == "string" && ge !== "" || typeof ge == "number") return K = K.get(Y) || null, O(H, K, "" + ge, Te);
      if (typeof ge == "object" && ge !== null) {
        switch (ge.$$typeof) {
          case E:
            return K = K.get(ge.key === null ? Y : ge.key) || null, q(H, K, ge, Te);
          case R:
            return K = K.get(ge.key === null ? Y : ge.key) || null, J(H, K, ge, Te);
          case Z:
            var Oe = ge._init;
            return _e(K, H, Y, Oe(ge._payload), Te);
        }
        if (Ae(ge) || se(ge)) return K = K.get(Y) || null, pe(H, K, ge, Te, null);
        Wa(H, ge);
      }
      return null;
    }
    function Ee(K, H, Y, ge) {
      for (var Te = null, Oe = null, Ve = H, ze = H = 0, Ot = null; Ve !== null && ze < Y.length; ze++) {
        Ve.index > ze ? (Ot = Ve, Ve = null) : Ot = Ve.sibling;
        var tt = ue(K, Ve, Y[ze], ge);
        if (tt === null) {
          Ve === null && (Ve = Ot);
          break;
        }
        t && Ve && tt.alternate === null && s(K, Ve), H = h(tt, H, ze), Oe === null ? Te = tt : Oe.sibling = tt, Oe = tt, Ve = Ot;
      }
      if (ze === Y.length) return i(K, Ve), yt && Xs(K, ze), Te;
      if (Ve === null) {
        for (; ze < Y.length; ze++) Ve = me(K, Y[ze], ge), Ve !== null && (H = h(Ve, H, ze), Oe === null ? Te = Ve : Oe.sibling = Ve, Oe = Ve);
        return yt && Xs(K, ze), Te;
      }
      for (Ve = c(K, Ve); ze < Y.length; ze++) Ot = _e(Ve, K, ze, Y[ze], ge), Ot !== null && (t && Ot.alternate !== null && Ve.delete(Ot.key === null ? ze : Ot.key), H = h(Ot, H, ze), Oe === null ? Te = Ot : Oe.sibling = Ot, Oe = Ot);
      return t && Ve.forEach(function(Bs) {
        return s(K, Bs);
      }), yt && Xs(K, ze), Te;
    }
    function Le(K, H, Y, ge) {
      var Te = se(Y);
      if (typeof Te != "function") throw Error(r(150));
      if (Y = Te.call(Y), Y == null) throw Error(r(151));
      for (var Oe = Te = null, Ve = H, ze = H = 0, Ot = null, tt = Y.next(); Ve !== null && !tt.done; ze++, tt = Y.next()) {
        Ve.index > ze ? (Ot = Ve, Ve = null) : Ot = Ve.sibling;
        var Bs = ue(K, Ve, tt.value, ge);
        if (Bs === null) {
          Ve === null && (Ve = Ot);
          break;
        }
        t && Ve && Bs.alternate === null && s(K, Ve), H = h(Bs, H, ze), Oe === null ? Te = Bs : Oe.sibling = Bs, Oe = Bs, Ve = Ot;
      }
      if (tt.done) return i(
        K,
        Ve
      ), yt && Xs(K, ze), Te;
      if (Ve === null) {
        for (; !tt.done; ze++, tt = Y.next()) tt = me(K, tt.value, ge), tt !== null && (H = h(tt, H, ze), Oe === null ? Te = tt : Oe.sibling = tt, Oe = tt);
        return yt && Xs(K, ze), Te;
      }
      for (Ve = c(K, Ve); !tt.done; ze++, tt = Y.next()) tt = _e(Ve, K, ze, tt.value, ge), tt !== null && (t && tt.alternate !== null && Ve.delete(tt.key === null ? ze : tt.key), H = h(tt, H, ze), Oe === null ? Te = tt : Oe.sibling = tt, Oe = tt);
      return t && Ve.forEach(function(Ab) {
        return s(K, Ab);
      }), yt && Xs(K, ze), Te;
    }
    function Ct(K, H, Y, ge) {
      if (typeof Y == "object" && Y !== null && Y.type === $ && Y.key === null && (Y = Y.props.children), typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case E:
            e: {
              for (var Te = Y.key, Oe = H; Oe !== null; ) {
                if (Oe.key === Te) {
                  if (Te = Y.type, Te === $) {
                    if (Oe.tag === 7) {
                      i(K, Oe.sibling), H = u(Oe, Y.props.children), H.return = K, K = H;
                      break e;
                    }
                  } else if (Oe.elementType === Te || typeof Te == "object" && Te !== null && Te.$$typeof === Z && Mf(Te) === Oe.type) {
                    i(K, Oe.sibling), H = u(Oe, Y.props), H.ref = Mi(K, Oe, Y), H.return = K, K = H;
                    break e;
                  }
                  i(K, Oe);
                  break;
                } else s(K, Oe);
                Oe = Oe.sibling;
              }
              Y.type === $ ? (H = ir(Y.props.children, K.mode, ge, Y.key), H.return = K, K = H) : (ge = vo(Y.type, Y.key, Y.props, null, K.mode, ge), ge.ref = Mi(K, H, Y), ge.return = K, K = ge);
            }
            return _(K);
          case R:
            e: {
              for (Oe = Y.key; H !== null; ) {
                if (H.key === Oe) if (H.tag === 4 && H.stateNode.containerInfo === Y.containerInfo && H.stateNode.implementation === Y.implementation) {
                  i(K, H.sibling), H = u(H, Y.children || []), H.return = K, K = H;
                  break e;
                } else {
                  i(K, H);
                  break;
                }
                else s(K, H);
                H = H.sibling;
              }
              H = cd(Y, K.mode, ge), H.return = K, K = H;
            }
            return _(K);
          case Z:
            return Oe = Y._init, Ct(K, H, Oe(Y._payload), ge);
        }
        if (Ae(Y)) return Ee(K, H, Y, ge);
        if (se(Y)) return Le(K, H, Y, ge);
        Wa(K, Y);
      }
      return typeof Y == "string" && Y !== "" || typeof Y == "number" ? (Y = "" + Y, H !== null && H.tag === 6 ? (i(K, H.sibling), H = u(H, Y), H.return = K, K = H) : (i(K, H), H = ld(Y, K.mode, ge), H.return = K, K = H), _(K)) : i(K, H);
    }
    return Ct;
  }
  var Ar = Pf(!0), Lf = Pf(!1), Ga = Ps(null), Ka = null, Rr = null, yc = null;
  function bc() {
    yc = Rr = Ka = null;
  }
  function kc(t) {
    var s = Ga.current;
    gt(Ga), t._currentValue = s;
  }
  function xc(t, s, i) {
    for (; t !== null; ) {
      var c = t.alternate;
      if ((t.childLanes & s) !== s ? (t.childLanes |= s, c !== null && (c.childLanes |= s)) : c !== null && (c.childLanes & s) !== s && (c.childLanes |= s), t === i) break;
      t = t.return;
    }
  }
  function jr(t, s) {
    Ka = t, yc = Rr = null, t = t.dependencies, t !== null && t.firstContext !== null && ((t.lanes & s) !== 0 && (dn = !0), t.firstContext = null);
  }
  function En(t) {
    var s = t._currentValue;
    if (yc !== t) if (t = { context: t, memoizedValue: s, next: null }, Rr === null) {
      if (Ka === null) throw Error(r(308));
      Rr = t, Ka.dependencies = { lanes: 0, firstContext: t };
    } else Rr = Rr.next = t;
    return s;
  }
  var Zs = null;
  function wc(t) {
    Zs === null ? Zs = [t] : Zs.push(t);
  }
  function Tf(t, s, i, c) {
    var u = s.interleaved;
    return u === null ? (i.next = i, wc(s)) : (i.next = u.next, u.next = i), s.interleaved = i, ds(t, c);
  }
  function ds(t, s) {
    t.lanes |= s;
    var i = t.alternate;
    for (i !== null && (i.lanes |= s), i = t, t = t.return; t !== null; ) t.childLanes |= s, i = t.alternate, i !== null && (i.childLanes |= s), i = t, t = t.return;
    return i.tag === 3 ? i.stateNode : null;
  }
  var As = !1;
  function _c(t) {
    t.updateQueue = { baseState: t.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Af(t, s) {
    t = t.updateQueue, s.updateQueue === t && (s.updateQueue = { baseState: t.baseState, firstBaseUpdate: t.firstBaseUpdate, lastBaseUpdate: t.lastBaseUpdate, shared: t.shared, effects: t.effects });
  }
  function us(t, s) {
    return { eventTime: t, lane: s, tag: 0, payload: null, callback: null, next: null };
  }
  function Rs(t, s, i) {
    var c = t.updateQueue;
    if (c === null) return null;
    if (c = c.shared, (Je & 2) !== 0) {
      var u = c.pending;
      return u === null ? s.next = s : (s.next = u.next, u.next = s), c.pending = s, ds(t, i);
    }
    return u = c.interleaved, u === null ? (s.next = s, wc(c)) : (s.next = u.next, u.next = s), c.interleaved = s, ds(t, i);
  }
  function Ya(t, s, i) {
    if (s = s.updateQueue, s !== null && (s = s.shared, (i & 4194240) !== 0)) {
      var c = s.lanes;
      c &= t.pendingLanes, i |= c, s.lanes = i, Dl(t, i);
    }
  }
  function Rf(t, s) {
    var i = t.updateQueue, c = t.alternate;
    if (c !== null && (c = c.updateQueue, i === c)) {
      var u = null, h = null;
      if (i = i.firstBaseUpdate, i !== null) {
        do {
          var _ = { eventTime: i.eventTime, lane: i.lane, tag: i.tag, payload: i.payload, callback: i.callback, next: null };
          h === null ? u = h = _ : h = h.next = _, i = i.next;
        } while (i !== null);
        h === null ? u = h = s : h = h.next = s;
      } else u = h = s;
      i = { baseState: c.baseState, firstBaseUpdate: u, lastBaseUpdate: h, shared: c.shared, effects: c.effects }, t.updateQueue = i;
      return;
    }
    t = i.lastBaseUpdate, t === null ? i.firstBaseUpdate = s : t.next = s, i.lastBaseUpdate = s;
  }
  function Qa(t, s, i, c) {
    var u = t.updateQueue;
    As = !1;
    var h = u.firstBaseUpdate, _ = u.lastBaseUpdate, O = u.shared.pending;
    if (O !== null) {
      u.shared.pending = null;
      var q = O, J = q.next;
      q.next = null, _ === null ? h = J : _.next = J, _ = q;
      var pe = t.alternate;
      pe !== null && (pe = pe.updateQueue, O = pe.lastBaseUpdate, O !== _ && (O === null ? pe.firstBaseUpdate = J : O.next = J, pe.lastBaseUpdate = q));
    }
    if (h !== null) {
      var me = u.baseState;
      _ = 0, pe = J = q = null, O = h;
      do {
        var ue = O.lane, _e = O.eventTime;
        if ((c & ue) === ue) {
          pe !== null && (pe = pe.next = {
            eventTime: _e,
            lane: 0,
            tag: O.tag,
            payload: O.payload,
            callback: O.callback,
            next: null
          });
          e: {
            var Ee = t, Le = O;
            switch (ue = s, _e = i, Le.tag) {
              case 1:
                if (Ee = Le.payload, typeof Ee == "function") {
                  me = Ee.call(_e, me, ue);
                  break e;
                }
                me = Ee;
                break e;
              case 3:
                Ee.flags = Ee.flags & -65537 | 128;
              case 0:
                if (Ee = Le.payload, ue = typeof Ee == "function" ? Ee.call(_e, me, ue) : Ee, ue == null) break e;
                me = te({}, me, ue);
                break e;
              case 2:
                As = !0;
            }
          }
          O.callback !== null && O.lane !== 0 && (t.flags |= 64, ue = u.effects, ue === null ? u.effects = [O] : ue.push(O));
        } else _e = { eventTime: _e, lane: ue, tag: O.tag, payload: O.payload, callback: O.callback, next: null }, pe === null ? (J = pe = _e, q = me) : pe = pe.next = _e, _ |= ue;
        if (O = O.next, O === null) {
          if (O = u.shared.pending, O === null) break;
          ue = O, O = ue.next, ue.next = null, u.lastBaseUpdate = ue, u.shared.pending = null;
        }
      } while (!0);
      if (pe === null && (q = me), u.baseState = q, u.firstBaseUpdate = J, u.lastBaseUpdate = pe, s = u.shared.interleaved, s !== null) {
        u = s;
        do
          _ |= u.lane, u = u.next;
        while (u !== s);
      } else h === null && (u.shared.lanes = 0);
      tr |= _, t.lanes = _, t.memoizedState = me;
    }
  }
  function jf(t, s, i) {
    if (t = s.effects, s.effects = null, t !== null) for (s = 0; s < t.length; s++) {
      var c = t[s], u = c.callback;
      if (u !== null) {
        if (c.callback = null, c = i, typeof u != "function") throw Error(r(191, u));
        u.call(c);
      }
    }
  }
  var Pi = {}, Zn = Ps(Pi), Li = Ps(Pi), Ti = Ps(Pi);
  function Js(t) {
    if (t === Pi) throw Error(r(174));
    return t;
  }
  function Sc(t, s) {
    switch (pt(Ti, s), pt(Li, t), pt(Zn, Pi), t = s.nodeType, t) {
      case 9:
      case 11:
        s = (s = s.documentElement) ? s.namespaceURI : st(null, "");
        break;
      default:
        t = t === 8 ? s.parentNode : s, s = t.namespaceURI || null, t = t.tagName, s = st(s, t);
    }
    gt(Zn), pt(Zn, s);
  }
  function Nr() {
    gt(Zn), gt(Li), gt(Ti);
  }
  function Nf(t) {
    Js(Ti.current);
    var s = Js(Zn.current), i = st(s, t.type);
    s !== i && (pt(Li, t), pt(Zn, i));
  }
  function $c(t) {
    Li.current === t && (gt(Zn), gt(Li));
  }
  var kt = Ps(0);
  function Xa(t) {
    for (var s = t; s !== null; ) {
      if (s.tag === 13) {
        var i = s.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || i.data === "$?" || i.data === "$!")) return s;
      } else if (s.tag === 19 && s.memoizedProps.revealOrder !== void 0) {
        if ((s.flags & 128) !== 0) return s;
      } else if (s.child !== null) {
        s.child.return = s, s = s.child;
        continue;
      }
      if (s === t) break;
      for (; s.sibling === null; ) {
        if (s.return === null || s.return === t) return null;
        s = s.return;
      }
      s.sibling.return = s.return, s = s.sibling;
    }
    return null;
  }
  var Cc = [];
  function Ec() {
    for (var t = 0; t < Cc.length; t++) Cc[t]._workInProgressVersionPrimary = null;
    Cc.length = 0;
  }
  var Za = T.ReactCurrentDispatcher, Mc = T.ReactCurrentBatchConfig, er = 0, xt = null, At = null, It = null, Ja = !1, Ai = !1, Ri = 0, eb = 0;
  function Kt() {
    throw Error(r(321));
  }
  function Pc(t, s) {
    if (s === null) return !1;
    for (var i = 0; i < s.length && i < t.length; i++) if (!In(t[i], s[i])) return !1;
    return !0;
  }
  function Lc(t, s, i, c, u, h) {
    if (er = h, xt = s, s.memoizedState = null, s.updateQueue = null, s.lanes = 0, Za.current = t === null || t.memoizedState === null ? rb : ib, t = i(c, u), Ai) {
      h = 0;
      do {
        if (Ai = !1, Ri = 0, 25 <= h) throw Error(r(301));
        h += 1, It = At = null, s.updateQueue = null, Za.current = ab, t = i(c, u);
      } while (Ai);
    }
    if (Za.current = no, s = At !== null && At.next !== null, er = 0, It = At = xt = null, Ja = !1, s) throw Error(r(300));
    return t;
  }
  function Tc() {
    var t = Ri !== 0;
    return Ri = 0, t;
  }
  function Jn() {
    var t = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return It === null ? xt.memoizedState = It = t : It = It.next = t, It;
  }
  function Mn() {
    if (At === null) {
      var t = xt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = At.next;
    var s = It === null ? xt.memoizedState : It.next;
    if (s !== null) It = s, At = t;
    else {
      if (t === null) throw Error(r(310));
      At = t, t = { memoizedState: At.memoizedState, baseState: At.baseState, baseQueue: At.baseQueue, queue: At.queue, next: null }, It === null ? xt.memoizedState = It = t : It = It.next = t;
    }
    return It;
  }
  function ji(t, s) {
    return typeof s == "function" ? s(t) : s;
  }
  function Ac(t) {
    var s = Mn(), i = s.queue;
    if (i === null) throw Error(r(311));
    i.lastRenderedReducer = t;
    var c = At, u = c.baseQueue, h = i.pending;
    if (h !== null) {
      if (u !== null) {
        var _ = u.next;
        u.next = h.next, h.next = _;
      }
      c.baseQueue = u = h, i.pending = null;
    }
    if (u !== null) {
      h = u.next, c = c.baseState;
      var O = _ = null, q = null, J = h;
      do {
        var pe = J.lane;
        if ((er & pe) === pe) q !== null && (q = q.next = { lane: 0, action: J.action, hasEagerState: J.hasEagerState, eagerState: J.eagerState, next: null }), c = J.hasEagerState ? J.eagerState : t(c, J.action);
        else {
          var me = {
            lane: pe,
            action: J.action,
            hasEagerState: J.hasEagerState,
            eagerState: J.eagerState,
            next: null
          };
          q === null ? (O = q = me, _ = c) : q = q.next = me, xt.lanes |= pe, tr |= pe;
        }
        J = J.next;
      } while (J !== null && J !== h);
      q === null ? _ = c : q.next = O, In(c, s.memoizedState) || (dn = !0), s.memoizedState = c, s.baseState = _, s.baseQueue = q, i.lastRenderedState = c;
    }
    if (t = i.interleaved, t !== null) {
      u = t;
      do
        h = u.lane, xt.lanes |= h, tr |= h, u = u.next;
      while (u !== t);
    } else u === null && (i.lanes = 0);
    return [s.memoizedState, i.dispatch];
  }
  function Rc(t) {
    var s = Mn(), i = s.queue;
    if (i === null) throw Error(r(311));
    i.lastRenderedReducer = t;
    var c = i.dispatch, u = i.pending, h = s.memoizedState;
    if (u !== null) {
      i.pending = null;
      var _ = u = u.next;
      do
        h = t(h, _.action), _ = _.next;
      while (_ !== u);
      In(h, s.memoizedState) || (dn = !0), s.memoizedState = h, s.baseQueue === null && (s.baseState = h), i.lastRenderedState = h;
    }
    return [h, c];
  }
  function If() {
  }
  function Df(t, s) {
    var i = xt, c = Mn(), u = s(), h = !In(c.memoizedState, u);
    if (h && (c.memoizedState = u, dn = !0), c = c.queue, jc(Bf.bind(null, i, c, t), [t]), c.getSnapshot !== s || h || It !== null && It.memoizedState.tag & 1) {
      if (i.flags |= 2048, Ni(9, Vf.bind(null, i, c, u, s), void 0, null), Dt === null) throw Error(r(349));
      (er & 30) !== 0 || Of(i, s, u);
    }
    return u;
  }
  function Of(t, s, i) {
    t.flags |= 16384, t = { getSnapshot: s, value: i }, s = xt.updateQueue, s === null ? (s = { lastEffect: null, stores: null }, xt.updateQueue = s, s.stores = [t]) : (i = s.stores, i === null ? s.stores = [t] : i.push(t));
  }
  function Vf(t, s, i, c) {
    s.value = i, s.getSnapshot = c, Ff(s) && qf(t);
  }
  function Bf(t, s, i) {
    return i(function() {
      Ff(s) && qf(t);
    });
  }
  function Ff(t) {
    var s = t.getSnapshot;
    t = t.value;
    try {
      var i = s();
      return !In(t, i);
    } catch {
      return !0;
    }
  }
  function qf(t) {
    var s = ds(t, 1);
    s !== null && Fn(s, t, 1, -1);
  }
  function zf(t) {
    var s = Jn();
    return typeof t == "function" && (t = t()), s.memoizedState = s.baseState = t, t = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ji, lastRenderedState: t }, s.queue = t, t = t.dispatch = sb.bind(null, xt, t), [s.memoizedState, t];
  }
  function Ni(t, s, i, c) {
    return t = { tag: t, create: s, destroy: i, deps: c, next: null }, s = xt.updateQueue, s === null ? (s = { lastEffect: null, stores: null }, xt.updateQueue = s, s.lastEffect = t.next = t) : (i = s.lastEffect, i === null ? s.lastEffect = t.next = t : (c = i.next, i.next = t, t.next = c, s.lastEffect = t)), t;
  }
  function Hf() {
    return Mn().memoizedState;
  }
  function eo(t, s, i, c) {
    var u = Jn();
    xt.flags |= t, u.memoizedState = Ni(1 | s, i, void 0, c === void 0 ? null : c);
  }
  function to(t, s, i, c) {
    var u = Mn();
    c = c === void 0 ? null : c;
    var h = void 0;
    if (At !== null) {
      var _ = At.memoizedState;
      if (h = _.destroy, c !== null && Pc(c, _.deps)) {
        u.memoizedState = Ni(s, i, h, c);
        return;
      }
    }
    xt.flags |= t, u.memoizedState = Ni(1 | s, i, h, c);
  }
  function Uf(t, s) {
    return eo(8390656, 8, t, s);
  }
  function jc(t, s) {
    return to(2048, 8, t, s);
  }
  function Wf(t, s) {
    return to(4, 2, t, s);
  }
  function Gf(t, s) {
    return to(4, 4, t, s);
  }
  function Kf(t, s) {
    if (typeof s == "function") return t = t(), s(t), function() {
      s(null);
    };
    if (s != null) return t = t(), s.current = t, function() {
      s.current = null;
    };
  }
  function Yf(t, s, i) {
    return i = i != null ? i.concat([t]) : null, to(4, 4, Kf.bind(null, s, t), i);
  }
  function Nc() {
  }
  function Qf(t, s) {
    var i = Mn();
    s = s === void 0 ? null : s;
    var c = i.memoizedState;
    return c !== null && s !== null && Pc(s, c[1]) ? c[0] : (i.memoizedState = [t, s], t);
  }
  function Xf(t, s) {
    var i = Mn();
    s = s === void 0 ? null : s;
    var c = i.memoizedState;
    return c !== null && s !== null && Pc(s, c[1]) ? c[0] : (t = t(), i.memoizedState = [t, s], t);
  }
  function Zf(t, s, i) {
    return (er & 21) === 0 ? (t.baseState && (t.baseState = !1, dn = !0), t.memoizedState = i) : (In(i, s) || (i = Ep(), xt.lanes |= i, tr |= i, t.baseState = !0), s);
  }
  function tb(t, s) {
    var i = it;
    it = i !== 0 && 4 > i ? i : 4, t(!0);
    var c = Mc.transition;
    Mc.transition = {};
    try {
      t(!1), s();
    } finally {
      it = i, Mc.transition = c;
    }
  }
  function Jf() {
    return Mn().memoizedState;
  }
  function nb(t, s, i) {
    var c = Ds(t);
    if (i = { lane: c, action: i, hasEagerState: !1, eagerState: null, next: null }, em(t)) tm(s, i);
    else if (i = Tf(t, s, i, c), i !== null) {
      var u = tn();
      Fn(i, t, c, u), nm(i, s, c);
    }
  }
  function sb(t, s, i) {
    var c = Ds(t), u = { lane: c, action: i, hasEagerState: !1, eagerState: null, next: null };
    if (em(t)) tm(s, u);
    else {
      var h = t.alternate;
      if (t.lanes === 0 && (h === null || h.lanes === 0) && (h = s.lastRenderedReducer, h !== null)) try {
        var _ = s.lastRenderedState, O = h(_, i);
        if (u.hasEagerState = !0, u.eagerState = O, In(O, _)) {
          var q = s.interleaved;
          q === null ? (u.next = u, wc(s)) : (u.next = q.next, q.next = u), s.interleaved = u;
          return;
        }
      } catch {
      } finally {
      }
      i = Tf(t, s, u, c), i !== null && (u = tn(), Fn(i, t, c, u), nm(i, s, c));
    }
  }
  function em(t) {
    var s = t.alternate;
    return t === xt || s !== null && s === xt;
  }
  function tm(t, s) {
    Ai = Ja = !0;
    var i = t.pending;
    i === null ? s.next = s : (s.next = i.next, i.next = s), t.pending = s;
  }
  function nm(t, s, i) {
    if ((i & 4194240) !== 0) {
      var c = s.lanes;
      c &= t.pendingLanes, i |= c, s.lanes = i, Dl(t, i);
    }
  }
  var no = { readContext: En, useCallback: Kt, useContext: Kt, useEffect: Kt, useImperativeHandle: Kt, useInsertionEffect: Kt, useLayoutEffect: Kt, useMemo: Kt, useReducer: Kt, useRef: Kt, useState: Kt, useDebugValue: Kt, useDeferredValue: Kt, useTransition: Kt, useMutableSource: Kt, useSyncExternalStore: Kt, useId: Kt, unstable_isNewReconciler: !1 }, rb = { readContext: En, useCallback: function(t, s) {
    return Jn().memoizedState = [t, s === void 0 ? null : s], t;
  }, useContext: En, useEffect: Uf, useImperativeHandle: function(t, s, i) {
    return i = i != null ? i.concat([t]) : null, eo(
      4194308,
      4,
      Kf.bind(null, s, t),
      i
    );
  }, useLayoutEffect: function(t, s) {
    return eo(4194308, 4, t, s);
  }, useInsertionEffect: function(t, s) {
    return eo(4, 2, t, s);
  }, useMemo: function(t, s) {
    var i = Jn();
    return s = s === void 0 ? null : s, t = t(), i.memoizedState = [t, s], t;
  }, useReducer: function(t, s, i) {
    var c = Jn();
    return s = i !== void 0 ? i(s) : s, c.memoizedState = c.baseState = s, t = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: t, lastRenderedState: s }, c.queue = t, t = t.dispatch = nb.bind(null, xt, t), [c.memoizedState, t];
  }, useRef: function(t) {
    var s = Jn();
    return t = { current: t }, s.memoizedState = t;
  }, useState: zf, useDebugValue: Nc, useDeferredValue: function(t) {
    return Jn().memoizedState = t;
  }, useTransition: function() {
    var t = zf(!1), s = t[0];
    return t = tb.bind(null, t[1]), Jn().memoizedState = t, [s, t];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(t, s, i) {
    var c = xt, u = Jn();
    if (yt) {
      if (i === void 0) throw Error(r(407));
      i = i();
    } else {
      if (i = s(), Dt === null) throw Error(r(349));
      (er & 30) !== 0 || Of(c, s, i);
    }
    u.memoizedState = i;
    var h = { value: i, getSnapshot: s };
    return u.queue = h, Uf(Bf.bind(
      null,
      c,
      h,
      t
    ), [t]), c.flags |= 2048, Ni(9, Vf.bind(null, c, h, i, s), void 0, null), i;
  }, useId: function() {
    var t = Jn(), s = Dt.identifierPrefix;
    if (yt) {
      var i = cs, c = ls;
      i = (c & ~(1 << 32 - Nn(c) - 1)).toString(32) + i, s = ":" + s + "R" + i, i = Ri++, 0 < i && (s += "H" + i.toString(32)), s += ":";
    } else i = eb++, s = ":" + s + "r" + i.toString(32) + ":";
    return t.memoizedState = s;
  }, unstable_isNewReconciler: !1 }, ib = {
    readContext: En,
    useCallback: Qf,
    useContext: En,
    useEffect: jc,
    useImperativeHandle: Yf,
    useInsertionEffect: Wf,
    useLayoutEffect: Gf,
    useMemo: Xf,
    useReducer: Ac,
    useRef: Hf,
    useState: function() {
      return Ac(ji);
    },
    useDebugValue: Nc,
    useDeferredValue: function(t) {
      var s = Mn();
      return Zf(s, At.memoizedState, t);
    },
    useTransition: function() {
      var t = Ac(ji)[0], s = Mn().memoizedState;
      return [t, s];
    },
    useMutableSource: If,
    useSyncExternalStore: Df,
    useId: Jf,
    unstable_isNewReconciler: !1
  }, ab = { readContext: En, useCallback: Qf, useContext: En, useEffect: jc, useImperativeHandle: Yf, useInsertionEffect: Wf, useLayoutEffect: Gf, useMemo: Xf, useReducer: Rc, useRef: Hf, useState: function() {
    return Rc(ji);
  }, useDebugValue: Nc, useDeferredValue: function(t) {
    var s = Mn();
    return At === null ? s.memoizedState = t : Zf(s, At.memoizedState, t);
  }, useTransition: function() {
    var t = Rc(ji)[0], s = Mn().memoizedState;
    return [t, s];
  }, useMutableSource: If, useSyncExternalStore: Df, useId: Jf, unstable_isNewReconciler: !1 };
  function On(t, s) {
    if (t && t.defaultProps) {
      s = te({}, s), t = t.defaultProps;
      for (var i in t) s[i] === void 0 && (s[i] = t[i]);
      return s;
    }
    return s;
  }
  function Ic(t, s, i, c) {
    s = t.memoizedState, i = i(c, s), i = i == null ? s : te({}, s, i), t.memoizedState = i, t.lanes === 0 && (t.updateQueue.baseState = i);
  }
  var so = { isMounted: function(t) {
    return (t = t._reactInternals) ? Yn(t) === t : !1;
  }, enqueueSetState: function(t, s, i) {
    t = t._reactInternals;
    var c = tn(), u = Ds(t), h = us(c, u);
    h.payload = s, i != null && (h.callback = i), s = Rs(t, h, u), s !== null && (Fn(s, t, u, c), Ya(s, t, u));
  }, enqueueReplaceState: function(t, s, i) {
    t = t._reactInternals;
    var c = tn(), u = Ds(t), h = us(c, u);
    h.tag = 1, h.payload = s, i != null && (h.callback = i), s = Rs(t, h, u), s !== null && (Fn(s, t, u, c), Ya(s, t, u));
  }, enqueueForceUpdate: function(t, s) {
    t = t._reactInternals;
    var i = tn(), c = Ds(t), u = us(i, c);
    u.tag = 2, s != null && (u.callback = s), s = Rs(t, u, c), s !== null && (Fn(s, t, c, i), Ya(s, t, c));
  } };
  function sm(t, s, i, c, u, h, _) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(c, h, _) : s.prototype && s.prototype.isPureReactComponent ? !xi(i, c) || !xi(u, h) : !0;
  }
  function rm(t, s, i) {
    var c = !1, u = Ls, h = s.contextType;
    return typeof h == "object" && h !== null ? h = En(h) : (u = cn(s) ? Ys : Gt.current, c = s.contextTypes, h = (c = c != null) ? Mr(t, u) : Ls), s = new s(i, h), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = so, t.stateNode = s, s._reactInternals = t, c && (t = t.stateNode, t.__reactInternalMemoizedUnmaskedChildContext = u, t.__reactInternalMemoizedMaskedChildContext = h), s;
  }
  function im(t, s, i, c) {
    t = s.state, typeof s.componentWillReceiveProps == "function" && s.componentWillReceiveProps(i, c), typeof s.UNSAFE_componentWillReceiveProps == "function" && s.UNSAFE_componentWillReceiveProps(i, c), s.state !== t && so.enqueueReplaceState(s, s.state, null);
  }
  function Dc(t, s, i, c) {
    var u = t.stateNode;
    u.props = i, u.state = t.memoizedState, u.refs = {}, _c(t);
    var h = s.contextType;
    typeof h == "object" && h !== null ? u.context = En(h) : (h = cn(s) ? Ys : Gt.current, u.context = Mr(t, h)), u.state = t.memoizedState, h = s.getDerivedStateFromProps, typeof h == "function" && (Ic(t, s, h, i), u.state = t.memoizedState), typeof s.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && so.enqueueReplaceState(u, u.state, null), Qa(t, i, u, c), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308);
  }
  function Ir(t, s) {
    try {
      var i = "", c = s;
      do
        i += ae(c), c = c.return;
      while (c);
      var u = i;
    } catch (h) {
      u = `
Error generating stack: ` + h.message + `
` + h.stack;
    }
    return { value: t, source: s, stack: u, digest: null };
  }
  function Oc(t, s, i) {
    return { value: t, source: null, stack: i ?? null, digest: s ?? null };
  }
  function Vc(t, s) {
    try {
      console.error(s.value);
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  var ob = typeof WeakMap == "function" ? WeakMap : Map;
  function am(t, s, i) {
    i = us(-1, i), i.tag = 3, i.payload = { element: null };
    var c = s.value;
    return i.callback = function() {
      uo || (uo = !0, ed = c), Vc(t, s);
    }, i;
  }
  function om(t, s, i) {
    i = us(-1, i), i.tag = 3;
    var c = t.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var u = s.value;
      i.payload = function() {
        return c(u);
      }, i.callback = function() {
        Vc(t, s);
      };
    }
    var h = t.stateNode;
    return h !== null && typeof h.componentDidCatch == "function" && (i.callback = function() {
      Vc(t, s), typeof c != "function" && (Ns === null ? Ns = /* @__PURE__ */ new Set([this]) : Ns.add(this));
      var _ = s.stack;
      this.componentDidCatch(s.value, { componentStack: _ !== null ? _ : "" });
    }), i;
  }
  function lm(t, s, i) {
    var c = t.pingCache;
    if (c === null) {
      c = t.pingCache = new ob();
      var u = /* @__PURE__ */ new Set();
      c.set(s, u);
    } else u = c.get(s), u === void 0 && (u = /* @__PURE__ */ new Set(), c.set(s, u));
    u.has(i) || (u.add(i), t = xb.bind(null, t, s, i), s.then(t, t));
  }
  function cm(t) {
    do {
      var s;
      if ((s = t.tag === 13) && (s = t.memoizedState, s = s !== null ? s.dehydrated !== null : !0), s) return t;
      t = t.return;
    } while (t !== null);
    return null;
  }
  function dm(t, s, i, c, u) {
    return (t.mode & 1) === 0 ? (t === s ? t.flags |= 65536 : (t.flags |= 128, i.flags |= 131072, i.flags &= -52805, i.tag === 1 && (i.alternate === null ? i.tag = 17 : (s = us(-1, 1), s.tag = 2, Rs(i, s, 1))), i.lanes |= 1), t) : (t.flags |= 65536, t.lanes = u, t);
  }
  var lb = T.ReactCurrentOwner, dn = !1;
  function en(t, s, i, c) {
    s.child = t === null ? Lf(s, null, i, c) : Ar(s, t.child, i, c);
  }
  function um(t, s, i, c, u) {
    i = i.render;
    var h = s.ref;
    return jr(s, u), c = Lc(t, s, i, c, h, u), i = Tc(), t !== null && !dn ? (s.updateQueue = t.updateQueue, s.flags &= -2053, t.lanes &= ~u, ps(t, s, u)) : (yt && i && fc(s), s.flags |= 1, en(t, s, c, u), s.child);
  }
  function pm(t, s, i, c, u) {
    if (t === null) {
      var h = i.type;
      return typeof h == "function" && !od(h) && h.defaultProps === void 0 && i.compare === null && i.defaultProps === void 0 ? (s.tag = 15, s.type = h, fm(t, s, h, c, u)) : (t = vo(i.type, null, c, s, s.mode, u), t.ref = s.ref, t.return = s, s.child = t);
    }
    if (h = t.child, (t.lanes & u) === 0) {
      var _ = h.memoizedProps;
      if (i = i.compare, i = i !== null ? i : xi, i(_, c) && t.ref === s.ref) return ps(t, s, u);
    }
    return s.flags |= 1, t = Vs(h, c), t.ref = s.ref, t.return = s, s.child = t;
  }
  function fm(t, s, i, c, u) {
    if (t !== null) {
      var h = t.memoizedProps;
      if (xi(h, c) && t.ref === s.ref) if (dn = !1, s.pendingProps = c = h, (t.lanes & u) !== 0) (t.flags & 131072) !== 0 && (dn = !0);
      else return s.lanes = t.lanes, ps(t, s, u);
    }
    return Bc(t, s, i, c, u);
  }
  function mm(t, s, i) {
    var c = s.pendingProps, u = c.children, h = t !== null ? t.memoizedState : null;
    if (c.mode === "hidden") if ((s.mode & 1) === 0) s.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, pt(Or, kn), kn |= i;
    else {
      if ((i & 1073741824) === 0) return t = h !== null ? h.baseLanes | i : i, s.lanes = s.childLanes = 1073741824, s.memoizedState = { baseLanes: t, cachePool: null, transitions: null }, s.updateQueue = null, pt(Or, kn), kn |= t, null;
      s.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, c = h !== null ? h.baseLanes : i, pt(Or, kn), kn |= c;
    }
    else h !== null ? (c = h.baseLanes | i, s.memoizedState = null) : c = i, pt(Or, kn), kn |= c;
    return en(t, s, u, i), s.child;
  }
  function hm(t, s) {
    var i = s.ref;
    (t === null && i !== null || t !== null && t.ref !== i) && (s.flags |= 512, s.flags |= 2097152);
  }
  function Bc(t, s, i, c, u) {
    var h = cn(i) ? Ys : Gt.current;
    return h = Mr(s, h), jr(s, u), i = Lc(t, s, i, c, h, u), c = Tc(), t !== null && !dn ? (s.updateQueue = t.updateQueue, s.flags &= -2053, t.lanes &= ~u, ps(t, s, u)) : (yt && c && fc(s), s.flags |= 1, en(t, s, i, u), s.child);
  }
  function gm(t, s, i, c, u) {
    if (cn(i)) {
      var h = !0;
      Fa(s);
    } else h = !1;
    if (jr(s, u), s.stateNode === null) io(t, s), rm(s, i, c), Dc(s, i, c, u), c = !0;
    else if (t === null) {
      var _ = s.stateNode, O = s.memoizedProps;
      _.props = O;
      var q = _.context, J = i.contextType;
      typeof J == "object" && J !== null ? J = En(J) : (J = cn(i) ? Ys : Gt.current, J = Mr(s, J));
      var pe = i.getDerivedStateFromProps, me = typeof pe == "function" || typeof _.getSnapshotBeforeUpdate == "function";
      me || typeof _.UNSAFE_componentWillReceiveProps != "function" && typeof _.componentWillReceiveProps != "function" || (O !== c || q !== J) && im(s, _, c, J), As = !1;
      var ue = s.memoizedState;
      _.state = ue, Qa(s, c, _, u), q = s.memoizedState, O !== c || ue !== q || ln.current || As ? (typeof pe == "function" && (Ic(s, i, pe, c), q = s.memoizedState), (O = As || sm(s, i, O, c, ue, q, J)) ? (me || typeof _.UNSAFE_componentWillMount != "function" && typeof _.componentWillMount != "function" || (typeof _.componentWillMount == "function" && _.componentWillMount(), typeof _.UNSAFE_componentWillMount == "function" && _.UNSAFE_componentWillMount()), typeof _.componentDidMount == "function" && (s.flags |= 4194308)) : (typeof _.componentDidMount == "function" && (s.flags |= 4194308), s.memoizedProps = c, s.memoizedState = q), _.props = c, _.state = q, _.context = J, c = O) : (typeof _.componentDidMount == "function" && (s.flags |= 4194308), c = !1);
    } else {
      _ = s.stateNode, Af(t, s), O = s.memoizedProps, J = s.type === s.elementType ? O : On(s.type, O), _.props = J, me = s.pendingProps, ue = _.context, q = i.contextType, typeof q == "object" && q !== null ? q = En(q) : (q = cn(i) ? Ys : Gt.current, q = Mr(s, q));
      var _e = i.getDerivedStateFromProps;
      (pe = typeof _e == "function" || typeof _.getSnapshotBeforeUpdate == "function") || typeof _.UNSAFE_componentWillReceiveProps != "function" && typeof _.componentWillReceiveProps != "function" || (O !== me || ue !== q) && im(s, _, c, q), As = !1, ue = s.memoizedState, _.state = ue, Qa(s, c, _, u);
      var Ee = s.memoizedState;
      O !== me || ue !== Ee || ln.current || As ? (typeof _e == "function" && (Ic(s, i, _e, c), Ee = s.memoizedState), (J = As || sm(s, i, J, c, ue, Ee, q) || !1) ? (pe || typeof _.UNSAFE_componentWillUpdate != "function" && typeof _.componentWillUpdate != "function" || (typeof _.componentWillUpdate == "function" && _.componentWillUpdate(c, Ee, q), typeof _.UNSAFE_componentWillUpdate == "function" && _.UNSAFE_componentWillUpdate(c, Ee, q)), typeof _.componentDidUpdate == "function" && (s.flags |= 4), typeof _.getSnapshotBeforeUpdate == "function" && (s.flags |= 1024)) : (typeof _.componentDidUpdate != "function" || O === t.memoizedProps && ue === t.memoizedState || (s.flags |= 4), typeof _.getSnapshotBeforeUpdate != "function" || O === t.memoizedProps && ue === t.memoizedState || (s.flags |= 1024), s.memoizedProps = c, s.memoizedState = Ee), _.props = c, _.state = Ee, _.context = q, c = J) : (typeof _.componentDidUpdate != "function" || O === t.memoizedProps && ue === t.memoizedState || (s.flags |= 4), typeof _.getSnapshotBeforeUpdate != "function" || O === t.memoizedProps && ue === t.memoizedState || (s.flags |= 1024), c = !1);
    }
    return Fc(t, s, i, c, h, u);
  }
  function Fc(t, s, i, c, u, h) {
    hm(t, s);
    var _ = (s.flags & 128) !== 0;
    if (!c && !_) return u && xf(s, i, !1), ps(t, s, h);
    c = s.stateNode, lb.current = s;
    var O = _ && typeof i.getDerivedStateFromError != "function" ? null : c.render();
    return s.flags |= 1, t !== null && _ ? (s.child = Ar(s, t.child, null, h), s.child = Ar(s, null, O, h)) : en(t, s, O, h), s.memoizedState = c.state, u && xf(s, i, !0), s.child;
  }
  function vm(t) {
    var s = t.stateNode;
    s.pendingContext ? bf(t, s.pendingContext, s.pendingContext !== s.context) : s.context && bf(t, s.context, !1), Sc(t, s.containerInfo);
  }
  function ym(t, s, i, c, u) {
    return Tr(), vc(u), s.flags |= 256, en(t, s, i, c), s.child;
  }
  var qc = { dehydrated: null, treeContext: null, retryLane: 0 };
  function zc(t) {
    return { baseLanes: t, cachePool: null, transitions: null };
  }
  function bm(t, s, i) {
    var c = s.pendingProps, u = kt.current, h = !1, _ = (s.flags & 128) !== 0, O;
    if ((O = _) || (O = t !== null && t.memoizedState === null ? !1 : (u & 2) !== 0), O ? (h = !0, s.flags &= -129) : (t === null || t.memoizedState !== null) && (u |= 1), pt(kt, u & 1), t === null)
      return gc(s), t = s.memoizedState, t !== null && (t = t.dehydrated, t !== null) ? ((s.mode & 1) === 0 ? s.lanes = 1 : t.data === "$!" ? s.lanes = 8 : s.lanes = 1073741824, null) : (_ = c.children, t = c.fallback, h ? (c = s.mode, h = s.child, _ = { mode: "hidden", children: _ }, (c & 1) === 0 && h !== null ? (h.childLanes = 0, h.pendingProps = _) : h = yo(_, c, 0, null), t = ir(t, c, i, null), h.return = s, t.return = s, h.sibling = t, s.child = h, s.child.memoizedState = zc(i), s.memoizedState = qc, t) : Hc(s, _));
    if (u = t.memoizedState, u !== null && (O = u.dehydrated, O !== null)) return cb(t, s, _, c, O, u, i);
    if (h) {
      h = c.fallback, _ = s.mode, u = t.child, O = u.sibling;
      var q = { mode: "hidden", children: c.children };
      return (_ & 1) === 0 && s.child !== u ? (c = s.child, c.childLanes = 0, c.pendingProps = q, s.deletions = null) : (c = Vs(u, q), c.subtreeFlags = u.subtreeFlags & 14680064), O !== null ? h = Vs(O, h) : (h = ir(h, _, i, null), h.flags |= 2), h.return = s, c.return = s, c.sibling = h, s.child = c, c = h, h = s.child, _ = t.child.memoizedState, _ = _ === null ? zc(i) : { baseLanes: _.baseLanes | i, cachePool: null, transitions: _.transitions }, h.memoizedState = _, h.childLanes = t.childLanes & ~i, s.memoizedState = qc, c;
    }
    return h = t.child, t = h.sibling, c = Vs(h, { mode: "visible", children: c.children }), (s.mode & 1) === 0 && (c.lanes = i), c.return = s, c.sibling = null, t !== null && (i = s.deletions, i === null ? (s.deletions = [t], s.flags |= 16) : i.push(t)), s.child = c, s.memoizedState = null, c;
  }
  function Hc(t, s) {
    return s = yo({ mode: "visible", children: s }, t.mode, 0, null), s.return = t, t.child = s;
  }
  function ro(t, s, i, c) {
    return c !== null && vc(c), Ar(s, t.child, null, i), t = Hc(s, s.pendingProps.children), t.flags |= 2, s.memoizedState = null, t;
  }
  function cb(t, s, i, c, u, h, _) {
    if (i)
      return s.flags & 256 ? (s.flags &= -257, c = Oc(Error(r(422))), ro(t, s, _, c)) : s.memoizedState !== null ? (s.child = t.child, s.flags |= 128, null) : (h = c.fallback, u = s.mode, c = yo({ mode: "visible", children: c.children }, u, 0, null), h = ir(h, u, _, null), h.flags |= 2, c.return = s, h.return = s, c.sibling = h, s.child = c, (s.mode & 1) !== 0 && Ar(s, t.child, null, _), s.child.memoizedState = zc(_), s.memoizedState = qc, h);
    if ((s.mode & 1) === 0) return ro(t, s, _, null);
    if (u.data === "$!") {
      if (c = u.nextSibling && u.nextSibling.dataset, c) var O = c.dgst;
      return c = O, h = Error(r(419)), c = Oc(h, c, void 0), ro(t, s, _, c);
    }
    if (O = (_ & t.childLanes) !== 0, dn || O) {
      if (c = Dt, c !== null) {
        switch (_ & -_) {
          case 4:
            u = 2;
            break;
          case 16:
            u = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            u = 32;
            break;
          case 536870912:
            u = 268435456;
            break;
          default:
            u = 0;
        }
        u = (u & (c.suspendedLanes | _)) !== 0 ? 0 : u, u !== 0 && u !== h.retryLane && (h.retryLane = u, ds(t, u), Fn(c, t, u, -1));
      }
      return ad(), c = Oc(Error(r(421))), ro(t, s, _, c);
    }
    return u.data === "$?" ? (s.flags |= 128, s.child = t.child, s = wb.bind(null, t), u._reactRetry = s, null) : (t = h.treeContext, bn = Ms(u.nextSibling), yn = s, yt = !0, Dn = null, t !== null && ($n[Cn++] = ls, $n[Cn++] = cs, $n[Cn++] = Qs, ls = t.id, cs = t.overflow, Qs = s), s = Hc(s, c.children), s.flags |= 4096, s);
  }
  function km(t, s, i) {
    t.lanes |= s;
    var c = t.alternate;
    c !== null && (c.lanes |= s), xc(t.return, s, i);
  }
  function Uc(t, s, i, c, u) {
    var h = t.memoizedState;
    h === null ? t.memoizedState = { isBackwards: s, rendering: null, renderingStartTime: 0, last: c, tail: i, tailMode: u } : (h.isBackwards = s, h.rendering = null, h.renderingStartTime = 0, h.last = c, h.tail = i, h.tailMode = u);
  }
  function xm(t, s, i) {
    var c = s.pendingProps, u = c.revealOrder, h = c.tail;
    if (en(t, s, c.children, i), c = kt.current, (c & 2) !== 0) c = c & 1 | 2, s.flags |= 128;
    else {
      if (t !== null && (t.flags & 128) !== 0) e: for (t = s.child; t !== null; ) {
        if (t.tag === 13) t.memoizedState !== null && km(t, i, s);
        else if (t.tag === 19) km(t, i, s);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === s) break e;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === s) break e;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      c &= 1;
    }
    if (pt(kt, c), (s.mode & 1) === 0) s.memoizedState = null;
    else switch (u) {
      case "forwards":
        for (i = s.child, u = null; i !== null; ) t = i.alternate, t !== null && Xa(t) === null && (u = i), i = i.sibling;
        i = u, i === null ? (u = s.child, s.child = null) : (u = i.sibling, i.sibling = null), Uc(s, !1, u, i, h);
        break;
      case "backwards":
        for (i = null, u = s.child, s.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && Xa(t) === null) {
            s.child = u;
            break;
          }
          t = u.sibling, u.sibling = i, i = u, u = t;
        }
        Uc(s, !0, i, null, h);
        break;
      case "together":
        Uc(s, !1, null, null, void 0);
        break;
      default:
        s.memoizedState = null;
    }
    return s.child;
  }
  function io(t, s) {
    (s.mode & 1) === 0 && t !== null && (t.alternate = null, s.alternate = null, s.flags |= 2);
  }
  function ps(t, s, i) {
    if (t !== null && (s.dependencies = t.dependencies), tr |= s.lanes, (i & s.childLanes) === 0) return null;
    if (t !== null && s.child !== t.child) throw Error(r(153));
    if (s.child !== null) {
      for (t = s.child, i = Vs(t, t.pendingProps), s.child = i, i.return = s; t.sibling !== null; ) t = t.sibling, i = i.sibling = Vs(t, t.pendingProps), i.return = s;
      i.sibling = null;
    }
    return s.child;
  }
  function db(t, s, i) {
    switch (s.tag) {
      case 3:
        vm(s), Tr();
        break;
      case 5:
        Nf(s);
        break;
      case 1:
        cn(s.type) && Fa(s);
        break;
      case 4:
        Sc(s, s.stateNode.containerInfo);
        break;
      case 10:
        var c = s.type._context, u = s.memoizedProps.value;
        pt(Ga, c._currentValue), c._currentValue = u;
        break;
      case 13:
        if (c = s.memoizedState, c !== null)
          return c.dehydrated !== null ? (pt(kt, kt.current & 1), s.flags |= 128, null) : (i & s.child.childLanes) !== 0 ? bm(t, s, i) : (pt(kt, kt.current & 1), t = ps(t, s, i), t !== null ? t.sibling : null);
        pt(kt, kt.current & 1);
        break;
      case 19:
        if (c = (i & s.childLanes) !== 0, (t.flags & 128) !== 0) {
          if (c) return xm(t, s, i);
          s.flags |= 128;
        }
        if (u = s.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), pt(kt, kt.current), c) break;
        return null;
      case 22:
      case 23:
        return s.lanes = 0, mm(t, s, i);
    }
    return ps(t, s, i);
  }
  var wm, Wc, _m, Sm;
  wm = function(t, s) {
    for (var i = s.child; i !== null; ) {
      if (i.tag === 5 || i.tag === 6) t.appendChild(i.stateNode);
      else if (i.tag !== 4 && i.child !== null) {
        i.child.return = i, i = i.child;
        continue;
      }
      if (i === s) break;
      for (; i.sibling === null; ) {
        if (i.return === null || i.return === s) return;
        i = i.return;
      }
      i.sibling.return = i.return, i = i.sibling;
    }
  }, Wc = function() {
  }, _m = function(t, s, i, c) {
    var u = t.memoizedProps;
    if (u !== c) {
      t = s.stateNode, Js(Zn.current);
      var h = null;
      switch (i) {
        case "input":
          u = Se(t, u), c = Se(t, c), h = [];
          break;
        case "select":
          u = te({}, u, { value: void 0 }), c = te({}, c, { value: void 0 }), h = [];
          break;
        case "textarea":
          u = We(t, u), c = We(t, c), h = [];
          break;
        default:
          typeof u.onClick != "function" && typeof c.onClick == "function" && (t.onclick = Oa);
      }
      Re(i, c);
      var _;
      i = null;
      for (J in u) if (!c.hasOwnProperty(J) && u.hasOwnProperty(J) && u[J] != null) if (J === "style") {
        var O = u[J];
        for (_ in O) O.hasOwnProperty(_) && (i || (i = {}), i[_] = "");
      } else J !== "dangerouslySetInnerHTML" && J !== "children" && J !== "suppressContentEditableWarning" && J !== "suppressHydrationWarning" && J !== "autoFocus" && (l.hasOwnProperty(J) ? h || (h = []) : (h = h || []).push(J, null));
      for (J in c) {
        var q = c[J];
        if (O = u != null ? u[J] : void 0, c.hasOwnProperty(J) && q !== O && (q != null || O != null)) if (J === "style") if (O) {
          for (_ in O) !O.hasOwnProperty(_) || q && q.hasOwnProperty(_) || (i || (i = {}), i[_] = "");
          for (_ in q) q.hasOwnProperty(_) && O[_] !== q[_] && (i || (i = {}), i[_] = q[_]);
        } else i || (h || (h = []), h.push(
          J,
          i
        )), i = q;
        else J === "dangerouslySetInnerHTML" ? (q = q ? q.__html : void 0, O = O ? O.__html : void 0, q != null && O !== q && (h = h || []).push(J, q)) : J === "children" ? typeof q != "string" && typeof q != "number" || (h = h || []).push(J, "" + q) : J !== "suppressContentEditableWarning" && J !== "suppressHydrationWarning" && (l.hasOwnProperty(J) ? (q != null && J === "onScroll" && ht("scroll", t), h || O === q || (h = [])) : (h = h || []).push(J, q));
      }
      i && (h = h || []).push("style", i);
      var J = h;
      (s.updateQueue = J) && (s.flags |= 4);
    }
  }, Sm = function(t, s, i, c) {
    i !== c && (s.flags |= 4);
  };
  function Ii(t, s) {
    if (!yt) switch (t.tailMode) {
      case "hidden":
        s = t.tail;
        for (var i = null; s !== null; ) s.alternate !== null && (i = s), s = s.sibling;
        i === null ? t.tail = null : i.sibling = null;
        break;
      case "collapsed":
        i = t.tail;
        for (var c = null; i !== null; ) i.alternate !== null && (c = i), i = i.sibling;
        c === null ? s || t.tail === null ? t.tail = null : t.tail.sibling = null : c.sibling = null;
    }
  }
  function Yt(t) {
    var s = t.alternate !== null && t.alternate.child === t.child, i = 0, c = 0;
    if (s) for (var u = t.child; u !== null; ) i |= u.lanes | u.childLanes, c |= u.subtreeFlags & 14680064, c |= u.flags & 14680064, u.return = t, u = u.sibling;
    else for (u = t.child; u !== null; ) i |= u.lanes | u.childLanes, c |= u.subtreeFlags, c |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= c, t.childLanes = i, s;
  }
  function ub(t, s, i) {
    var c = s.pendingProps;
    switch (mc(s), s.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Yt(s), null;
      case 1:
        return cn(s.type) && Ba(), Yt(s), null;
      case 3:
        return c = s.stateNode, Nr(), gt(ln), gt(Gt), Ec(), c.pendingContext && (c.context = c.pendingContext, c.pendingContext = null), (t === null || t.child === null) && (Ua(s) ? s.flags |= 4 : t === null || t.memoizedState.isDehydrated && (s.flags & 256) === 0 || (s.flags |= 1024, Dn !== null && (sd(Dn), Dn = null))), Wc(t, s), Yt(s), null;
      case 5:
        $c(s);
        var u = Js(Ti.current);
        if (i = s.type, t !== null && s.stateNode != null) _m(t, s, i, c, u), t.ref !== s.ref && (s.flags |= 512, s.flags |= 2097152);
        else {
          if (!c) {
            if (s.stateNode === null) throw Error(r(166));
            return Yt(s), null;
          }
          if (t = Js(Zn.current), Ua(s)) {
            c = s.stateNode, i = s.type;
            var h = s.memoizedProps;
            switch (c[Xn] = s, c[Ci] = h, t = (s.mode & 1) !== 0, i) {
              case "dialog":
                ht("cancel", c), ht("close", c);
                break;
              case "iframe":
              case "object":
              case "embed":
                ht("load", c);
                break;
              case "video":
              case "audio":
                for (u = 0; u < _i.length; u++) ht(_i[u], c);
                break;
              case "source":
                ht("error", c);
                break;
              case "img":
              case "image":
              case "link":
                ht(
                  "error",
                  c
                ), ht("load", c);
                break;
              case "details":
                ht("toggle", c);
                break;
              case "input":
                je(c, h), ht("invalid", c);
                break;
              case "select":
                c._wrapperState = { wasMultiple: !!h.multiple }, ht("invalid", c);
                break;
              case "textarea":
                Ge(c, h), ht("invalid", c);
            }
            Re(i, h), u = null;
            for (var _ in h) if (h.hasOwnProperty(_)) {
              var O = h[_];
              _ === "children" ? typeof O == "string" ? c.textContent !== O && (h.suppressHydrationWarning !== !0 && Da(c.textContent, O, t), u = ["children", O]) : typeof O == "number" && c.textContent !== "" + O && (h.suppressHydrationWarning !== !0 && Da(
                c.textContent,
                O,
                t
              ), u = ["children", "" + O]) : l.hasOwnProperty(_) && O != null && _ === "onScroll" && ht("scroll", c);
            }
            switch (i) {
              case "input":
                ve(c), Fe(c, h, !0);
                break;
              case "textarea":
                ve(c), Xe(c);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof h.onClick == "function" && (c.onclick = Oa);
            }
            c = u, s.updateQueue = c, c !== null && (s.flags |= 4);
          } else {
            _ = u.nodeType === 9 ? u : u.ownerDocument, t === "http://www.w3.org/1999/xhtml" && (t = He(i)), t === "http://www.w3.org/1999/xhtml" ? i === "script" ? (t = _.createElement("div"), t.innerHTML = "<script><\/script>", t = t.removeChild(t.firstChild)) : typeof c.is == "string" ? t = _.createElement(i, { is: c.is }) : (t = _.createElement(i), i === "select" && (_ = t, c.multiple ? _.multiple = !0 : c.size && (_.size = c.size))) : t = _.createElementNS(t, i), t[Xn] = s, t[Ci] = c, wm(t, s, !1, !1), s.stateNode = t;
            e: {
              switch (_ = ut(i, c), i) {
                case "dialog":
                  ht("cancel", t), ht("close", t), u = c;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ht("load", t), u = c;
                  break;
                case "video":
                case "audio":
                  for (u = 0; u < _i.length; u++) ht(_i[u], t);
                  u = c;
                  break;
                case "source":
                  ht("error", t), u = c;
                  break;
                case "img":
                case "image":
                case "link":
                  ht(
                    "error",
                    t
                  ), ht("load", t), u = c;
                  break;
                case "details":
                  ht("toggle", t), u = c;
                  break;
                case "input":
                  je(t, c), u = Se(t, c), ht("invalid", t);
                  break;
                case "option":
                  u = c;
                  break;
                case "select":
                  t._wrapperState = { wasMultiple: !!c.multiple }, u = te({}, c, { value: void 0 }), ht("invalid", t);
                  break;
                case "textarea":
                  Ge(t, c), u = We(t, c), ht("invalid", t);
                  break;
                default:
                  u = c;
              }
              Re(i, u), O = u;
              for (h in O) if (O.hasOwnProperty(h)) {
                var q = O[h];
                h === "style" ? Me(t, q) : h === "dangerouslySetInnerHTML" ? (q = q ? q.__html : void 0, q != null && _t(t, q)) : h === "children" ? typeof q == "string" ? (i !== "textarea" || q !== "") && Mt(t, q) : typeof q == "number" && Mt(t, "" + q) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (l.hasOwnProperty(h) ? q != null && h === "onScroll" && ht("scroll", t) : q != null && S(t, h, q, _));
              }
              switch (i) {
                case "input":
                  ve(t), Fe(t, c, !1);
                  break;
                case "textarea":
                  ve(t), Xe(t);
                  break;
                case "option":
                  c.value != null && t.setAttribute("value", "" + D(c.value));
                  break;
                case "select":
                  t.multiple = !!c.multiple, h = c.value, h != null ? qe(t, !!c.multiple, h, !1) : c.defaultValue != null && qe(
                    t,
                    !!c.multiple,
                    c.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof u.onClick == "function" && (t.onclick = Oa);
              }
              switch (i) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  c = !!c.autoFocus;
                  break e;
                case "img":
                  c = !0;
                  break e;
                default:
                  c = !1;
              }
            }
            c && (s.flags |= 4);
          }
          s.ref !== null && (s.flags |= 512, s.flags |= 2097152);
        }
        return Yt(s), null;
      case 6:
        if (t && s.stateNode != null) Sm(t, s, t.memoizedProps, c);
        else {
          if (typeof c != "string" && s.stateNode === null) throw Error(r(166));
          if (i = Js(Ti.current), Js(Zn.current), Ua(s)) {
            if (c = s.stateNode, i = s.memoizedProps, c[Xn] = s, (h = c.nodeValue !== i) && (t = yn, t !== null)) switch (t.tag) {
              case 3:
                Da(c.nodeValue, i, (t.mode & 1) !== 0);
                break;
              case 5:
                t.memoizedProps.suppressHydrationWarning !== !0 && Da(c.nodeValue, i, (t.mode & 1) !== 0);
            }
            h && (s.flags |= 4);
          } else c = (i.nodeType === 9 ? i : i.ownerDocument).createTextNode(c), c[Xn] = s, s.stateNode = c;
        }
        return Yt(s), null;
      case 13:
        if (gt(kt), c = s.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (yt && bn !== null && (s.mode & 1) !== 0 && (s.flags & 128) === 0) Ef(), Tr(), s.flags |= 98560, h = !1;
          else if (h = Ua(s), c !== null && c.dehydrated !== null) {
            if (t === null) {
              if (!h) throw Error(r(318));
              if (h = s.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(r(317));
              h[Xn] = s;
            } else Tr(), (s.flags & 128) === 0 && (s.memoizedState = null), s.flags |= 4;
            Yt(s), h = !1;
          } else Dn !== null && (sd(Dn), Dn = null), h = !0;
          if (!h) return s.flags & 65536 ? s : null;
        }
        return (s.flags & 128) !== 0 ? (s.lanes = i, s) : (c = c !== null, c !== (t !== null && t.memoizedState !== null) && c && (s.child.flags |= 8192, (s.mode & 1) !== 0 && (t === null || (kt.current & 1) !== 0 ? Rt === 0 && (Rt = 3) : ad())), s.updateQueue !== null && (s.flags |= 4), Yt(s), null);
      case 4:
        return Nr(), Wc(t, s), t === null && Si(s.stateNode.containerInfo), Yt(s), null;
      case 10:
        return kc(s.type._context), Yt(s), null;
      case 17:
        return cn(s.type) && Ba(), Yt(s), null;
      case 19:
        if (gt(kt), h = s.memoizedState, h === null) return Yt(s), null;
        if (c = (s.flags & 128) !== 0, _ = h.rendering, _ === null) if (c) Ii(h, !1);
        else {
          if (Rt !== 0 || t !== null && (t.flags & 128) !== 0) for (t = s.child; t !== null; ) {
            if (_ = Xa(t), _ !== null) {
              for (s.flags |= 128, Ii(h, !1), c = _.updateQueue, c !== null && (s.updateQueue = c, s.flags |= 4), s.subtreeFlags = 0, c = i, i = s.child; i !== null; ) h = i, t = c, h.flags &= 14680066, _ = h.alternate, _ === null ? (h.childLanes = 0, h.lanes = t, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = _.childLanes, h.lanes = _.lanes, h.child = _.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = _.memoizedProps, h.memoizedState = _.memoizedState, h.updateQueue = _.updateQueue, h.type = _.type, t = _.dependencies, h.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }), i = i.sibling;
              return pt(kt, kt.current & 1 | 2), s.child;
            }
            t = t.sibling;
          }
          h.tail !== null && dt() > Vr && (s.flags |= 128, c = !0, Ii(h, !1), s.lanes = 4194304);
        }
        else {
          if (!c) if (t = Xa(_), t !== null) {
            if (s.flags |= 128, c = !0, i = t.updateQueue, i !== null && (s.updateQueue = i, s.flags |= 4), Ii(h, !0), h.tail === null && h.tailMode === "hidden" && !_.alternate && !yt) return Yt(s), null;
          } else 2 * dt() - h.renderingStartTime > Vr && i !== 1073741824 && (s.flags |= 128, c = !0, Ii(h, !1), s.lanes = 4194304);
          h.isBackwards ? (_.sibling = s.child, s.child = _) : (i = h.last, i !== null ? i.sibling = _ : s.child = _, h.last = _);
        }
        return h.tail !== null ? (s = h.tail, h.rendering = s, h.tail = s.sibling, h.renderingStartTime = dt(), s.sibling = null, i = kt.current, pt(kt, c ? i & 1 | 2 : i & 1), s) : (Yt(s), null);
      case 22:
      case 23:
        return id(), c = s.memoizedState !== null, t !== null && t.memoizedState !== null !== c && (s.flags |= 8192), c && (s.mode & 1) !== 0 ? (kn & 1073741824) !== 0 && (Yt(s), s.subtreeFlags & 6 && (s.flags |= 8192)) : Yt(s), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, s.tag));
  }
  function pb(t, s) {
    switch (mc(s), s.tag) {
      case 1:
        return cn(s.type) && Ba(), t = s.flags, t & 65536 ? (s.flags = t & -65537 | 128, s) : null;
      case 3:
        return Nr(), gt(ln), gt(Gt), Ec(), t = s.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (s.flags = t & -65537 | 128, s) : null;
      case 5:
        return $c(s), null;
      case 13:
        if (gt(kt), t = s.memoizedState, t !== null && t.dehydrated !== null) {
          if (s.alternate === null) throw Error(r(340));
          Tr();
        }
        return t = s.flags, t & 65536 ? (s.flags = t & -65537 | 128, s) : null;
      case 19:
        return gt(kt), null;
      case 4:
        return Nr(), null;
      case 10:
        return kc(s.type._context), null;
      case 22:
      case 23:
        return id(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ao = !1, Qt = !1, fb = typeof WeakSet == "function" ? WeakSet : Set, $e = null;
  function Dr(t, s) {
    var i = t.ref;
    if (i !== null) if (typeof i == "function") try {
      i(null);
    } catch (c) {
      $t(t, s, c);
    }
    else i.current = null;
  }
  function Gc(t, s, i) {
    try {
      i();
    } catch (c) {
      $t(t, s, c);
    }
  }
  var $m = !1;
  function mb(t, s) {
    if (ic = Ca, t = nf(), Xl(t)) {
      if ("selectionStart" in t) var i = { start: t.selectionStart, end: t.selectionEnd };
      else e: {
        i = (i = t.ownerDocument) && i.defaultView || window;
        var c = i.getSelection && i.getSelection();
        if (c && c.rangeCount !== 0) {
          i = c.anchorNode;
          var u = c.anchorOffset, h = c.focusNode;
          c = c.focusOffset;
          try {
            i.nodeType, h.nodeType;
          } catch {
            i = null;
            break e;
          }
          var _ = 0, O = -1, q = -1, J = 0, pe = 0, me = t, ue = null;
          t: for (; ; ) {
            for (var _e; me !== i || u !== 0 && me.nodeType !== 3 || (O = _ + u), me !== h || c !== 0 && me.nodeType !== 3 || (q = _ + c), me.nodeType === 3 && (_ += me.nodeValue.length), (_e = me.firstChild) !== null; )
              ue = me, me = _e;
            for (; ; ) {
              if (me === t) break t;
              if (ue === i && ++J === u && (O = _), ue === h && ++pe === c && (q = _), (_e = me.nextSibling) !== null) break;
              me = ue, ue = me.parentNode;
            }
            me = _e;
          }
          i = O === -1 || q === -1 ? null : { start: O, end: q };
        } else i = null;
      }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (ac = { focusedElem: t, selectionRange: i }, Ca = !1, $e = s; $e !== null; ) if (s = $e, t = s.child, (s.subtreeFlags & 1028) !== 0 && t !== null) t.return = s, $e = t;
    else for (; $e !== null; ) {
      s = $e;
      try {
        var Ee = s.alternate;
        if ((s.flags & 1024) !== 0) switch (s.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Ee !== null) {
              var Le = Ee.memoizedProps, Ct = Ee.memoizedState, K = s.stateNode, H = K.getSnapshotBeforeUpdate(s.elementType === s.type ? Le : On(s.type, Le), Ct);
              K.__reactInternalSnapshotBeforeUpdate = H;
            }
            break;
          case 3:
            var Y = s.stateNode.containerInfo;
            Y.nodeType === 1 ? Y.textContent = "" : Y.nodeType === 9 && Y.documentElement && Y.removeChild(Y.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(r(163));
        }
      } catch (ge) {
        $t(s, s.return, ge);
      }
      if (t = s.sibling, t !== null) {
        t.return = s.return, $e = t;
        break;
      }
      $e = s.return;
    }
    return Ee = $m, $m = !1, Ee;
  }
  function Di(t, s, i) {
    var c = s.updateQueue;
    if (c = c !== null ? c.lastEffect : null, c !== null) {
      var u = c = c.next;
      do {
        if ((u.tag & t) === t) {
          var h = u.destroy;
          u.destroy = void 0, h !== void 0 && Gc(s, i, h);
        }
        u = u.next;
      } while (u !== c);
    }
  }
  function oo(t, s) {
    if (s = s.updateQueue, s = s !== null ? s.lastEffect : null, s !== null) {
      var i = s = s.next;
      do {
        if ((i.tag & t) === t) {
          var c = i.create;
          i.destroy = c();
        }
        i = i.next;
      } while (i !== s);
    }
  }
  function Kc(t) {
    var s = t.ref;
    if (s !== null) {
      var i = t.stateNode;
      switch (t.tag) {
        case 5:
          t = i;
          break;
        default:
          t = i;
      }
      typeof s == "function" ? s(t) : s.current = t;
    }
  }
  function Cm(t) {
    var s = t.alternate;
    s !== null && (t.alternate = null, Cm(s)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (s = t.stateNode, s !== null && (delete s[Xn], delete s[Ci], delete s[dc], delete s[Q1], delete s[X1])), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  function Em(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 4;
  }
  function Mm(t) {
    e: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Em(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.flags & 2 || t.child === null || t.tag === 4) continue e;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Yc(t, s, i) {
    var c = t.tag;
    if (c === 5 || c === 6) t = t.stateNode, s ? i.nodeType === 8 ? i.parentNode.insertBefore(t, s) : i.insertBefore(t, s) : (i.nodeType === 8 ? (s = i.parentNode, s.insertBefore(t, i)) : (s = i, s.appendChild(t)), i = i._reactRootContainer, i != null || s.onclick !== null || (s.onclick = Oa));
    else if (c !== 4 && (t = t.child, t !== null)) for (Yc(t, s, i), t = t.sibling; t !== null; ) Yc(t, s, i), t = t.sibling;
  }
  function Qc(t, s, i) {
    var c = t.tag;
    if (c === 5 || c === 6) t = t.stateNode, s ? i.insertBefore(t, s) : i.appendChild(t);
    else if (c !== 4 && (t = t.child, t !== null)) for (Qc(t, s, i), t = t.sibling; t !== null; ) Qc(t, s, i), t = t.sibling;
  }
  var Ft = null, Vn = !1;
  function js(t, s, i) {
    for (i = i.child; i !== null; ) Pm(t, s, i), i = i.sibling;
  }
  function Pm(t, s, i) {
    if (Qn && typeof Qn.onCommitFiberUnmount == "function") try {
      Qn.onCommitFiberUnmount(ka, i);
    } catch {
    }
    switch (i.tag) {
      case 5:
        Qt || Dr(i, s);
      case 6:
        var c = Ft, u = Vn;
        Ft = null, js(t, s, i), Ft = c, Vn = u, Ft !== null && (Vn ? (t = Ft, i = i.stateNode, t.nodeType === 8 ? t.parentNode.removeChild(i) : t.removeChild(i)) : Ft.removeChild(i.stateNode));
        break;
      case 18:
        Ft !== null && (Vn ? (t = Ft, i = i.stateNode, t.nodeType === 8 ? cc(t.parentNode, i) : t.nodeType === 1 && cc(t, i), hi(t)) : cc(Ft, i.stateNode));
        break;
      case 4:
        c = Ft, u = Vn, Ft = i.stateNode.containerInfo, Vn = !0, js(t, s, i), Ft = c, Vn = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Qt && (c = i.updateQueue, c !== null && (c = c.lastEffect, c !== null))) {
          u = c = c.next;
          do {
            var h = u, _ = h.destroy;
            h = h.tag, _ !== void 0 && ((h & 2) !== 0 || (h & 4) !== 0) && Gc(i, s, _), u = u.next;
          } while (u !== c);
        }
        js(t, s, i);
        break;
      case 1:
        if (!Qt && (Dr(i, s), c = i.stateNode, typeof c.componentWillUnmount == "function")) try {
          c.props = i.memoizedProps, c.state = i.memoizedState, c.componentWillUnmount();
        } catch (O) {
          $t(i, s, O);
        }
        js(t, s, i);
        break;
      case 21:
        js(t, s, i);
        break;
      case 22:
        i.mode & 1 ? (Qt = (c = Qt) || i.memoizedState !== null, js(t, s, i), Qt = c) : js(t, s, i);
        break;
      default:
        js(t, s, i);
    }
  }
  function Lm(t) {
    var s = t.updateQueue;
    if (s !== null) {
      t.updateQueue = null;
      var i = t.stateNode;
      i === null && (i = t.stateNode = new fb()), s.forEach(function(c) {
        var u = _b.bind(null, t, c);
        i.has(c) || (i.add(c), c.then(u, u));
      });
    }
  }
  function Bn(t, s) {
    var i = s.deletions;
    if (i !== null) for (var c = 0; c < i.length; c++) {
      var u = i[c];
      try {
        var h = t, _ = s, O = _;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 5:
              Ft = O.stateNode, Vn = !1;
              break e;
            case 3:
              Ft = O.stateNode.containerInfo, Vn = !0;
              break e;
            case 4:
              Ft = O.stateNode.containerInfo, Vn = !0;
              break e;
          }
          O = O.return;
        }
        if (Ft === null) throw Error(r(160));
        Pm(h, _, u), Ft = null, Vn = !1;
        var q = u.alternate;
        q !== null && (q.return = null), u.return = null;
      } catch (J) {
        $t(u, s, J);
      }
    }
    if (s.subtreeFlags & 12854) for (s = s.child; s !== null; ) Tm(s, t), s = s.sibling;
  }
  function Tm(t, s) {
    var i = t.alternate, c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Bn(s, t), es(t), c & 4) {
          try {
            Di(3, t, t.return), oo(3, t);
          } catch (Le) {
            $t(t, t.return, Le);
          }
          try {
            Di(5, t, t.return);
          } catch (Le) {
            $t(t, t.return, Le);
          }
        }
        break;
      case 1:
        Bn(s, t), es(t), c & 512 && i !== null && Dr(i, i.return);
        break;
      case 5:
        if (Bn(s, t), es(t), c & 512 && i !== null && Dr(i, i.return), t.flags & 32) {
          var u = t.stateNode;
          try {
            Mt(u, "");
          } catch (Le) {
            $t(t, t.return, Le);
          }
        }
        if (c & 4 && (u = t.stateNode, u != null)) {
          var h = t.memoizedProps, _ = i !== null ? i.memoizedProps : h, O = t.type, q = t.updateQueue;
          if (t.updateQueue = null, q !== null) try {
            O === "input" && h.type === "radio" && h.name != null && we(u, h), ut(O, _);
            var J = ut(O, h);
            for (_ = 0; _ < q.length; _ += 2) {
              var pe = q[_], me = q[_ + 1];
              pe === "style" ? Me(u, me) : pe === "dangerouslySetInnerHTML" ? _t(u, me) : pe === "children" ? Mt(u, me) : S(u, pe, me, J);
            }
            switch (O) {
              case "input":
                Ze(u, h);
                break;
              case "textarea":
                Be(u, h);
                break;
              case "select":
                var ue = u._wrapperState.wasMultiple;
                u._wrapperState.wasMultiple = !!h.multiple;
                var _e = h.value;
                _e != null ? qe(u, !!h.multiple, _e, !1) : ue !== !!h.multiple && (h.defaultValue != null ? qe(
                  u,
                  !!h.multiple,
                  h.defaultValue,
                  !0
                ) : qe(u, !!h.multiple, h.multiple ? [] : "", !1));
            }
            u[Ci] = h;
          } catch (Le) {
            $t(t, t.return, Le);
          }
        }
        break;
      case 6:
        if (Bn(s, t), es(t), c & 4) {
          if (t.stateNode === null) throw Error(r(162));
          u = t.stateNode, h = t.memoizedProps;
          try {
            u.nodeValue = h;
          } catch (Le) {
            $t(t, t.return, Le);
          }
        }
        break;
      case 3:
        if (Bn(s, t), es(t), c & 4 && i !== null && i.memoizedState.isDehydrated) try {
          hi(s.containerInfo);
        } catch (Le) {
          $t(t, t.return, Le);
        }
        break;
      case 4:
        Bn(s, t), es(t);
        break;
      case 13:
        Bn(s, t), es(t), u = t.child, u.flags & 8192 && (h = u.memoizedState !== null, u.stateNode.isHidden = h, !h || u.alternate !== null && u.alternate.memoizedState !== null || (Jc = dt())), c & 4 && Lm(t);
        break;
      case 22:
        if (pe = i !== null && i.memoizedState !== null, t.mode & 1 ? (Qt = (J = Qt) || pe, Bn(s, t), Qt = J) : Bn(s, t), es(t), c & 8192) {
          if (J = t.memoizedState !== null, (t.stateNode.isHidden = J) && !pe && (t.mode & 1) !== 0) for ($e = t, pe = t.child; pe !== null; ) {
            for (me = $e = pe; $e !== null; ) {
              switch (ue = $e, _e = ue.child, ue.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Di(4, ue, ue.return);
                  break;
                case 1:
                  Dr(ue, ue.return);
                  var Ee = ue.stateNode;
                  if (typeof Ee.componentWillUnmount == "function") {
                    c = ue, i = ue.return;
                    try {
                      s = c, Ee.props = s.memoizedProps, Ee.state = s.memoizedState, Ee.componentWillUnmount();
                    } catch (Le) {
                      $t(c, i, Le);
                    }
                  }
                  break;
                case 5:
                  Dr(ue, ue.return);
                  break;
                case 22:
                  if (ue.memoizedState !== null) {
                    jm(me);
                    continue;
                  }
              }
              _e !== null ? (_e.return = ue, $e = _e) : jm(me);
            }
            pe = pe.sibling;
          }
          e: for (pe = null, me = t; ; ) {
            if (me.tag === 5) {
              if (pe === null) {
                pe = me;
                try {
                  u = me.stateNode, J ? (h = u.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (O = me.stateNode, q = me.memoizedProps.style, _ = q != null && q.hasOwnProperty("display") ? q.display : null, O.style.display = Ne("display", _));
                } catch (Le) {
                  $t(t, t.return, Le);
                }
              }
            } else if (me.tag === 6) {
              if (pe === null) try {
                me.stateNode.nodeValue = J ? "" : me.memoizedProps;
              } catch (Le) {
                $t(t, t.return, Le);
              }
            } else if ((me.tag !== 22 && me.tag !== 23 || me.memoizedState === null || me === t) && me.child !== null) {
              me.child.return = me, me = me.child;
              continue;
            }
            if (me === t) break e;
            for (; me.sibling === null; ) {
              if (me.return === null || me.return === t) break e;
              pe === me && (pe = null), me = me.return;
            }
            pe === me && (pe = null), me.sibling.return = me.return, me = me.sibling;
          }
        }
        break;
      case 19:
        Bn(s, t), es(t), c & 4 && Lm(t);
        break;
      case 21:
        break;
      default:
        Bn(
          s,
          t
        ), es(t);
    }
  }
  function es(t) {
    var s = t.flags;
    if (s & 2) {
      try {
        e: {
          for (var i = t.return; i !== null; ) {
            if (Em(i)) {
              var c = i;
              break e;
            }
            i = i.return;
          }
          throw Error(r(160));
        }
        switch (c.tag) {
          case 5:
            var u = c.stateNode;
            c.flags & 32 && (Mt(u, ""), c.flags &= -33);
            var h = Mm(t);
            Qc(t, h, u);
            break;
          case 3:
          case 4:
            var _ = c.stateNode.containerInfo, O = Mm(t);
            Yc(t, O, _);
            break;
          default:
            throw Error(r(161));
        }
      } catch (q) {
        $t(t, t.return, q);
      }
      t.flags &= -3;
    }
    s & 4096 && (t.flags &= -4097);
  }
  function hb(t, s, i) {
    $e = t, Am(t);
  }
  function Am(t, s, i) {
    for (var c = (t.mode & 1) !== 0; $e !== null; ) {
      var u = $e, h = u.child;
      if (u.tag === 22 && c) {
        var _ = u.memoizedState !== null || ao;
        if (!_) {
          var O = u.alternate, q = O !== null && O.memoizedState !== null || Qt;
          O = ao;
          var J = Qt;
          if (ao = _, (Qt = q) && !J) for ($e = u; $e !== null; ) _ = $e, q = _.child, _.tag === 22 && _.memoizedState !== null ? Nm(u) : q !== null ? (q.return = _, $e = q) : Nm(u);
          for (; h !== null; ) $e = h, Am(h), h = h.sibling;
          $e = u, ao = O, Qt = J;
        }
        Rm(t);
      } else (u.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = u, $e = h) : Rm(t);
    }
  }
  function Rm(t) {
    for (; $e !== null; ) {
      var s = $e;
      if ((s.flags & 8772) !== 0) {
        var i = s.alternate;
        try {
          if ((s.flags & 8772) !== 0) switch (s.tag) {
            case 0:
            case 11:
            case 15:
              Qt || oo(5, s);
              break;
            case 1:
              var c = s.stateNode;
              if (s.flags & 4 && !Qt) if (i === null) c.componentDidMount();
              else {
                var u = s.elementType === s.type ? i.memoizedProps : On(s.type, i.memoizedProps);
                c.componentDidUpdate(u, i.memoizedState, c.__reactInternalSnapshotBeforeUpdate);
              }
              var h = s.updateQueue;
              h !== null && jf(s, h, c);
              break;
            case 3:
              var _ = s.updateQueue;
              if (_ !== null) {
                if (i = null, s.child !== null) switch (s.child.tag) {
                  case 5:
                    i = s.child.stateNode;
                    break;
                  case 1:
                    i = s.child.stateNode;
                }
                jf(s, _, i);
              }
              break;
            case 5:
              var O = s.stateNode;
              if (i === null && s.flags & 4) {
                i = O;
                var q = s.memoizedProps;
                switch (s.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    q.autoFocus && i.focus();
                    break;
                  case "img":
                    q.src && (i.src = q.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (s.memoizedState === null) {
                var J = s.alternate;
                if (J !== null) {
                  var pe = J.memoizedState;
                  if (pe !== null) {
                    var me = pe.dehydrated;
                    me !== null && hi(me);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(r(163));
          }
          Qt || s.flags & 512 && Kc(s);
        } catch (ue) {
          $t(s, s.return, ue);
        }
      }
      if (s === t) {
        $e = null;
        break;
      }
      if (i = s.sibling, i !== null) {
        i.return = s.return, $e = i;
        break;
      }
      $e = s.return;
    }
  }
  function jm(t) {
    for (; $e !== null; ) {
      var s = $e;
      if (s === t) {
        $e = null;
        break;
      }
      var i = s.sibling;
      if (i !== null) {
        i.return = s.return, $e = i;
        break;
      }
      $e = s.return;
    }
  }
  function Nm(t) {
    for (; $e !== null; ) {
      var s = $e;
      try {
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            var i = s.return;
            try {
              oo(4, s);
            } catch (q) {
              $t(s, i, q);
            }
            break;
          case 1:
            var c = s.stateNode;
            if (typeof c.componentDidMount == "function") {
              var u = s.return;
              try {
                c.componentDidMount();
              } catch (q) {
                $t(s, u, q);
              }
            }
            var h = s.return;
            try {
              Kc(s);
            } catch (q) {
              $t(s, h, q);
            }
            break;
          case 5:
            var _ = s.return;
            try {
              Kc(s);
            } catch (q) {
              $t(s, _, q);
            }
        }
      } catch (q) {
        $t(s, s.return, q);
      }
      if (s === t) {
        $e = null;
        break;
      }
      var O = s.sibling;
      if (O !== null) {
        O.return = s.return, $e = O;
        break;
      }
      $e = s.return;
    }
  }
  var gb = Math.ceil, lo = T.ReactCurrentDispatcher, Xc = T.ReactCurrentOwner, Pn = T.ReactCurrentBatchConfig, Je = 0, Dt = null, Pt = null, qt = 0, kn = 0, Or = Ps(0), Rt = 0, Oi = null, tr = 0, co = 0, Zc = 0, Vi = null, un = null, Jc = 0, Vr = 1 / 0, fs = null, uo = !1, ed = null, Ns = null, po = !1, Is = null, fo = 0, Bi = 0, td = null, mo = -1, ho = 0;
  function tn() {
    return (Je & 6) !== 0 ? dt() : mo !== -1 ? mo : mo = dt();
  }
  function Ds(t) {
    return (t.mode & 1) === 0 ? 1 : (Je & 2) !== 0 && qt !== 0 ? qt & -qt : J1.transition !== null ? (ho === 0 && (ho = Ep()), ho) : (t = it, t !== 0 || (t = window.event, t = t === void 0 ? 16 : Ip(t.type)), t);
  }
  function Fn(t, s, i, c) {
    if (50 < Bi) throw Bi = 0, td = null, Error(r(185));
    di(t, i, c), ((Je & 2) === 0 || t !== Dt) && (t === Dt && ((Je & 2) === 0 && (co |= i), Rt === 4 && Os(t, qt)), pn(t, c), i === 1 && Je === 0 && (s.mode & 1) === 0 && (Vr = dt() + 500, qa && Ts()));
  }
  function pn(t, s) {
    var i = t.callbackNode;
    J0(t, s);
    var c = _a(t, t === Dt ? qt : 0);
    if (c === 0) i !== null && Gs(i), t.callbackNode = null, t.callbackPriority = 0;
    else if (s = c & -c, t.callbackPriority !== s) {
      if (i != null && Gs(i), s === 1) t.tag === 0 ? Z1(Dm.bind(null, t)) : wf(Dm.bind(null, t)), K1(function() {
        (Je & 6) === 0 && Ts();
      }), i = null;
      else {
        switch (Mp(c)) {
          case 1:
            i = yr;
            break;
          case 4:
            i = $p;
            break;
          case 16:
            i = ba;
            break;
          case 536870912:
            i = Cp;
            break;
          default:
            i = ba;
        }
        i = Um(i, Im.bind(null, t));
      }
      t.callbackPriority = s, t.callbackNode = i;
    }
  }
  function Im(t, s) {
    if (mo = -1, ho = 0, (Je & 6) !== 0) throw Error(r(327));
    var i = t.callbackNode;
    if (Br() && t.callbackNode !== i) return null;
    var c = _a(t, t === Dt ? qt : 0);
    if (c === 0) return null;
    if ((c & 30) !== 0 || (c & t.expiredLanes) !== 0 || s) s = go(t, c);
    else {
      s = c;
      var u = Je;
      Je |= 2;
      var h = Vm();
      (Dt !== t || qt !== s) && (fs = null, Vr = dt() + 500, sr(t, s));
      do
        try {
          bb();
          break;
        } catch (O) {
          Om(t, O);
        }
      while (!0);
      bc(), lo.current = h, Je = u, Pt !== null ? s = 0 : (Dt = null, qt = 0, s = Rt);
    }
    if (s !== 0) {
      if (s === 2 && (u = Nl(t), u !== 0 && (c = u, s = nd(t, u))), s === 1) throw i = Oi, sr(t, 0), Os(t, c), pn(t, dt()), i;
      if (s === 6) Os(t, c);
      else {
        if (u = t.current.alternate, (c & 30) === 0 && !vb(u) && (s = go(t, c), s === 2 && (h = Nl(t), h !== 0 && (c = h, s = nd(t, h))), s === 1)) throw i = Oi, sr(t, 0), Os(t, c), pn(t, dt()), i;
        switch (t.finishedWork = u, t.finishedLanes = c, s) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            rr(t, un, fs);
            break;
          case 3:
            if (Os(t, c), (c & 130023424) === c && (s = Jc + 500 - dt(), 10 < s)) {
              if (_a(t, 0) !== 0) break;
              if (u = t.suspendedLanes, (u & c) !== c) {
                tn(), t.pingedLanes |= t.suspendedLanes & u;
                break;
              }
              t.timeoutHandle = lc(rr.bind(null, t, un, fs), s);
              break;
            }
            rr(t, un, fs);
            break;
          case 4:
            if (Os(t, c), (c & 4194240) === c) break;
            for (s = t.eventTimes, u = -1; 0 < c; ) {
              var _ = 31 - Nn(c);
              h = 1 << _, _ = s[_], _ > u && (u = _), c &= ~h;
            }
            if (c = u, c = dt() - c, c = (120 > c ? 120 : 480 > c ? 480 : 1080 > c ? 1080 : 1920 > c ? 1920 : 3e3 > c ? 3e3 : 4320 > c ? 4320 : 1960 * gb(c / 1960)) - c, 10 < c) {
              t.timeoutHandle = lc(rr.bind(null, t, un, fs), c);
              break;
            }
            rr(t, un, fs);
            break;
          case 5:
            rr(t, un, fs);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return pn(t, dt()), t.callbackNode === i ? Im.bind(null, t) : null;
  }
  function nd(t, s) {
    var i = Vi;
    return t.current.memoizedState.isDehydrated && (sr(t, s).flags |= 256), t = go(t, s), t !== 2 && (s = un, un = i, s !== null && sd(s)), t;
  }
  function sd(t) {
    un === null ? un = t : un.push.apply(un, t);
  }
  function vb(t) {
    for (var s = t; ; ) {
      if (s.flags & 16384) {
        var i = s.updateQueue;
        if (i !== null && (i = i.stores, i !== null)) for (var c = 0; c < i.length; c++) {
          var u = i[c], h = u.getSnapshot;
          u = u.value;
          try {
            if (!In(h(), u)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (i = s.child, s.subtreeFlags & 16384 && i !== null) i.return = s, s = i;
      else {
        if (s === t) break;
        for (; s.sibling === null; ) {
          if (s.return === null || s.return === t) return !0;
          s = s.return;
        }
        s.sibling.return = s.return, s = s.sibling;
      }
    }
    return !0;
  }
  function Os(t, s) {
    for (s &= ~Zc, s &= ~co, t.suspendedLanes |= s, t.pingedLanes &= ~s, t = t.expirationTimes; 0 < s; ) {
      var i = 31 - Nn(s), c = 1 << i;
      t[i] = -1, s &= ~c;
    }
  }
  function Dm(t) {
    if ((Je & 6) !== 0) throw Error(r(327));
    Br();
    var s = _a(t, 0);
    if ((s & 1) === 0) return pn(t, dt()), null;
    var i = go(t, s);
    if (t.tag !== 0 && i === 2) {
      var c = Nl(t);
      c !== 0 && (s = c, i = nd(t, c));
    }
    if (i === 1) throw i = Oi, sr(t, 0), Os(t, s), pn(t, dt()), i;
    if (i === 6) throw Error(r(345));
    return t.finishedWork = t.current.alternate, t.finishedLanes = s, rr(t, un, fs), pn(t, dt()), null;
  }
  function rd(t, s) {
    var i = Je;
    Je |= 1;
    try {
      return t(s);
    } finally {
      Je = i, Je === 0 && (Vr = dt() + 500, qa && Ts());
    }
  }
  function nr(t) {
    Is !== null && Is.tag === 0 && (Je & 6) === 0 && Br();
    var s = Je;
    Je |= 1;
    var i = Pn.transition, c = it;
    try {
      if (Pn.transition = null, it = 1, t) return t();
    } finally {
      it = c, Pn.transition = i, Je = s, (Je & 6) === 0 && Ts();
    }
  }
  function id() {
    kn = Or.current, gt(Or);
  }
  function sr(t, s) {
    t.finishedWork = null, t.finishedLanes = 0;
    var i = t.timeoutHandle;
    if (i !== -1 && (t.timeoutHandle = -1, G1(i)), Pt !== null) for (i = Pt.return; i !== null; ) {
      var c = i;
      switch (mc(c), c.tag) {
        case 1:
          c = c.type.childContextTypes, c != null && Ba();
          break;
        case 3:
          Nr(), gt(ln), gt(Gt), Ec();
          break;
        case 5:
          $c(c);
          break;
        case 4:
          Nr();
          break;
        case 13:
          gt(kt);
          break;
        case 19:
          gt(kt);
          break;
        case 10:
          kc(c.type._context);
          break;
        case 22:
        case 23:
          id();
      }
      i = i.return;
    }
    if (Dt = t, Pt = t = Vs(t.current, null), qt = kn = s, Rt = 0, Oi = null, Zc = co = tr = 0, un = Vi = null, Zs !== null) {
      for (s = 0; s < Zs.length; s++) if (i = Zs[s], c = i.interleaved, c !== null) {
        i.interleaved = null;
        var u = c.next, h = i.pending;
        if (h !== null) {
          var _ = h.next;
          h.next = u, c.next = _;
        }
        i.pending = c;
      }
      Zs = null;
    }
    return t;
  }
  function Om(t, s) {
    do {
      var i = Pt;
      try {
        if (bc(), Za.current = no, Ja) {
          for (var c = xt.memoizedState; c !== null; ) {
            var u = c.queue;
            u !== null && (u.pending = null), c = c.next;
          }
          Ja = !1;
        }
        if (er = 0, It = At = xt = null, Ai = !1, Ri = 0, Xc.current = null, i === null || i.return === null) {
          Rt = 1, Oi = s, Pt = null;
          break;
        }
        e: {
          var h = t, _ = i.return, O = i, q = s;
          if (s = qt, O.flags |= 32768, q !== null && typeof q == "object" && typeof q.then == "function") {
            var J = q, pe = O, me = pe.tag;
            if ((pe.mode & 1) === 0 && (me === 0 || me === 11 || me === 15)) {
              var ue = pe.alternate;
              ue ? (pe.updateQueue = ue.updateQueue, pe.memoizedState = ue.memoizedState, pe.lanes = ue.lanes) : (pe.updateQueue = null, pe.memoizedState = null);
            }
            var _e = cm(_);
            if (_e !== null) {
              _e.flags &= -257, dm(_e, _, O, h, s), _e.mode & 1 && lm(h, J, s), s = _e, q = J;
              var Ee = s.updateQueue;
              if (Ee === null) {
                var Le = /* @__PURE__ */ new Set();
                Le.add(q), s.updateQueue = Le;
              } else Ee.add(q);
              break e;
            } else {
              if ((s & 1) === 0) {
                lm(h, J, s), ad();
                break e;
              }
              q = Error(r(426));
            }
          } else if (yt && O.mode & 1) {
            var Ct = cm(_);
            if (Ct !== null) {
              (Ct.flags & 65536) === 0 && (Ct.flags |= 256), dm(Ct, _, O, h, s), vc(Ir(q, O));
              break e;
            }
          }
          h = q = Ir(q, O), Rt !== 4 && (Rt = 2), Vi === null ? Vi = [h] : Vi.push(h), h = _;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, s &= -s, h.lanes |= s;
                var K = am(h, q, s);
                Rf(h, K);
                break e;
              case 1:
                O = q;
                var H = h.type, Y = h.stateNode;
                if ((h.flags & 128) === 0 && (typeof H.getDerivedStateFromError == "function" || Y !== null && typeof Y.componentDidCatch == "function" && (Ns === null || !Ns.has(Y)))) {
                  h.flags |= 65536, s &= -s, h.lanes |= s;
                  var ge = om(h, O, s);
                  Rf(h, ge);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        Fm(i);
      } catch (Te) {
        s = Te, Pt === i && i !== null && (Pt = i = i.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Vm() {
    var t = lo.current;
    return lo.current = no, t === null ? no : t;
  }
  function ad() {
    (Rt === 0 || Rt === 3 || Rt === 2) && (Rt = 4), Dt === null || (tr & 268435455) === 0 && (co & 268435455) === 0 || Os(Dt, qt);
  }
  function go(t, s) {
    var i = Je;
    Je |= 2;
    var c = Vm();
    (Dt !== t || qt !== s) && (fs = null, sr(t, s));
    do
      try {
        yb();
        break;
      } catch (u) {
        Om(t, u);
      }
    while (!0);
    if (bc(), Je = i, lo.current = c, Pt !== null) throw Error(r(261));
    return Dt = null, qt = 0, Rt;
  }
  function yb() {
    for (; Pt !== null; ) Bm(Pt);
  }
  function bb() {
    for (; Pt !== null && !oi(); ) Bm(Pt);
  }
  function Bm(t) {
    var s = Hm(t.alternate, t, kn);
    t.memoizedProps = t.pendingProps, s === null ? Fm(t) : Pt = s, Xc.current = null;
  }
  function Fm(t) {
    var s = t;
    do {
      var i = s.alternate;
      if (t = s.return, (s.flags & 32768) === 0) {
        if (i = ub(i, s, kn), i !== null) {
          Pt = i;
          return;
        }
      } else {
        if (i = pb(i, s), i !== null) {
          i.flags &= 32767, Pt = i;
          return;
        }
        if (t !== null) t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null;
        else {
          Rt = 6, Pt = null;
          return;
        }
      }
      if (s = s.sibling, s !== null) {
        Pt = s;
        return;
      }
      Pt = s = t;
    } while (s !== null);
    Rt === 0 && (Rt = 5);
  }
  function rr(t, s, i) {
    var c = it, u = Pn.transition;
    try {
      Pn.transition = null, it = 1, kb(t, s, i, c);
    } finally {
      Pn.transition = u, it = c;
    }
    return null;
  }
  function kb(t, s, i, c) {
    do
      Br();
    while (Is !== null);
    if ((Je & 6) !== 0) throw Error(r(327));
    i = t.finishedWork;
    var u = t.finishedLanes;
    if (i === null) return null;
    if (t.finishedWork = null, t.finishedLanes = 0, i === t.current) throw Error(r(177));
    t.callbackNode = null, t.callbackPriority = 0;
    var h = i.lanes | i.childLanes;
    if (e1(t, h), t === Dt && (Pt = Dt = null, qt = 0), (i.subtreeFlags & 2064) === 0 && (i.flags & 2064) === 0 || po || (po = !0, Um(ba, function() {
      return Br(), null;
    })), h = (i.flags & 15990) !== 0, (i.subtreeFlags & 15990) !== 0 || h) {
      h = Pn.transition, Pn.transition = null;
      var _ = it;
      it = 1;
      var O = Je;
      Je |= 4, Xc.current = null, mb(t, i), Tm(i, t), B1(ac), Ca = !!ic, ac = ic = null, t.current = i, hb(i), on(), Je = O, it = _, Pn.transition = h;
    } else t.current = i;
    if (po && (po = !1, Is = t, fo = u), h = t.pendingLanes, h === 0 && (Ns = null), K0(i.stateNode), pn(t, dt()), s !== null) for (c = t.onRecoverableError, i = 0; i < s.length; i++) u = s[i], c(u.value, { componentStack: u.stack, digest: u.digest });
    if (uo) throw uo = !1, t = ed, ed = null, t;
    return (fo & 1) !== 0 && t.tag !== 0 && Br(), h = t.pendingLanes, (h & 1) !== 0 ? t === td ? Bi++ : (Bi = 0, td = t) : Bi = 0, Ts(), null;
  }
  function Br() {
    if (Is !== null) {
      var t = Mp(fo), s = Pn.transition, i = it;
      try {
        if (Pn.transition = null, it = 16 > t ? 16 : t, Is === null) var c = !1;
        else {
          if (t = Is, Is = null, fo = 0, (Je & 6) !== 0) throw Error(r(331));
          var u = Je;
          for (Je |= 4, $e = t.current; $e !== null; ) {
            var h = $e, _ = h.child;
            if (($e.flags & 16) !== 0) {
              var O = h.deletions;
              if (O !== null) {
                for (var q = 0; q < O.length; q++) {
                  var J = O[q];
                  for ($e = J; $e !== null; ) {
                    var pe = $e;
                    switch (pe.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Di(8, pe, h);
                    }
                    var me = pe.child;
                    if (me !== null) me.return = pe, $e = me;
                    else for (; $e !== null; ) {
                      pe = $e;
                      var ue = pe.sibling, _e = pe.return;
                      if (Cm(pe), pe === J) {
                        $e = null;
                        break;
                      }
                      if (ue !== null) {
                        ue.return = _e, $e = ue;
                        break;
                      }
                      $e = _e;
                    }
                  }
                }
                var Ee = h.alternate;
                if (Ee !== null) {
                  var Le = Ee.child;
                  if (Le !== null) {
                    Ee.child = null;
                    do {
                      var Ct = Le.sibling;
                      Le.sibling = null, Le = Ct;
                    } while (Le !== null);
                  }
                }
                $e = h;
              }
            }
            if ((h.subtreeFlags & 2064) !== 0 && _ !== null) _.return = h, $e = _;
            else e: for (; $e !== null; ) {
              if (h = $e, (h.flags & 2048) !== 0) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  Di(9, h, h.return);
              }
              var K = h.sibling;
              if (K !== null) {
                K.return = h.return, $e = K;
                break e;
              }
              $e = h.return;
            }
          }
          var H = t.current;
          for ($e = H; $e !== null; ) {
            _ = $e;
            var Y = _.child;
            if ((_.subtreeFlags & 2064) !== 0 && Y !== null) Y.return = _, $e = Y;
            else e: for (_ = H; $e !== null; ) {
              if (O = $e, (O.flags & 2048) !== 0) try {
                switch (O.tag) {
                  case 0:
                  case 11:
                  case 15:
                    oo(9, O);
                }
              } catch (Te) {
                $t(O, O.return, Te);
              }
              if (O === _) {
                $e = null;
                break e;
              }
              var ge = O.sibling;
              if (ge !== null) {
                ge.return = O.return, $e = ge;
                break e;
              }
              $e = O.return;
            }
          }
          if (Je = u, Ts(), Qn && typeof Qn.onPostCommitFiberRoot == "function") try {
            Qn.onPostCommitFiberRoot(ka, t);
          } catch {
          }
          c = !0;
        }
        return c;
      } finally {
        it = i, Pn.transition = s;
      }
    }
    return !1;
  }
  function qm(t, s, i) {
    s = Ir(i, s), s = am(t, s, 1), t = Rs(t, s, 1), s = tn(), t !== null && (di(t, 1, s), pn(t, s));
  }
  function $t(t, s, i) {
    if (t.tag === 3) qm(t, t, i);
    else for (; s !== null; ) {
      if (s.tag === 3) {
        qm(s, t, i);
        break;
      } else if (s.tag === 1) {
        var c = s.stateNode;
        if (typeof s.type.getDerivedStateFromError == "function" || typeof c.componentDidCatch == "function" && (Ns === null || !Ns.has(c))) {
          t = Ir(i, t), t = om(s, t, 1), s = Rs(s, t, 1), t = tn(), s !== null && (di(s, 1, t), pn(s, t));
          break;
        }
      }
      s = s.return;
    }
  }
  function xb(t, s, i) {
    var c = t.pingCache;
    c !== null && c.delete(s), s = tn(), t.pingedLanes |= t.suspendedLanes & i, Dt === t && (qt & i) === i && (Rt === 4 || Rt === 3 && (qt & 130023424) === qt && 500 > dt() - Jc ? sr(t, 0) : Zc |= i), pn(t, s);
  }
  function zm(t, s) {
    s === 0 && ((t.mode & 1) === 0 ? s = 1 : (s = wa, wa <<= 1, (wa & 130023424) === 0 && (wa = 4194304)));
    var i = tn();
    t = ds(t, s), t !== null && (di(t, s, i), pn(t, i));
  }
  function wb(t) {
    var s = t.memoizedState, i = 0;
    s !== null && (i = s.retryLane), zm(t, i);
  }
  function _b(t, s) {
    var i = 0;
    switch (t.tag) {
      case 13:
        var c = t.stateNode, u = t.memoizedState;
        u !== null && (i = u.retryLane);
        break;
      case 19:
        c = t.stateNode;
        break;
      default:
        throw Error(r(314));
    }
    c !== null && c.delete(s), zm(t, i);
  }
  var Hm;
  Hm = function(t, s, i) {
    if (t !== null) if (t.memoizedProps !== s.pendingProps || ln.current) dn = !0;
    else {
      if ((t.lanes & i) === 0 && (s.flags & 128) === 0) return dn = !1, db(t, s, i);
      dn = (t.flags & 131072) !== 0;
    }
    else dn = !1, yt && (s.flags & 1048576) !== 0 && _f(s, Ha, s.index);
    switch (s.lanes = 0, s.tag) {
      case 2:
        var c = s.type;
        io(t, s), t = s.pendingProps;
        var u = Mr(s, Gt.current);
        jr(s, i), u = Lc(null, s, c, t, u, i);
        var h = Tc();
        return s.flags |= 1, typeof u == "object" && u !== null && typeof u.render == "function" && u.$$typeof === void 0 ? (s.tag = 1, s.memoizedState = null, s.updateQueue = null, cn(c) ? (h = !0, Fa(s)) : h = !1, s.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, _c(s), u.updater = so, s.stateNode = u, u._reactInternals = s, Dc(s, c, t, i), s = Fc(null, s, c, !0, h, i)) : (s.tag = 0, yt && h && fc(s), en(null, s, u, i), s = s.child), s;
      case 16:
        c = s.elementType;
        e: {
          switch (io(t, s), t = s.pendingProps, u = c._init, c = u(c._payload), s.type = c, u = s.tag = $b(c), t = On(c, t), u) {
            case 0:
              s = Bc(null, s, c, t, i);
              break e;
            case 1:
              s = gm(null, s, c, t, i);
              break e;
            case 11:
              s = um(null, s, c, t, i);
              break e;
            case 14:
              s = pm(null, s, c, On(c.type, t), i);
              break e;
          }
          throw Error(r(
            306,
            c,
            ""
          ));
        }
        return s;
      case 0:
        return c = s.type, u = s.pendingProps, u = s.elementType === c ? u : On(c, u), Bc(t, s, c, u, i);
      case 1:
        return c = s.type, u = s.pendingProps, u = s.elementType === c ? u : On(c, u), gm(t, s, c, u, i);
      case 3:
        e: {
          if (vm(s), t === null) throw Error(r(387));
          c = s.pendingProps, h = s.memoizedState, u = h.element, Af(t, s), Qa(s, c, null, i);
          var _ = s.memoizedState;
          if (c = _.element, h.isDehydrated) if (h = { element: c, isDehydrated: !1, cache: _.cache, pendingSuspenseBoundaries: _.pendingSuspenseBoundaries, transitions: _.transitions }, s.updateQueue.baseState = h, s.memoizedState = h, s.flags & 256) {
            u = Ir(Error(r(423)), s), s = ym(t, s, c, i, u);
            break e;
          } else if (c !== u) {
            u = Ir(Error(r(424)), s), s = ym(t, s, c, i, u);
            break e;
          } else for (bn = Ms(s.stateNode.containerInfo.firstChild), yn = s, yt = !0, Dn = null, i = Lf(s, null, c, i), s.child = i; i; ) i.flags = i.flags & -3 | 4096, i = i.sibling;
          else {
            if (Tr(), c === u) {
              s = ps(t, s, i);
              break e;
            }
            en(t, s, c, i);
          }
          s = s.child;
        }
        return s;
      case 5:
        return Nf(s), t === null && gc(s), c = s.type, u = s.pendingProps, h = t !== null ? t.memoizedProps : null, _ = u.children, oc(c, u) ? _ = null : h !== null && oc(c, h) && (s.flags |= 32), hm(t, s), en(t, s, _, i), s.child;
      case 6:
        return t === null && gc(s), null;
      case 13:
        return bm(t, s, i);
      case 4:
        return Sc(s, s.stateNode.containerInfo), c = s.pendingProps, t === null ? s.child = Ar(s, null, c, i) : en(t, s, c, i), s.child;
      case 11:
        return c = s.type, u = s.pendingProps, u = s.elementType === c ? u : On(c, u), um(t, s, c, u, i);
      case 7:
        return en(t, s, s.pendingProps, i), s.child;
      case 8:
        return en(t, s, s.pendingProps.children, i), s.child;
      case 12:
        return en(t, s, s.pendingProps.children, i), s.child;
      case 10:
        e: {
          if (c = s.type._context, u = s.pendingProps, h = s.memoizedProps, _ = u.value, pt(Ga, c._currentValue), c._currentValue = _, h !== null) if (In(h.value, _)) {
            if (h.children === u.children && !ln.current) {
              s = ps(t, s, i);
              break e;
            }
          } else for (h = s.child, h !== null && (h.return = s); h !== null; ) {
            var O = h.dependencies;
            if (O !== null) {
              _ = h.child;
              for (var q = O.firstContext; q !== null; ) {
                if (q.context === c) {
                  if (h.tag === 1) {
                    q = us(-1, i & -i), q.tag = 2;
                    var J = h.updateQueue;
                    if (J !== null) {
                      J = J.shared;
                      var pe = J.pending;
                      pe === null ? q.next = q : (q.next = pe.next, pe.next = q), J.pending = q;
                    }
                  }
                  h.lanes |= i, q = h.alternate, q !== null && (q.lanes |= i), xc(
                    h.return,
                    i,
                    s
                  ), O.lanes |= i;
                  break;
                }
                q = q.next;
              }
            } else if (h.tag === 10) _ = h.type === s.type ? null : h.child;
            else if (h.tag === 18) {
              if (_ = h.return, _ === null) throw Error(r(341));
              _.lanes |= i, O = _.alternate, O !== null && (O.lanes |= i), xc(_, i, s), _ = h.sibling;
            } else _ = h.child;
            if (_ !== null) _.return = h;
            else for (_ = h; _ !== null; ) {
              if (_ === s) {
                _ = null;
                break;
              }
              if (h = _.sibling, h !== null) {
                h.return = _.return, _ = h;
                break;
              }
              _ = _.return;
            }
            h = _;
          }
          en(t, s, u.children, i), s = s.child;
        }
        return s;
      case 9:
        return u = s.type, c = s.pendingProps.children, jr(s, i), u = En(u), c = c(u), s.flags |= 1, en(t, s, c, i), s.child;
      case 14:
        return c = s.type, u = On(c, s.pendingProps), u = On(c.type, u), pm(t, s, c, u, i);
      case 15:
        return fm(t, s, s.type, s.pendingProps, i);
      case 17:
        return c = s.type, u = s.pendingProps, u = s.elementType === c ? u : On(c, u), io(t, s), s.tag = 1, cn(c) ? (t = !0, Fa(s)) : t = !1, jr(s, i), rm(s, c, u), Dc(s, c, u, i), Fc(null, s, c, !0, t, i);
      case 19:
        return xm(t, s, i);
      case 22:
        return mm(t, s, i);
    }
    throw Error(r(156, s.tag));
  };
  function Um(t, s) {
    return vr(t, s);
  }
  function Sb(t, s, i, c) {
    this.tag = t, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = s, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = c, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ln(t, s, i, c) {
    return new Sb(t, s, i, c);
  }
  function od(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function $b(t) {
    if (typeof t == "function") return od(t) ? 1 : 0;
    if (t != null) {
      if (t = t.$$typeof, t === Q) return 11;
      if (t === de) return 14;
    }
    return 2;
  }
  function Vs(t, s) {
    var i = t.alternate;
    return i === null ? (i = Ln(t.tag, s, t.key, t.mode), i.elementType = t.elementType, i.type = t.type, i.stateNode = t.stateNode, i.alternate = t, t.alternate = i) : (i.pendingProps = s, i.type = t.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = t.flags & 14680064, i.childLanes = t.childLanes, i.lanes = t.lanes, i.child = t.child, i.memoizedProps = t.memoizedProps, i.memoizedState = t.memoizedState, i.updateQueue = t.updateQueue, s = t.dependencies, i.dependencies = s === null ? null : { lanes: s.lanes, firstContext: s.firstContext }, i.sibling = t.sibling, i.index = t.index, i.ref = t.ref, i;
  }
  function vo(t, s, i, c, u, h) {
    var _ = 2;
    if (c = t, typeof t == "function") od(t) && (_ = 1);
    else if (typeof t == "string") _ = 5;
    else e: switch (t) {
      case $:
        return ir(i.children, u, h, s);
      case A:
        _ = 8, u |= 8;
        break;
      case F:
        return t = Ln(12, i, s, u | 2), t.elementType = F, t.lanes = h, t;
      case P:
        return t = Ln(13, i, s, u), t.elementType = P, t.lanes = h, t;
      case G:
        return t = Ln(19, i, s, u), t.elementType = G, t.lanes = h, t;
      case re:
        return yo(i, u, h, s);
      default:
        if (typeof t == "object" && t !== null) switch (t.$$typeof) {
          case j:
            _ = 10;
            break e;
          case U:
            _ = 9;
            break e;
          case Q:
            _ = 11;
            break e;
          case de:
            _ = 14;
            break e;
          case Z:
            _ = 16, c = null;
            break e;
        }
        throw Error(r(130, t == null ? t : typeof t, ""));
    }
    return s = Ln(_, i, s, u), s.elementType = t, s.type = c, s.lanes = h, s;
  }
  function ir(t, s, i, c) {
    return t = Ln(7, t, c, s), t.lanes = i, t;
  }
  function yo(t, s, i, c) {
    return t = Ln(22, t, c, s), t.elementType = re, t.lanes = i, t.stateNode = { isHidden: !1 }, t;
  }
  function ld(t, s, i) {
    return t = Ln(6, t, null, s), t.lanes = i, t;
  }
  function cd(t, s, i) {
    return s = Ln(4, t.children !== null ? t.children : [], t.key, s), s.lanes = i, s.stateNode = { containerInfo: t.containerInfo, pendingChildren: null, implementation: t.implementation }, s;
  }
  function Cb(t, s, i, c, u) {
    this.tag = s, this.containerInfo = t, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Il(0), this.expirationTimes = Il(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Il(0), this.identifierPrefix = c, this.onRecoverableError = u, this.mutableSourceEagerHydrationData = null;
  }
  function dd(t, s, i, c, u, h, _, O, q) {
    return t = new Cb(t, s, i, O, q), s === 1 ? (s = 1, h === !0 && (s |= 8)) : s = 0, h = Ln(3, null, null, s), t.current = h, h.stateNode = t, h.memoizedState = { element: c, isDehydrated: i, cache: null, transitions: null, pendingSuspenseBoundaries: null }, _c(h), t;
  }
  function Eb(t, s, i) {
    var c = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: R, key: c == null ? null : "" + c, children: t, containerInfo: s, implementation: i };
  }
  function Wm(t) {
    if (!t) return Ls;
    t = t._reactInternals;
    e: {
      if (Yn(t) !== t || t.tag !== 1) throw Error(r(170));
      var s = t;
      do {
        switch (s.tag) {
          case 3:
            s = s.stateNode.context;
            break e;
          case 1:
            if (cn(s.type)) {
              s = s.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        s = s.return;
      } while (s !== null);
      throw Error(r(171));
    }
    if (t.tag === 1) {
      var i = t.type;
      if (cn(i)) return kf(t, i, s);
    }
    return s;
  }
  function Gm(t, s, i, c, u, h, _, O, q) {
    return t = dd(i, c, !0, t, u, h, _, O, q), t.context = Wm(null), i = t.current, c = tn(), u = Ds(i), h = us(c, u), h.callback = s ?? null, Rs(i, h, u), t.current.lanes = u, di(t, u, c), pn(t, c), t;
  }
  function bo(t, s, i, c) {
    var u = s.current, h = tn(), _ = Ds(u);
    return i = Wm(i), s.context === null ? s.context = i : s.pendingContext = i, s = us(h, _), s.payload = { element: t }, c = c === void 0 ? null : c, c !== null && (s.callback = c), t = Rs(u, s, _), t !== null && (Fn(t, u, _, h), Ya(t, u, _)), _;
  }
  function ko(t) {
    if (t = t.current, !t.child) return null;
    switch (t.child.tag) {
      case 5:
        return t.child.stateNode;
      default:
        return t.child.stateNode;
    }
  }
  function Km(t, s) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var i = t.retryLane;
      t.retryLane = i !== 0 && i < s ? i : s;
    }
  }
  function ud(t, s) {
    Km(t, s), (t = t.alternate) && Km(t, s);
  }
  function Mb() {
    return null;
  }
  var Ym = typeof reportError == "function" ? reportError : function(t) {
    console.error(t);
  };
  function pd(t) {
    this._internalRoot = t;
  }
  xo.prototype.render = pd.prototype.render = function(t) {
    var s = this._internalRoot;
    if (s === null) throw Error(r(409));
    bo(t, s, null, null);
  }, xo.prototype.unmount = pd.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var s = t.containerInfo;
      nr(function() {
        bo(null, t, null, null);
      }), s[as] = null;
    }
  };
  function xo(t) {
    this._internalRoot = t;
  }
  xo.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var s = Tp();
      t = { blockedOn: null, target: t, priority: s };
      for (var i = 0; i < $s.length && s !== 0 && s < $s[i].priority; i++) ;
      $s.splice(i, 0, t), i === 0 && jp(t);
    }
  };
  function fd(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function wo(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11 && (t.nodeType !== 8 || t.nodeValue !== " react-mount-point-unstable "));
  }
  function Qm() {
  }
  function Pb(t, s, i, c, u) {
    if (u) {
      if (typeof c == "function") {
        var h = c;
        c = function() {
          var J = ko(_);
          h.call(J);
        };
      }
      var _ = Gm(s, c, t, 0, null, !1, !1, "", Qm);
      return t._reactRootContainer = _, t[as] = _.current, Si(t.nodeType === 8 ? t.parentNode : t), nr(), _;
    }
    for (; u = t.lastChild; ) t.removeChild(u);
    if (typeof c == "function") {
      var O = c;
      c = function() {
        var J = ko(q);
        O.call(J);
      };
    }
    var q = dd(t, 0, !1, null, null, !1, !1, "", Qm);
    return t._reactRootContainer = q, t[as] = q.current, Si(t.nodeType === 8 ? t.parentNode : t), nr(function() {
      bo(s, q, i, c);
    }), q;
  }
  function _o(t, s, i, c, u) {
    var h = i._reactRootContainer;
    if (h) {
      var _ = h;
      if (typeof u == "function") {
        var O = u;
        u = function() {
          var q = ko(_);
          O.call(q);
        };
      }
      bo(s, _, t, u);
    } else _ = Pb(i, s, t, u, c);
    return ko(_);
  }
  Pp = function(t) {
    switch (t.tag) {
      case 3:
        var s = t.stateNode;
        if (s.current.memoizedState.isDehydrated) {
          var i = ci(s.pendingLanes);
          i !== 0 && (Dl(s, i | 1), pn(s, dt()), (Je & 6) === 0 && (Vr = dt() + 500, Ts()));
        }
        break;
      case 13:
        nr(function() {
          var c = ds(t, 1);
          if (c !== null) {
            var u = tn();
            Fn(c, t, 1, u);
          }
        }), ud(t, 1);
    }
  }, Ol = function(t) {
    if (t.tag === 13) {
      var s = ds(t, 134217728);
      if (s !== null) {
        var i = tn();
        Fn(s, t, 134217728, i);
      }
      ud(t, 134217728);
    }
  }, Lp = function(t) {
    if (t.tag === 13) {
      var s = Ds(t), i = ds(t, s);
      if (i !== null) {
        var c = tn();
        Fn(i, t, s, c);
      }
      ud(t, s);
    }
  }, Tp = function() {
    return it;
  }, Ap = function(t, s) {
    var i = it;
    try {
      return it = t, s();
    } finally {
      it = i;
    }
  }, fe = function(t, s, i) {
    switch (s) {
      case "input":
        if (Ze(t, i), s = i.name, i.type === "radio" && s != null) {
          for (i = t; i.parentNode; ) i = i.parentNode;
          for (i = i.querySelectorAll("input[name=" + JSON.stringify("" + s) + '][type="radio"]'), s = 0; s < i.length; s++) {
            var c = i[s];
            if (c !== t && c.form === t.form) {
              var u = Va(c);
              if (!u) throw Error(r(90));
              ie(c), Ze(c, u);
            }
          }
        }
        break;
      case "textarea":
        Be(t, i);
        break;
      case "select":
        s = i.value, s != null && qe(t, !!i.multiple, s, !1);
    }
  }, Gn = rd, Rn = nr;
  var Lb = { usingClientEntryPoint: !1, Events: [Ei, Cr, Va, St, gn, rd] }, Fi = { findFiberByHostInstance: Ks, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Tb = { bundleType: Fi.bundleType, version: Fi.version, rendererPackageName: Fi.rendererPackageName, rendererConfig: Fi.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: T.ReactCurrentDispatcher, findHostInstanceByFiber: function(t) {
    return t = gr(t), t === null ? null : t.stateNode;
  }, findFiberByHostInstance: Fi.findFiberByHostInstance || Mb, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var So = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!So.isDisabled && So.supportsFiber) try {
      ka = So.inject(Tb), Qn = So;
    } catch {
    }
  }
  return fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Lb, fn.createPortal = function(t, s) {
    var i = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!fd(s)) throw Error(r(200));
    return Eb(t, s, null, i);
  }, fn.createRoot = function(t, s) {
    if (!fd(t)) throw Error(r(299));
    var i = !1, c = "", u = Ym;
    return s != null && (s.unstable_strictMode === !0 && (i = !0), s.identifierPrefix !== void 0 && (c = s.identifierPrefix), s.onRecoverableError !== void 0 && (u = s.onRecoverableError)), s = dd(t, 1, !1, null, null, i, !1, c, u), t[as] = s.current, Si(t.nodeType === 8 ? t.parentNode : t), new pd(s);
  }, fn.findDOMNode = function(t) {
    if (t == null) return null;
    if (t.nodeType === 1) return t;
    var s = t._reactInternals;
    if (s === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = gr(s), t = t === null ? null : t.stateNode, t;
  }, fn.flushSync = function(t) {
    return nr(t);
  }, fn.hydrate = function(t, s, i) {
    if (!wo(s)) throw Error(r(200));
    return _o(null, t, s, !0, i);
  }, fn.hydrateRoot = function(t, s, i) {
    if (!fd(t)) throw Error(r(405));
    var c = i != null && i.hydratedSources || null, u = !1, h = "", _ = Ym;
    if (i != null && (i.unstable_strictMode === !0 && (u = !0), i.identifierPrefix !== void 0 && (h = i.identifierPrefix), i.onRecoverableError !== void 0 && (_ = i.onRecoverableError)), s = Gm(s, null, t, 1, i ?? null, u, !1, h, _), t[as] = s.current, Si(t), c) for (t = 0; t < c.length; t++) i = c[t], u = i._getVersion, u = u(i._source), s.mutableSourceEagerHydrationData == null ? s.mutableSourceEagerHydrationData = [i, u] : s.mutableSourceEagerHydrationData.push(
      i,
      u
    );
    return new xo(s);
  }, fn.render = function(t, s, i) {
    if (!wo(s)) throw Error(r(200));
    return _o(null, t, s, !1, i);
  }, fn.unmountComponentAtNode = function(t) {
    if (!wo(t)) throw Error(r(40));
    return t._reactRootContainer ? (nr(function() {
      _o(null, null, t, !1, function() {
        t._reactRootContainer = null, t[as] = null;
      });
    }), !0) : !1;
  }, fn.unstable_batchedUpdates = rd, fn.unstable_renderSubtreeIntoContainer = function(t, s, i, c) {
    if (!wo(i)) throw Error(r(200));
    if (t == null || t._reactInternals === void 0) throw Error(r(38));
    return _o(t, s, i, !1, c);
  }, fn.version = "18.3.1-next-f1338f8080-20240426", fn;
}
var rh;
function Bb() {
  if (rh) return gd.exports;
  rh = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (n) {
        console.error(n);
      }
  }
  return e(), gd.exports = Vb(), gd.exports;
}
var ih;
function Fb() {
  if (ih) return $o;
  ih = 1;
  var e = Bb();
  return $o.createRoot = e.createRoot, $o.hydrateRoot = e.hydrateRoot, $o;
}
var Pv = Fb();
const ke = {
  user: null,
  profiles: {},
  verifications: [],
  unreadNotifications: 0,
  publicSettings: {
    platform_title: "AutoSphere Moto",
    inspection_fee_bike: 699,
    parts_commission_rate: 0.05,
    inspection_commission_rate: 0.15
  }
}, Ki = /* @__PURE__ */ new Map(), Co = /* @__PURE__ */ new Map(), qb = 3e4;
function zb(e = "") {
  if (!e) {
    Ki.clear();
    return;
  }
  for (const n of Ki.keys())
    n.startsWith(e) && Ki.delete(n);
}
async function ce(e, n = {}) {
  const r = String(n.method || "GET").toUpperCase(), a = r === "GET" && !n.noCache && e !== "/api/auth/me";
  if (a) {
    const d = Ki.get(e);
    if (d && d.expiresAt > Date.now())
      return d.data;
    if (Co.has(e))
      return Co.get(e);
  } else r !== "GET" && zb();
  const l = {
    credentials: "same-origin",
    headers: {},
    ...n
  };
  delete l.noCache, delete l.cacheTtlMs, l.body && !(l.body instanceof FormData) && (l.headers["Content-Type"] = "application/json", typeof l.body != "string" && (l.body = JSON.stringify(l.body)));
  const o = async () => {
    const d = await fetch(e, l), f = d.headers.get("content-type") || "";
    let m = null;
    if (f.includes("application/json") ? m = await d.json() : d.ok || (m = { detail: await d.text() }), !d.ok) {
      const p = Hb(m, d.status), v = new Error(p);
      throw v.status = d.status, v.data = m, v;
    }
    if (a) {
      const p = Number(n.cacheTtlMs) || qb;
      Ki.set(e, { data: m, expiresAt: Date.now() + p });
    }
    return m;
  };
  if (a) {
    const d = o().finally(() => Co.delete(e));
    return Co.set(e, d), d;
  }
  return o();
}
function Hb(e, n) {
  return e ? typeof e.detail == "string" ? e.detail : Array.isArray(e.detail) ? e.detail.map((r) => {
    const a = Array.isArray(r.loc) ? r.loc.slice(1).join(".") : "";
    return a ? `${a}: ${r.msg}` : r.msg;
  }).join(" | ") : `Request failed (HTTP ${n})` : `Request failed (HTTP ${n})`;
}
async function vs(e, n, r = null, a = null) {
  const l = new FormData();
  return l.append("file", e), l.append("visibility", n), r && l.append("access_scope_type", r), a && l.append("access_scope_id", String(a)), ce("/api/files/upload", { method: "POST", body: l });
}
async function Fs() {
  const [e, n] = await Promise.allSettled([
    ce("/api/orders/settings/public", { cacheTtlMs: 6e4 }),
    ce("/api/auth/me", { noCache: !0 })
  ]);
  if (e.status === "fulfilled" && e.value && (ke.publicSettings = e.value), n.status === "fulfilled" && n.value) {
    const r = n.value;
    ke.user = r.user, ke.profiles = r.profiles || {}, ke.verifications = r.verifications || [], ke.unreadNotifications = r.unread_notifications || 0;
  } else
    ke.user = null, ke.profiles = {}, ke.verifications = [], ke.unreadNotifications = 0;
}
function Nt(...e) {
  return !ke.user || !Array.isArray(ke.user.roles) ? !1 : e.some((n) => ke.user.roles.includes(n));
}
const Ub = {
  identity_verified: "Identity verified",
  vehicle_documents_reviewed: "Vehicle documents reviewed",
  ownership_evidence_reviewed: "Ownership evidence reviewed",
  business_verified: "Business verified",
  address_reviewed: "Address reviewed",
  authorized_dealer: "Authorized dealer"
}, Lv = "autosphere_favorites_v1", Tv = "autosphere_bike_compare_v1", Xr = 3;
function Ou() {
  try {
    const e = localStorage.getItem(Lv), n = e ? JSON.parse(e) : [];
    return Array.isArray(n) ? n.map(Number) : [];
  } catch {
    return [];
  }
}
function Av(e) {
  const n = Number(e), r = new Set(Ou());
  let a = !1;
  r.has(n) ? r.delete(n) : (r.add(n), a = !0);
  try {
    localStorage.setItem(Lv, JSON.stringify([...r]));
  } catch {
  }
  return a;
}
function mn() {
  try {
    const e = localStorage.getItem(Tv), n = e ? JSON.parse(e) : [];
    return Array.isArray(n) ? [...new Set(n.map(Number).filter((r) => Number.isFinite(r) && r > 0))].slice(0, Xr) : [];
  } catch {
    return [];
  }
}
function zs(e) {
  const n = [...new Set(e.map(Number).filter((r) => Number.isFinite(r) && r > 0))].slice(0, Xr);
  try {
    localStorage.setItem(Tv, JSON.stringify(n));
  } catch {
  }
  return window.dispatchEvent(new CustomEvent("autosphere:compare-change", { detail: { ids: n } })), n;
}
function Ko(e) {
  const n = Number(e), r = mn();
  return r.includes(n) ? { selected: !1, limitHit: !1, ids: zs(r.filter((o) => o !== n)) } : r.length >= Xr ? { selected: !1, limitHit: !0, ids: r } : { selected: !0, limitHit: !1, ids: zs([...r, n]) };
}
function Wb() {
  return zs([]);
}
function k(e) {
  return e == null ? "" : String(e).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function bd(e, n = "") {
  const r = String(e ?? ""), a = String(n || "").trim();
  if (!a) return k(r);
  const l = r.toLowerCase().indexOf(a.toLowerCase());
  if (l === -1) return k(r);
  const o = r.slice(0, l), d = r.slice(l, l + a.length), f = r.slice(l + a.length);
  return `${k(o)}<mark class="hs-mark">${k(d)}</mark>${k(f)}`;
}
function xe(e) {
  return e == null || Number.isNaN(Number(e)) ? "—" : "₹" + Number(e).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function zt(e) {
  return e == null ? "—" : Number(e).toLocaleString("en-IN") + " km";
}
function Tn(e) {
  return e ? String(e).slice(0, 10) : "—";
}
function nt(e, n = "info", r = "•") {
  return `<span class="badge badge-${k(n)}"><span aria-hidden="true">${k(r)}</span> ${k(e)}</span>`;
}
function bt(e) {
  const n = String(e || "").toLowerCase();
  return n === "confirmed_fit" ? nt(n.replaceAll("_", " "), "accent", "✓") : ["approved", "completed", "confirmed_simulated", "simulated_paid", "simulated_settled", "buy", "good", "valid", "accepted", "resolved"].includes(n) ? nt(n.replaceAll("_", " "), "success", "✓") : ["pending_review", "pending", "due_soon", "negotiate", "fair", "attention", "possible_match", "quoted", "countered", "in_progress", "assigned", "partner_accepted", "scheduled", "submitted", "reopened"].includes(n) ? nt(n.replaceAll("_", " "), "warn", "◐") : ["rejected", "avoid", "overdue", "expired", "expiring_soon", "critical", "cancelled", "partner_rejected", "blocked", "revoked", "attention_required", "revision_required"].includes(n) ? nt(n.replaceAll("_", " "), "danger", "!") : nt(n.replaceAll("_", " "), "info", "•");
}
function Rv(e = []) {
  return !e || e.length === 0 ? nt("No verified badges yet", "warn", "○") : e.map((n) => nt(Ub[n] || n.replaceAll("_", " "), "accent", "✓")).join(" ");
}
function or() {
  return `
    <svg width="160" height="86" viewBox="0 0 120 72" fill="none" aria-hidden="true">
      <circle cx="28" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <circle cx="92" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <path d="M28 50L48 28H72L92 50M54 28L46 18H36M72 28L78 18H88" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}
function Vu(e, n = {}) {
  var y, C, L;
  const { highlightQuery: r = "", extraClass: a = "" } = n, l = e.vehicle, o = e.gallery && e.gallery.length ? `<img src="${k(e.gallery[0].url)}" alt="${k(l.year + " " + l.make + " " + l.model)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.closest('.other-photo').dataset.imgError='1';this.outerHTML='<div class=&quot;img-fallback&quot; style=&quot;display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:var(--muted);font-size:12px;&quot;>Image unavailable</div>';" />` : or(), f = Ou().includes(Number(e.id)), m = mn().includes(Number(e.id)), p = ((y = e.seller) == null ? void 0 : y.verified_badges) || [], v = p.length ? `${p.length} verified check${p.length > 1 ? "s" : ""}` : ((C = e.seller) == null ? void 0 : C.seller_type) === "dealer" ? "Dealer listing" : "Private owner", b = e.approved_inspection ? `<span class="badge-360 is-ppi" title="Approved PPI Report">✓ PPI ${k(e.approved_inspection.recommendation)}</span>` : "", g = e.is_demo ? '<span class="badge-360 is-demo">DEMO</span>' : "";
  return `
    <article class="other-card ${k(a)}" data-listing-id="${e.id}">
      <div class="other-photo">${o}</div>
      <div class="other-body essai-carte">
        <div class="essai-tete">
          <div class="essai-titre">
            <h3>
              <a class="card-link" href="/listings/${e.id}" data-link>
                ${bd(`${l.make} ${l.model}`, r)}
              </a>
            </h3>
            <p class="essai-lieu">
              <span>${bd(l.city || "India", r)}${l.variant ? ` · ${bd(l.variant, r)}` : ""}</span>
              ${b}
              ${g}
            </p>
          </div>
          <div class="card-actions">
            <button
              type="button"
              class="card-act card-compare-btn"
              data-compare-id="${e.id}"
              aria-pressed="${m ? "true" : "false"}"
              title="${m ? "Remove from comparison" : "Add motorcycle to comparison"}"
            >
              ${m ? "✓ Compare" : "+ Compare"}
            </button>
            <button
              type="button"
              class="card-act card-signet"
              data-fav-id="${e.id}"
              aria-label="Save to favorites"
              aria-pressed="${f ? "true" : "false"}"
              title="${f ? "Saved" : "Save motorcycle"}"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9z"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="other-infos">
          <dl>
            <div><dd>${k(l.year)}</dd><dt>Year</dt></div>
            <div><dd>${zt(l.odometer_km)}</dd><dt>Odometer</dt></div>
            <div><dd>${k(l.engine_spec || l.fuel_type)} · ${k(l.transmission)}</dd><dt>Engine</dt></div>
            <div><dd>${k(v)}</dd><dt>Verification</dt></div>
          </dl>

          <div class="essai-pied">
            <div>
              <p class="other-price">${xe(e.asking_price)}</p>
              <span class="small-text muted">${e.negotiable ? "Negotiable" : "Fixed price"} · ${k(((L = e.seller) == null ? void 0 : L.display_name) || "Seller")}</span>
            </div>
            <a class="card-contact" href="/listings/${e.id}" data-link>Inspect →</a>
          </div>
        </div>
      </div>
    </article>`;
}
function Yo(e = document) {
  const n = mn();
  e.querySelectorAll("[data-compare-id]").forEach((r) => {
    const a = n.includes(Number(r.dataset.compareId));
    r.setAttribute("aria-pressed", a ? "true" : "false"), r.textContent = a ? "✓ Compare" : "+ Compare", r.title = a ? "Remove from comparison" : "Add motorcycle to comparison";
  });
}
function Bu(e) {
  e && (Yo(e), e.querySelectorAll("[data-compare-id]").forEach((n) => {
    n.addEventListener("click", (r) => {
      if (r.preventDefault(), r.stopPropagation(), Ko(n.dataset.compareId).limitHit) {
        ne(`Compare up to ${Xr} motorcycles at once. Remove one first.`, "error");
        return;
      }
      Yo(document);
    });
  }));
}
function Fu(e) {
  e && e.querySelectorAll("[data-fav-id]").forEach((n) => {
    n.addEventListener("click", (r) => {
      r.preventDefault(), r.stopPropagation();
      const a = Av(n.dataset.favId);
      n.setAttribute("aria-pressed", a ? "true" : "false"), n.title = a ? "Saved" : "Save motorcycle", ne(a ? "Added to saved motorcycles." : "Removed from saved motorcycles.", "info");
    });
  });
}
function Gb(e = "bike", n = "") {
  const r = [
    { id: "engine", label: "Engine", x: 65, y: 55, w: 72, h: 42 },
    { id: "filters_fluids", label: "Filters & Fluids", x: 148, y: 55, w: 86, h: 42 },
    { id: "transmission", label: "Chain & Gearbox", x: 245, y: 55, w: 94, h: 42 },
    { id: "brakes", label: "Brakes", x: 65, y: 112, w: 78, h: 42 },
    { id: "suspension", label: "Suspension", x: 155, y: 112, w: 86, h: 42 },
    { id: "electrical", label: "Electrical", x: 252, y: 112, w: 78, h: 42 },
    { id: "body", label: "Fairing & Body", x: 344, y: 82, w: 92, h: 46 }
  ], a = "Interactive Motorcycle System Explorer", l = r.map((o) => {
    const d = n === o.id;
    return `
        <g class="diagram-zone ${d ? "active" : ""}" data-zone="${o.id}" tabindex="0" role="button" aria-label="Filter ${o.label} parts">
          <rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="5"
                fill="${d ? "var(--accent)" : "var(--surface)"}"
                stroke="${d ? "var(--accent)" : "var(--border-strong)"}" stroke-width="${d ? "2" : "1.2"}"/>
          <text x="${o.x + o.w / 2}" y="${o.y + o.h / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${d ? "#ffffff" : "var(--ink)"}">${o.label}</text>
        </g>`;
  }).join("");
  return `
    <div class="diagram-box">
      <div class="flex-between" style="margin-bottom:10px;">
        <strong style="color:var(--heading-ink);">${k(a)}</strong>
        <button type="button" class="btn btn-ghost btn-sm" data-zone="">Clear zone filter</button>
      </div>
      <svg viewBox="0 0 460 180" width="100%" style="max-height:205px;display:block;background:var(--bg);border-radius:6px;border:1px solid var(--border);" role="img" aria-label="${k(a)}">
        <rect x="20" y="25" width="420" height="140" rx="16" fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-dasharray="5 4"/>
        <text x="230" y="42" text-anchor="middle" font-size="10.5" letter-spacing="1.2" fill="var(--muted)">2-WHEELER SYSTEM ZONES (CLICK TO FILTER)</text>
        ${l}
      </svg>
    </div>`;
}
function Kb(e = {}) {
  const n = Object.entries(e);
  if (!n.length)
    return '<p class="small-text muted">No expense records logged yet to chart.</p>';
  const r = Math.max(...n.map(([, o]) => Number(o)), 1), a = n.map(([o, d], f) => {
    const m = f * 32 + 12, p = Math.max(10, Math.round(Number(d) / r * 210));
    return `
        <text x="4" y="${m + 14}" font-size="11" fill="var(--muted)" font-weight="500">${k(o.toUpperCase())}</text>
        <rect x="108" y="${m}" width="${p}" height="18" rx="3" fill="var(--accent)"/>
        <text x="${116 + p}" y="${m + 13}" font-size="11" fill="var(--ink)" font-weight="500">${k(xe(d))}</text>`;
  }).join("");
  return `<svg viewBox="0 0 420 ${n.length * 32 + 18}" width="100%" role="img" aria-label="Ownership expense breakdown chart">${a}</svg>`;
}
function ne(e, n = "info") {
  const r = document.getElementById("toast-region");
  if (!r) return;
  const a = document.createElement("div");
  a.className = `toast ${n}`, a.textContent = e, r.appendChild(a), setTimeout(() => {
    a.remove();
  }, 4200);
}
let Gi = null;
function wt(e, n, r = null) {
  const a = document.getElementById("modal-root"), l = document.getElementById("modal-title"), o = document.getElementById("modal-body");
  !a || !l || !o || (a.classList.contains("hidden") && document.activeElement instanceof HTMLElement && (Gi = document.activeElement), l.textContent = e, o.innerHTML = n, a.classList.remove("hidden"), r && r(o), requestAnimationFrame(() => {
    const d = o.querySelector("input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), a[href]") || document.getElementById("modal-close-btn");
    d == null || d.focus({ preventScroll: !0 });
  }));
}
function ft() {
  const e = document.getElementById("modal-root");
  e && e.classList.add("hidden"), Gi && Gi.isConnected && Gi.focus({ preventScroll: !0 }), Gi = null;
}
function sn(e, n, r = "") {
  return `
    <div class="state-box">
      <h3 class="h3">${k(e)}</h3>
      <p class="muted">${k(n)}</p>
      ${r}
    </div>`;
}
function kl(e) {
  return `
    <div class="alert alert-danger">
      <h2 class="h3">Permission Denied</h2>
      <p>Your account does not currently have access to this workspace (requires: <strong>${k(e)}</strong>).</p>
      <a href="/account" data-link class="btn btn-secondary btn-sm">Go to Account</a>
    </div>`;
}
function wn() {
  const e = `${window.location.pathname}${window.location.search}`;
  return e && e !== "/account" ? `/account?next=${encodeURIComponent(e)}` : "/account";
}
async function ot(e, n) {
  const r = (e == null ? void 0 : e.tagName) === "FORM" ? e.querySelector('button[type="submit"], input[type="submit"]') : e;
  if (r != null && r.disabled) return;
  const a = r ? r.textContent : "";
  r && (r.disabled = !0, r.dataset.origLabel = a, r.textContent && (r.textContent = "Working…"));
  try {
    return await n();
  } finally {
    r && (r.disabled = !1, r.textContent = r.dataset.origLabel ?? a);
  }
}
function Yb(e) {
  const n = e.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  return n ? { h: parseFloat(n[1]), s: parseFloat(n[2]), l: parseFloat(n[3]) } : { h: 40, s: 80, l: 80 };
}
function Qb(e, n) {
  const { h: r, s: a, l } = Yb(e), o = `${r}deg ${a}% ${l}%`, d = [100, 60, 50, 40, 30, 20, 10], f = ["", "-60", "-50", "-40", "-30", "-20", "-10"], m = {};
  for (let p = 0; p < d.length; p++)
    m[`--glow-color${f[p]}`] = `hsl(${o} / ${Math.min(d[p] * n, 100)}%)`;
  return m;
}
const Xb = ["80% 55%", "69% 34%", "8% 6%", "41% 38%", "86% 85%", "82% 18%", "51% 4%"], Zb = ["--gradient-one", "--gradient-two", "--gradient-three", "--gradient-four", "--gradient-five", "--gradient-six", "--gradient-seven"], Jb = [0, 1, 2, 0, 1, 2, 1];
function ek(e) {
  const n = {};
  for (let r = 0; r < 7; r++) {
    const a = e[Math.min(Jb[r], e.length - 1)];
    n[Zb[r]] = `radial-gradient(at ${Xb[r]}, ${a} 0px, transparent 50%)`;
  }
  return n["--gradient-base"] = `linear-gradient(${e[0]} 0 100%)`, n;
}
function tk(e, n = {}) {
  if (!e || e.dataset.bgWired === "1") return;
  const {
    edgeSensitivity: r = 25,
    glowColor: a = "24 100 58",
    backgroundColor: l = "#181a1f",
    borderRadius: o = 10,
    glowRadius: d = 26,
    glowIntensity: f = 0.85,
    coneSpread: m = 25,
    colors: p = ["#ff5a00", "#ff8c42", "#38bdf8"],
    fillOpacity: v = 0.35
  } = n;
  e.dataset.bgWired = "1", e.classList.add("border-glow-card", "border-glow-surface");
  const b = {
    "--card-bg": l,
    "--edge-sensitivity": r,
    "--border-radius": `${o}px`,
    "--glow-padding": `${d}px`,
    "--cone-spread": m,
    "--fill-opacity": v,
    ...Qb(a, f),
    ...ek(p)
  };
  for (const [g, y] of Object.entries(b))
    e.style.getPropertyValue(g) || e.style.setProperty(g, String(y));
  if (!e.querySelector(":scope > .edge-light")) {
    const g = document.createElement("span");
    g.className = "edge-light", g.setAttribute("aria-hidden", "true"), e.prepend(g);
  }
  e.addEventListener("pointermove", (g) => {
    const y = e.getBoundingClientRect();
    if (!y.width || !y.height) return;
    const C = g.clientX - y.left, L = g.clientY - y.top, M = y.width / 2, N = y.height / 2, x = C - M, S = L - N, T = x !== 0 ? M / Math.abs(x) : 1 / 0, E = S !== 0 ? N / Math.abs(S) : 1 / 0, R = Math.min(Math.max(1 / Math.min(T, E), 0), 1);
    let $ = 0;
    (x !== 0 || S !== 0) && ($ = Math.atan2(S, x) * (180 / Math.PI) + 90, $ < 0 && ($ += 360)), e.style.setProperty("--edge-proximity", `${(R * 100).toFixed(3)}`), e.style.setProperty("--cursor-angle", `${$.toFixed(3)}deg`);
  });
}
function jv(e, n, r, a) {
  const l = a === "horizontal" ? 0 : 30;
  return Array.from({ length: 6 }, (o, d) => {
    const f = (l + d * 60) * Math.PI / 180;
    return [e + r * Math.cos(f), n + r * Math.sin(f)];
  });
}
function ah(e, n, r, a) {
  return jv(e, n, r, a).map(([l, o]) => `${l},${o}`).join(" ");
}
function Nv(e, n) {
  const [r, a] = e[0] < n[0] || e[0] === n[0] && e[1] <= n[1] ? [e, n] : [n, e];
  return `${r[0].toFixed(6)},${r[1].toFixed(6)}|${a[0].toFixed(6)},${a[1].toFixed(6)}`;
}
function nk(e, n, r) {
  const a = /* @__PURE__ */ new Set(), l = [];
  for (const [o, d] of e) {
    const f = jv(o, d, n, r);
    for (let m = 0; m < 6; m++) {
      const p = f[m], v = f[(m + 1) % 6], b = Nv(p, v);
      a.has(b) || (a.add(b), l.push([p, v]));
    }
  }
  return l;
}
function sk(e) {
  const n = String(e ?? "").trim();
  return n === "" || n === "none" || n === "0";
}
function Iv(e, n, r) {
  const a = Math.sqrt(3);
  if (n === "horizontal") {
    const d = 3 * e / 2 + a * r / 2, f = a * e + r;
    return {
      colStep: d,
      rowStep: f,
      tileW: d * 2,
      tileH: f
    };
  }
  const l = a * e + r, o = 3 * e / 2 + a * r / 2;
  return {
    colStep: l,
    rowStep: o,
    tileW: l,
    tileH: o * 2
  };
}
function rk(e, n, r) {
  const { colStep: a, rowStep: l, tileW: o, tileH: d } = Iv(e, n, r), f = n === "horizontal" ? [
    [a / 2, l / 2],
    [a * 3 / 2, l]
  ] : [
    [a / 2, l / 2],
    [a, l * 3 / 2]
  ], m = [];
  for (const [p, v] of f)
    m.push([p, v]), v - e < 0 && m.push([p, v + d]), v + e > d && m.push([p, v - d]), p - e < 0 && m.push([p + o, v]), p + e > o && m.push([p - o, v]), v - e < 0 && p - e < 0 && m.push([p + o, v + d]), v - e < 0 && p + e > o && m.push([p - o, v + d]), v + e > d && p - e < 0 && m.push([p + o, v - d]), v + e > d && p + e > o && m.push([p - o, v - d]);
  return { tileW: o, tileH: d, centers: m };
}
function ik(e, n, r, a, l) {
  const { colStep: o, rowStep: d } = Iv(r, a, l);
  if (a === "horizontal") {
    const p = e * o + o / 2, v = n * d + d / 2 + (e % 2 !== 0 ? d / 2 : 0);
    return [p, v];
  }
  const f = e * o + o / 2 + (n % 2 !== 0 ? o / 2 : 0), m = n * d + d / 2;
  return [f, m];
}
function Dv({
  radius: e = 40,
  gap: n = 0,
  x: r = -1,
  y: a = -1,
  strokeDasharray: l = "0",
  direction: o = "horizontal",
  hexagons: d,
  className: f = "",
  ...m
}) {
  const v = `hex-pattern-${ee.useId().replace(/:/g, "")}`, { tileW: b, tileH: g, centers: y } = rk(e, o, n), C = sk(l), L = C ? null : nk(y, e, o);
  return /* @__PURE__ */ w.jsxs(
    "svg",
    {
      "aria-hidden": "true",
      className: `hexagon-pattern ${f}`.trim(),
      ...m,
      children: [
        /* @__PURE__ */ w.jsx("defs", { children: /* @__PURE__ */ w.jsx(
          "pattern",
          {
            id: v,
            width: b,
            height: g,
            patternUnits: "userSpaceOnUse",
            x: r,
            y: a,
            children: C ? y.map(([M, N], x) => /* @__PURE__ */ w.jsx(
              "polygon",
              {
                className: "hexagon-pattern-cell",
                fill: "none",
                points: ah(M, N, e, o),
                strokeDasharray: l
              },
              `${x}-${M}-${N}`
            )) : L == null ? void 0 : L.map(([M, N]) => /* @__PURE__ */ w.jsx(
              "line",
              {
                className: "hexagon-pattern-cell",
                fill: "none",
                x1: M[0],
                x2: N[0],
                y1: M[1],
                y2: N[1],
                strokeDasharray: l
              },
              Nv(M, N)
            ))
          }
        ) }),
        /* @__PURE__ */ w.jsx("rect", { width: "100%", height: "100%", fill: `url(#${v})`, stroke: "none" }),
        d && d.length > 0 && /* @__PURE__ */ w.jsx("svg", { "aria-hidden": "true", className: "hexagon-pattern-highlights", x: r, y: a, children: d.map(([M, N]) => {
          const [x, S] = ik(M, N, e, o, n);
          return /* @__PURE__ */ w.jsx(
            "polygon",
            {
              points: ah(x, S, e - 1, o),
              strokeWidth: "0"
            },
            `${M}-${N}`
          );
        }) })
      ]
    }
  );
}
ee.memo(Dv);
const Qo = /* @__PURE__ */ new Map();
function qu(e, n) {
  if (!e) return null;
  let r = Qo.get(e);
  return r || (r = Pv.createRoot(e), Qo.set(e, r)), r.render(n), r;
}
function ak(e) {
  if (e)
    for (const [n, r] of Qo.entries())
      (!n.isConnected || e.contains(n)) && (r.unmount(), Qo.delete(n));
}
const oh = [
  { href: "/", label: "Home" },
  { href: "/bikes", label: "Bikes" },
  { href: "/compare", label: "Compare" },
  { href: "/vehicle-want", label: "Evaluate" },
  { href: "/inspections", label: "Inspect" },
  { href: "/garage", label: "Garage" },
  { href: "/parts", label: "Parts" },
  { href: "/reverse-auction", label: "Auction" },
  { href: "/messages", label: "Messages" }
];
function kd(e) {
  return e === "/account" || e === "/garage" || e === "/inspections" || e === "/reverse-auction" || e === "/messages" || e.startsWith("/dashboard/");
}
async function ok(e, n, r) {
  if (n === "/" || n === "") {
    const { renderHome: a } = await Promise.resolve().then(() => $k);
    return a(e);
  }
  if (n === "/bikes") {
    const { renderMarketplace: a } = await Promise.resolve().then(() => Ah);
    return a(e, "bike");
  }
  if (n === "/compare") {
    const { renderBikeCompare: a } = await Promise.resolve().then(() => fx);
    return a(e);
  }
  if (/^\/listings\/\d+$/.test(n)) {
    const { renderListingDetail: a } = await Promise.resolve().then(() => Ah);
    return a(e, n.split("/")[2]);
  }
  if (n === "/vehicle-want") {
    const { renderVehicleWant: a } = await Promise.resolve().then(() => kx);
    return a(e);
  }
  if (n === "/inspections") {
    const { renderInspections: a } = await Promise.resolve().then(() => wx);
    return a(e);
  }
  if (n === "/garage") {
    const { renderGarage: a } = await Promise.resolve().then(() => Nh);
    return a(e);
  }
  if (n.startsWith("/garage/shared/")) {
    const { renderSharedGarageSummary: a } = await Promise.resolve().then(() => Nh);
    return a(e, n.replace("/garage/shared/", ""));
  }
  if (n === "/parts") {
    const { renderPartsFinder: a } = await Promise.resolve().then(() => jx);
    return a(e);
  }
  if (n === "/reverse-auction") {
    const { renderReverseAuction: a } = await Promise.resolve().then(() => Dx);
    return a(e);
  }
  if (n === "/messages") {
    const { renderMessages: a } = await Promise.resolve().then(() => X$);
    return a(e);
  }
  if (n === "/account") {
    const { renderAccount: a } = await Promise.resolve().then(() => Z$);
    return a(e, r);
  }
  if (n === "/dashboard/seller") {
    const { renderSellerDashboard: a } = await Promise.resolve().then(() => jo);
    return a(e);
  }
  if (n === "/dashboard/parts-seller") {
    const { renderPartsSellerDashboard: a } = await Promise.resolve().then(() => jo);
    return a(e);
  }
  if (n === "/dashboard/inspector") {
    const { renderInspectorDashboard: a } = await Promise.resolve().then(() => jo);
    return a(e);
  }
  if (n === "/dashboard/admin") {
    const { renderAdminDashboard: a } = await Promise.resolve().then(() => jo);
    return a(e);
  }
  return e.innerHTML = `
    <div class="state-box">
      <h1 class="h2">Page Not Found</h1>
      <p class="muted">The requested route <code></code> does not exist.</p>
      <a href="/" data-link class="btn btn-primary btn-sm">Return Home</a>
    </div>`, e.querySelector("code").textContent = n, Promise.resolve();
}
function lk({ className: e = "brand-emblem" }) {
  return /* @__PURE__ */ w.jsxs("svg", { className: e, viewBox: "0 0 48 44", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ w.jsx(
      "path",
      {
        d: "M24 3 41 11.5v11.5c0 9.6-7 15.8-17 18C14 38.8 7 32.6 7 23V11.5L24 3Z",
        stroke: "currentColor",
        strokeWidth: "2.5",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ w.jsx("path", { d: "M15 26.5 24 12l9 14.5h-4.6L24 19l-4.4 7.5H15Z", fill: "currentColor" }),
    /* @__PURE__ */ w.jsx("path", { d: "M18.5 30.5h11", stroke: "currentColor", strokeWidth: "2.6", strokeLinecap: "round" })
  ] });
}
function lh() {
  return /* @__PURE__ */ w.jsxs("span", { className: "brand-lockup", children: [
    /* @__PURE__ */ w.jsx(lk, {}),
    /* @__PURE__ */ w.jsxs("span", { className: "brand", children: [
      "AUTO",
      /* @__PURE__ */ w.jsx("span", { children: "MOTO" })
    ] })
  ] });
}
function ck() {
  const [e, n] = ee.useState(!1), [r, a] = ee.useState(""), [l, o] = ee.useState([]), [d, f] = ee.useState(!1), m = ee.useRef(null), p = ee.useRef(null);
  return ee.useEffect(() => {
    const v = (g) => {
      m.current && !m.current.contains(g.target) && n(!1);
    }, b = (g) => {
      var y;
      g.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes((y = document.activeElement) == null ? void 0 : y.tagName) ? (g.preventDefault(), n(!0), setTimeout(() => {
        var C;
        return (C = p.current) == null ? void 0 : C.focus();
      }, 20)) : g.key === "Escape" && n(!1);
    };
    return document.addEventListener("click", v), document.addEventListener("keydown", b), () => {
      document.removeEventListener("click", v), document.removeEventListener("keydown", b);
    };
  }, []), ee.useEffect(() => {
    if (!e) return;
    let v = !1;
    f(!0);
    const b = setTimeout(() => {
      const g = r.trim() ? `?category=bike&q=${encodeURIComponent(r.trim())}&page_size=6` : "?category=bike&page_size=6";
      ce(`/api/listings${g}`).then((y) => {
        v || o(y.items || []);
      }).catch(() => {
        v || o([]);
      }).finally(() => {
        v || f(!1);
      });
    }, r.trim() ? 160 : 0);
    return () => {
      v = !0, clearTimeout(b);
    };
  }, [e, r]), /* @__PURE__ */ w.jsxs("div", { className: `nav-rech${e ? " open" : ""}`, ref: m, role: "search", children: [
    /* @__PURE__ */ w.jsx(
      "button",
      {
        type: "button",
        className: "header-icon-btn",
        "aria-expanded": e,
        "aria-label": "Quick search motorcycles",
        title: "Search motorcycles (/)",
        onClick: () => {
          n((v) => !v), setTimeout(() => {
            var v;
            return (v = p.current) == null ? void 0 : v.focus();
          }, 20);
        },
        children: /* @__PURE__ */ w.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
          /* @__PURE__ */ w.jsx("circle", { cx: "11", cy: "11", r: "7" }),
          /* @__PURE__ */ w.jsx("path", { d: "m20 20-3.5-3.5" })
        ] })
      }
    ),
    e && /* @__PURE__ */ w.jsxs("div", { className: "nr-panel", role: "region", "aria-label": "Quick search results", children: [
      /* @__PURE__ */ w.jsxs("label", { className: "nr-q", children: [
        /* @__PURE__ */ w.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
          /* @__PURE__ */ w.jsx("circle", { cx: "11", cy: "11", r: "7" }),
          /* @__PURE__ */ w.jsx("path", { d: "m20 20-3.5-3.5" })
        ] }),
        /* @__PURE__ */ w.jsx(
          "input",
          {
            ref: p,
            type: "search",
            value: r,
            onChange: (v) => a(v.target.value),
            placeholder: "Search KTM, Triumph, Classic 350, R15, Pune…",
            autoComplete: "off"
          }
        ),
        /* @__PURE__ */ w.jsx("kbd", { className: "nr-kbd", children: "ESC" })
      ] }),
      /* @__PURE__ */ w.jsx("div", { className: "nr-results", children: d ? /* @__PURE__ */ w.jsx("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: "Searching motorcycles…" }) : l.length === 0 ? /* @__PURE__ */ w.jsxs("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: [
        "No approved motorcycles match “",
        r,
        "”. Try ",
        /* @__PURE__ */ w.jsx("a", { href: "/vehicle-want", "data-link": !0, onClick: () => n(!1), children: "Evaluate Bike" }),
        "."
      ] }) : l.map((v) => {
        var y, C;
        const b = v.vehicle, g = (C = (y = v.gallery) == null ? void 0 : y[0]) == null ? void 0 : C.url;
        return /* @__PURE__ */ w.jsxs(
          "a",
          {
            href: `/listings/${v.id}`,
            "data-link": !0,
            className: "nr-res",
            onClick: () => n(!1),
            children: [
              g ? /* @__PURE__ */ w.jsx("img", { src: g, alt: `${b.year} ${b.make} ${b.model}` }) : /* @__PURE__ */ w.jsx("span", { className: "garage-round", style: { width: 48, height: 32, borderRadius: 4, fontSize: 10 }, children: "BIKE" }),
              /* @__PURE__ */ w.jsxs("div", { className: "nr-res-txt", children: [
                /* @__PURE__ */ w.jsxs("strong", { children: [
                  b.year,
                  " ",
                  b.make,
                  " ",
                  b.model,
                  " ",
                  b.variant || ""
                ] }),
                /* @__PURE__ */ w.jsxs("small", { children: [
                  xe(v.asking_price),
                  " · ",
                  b.city,
                  " · ",
                  b.engine_spec || b.fuel_type
                ] })
              ] })
            ]
          },
          v.id
        );
      }) }),
      /* @__PURE__ */ w.jsxs("div", { className: "nr-foot", children: [
        /* @__PURE__ */ w.jsxs("span", { children: [
          l.length,
          " motorcycle",
          l.length === 1 ? "" : "s"
        ] }),
        /* @__PURE__ */ w.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ w.jsx("a", { href: "/bikes", "data-link": !0, onClick: () => n(!1), children: "All Bikes" }),
          /* @__PURE__ */ w.jsx("a", { href: "/compare", "data-link": !0, onClick: () => n(!1), children: "Compare Bikes" }),
          /* @__PURE__ */ w.jsx("a", { href: "/parts", "data-link": !0, onClick: () => n(!1), children: "Parts Finder" })
        ] })
      ] })
    ] })
  ] });
}
function ch(e, n, r) {
  return e === "/" ? r : e === "/bikes" ? n === "/bikes" || n.startsWith("/listings/") : n.startsWith(e);
}
function Ov() {
  const e = [];
  return Nt("individual_seller", "dealer") && e.push(["/dashboard/seller", "Seller Workspace"]), Nt("parts_seller") && e.push(["/dashboard/parts-seller", "Parts Seller Workspace"]), Nt("inspector", "garage_partner", "admin") && e.push(["/dashboard/inspector", "Inspector / Partner"]), Nt("admin") && e.push(["/dashboard/admin", "Admin Dashboard"]), e;
}
function dk() {
  const e = Ov();
  return e.length ? /* @__PURE__ */ w.jsx("div", { className: "role-bar", children: /* @__PURE__ */ w.jsxs("div", { className: "role-bar-inner", children: [
    /* @__PURE__ */ w.jsx("strong", { children: "Workspaces" }),
    e.map(([n, r]) => /* @__PURE__ */ w.jsx("a", { href: n, "data-link": !0, className: "btn btn-ghost btn-sm", children: r }, n))
  ] }) }) : null;
}
function uk() {
  const e = ee.useRef(null), n = ee.useRef(null), [r, a] = ee.useState(
    () => window.location.pathname + window.location.search
  ), [l, o] = ee.useState(0), [d, f] = ee.useState(!1), [m, p] = ee.useState(!1), [v, b] = ee.useState(() => mn()), [, g] = ee.useState(0), y = r.split("?")[0], C = y === "/" || y === "", L = ke.publicSettings.platform_title || "AutoSphere Moto", M = ee.useCallback(() => {
    g((E) => E + 1);
  }, []);
  ee.useEffect(() => {
    document.documentElement.dataset.theme = "obsidian", document.body.classList.add("theme-obsidian"), document.body.classList.remove("theme-workspace", "theme-showroom");
  }, []), ee.useEffect(() => {
    const E = (R) => {
      var $;
      b((($ = R.detail) == null ? void 0 : $.ids) || mn());
    };
    return window.addEventListener("autosphere:compare-change", E), window.addEventListener("storage", E), () => {
      window.removeEventListener("autosphere:compare-change", E), window.removeEventListener("storage", E);
    };
  }, []);
  const N = ee.useCallback((E) => {
    window.history.pushState({}, "", E), a(window.location.pathname + window.location.search), o((R) => R + 1), f(!1), window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  ee.useEffect(() => {
    window.appNavigate = N;
    const E = () => {
      a(window.location.pathname + window.location.search), o((A) => A + 1);
    }, R = (A) => {
      if (A.defaultPrevented || A.button !== 0 || A.metaKey || A.ctrlKey || A.shiftKey || A.altKey) return;
      const F = A.target.closest("a[data-link]");
      !F || F.target === "_blank" || (A.preventDefault(), N(F.getAttribute("href")));
    }, $ = (A) => {
      A.key === "Escape" && (ft(), f(!1));
    };
    return window.addEventListener("popstate", E), document.addEventListener("click", R), document.addEventListener("keydown", $), Fs().then(() => p(!0)), () => {
      window.removeEventListener("popstate", E), document.removeEventListener("click", R), document.removeEventListener("keydown", $), delete window.appNavigate;
    };
  }, [N]), ee.useEffect(() => {
    const E = n.current;
    if (!E) return;
    const R = () => {
      const A = Math.ceil(E.getBoundingClientRect().height);
      A > 0 && document.documentElement.style.setProperty("--header-height", `${A}px`);
    };
    if (R(), typeof ResizeObserver > "u") return;
    const $ = new ResizeObserver(R);
    return $.observe(E), () => $.disconnect();
  }, [m, r]), ee.useEffect(() => {
    const E = e.current;
    if (!E) return;
    const R = [
      ".card:not([data-bg-wired='1'])",
      ".other-card:not([data-bg-wired='1'])",
      ".spec-card:not([data-bg-wired='1'])",
      ".kpi-card:not([data-bg-wired='1'])",
      ".diagram-box:not([data-bg-wired='1'])",
      ".top-surface:not([data-bg-wired='1'])",
      ".brand-loop-strip:not([data-bg-wired='1'])"
    ].join(", ");
    let $ = 0;
    const A = () => {
      $ = 0;
      const U = E.querySelectorAll(R);
      U.length && U.forEach((Q) => {
        if (Q.closest("#hero-bike-stage") || Q.classList.contains("magic-bento__card")) return;
        const P = Q.classList.contains("kpi-card") || Q.classList.contains("other-card");
        tk(Q, {
          borderRadius: Q.classList.contains("top-surface") || Q.classList.contains("brand-loop-strip") ? 12 : 10,
          glowRadius: P ? 22 : 28,
          glowIntensity: 0.85,
          edgeSensitivity: 24
        });
      });
    }, F = (U) => {
      $ || U && !U.some((Q) => Array.from(Q.addedNodes).some((P) => {
        var G;
        return P.nodeType === 1 && !((G = P.classList) != null && G.contains("edge-light"));
      })) || ($ = requestAnimationFrame(A));
    };
    A();
    const j = new MutationObserver(F);
    return j.observe(E, { childList: !0, subtree: !0 }), () => {
      $ && cancelAnimationFrame($), j.disconnect();
    };
  }, [m]);
  const x = ee.useRef(null);
  ee.useEffect(() => {
    if (!e.current || !m && kd(y)) return;
    const E = `${r}|${l}|${kd(y) ? m : "pub"}`;
    if (x.current === E) return;
    x.current = E;
    const R = e.current;
    ak(R), R.innerHTML = '<div class="state-box" style="margin:32px auto;max-width:520px;"><div class="spinner" aria-hidden="true"></div><p>Loading platform workspace...</p></div>';
    let $ = !0;
    return Promise.resolve().then(() => ok(R, y, M)).catch((A) => {
      if (!$) return;
      const F = document.createElement("div");
      F.className = "alert alert-danger", F.textContent = A.message || "Unable to load this page.", R.replaceChildren(F);
    }), () => {
      $ = !1;
    };
  }, [r, y, l, m, M]);
  const S = ke.user ? ke.user.full_name.split(" ")[0] : "Sign in", T = Nt("individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin");
  return /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
    /* @__PURE__ */ w.jsx("div", { className: "site-hexagon-bg", "aria-hidden": "true", children: /* @__PURE__ */ w.jsx(
      Dv,
      {
        radius: 40,
        gap: 4,
        direction: "horizontal",
        className: "hexagon-pattern--dark",
        hexagons: [
          [1, 1],
          [3, 4],
          [5, 2],
          [7, 5],
          [9, 1],
          [11, 3],
          [13, 6],
          [15, 2],
          [17, 4],
          [20, 1],
          [22, 5],
          [25, 3]
        ]
      }
    ) }),
    /* @__PURE__ */ w.jsx("a", { href: "#main-content", className: "skip-link", children: "Skip to main content" }),
    /* @__PURE__ */ w.jsxs("header", { ref: n, className: "site-header", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "site-header-bar", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "header-left", children: [
          /* @__PURE__ */ w.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", children: /* @__PURE__ */ w.jsx(lh, {}) }),
          /* @__PURE__ */ w.jsx("span", { className: "header-moto-tag", children: "Motorcycles" })
        ] }),
        /* @__PURE__ */ w.jsx("nav", { className: "primary-nav", "aria-label": "Primary navigation", children: oh.map(({ href: E, label: R }) => {
          const $ = ch(E, y, C);
          return /* @__PURE__ */ w.jsxs(
            "a",
            {
              href: E,
              "data-link": !0,
              className: `nav-link${$ ? " active" : ""}`,
              "aria-current": $ ? "page" : void 0,
              children: [
                /* @__PURE__ */ w.jsx("span", { children: R }),
                E === "/compare" && v.length > 0 && /* @__PURE__ */ w.jsx("span", { className: "nav-compare-pill", children: v.length })
              ]
            },
            E
          );
        }) }),
        /* @__PURE__ */ w.jsxs("div", { className: "header-right", children: [
          /* @__PURE__ */ w.jsxs("div", { className: "header-icon-group", children: [
            /* @__PURE__ */ w.jsx(ck, {}),
            /* @__PURE__ */ w.jsx("span", { className: "header-vsep", "aria-hidden": "true" }),
            /* @__PURE__ */ w.jsxs(
              "a",
              {
                href: "/account",
                "data-link": !0,
                className: "header-icon-btn",
                "aria-label": ke.user ? `Account: ${ke.user.full_name}` : "Sign in or Register",
                title: ke.user ? ke.user.full_name : "Sign in",
                children: [
                  /* @__PURE__ */ w.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                    /* @__PURE__ */ w.jsx("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
                    /* @__PURE__ */ w.jsx("circle", { cx: "12", cy: "7", r: "4" })
                  ] }),
                  /* @__PURE__ */ w.jsx("span", { className: "header-user-tag", children: S }),
                  ke.unreadNotifications > 0 && /* @__PURE__ */ w.jsx("span", { className: "header-notif-badge", children: ke.unreadNotifications })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ w.jsxs(
            "button",
            {
              type: "button",
              className: "mobile-nav-toggle",
              "aria-expanded": d,
              "aria-controls": "mobile-nav",
              onClick: () => f((E) => !E),
              children: [
                /* @__PURE__ */ w.jsx("span", { children: d ? "Close" : "Menu" }),
                /* @__PURE__ */ w.jsx("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: d ? /* @__PURE__ */ w.jsx("path", { d: "M18 6 6 18M6 6l12 12" }) : /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
                  /* @__PURE__ */ w.jsx("path", { d: "M4 7h16" }),
                  /* @__PURE__ */ w.jsx("path", { d: "M4 12h16" }),
                  /* @__PURE__ */ w.jsx("path", { d: "M4 17h16" })
                ] }) })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ w.jsx(dk, {})
    ] }),
    d && /* @__PURE__ */ w.jsxs("nav", { id: "mobile-nav", className: "mobile-nav", "aria-label": "Mobile navigation", children: [
      oh.map(({ href: E, label: R }) => {
        const $ = ch(E, y, C);
        return /* @__PURE__ */ w.jsxs(
          "a",
          {
            href: E,
            "data-link": !0,
            className: $ ? "active" : "",
            "aria-current": $ ? "page" : void 0,
            children: [
              R,
              E === "/compare" && v.length > 0 ? ` (${v.length})` : ""
            ]
          },
          E
        );
      }),
      Ov().map(([E, R]) => /* @__PURE__ */ w.jsx(
        "a",
        {
          href: E,
          "data-link": !0,
          className: `mobile-nav-role${y === E ? " active" : ""}`,
          "aria-current": y === E ? "page" : void 0,
          children: R
        },
        E
      )),
      /* @__PURE__ */ w.jsxs(
        "a",
        {
          href: "/account",
          "data-link": !0,
          className: y === "/account" ? "active" : "",
          "aria-current": y === "/account" ? "page" : void 0,
          children: [
            "Account (",
            S,
            ")"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ w.jsx(
      "main",
      {
        id: "main-content",
        ref: e,
        className: `${C ? "is-home " : ""}container main-shell${T ? " has-role-bar" : ""}`,
        tabIndex: "-1",
        children: !m && kd(y) && /* @__PURE__ */ w.jsxs("div", { className: "state-box", style: { margin: "40px auto", maxWidth: 520 }, children: [
          /* @__PURE__ */ w.jsx("div", { className: "spinner", "aria-hidden": "true" }),
          /* @__PURE__ */ w.jsx("p", { children: "Loading platform workspace..." })
        ] })
      }
    ),
    /* @__PURE__ */ w.jsxs("footer", { className: "alpine-footer", children: [
      /* @__PURE__ */ w.jsx("div", { className: "footer-horizon", "aria-hidden": "true", children: /* @__PURE__ */ w.jsxs("svg", { viewBox: "0 0 1440 320", preserveAspectRatio: "none", children: [
        /* @__PURE__ */ w.jsx("defs", { children: /* @__PURE__ */ w.jsxs("radialGradient", { id: "footer-glow", cx: "50%", cy: "100%", r: "75%", children: [
          /* @__PURE__ */ w.jsx("stop", { offset: "0%", stopColor: "rgba(255, 90, 0, 0.14)" }),
          /* @__PURE__ */ w.jsx("stop", { offset: "60%", stopColor: "rgba(255, 90, 0, 0.04)" }),
          /* @__PURE__ */ w.jsx("stop", { offset: "100%", stopColor: "transparent" })
        ] }) }),
        /* @__PURE__ */ w.jsx("rect", { width: "1440", height: "320", fill: "url(#footer-glow)" })
      ] }) }),
      /* @__PURE__ */ w.jsxs("div", { className: "footer-80k", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "f-brand", children: [
          /* @__PURE__ */ w.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", children: /* @__PURE__ */ w.jsx(lh, {}) }),
          /* @__PURE__ */ w.jsx("p", { children: "Unified motorcycle marketplace, side-by-side comparison & ownership lifecycle platform. Discover → Compare → Inspect → Own → Maintain → Resell." })
        ] }),
        /* @__PURE__ */ w.jsxs("div", { className: "f-cols", children: [
          /* @__PURE__ */ w.jsxs("nav", { className: "f-col", "aria-label": "Motorcycles", children: [
            /* @__PURE__ */ w.jsx("span", { className: "f-title", children: "Motorcycles" }),
            /* @__PURE__ */ w.jsxs("ul", { children: [
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/", "data-link": !0, children: "Showroom Hero" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/bikes", "data-link": !0, children: "All Motorcycles" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/compare", "data-link": !0, children: "Compare Motorcycles" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/vehicle-want", "data-link": !0, children: "Evaluate External Bike" }) })
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("nav", { className: "f-col", "aria-label": "Lifecycle Tools", children: [
            /* @__PURE__ */ w.jsx("span", { className: "f-title", children: "Lifecycle & Parts" }),
            /* @__PURE__ */ w.jsxs("ul", { children: [
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/inspections", "data-link": !0, children: "PPI / PDI Reports" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/garage", "data-link": !0, children: "My Bike Garage" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/parts", "data-link": !0, children: "Motorcycle Parts Finder" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/reverse-auction", "data-link": !0, children: "Reverse Auction" }) })
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("nav", { className: "f-col", "aria-label": "Platform", children: [
            /* @__PURE__ */ w.jsx("span", { className: "f-title", children: "Account & Trust" }),
            /* @__PURE__ */ w.jsxs("ul", { children: [
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/messages", "data-link": !0, children: "Messages & Masked Call" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/account", "data-link": !0, children: "Account & Demo Sign-In" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/docs", target: "_blank", rel: "noreferrer", children: "OpenAPI Docs" }) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ w.jsxs("div", { className: "f-bottom", children: [
          /* @__PURE__ */ w.jsxs("span", { children: [
            L,
            " · ₹0 Academic Prototype — Simulated payments, masked calls & demo motorcycle inventory only."
          ] }),
          /* @__PURE__ */ w.jsxs("span", { className: "f-legal", children: [
            /* @__PURE__ */ w.jsx("span", { children: "Indicative valuations are not certified appraisals" }),
            /* @__PURE__ */ w.jsx("span", { children: "Untested PPI items never imply passed" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ w.jsx("div", { id: "toast-region", className: "toast-region", "aria-live": "polite", "aria-atomic": "true" }),
    /* @__PURE__ */ w.jsx(
      "div",
      {
        id: "modal-root",
        className: "modal-backdrop hidden",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "modal-title",
        onClick: (E) => {
          E.target === E.currentTarget && ft();
        },
        children: /* @__PURE__ */ w.jsxs("div", { className: "modal-panel", children: [
          /* @__PURE__ */ w.jsxs("div", { className: "modal-header", children: [
            /* @__PURE__ */ w.jsx("h2", { id: "modal-title", className: "h3", children: "Dialog" }),
            /* @__PURE__ */ w.jsx("button", { id: "modal-close-btn", type: "button", className: "btn btn-ghost btn-sm", "aria-label": "Close dialog", onClick: ft, children: "Close" })
          ] }),
          /* @__PURE__ */ w.jsx("div", { id: "modal-body", className: "modal-body" })
        ] })
      }
    )
  ] });
}
Pv.createRoot(document.getElementById("root")).render(/* @__PURE__ */ w.jsx(uk, {}));
const dh = typeof window > "u" ? ee.useEffect : ee.useLayoutEffect, pk = 0.25, fk = 0.8, mk = 6, uh = 4e3, ph = 0.7, fh = 0.45, mh = Math.sqrt(Math.PI) / 2, Lt = (e, n, r) => Math.min(r, Math.max(n, e)), xd = (e) => typeof e == "number" ? `${e}px` : e ?? void 0, hh = (e) => {
  const n = Math.abs(e), r = 1 / (1 + 0.3275911 * n), a = 1 - ((((1.061405429 * r - 1.453152027) * r + 1.421413741) * r - 0.284496736) * r + 0.254829592) * r * Math.exp(-n * n);
  return e < 0 ? -a : a;
}, gh = (e) => e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2, hk = (e) => 1 - Math.pow(1 - e, 3), vh = (e) => e * e * e * (e * (e * 6 - 15) + 10), gk = (e, n) => {
  const r = Lt(e, 0, 0.5) * 100;
  if (r <= 0) return;
  const a = [];
  for (let l = 0; l <= 12; l++)
    a.push(`rgba(0,0,0,${vh(l / 12).toFixed(4)}) ${(r * l / 12).toFixed(3)}%`);
  for (let l = 12; l >= 0; l--)
    a.push(`rgba(0,0,0,${vh(l / 12).toFixed(4)}) ${(100 - r * l / 12).toFixed(3)}%`);
  return `linear-gradient(${n ? "to bottom" : "to right"}, ${a.join(", ")})`;
}, vk = (e, n) => {
  const r = e * Math.PI / 180, a = n * Math.PI / 180, l = Math.cos(r), o = Math.sin(r), d = Math.cos(a), f = Math.sin(a);
  return [d, 0, f, o * f, l, -o * d, -l * f, o, l * d];
}, wd = (e, n, r, a) => {
  const l = e[8] * n - e[2] * r - e[5] * a;
  if (l <= 1e-6) return null;
  const o = e[8] * n / l;
  if (o <= 0) return null;
  const d = o * r, f = o * a, m = n * (1 - o);
  return [e[0] * d + e[3] * f + e[6] * m, e[1] * d + e[4] * f + e[7] * m];
}, yh = (e, n, r, a) => {
  const l = n / (n - (e[6] * r + e[7] * a));
  return [(e[0] * r + e[1] * a) * l, (e[3] * r + e[4] * a) * l];
}, yk = (e, n, r, a) => {
  var ae;
  const l = typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null, o = {
    offset: 0,
    velocity: 0,
    period: 0,
    length: 0,
    box: [0, 0],
    items: [],
    snaps: [],
    pitch: 0,
    crossMax: 0,
    sizeMax: 0,
    tipMax: 0,
    geo: null,
    layout: { copies: 2, primary: 0 },
    hovered: !1,
    focused: !1,
    pointer: null,
    pointerInside: !1,
    mag: 0,
    magU: 0,
    magReady: !1,
    drag: null,
    glide: !1,
    suppressUntil: 0,
    pressedAt: -1e9,
    move: null,
    hold: 0,
    seek: null,
    scrollVel: 0,
    scrollY: window.scrollY,
    scrollT: 0,
    visible: typeof IntersectionObserver > "u",
    introStart: -1,
    introDone: !r.current.intro,
    itemMode: !1,
    active: null,
    raf: 0,
    last: 0,
    reduced: !!(l != null && l.matches),
    destroyed: !1
  }, d = () => {
    const I = [];
    Array.from(n.children).forEach((B, D) => {
      Array.from(B.children).forEach((W, le) => {
        I.push({
          el: W,
          copy: D,
          index: le,
          content: W.children[0] || null,
          tip: W.children[1] || null,
          center: 0,
          size: 0,
          cross: 0,
          t: "",
          o: "",
          v: "",
          z: "",
          s: "",
          p: ""
        });
      });
    }), o.items = I, o.active = null;
  }, f = () => {
    for (const I of o.items)
      I.el.style.transform = "", I.el.style.opacity = "", I.el.style.visibility = "", I.el.style.zIndex = "", I.content && (I.content.style.transform = ""), I.tip && (I.tip.style.transform = ""), I.t = I.o = I.v = I.z = I.s = I.p = "";
  }, m = () => {
    const I = r.current, B = o.length, D = o.period, W = o.crossMax, le = o.sizeMax, ve = Lt(I.bend, -1, 1), ie = {
      mode: I.layout,
      shift: 0,
      uMin: -B / 2 - le,
      uMax: B / 2 + le,
      lead: 0,
      focus: Lt(I.focus, 0, 1) * 0.9,
      focusSigma: Math.max(40, B * 0.18),
      magnify: Lt(I.magnify, 0, 1),
      magSigma: Math.max(W * 1.4, o.pitch * 1.1),
      amp: 0,
      k: 0,
      R: 0,
      sign: 1,
      limit: 0,
      C: 0,
      alpha: 0,
      depth: 0,
      pf: 1,
      tilted: !1,
      tiltX: 0,
      tiltY: 0,
      m: [1, 0, 0, 0, 1, 0, 0, 0, 1],
      persp: 0
    };
    let he = I.scaleOnHover ? W * 0.1 : 0;
    const Se = (1 + ie.focus) * (1 + ie.magnify) - 1;
    if (ie.mode === "wave")
      ie.amp = ve * (W * 0.6 + B * 0.035), ie.k = 2 * Math.PI / Math.max(1, B / 1.25), he += Math.abs(ie.amp) + Se * W / 2 + W * 0.08;
    else if (ie.mode === "arc" && Math.abs(ve) > 5e-3) {
      const Ae = Math.abs(ve) * (Math.PI / 4), qe = B / 2 / Math.sin(Ae), We = qe * (1 - Math.cos(Ae));
      ie.R = qe, ie.sign = Math.sign(ve), ie.shift = We / 2, ie.limit = Math.PI * 0.6;
      const Ge = qe * Math.min(Math.PI / 2, Math.asin(Math.min(1, (B / 2 + le) / qe))) + le;
      ie.uMin = -Ge, ie.uMax = Ge, he += We / 2 + le / 2 * Math.sin(Ae) + Se * W / 2;
    } else if (ie.mode === "orbit") {
      const Ae = Math.max(40, B * 0.43 - le * 0.2), qe = Math.max(1, Math.round(2 * Math.PI * Ae / D)), We = Math.sign(ve) * Math.atan2(Math.abs(ve) * Math.max(W * 2, Ae * 0.36), Ae), Ge = Ae * 5, Be = Ge / (Ge - Ae * Math.cos(We)), Xe = Ge / (Ge + Ae * Math.cos(We)), He = Ae * Math.sin(We) * Be, st = -Ae * Math.sin(We) * Xe, rt = (1 + Se) * (I.scaleOnHover ? 1.2 : 1), _t = Math.min(He - W * Be * rt / 2, st - W * Xe / 2), Mt = Math.max(He + W * Be * rt / 2, st + W * Xe / 2);
      ie.R = Ae, ie.C = qe * D, ie.alpha = We, ie.depth = Ge, ie.pf = Be, ie.shift = (_t + Mt) / 2, ie.uMin = -ie.C / 2, ie.uMax = ie.C / 2, he = Math.max(0, (Mt - _t) / 2 - W / 2);
    } else
      he += Se * W / 2;
    I.labels === "hover" && (he += I.vertical ? o.tipMax : W * 0.2 + Math.max(11, W * 0.26) * 1.3);
    const je = Lt(I.tiltX, -60, 60), we = Lt(I.tiltY, -60, 60);
    if (Math.abs(je) > 0.01 || Math.abs(we) > 0.01) {
      ie.tilted = !0, ie.tiltX = je, ie.tiltY = we, ie.m = vk(je, we), ie.persp = Math.max(B, 480) * 1.3;
      const Ae = B / 2 + le, qe = (He) => {
        const st = I.vertical ? wd(ie.m, ie.persp, 0, He) : wd(ie.m, ie.persp, He, 0);
        return st ? Lt(I.vertical ? st[1] : st[0], -B * 4, B * 4) : Math.sign(He) * B * 4;
      }, We = qe(-Ae), Ge = qe(Ae);
      ie.uMin = Math.min(ie.uMin, We, Ge) - le, ie.uMax = Math.max(ie.uMax, We, Ge) + le;
      const Be = W / 2 + he;
      let Xe = Be;
      for (const He of [We, Ge, 0])
        for (const st of [-Be, Be]) {
          const rt = I.vertical ? yh(ie.m, ie.persp, st, He) : yh(ie.m, ie.persp, He, st);
          Xe = Math.max(Xe, Math.abs(I.vertical ? rt[0] : rt[1]));
        }
      he = Xe - W / 2;
    }
    const Ze = I.links ? 2 : 0;
    ie.lead = (Math.max(0, Math.ceil((-ie.uMin - B / 2) / D)) + Ze) * D;
    const Fe = Math.max(2, Math.ceil((ie.uMax + B / 2 + ie.lead) / D) + 2 + (Ze ? 1 : 0)), De = Math.min(Fe - 1, Math.floor((ie.lead + B / 2) / D));
    o.geo = ie, e.style.setProperty("--logoloop-pad", `${Math.ceil(he)}px`), e.style.perspective = ie.tilted ? `${ie.persp}px` : "", n.style.transformOrigin = ie.tilted ? I.vertical ? `50% ${B / 2}px` : `${B / 2}px 50%` : "", (Fe !== o.layout.copies || De !== o.layout.primary) && (o.layout = { copies: Fe, primary: De }, a(o.layout));
  }, p = () => {
    var De;
    const I = r.current, B = n.children;
    if (!B.length || !o.items.length) {
      o.period = 0;
      return;
    }
    if (I.vertical) {
      const Ae = ((De = e.parentElement) == null ? void 0 : De.clientHeight) ?? 0;
      Ae > 0 && e.style.height !== `${Math.ceil(Ae)}px` && (e.style.height = `${Math.ceil(Ae)}px`);
    } else e.style.height && (e.style.height = "");
    n.style.transform = "none", f();
    const D = e.getBoundingClientRect(), W = e.offsetWidth && D.width / e.offsetWidth || 1, le = n.getBoundingClientRect(), ve = I.vertical ? le.top : le.left;
    let ie = 0, he = 0, Se = 0;
    for (const Ae of o.items) {
      const qe = Ae.el.getBoundingClientRect();
      Ae.center = ((I.vertical ? qe.top + qe.height / 2 : qe.left + qe.width / 2) - ve) / W, Ae.size = (I.vertical ? qe.height : qe.width) / W, Ae.cross = (I.vertical ? qe.width : qe.height) / W, ie = Math.max(ie, Ae.cross), he = Math.max(he, Ae.size), Ae.tip && Ae.copy === 0 && (Se = Math.max(Se, Ae.tip.offsetWidth));
    }
    const je = B[0].getBoundingClientRect(), we = B[1] ? B[1].getBoundingClientRect() : null;
    o.period = (we ? I.vertical ? we.top - je.top : we.left - je.left : I.vertical ? je.height : je.width) / W;
    const Ze = getComputedStyle(e);
    o.box = [e.offsetWidth, e.offsetHeight], o.length = I.vertical ? e.clientHeight - parseFloat(Ze.paddingTop) - parseFloat(Ze.paddingBottom) : e.clientWidth - parseFloat(Ze.paddingLeft) - parseFloat(Ze.paddingRight), o.crossMax = ie, o.sizeMax = he, o.tipMax = Se + ie * 0.25;
    const Fe = o.items.filter((Ae) => Ae.copy === 0);
    o.pitch = Fe.length ? o.period / Fe.length : o.period, o.snaps = Fe.map((Ae) => Ae.center), o.itemMode = !1, !(o.period <= 0) && m();
  }, v = () => {
    const I = o.geo;
    if (!o.pointer || !I) return null;
    const B = r.current;
    let D = o.pointer[0] - o.box[0] / 2, W = o.pointer[1] - o.box[1] / 2;
    if (I.tilted) {
      const ve = wd(I.m, I.persp, D, W);
      if (!ve) return null;
      D = ve[0], W = ve[1];
    }
    const le = B.vertical ? W : D;
    return I.mode === "arc" && I.R ? I.R * Math.asin(Lt(le / I.R, -1, 1)) : I.mode === "orbit" ? Math.asin(Lt(le / (I.R * I.pf), -1, 1)) : le;
  }, b = (I, B) => {
    var ve;
    const D = o.period, W = o.length / 2 + (((ve = o.geo) == null ? void 0 : ve.lead) ?? 0);
    let le = null;
    for (const ie of o.snaps) {
      const he = ie - W, Se = B > 0 ? he + D * Math.ceil((I + 0.5 - he) / D) : he + D * Math.floor((I - 0.5 - he) / D);
      (le === null || (B > 0 ? Se < le : Se > le)) && (le = Se);
    }
    return le ?? I;
  }, g = (I) => {
    var ve;
    const B = o.period, D = o.length / 2 + (((ve = o.geo) == null ? void 0 : ve.lead) ?? 0);
    let W = I, le = 1 / 0;
    for (const ie of o.snaps) {
      const he = ie - D, Se = he + B * Math.round((I - he) / B);
      Math.abs(Se - I) < le && (le = Math.abs(Se - I), W = Se);
    }
    return W;
  }, y = (I, B) => {
    o.move = { from: o.offset, delta: I - o.offset, t: 0, dur: B };
  }, C = (I) => {
    const B = o.pitch / Math.max(1, Math.abs(I)), D = Lt(B * 0.55, 0.35, 0.9);
    return { move: D, hold: Math.max(0.35, B - D) };
  }, L = (I, B, D, W, le) => {
    I[B] !== W && (I[B] = W, le.style[D] = W);
  }, M = (I) => {
    var Ge;
    const B = r.current, D = o.geo, W = o.length, le = W / 2, ve = -o.offset - D.lead, ie = B.vertical ? `translate3d(0px, ${ve.toFixed(2)}px, 0px)` : `translate3d(${ve.toFixed(2)}px, 0px, 0px)`;
    n.style.transform = D.tilted ? `rotateX(${D.tiltX}deg) rotateY(${D.tiltY}deg) ${ie}` : ie;
    const he = o.introStart >= 0, Se = he ? (I - o.introStart) / 1e3 : 0, je = D.mode === "orbit" ? Lt(B.focus, 0, 1) * 0.9 : D.focus, we = D.magnify * o.mag, Ze = we > 0 && o.mag > 0.5 && D.mode !== "orbit", Fe = B.focus > 0 || B.step || Ze, De = D.mode !== "line" || je > 0 || we > 5e-4 || he;
    if (!De && o.itemMode && f(), o.itemMode = De, !De && !Fe) {
      o.active && (o.active.el.removeAttribute("data-active"), o.active = null);
      return;
    }
    let Ae = null, qe = 1 / 0;
    for (const Be of o.items) {
      const Xe = ve + Be.center - le;
      let He = Xe, st = 0, rt = 0, _t = 1, Mt = 1, Ut = "", Jt = !1, Ne = Math.abs(Xe);
      if (D.mode === "orbit")
        if (Xe < -D.C / 2 || Xe >= D.C / 2)
          Jt = !0;
        else {
          const Re = 2 * Math.PI * Xe / D.C, ut = D.R * Math.cos(Re), Ue = D.depth / (D.depth - ut * Math.cos(D.alpha));
          if (He = D.R * Math.sin(Re) * Ue, st = ut * Math.sin(D.alpha) * Ue - D.shift, _t = Ue, je > 0 && (_t *= 1 + je * Math.exp(-((Re / 0.55) ** 2))), we > 0) {
            const fe = D.magSigma * 2 * Math.PI / D.C;
            _t *= 1 + we * Math.max(0, Math.cos(Re)) * Math.exp(-(((Re - o.magU) / fe) ** 2));
          }
          const lt = (Math.cos(Re) + 1) / 2;
          Mt = 0.25 + 0.75 * lt * lt, Ut = String(Math.round(lt * 1e3)), Ne = Math.cos(Re) > 0 ? Math.abs(Re) * D.R : 1 / 0;
        }
      else {
        let Re = Xe;
        if (je > 0) {
          const Ue = Re / D.focusSigma;
          _t *= 1 + je * Math.exp(-Ue * Ue), Mt *= 1 - 0.45 * je * (1 - Math.exp(-((Xe / (D.focusSigma * 1.8)) ** 2))), Re += je * D.focusSigma * mh * hh(Ue);
        }
        const ut = Math.abs(Re - o.magU);
        if (we > 0) {
          const Ue = (Re - o.magU) / D.magSigma;
          _t *= 1 + we * Math.exp(-Ue * Ue), Re += we * D.magSigma * mh * hh(Ue);
        }
        if (He = Re, D.mode === "wave")
          st = D.amp * Math.sin(D.k * Re), rt = Math.atan(D.amp * D.k * Math.cos(D.k * Re)) * 90 / Math.PI;
        else if (D.mode === "arc" && D.R) {
          const Ue = Re / D.R;
          Math.abs(Ue) > D.limit && (Jt = !0), He = D.R * Math.sin(Ue), st = D.sign * (D.R * (1 - Math.cos(Ue)) - D.shift), rt = D.sign * Ue * 180 / Math.PI;
        }
        Ne = Ze ? ut : Math.abs(He);
      }
      if (he && !Jt) {
        const Re = Lt((He + le) / Math.max(1, W), 0, 1), ut = hk(Lt((Se - Re * fh) / ph, 0, 1));
        Mt *= ut, st += (1 - ut) * 14;
      }
      if (Fe && !Jt && Ne < qe && (qe = Ne, Ae = Be), !De) continue;
      const Me = He - Xe, Ke = Jt ? "" : `${B.vertical ? `translate3d(${st.toFixed(2)}px, ${Me.toFixed(2)}px, 0px)` : `translate3d(${Me.toFixed(2)}px, ${st.toFixed(2)}px, 0px)`}${rt ? ` rotate(${(B.vertical ? -rt : rt).toFixed(2)}deg)` : ""}`;
      if (L(Be, "t", "transform", Ke, Be.el), L(Be, "o", "opacity", Jt ? "0" : Mt > 0.999 ? "" : Mt.toFixed(3), Be.el), L(Be, "v", "visibility", Jt ? "hidden" : "", Be.el), L(Be, "z", "zIndex", Ut, Be.el), Be.content && L(Be, "s", "transform", Math.abs(_t - 1) < 5e-4 ? "" : `scale(${_t.toFixed(4)})`, Be.content), Be.tip) {
        const Re = (_t - 1) * Be.cross / 2;
        L(
          Be,
          "p",
          "transform",
          Math.abs(Re) < 0.05 ? "" : B.vertical ? `translateX(${Re.toFixed(2)}px)` : `translateY(${Re.toFixed(2)}px)`,
          Be.tip
        );
      }
    }
    const We = Ae && qe < Math.max(Ae.size, o.pitch) / 2 + 1 ? Ae : null;
    We !== o.active && ((Ge = o.active) == null || Ge.el.removeAttribute("data-active"), We == null || We.el.setAttribute("data-active", ""), o.active = We);
  }, N = (I) => {
    var Ze, Fe;
    if (o.raf = 0, o.destroyed || !o.geo || o.period <= 0) return;
    const B = r.current, D = o.last ? Lt((I - o.last) / 1e3, 0, 0.1) : 0;
    o.last = I;
    const W = o.period;
    let le = !1;
    o.introStart === -1 && !o.introDone && o.visible && (B.intro && !o.reduced ? o.introStart = I : o.introDone = !0, e.removeAttribute("data-intro")), o.introStart >= 0 && ((I - o.introStart) / 1e3 >= ph + fh ? (o.introStart = -2, o.introDone = !0) : le = !0);
    const ve = Math.sign(B.speed) || 1, ie = o.focused || o.hovered && B.hoverValue !== void 0, he = o.focused ? 0 : B.hoverValue ?? 0;
    let Se = o.reduced ? 0 : ie ? he * ve * B.dirSign : B.speed * B.dirSign;
    if (B.scrollBoost > 0 && !o.reduced && (o.scrollVel *= Math.exp(-D / 0.18), Math.abs(o.scrollVel) > 1 && (le = !0), Se += Lt(o.scrollVel * B.scrollBoost, -3e3, 3e3) * ve * B.dirSign), (Ze = o.drag) != null && Ze.active)
      le = !0;
    else if (o.seek)
      o.seek.t = Math.min(1, o.seek.t + D / o.seek.dur), o.offset = o.seek.from + o.seek.delta * gh(o.seek.t), o.velocity = 0, o.seek.t >= 1 && (o.seek = null), le = !0;
    else if (o.move)
      o.move.t = Math.min(1, o.move.t + D / o.move.dur), o.offset = o.move.from + o.move.delta * gh(o.move.t), o.velocity = 0, le = !0, o.move.t >= 1 && (o.move = null, o.hold = C(ie ? he : B.speed).hold);
    else if (B.step && !o.reduced) {
      const De = ie ? he : B.speed;
      if (o.velocity = 0, De && (le = !0, o.hold -= D, o.hold <= 0)) {
        const Ae = Math.sign(De) * B.dirSign;
        y(b(o.offset, Ae), C(De).move);
      }
    } else {
      const De = o.glide ? fk : pk;
      o.velocity += (Se - o.velocity) * (1 - Math.exp(-D / De)), o.glide && Math.abs(o.velocity - Se) < 2 && (o.glide = !1), Math.abs(o.velocity - Se) < 0.01 && (o.velocity = Se), o.offset += o.velocity * D, (o.velocity !== 0 || Se !== 0) && (le = !0);
    }
    if (!o.focused && !o.seek && !((Fe = o.drag) != null && Fe.active)) {
      const De = (o.offset % W + W) % W;
      o.move && (o.move.from += De - o.offset), o.offset = De;
    }
    const je = B.magnify > 0 && o.pointerInside && !o.reduced ? 1 : 0;
    o.mag !== je && (o.mag += (je - o.mag) * (1 - Math.exp(-D / (je ? 0.12 : 0.25))), Math.abs(je - o.mag) < 2e-3 && (o.mag = je), le = !0);
    const we = o.mag > 0 ? v() : null;
    if (we !== null) {
      o.magReady || (o.magU = we, o.magReady = !0);
      const De = o.magU + (we - o.magU) * (1 - Math.exp(-D / 0.06));
      Math.abs(De - we) > 0.05 && (le = !0), o.magU = Math.abs(De - we) > 0.05 ? De : we;
    } else o.mag === 0 && (o.magReady = !1);
    M(I), le && o.visible && !o.destroyed && (o.raf = requestAnimationFrame(N));
  }, x = () => {
    o.raf || o.destroyed || !o.visible || (o.last = 0, o.raf = requestAnimationFrame(N));
  }, S = (I) => {
    const B = e.getBoundingClientRect(), D = e.offsetWidth && B.width / e.offsetWidth || 1;
    return [(I.clientX - B.left) / D, (I.clientY - B.top) / D];
  }, T = () => {
    const I = o.geo;
    if (!I) return 1;
    if (I.mode === "orbit") return I.C / (2 * Math.PI * I.R * I.pf);
    const B = v();
    if (B === null || I.focus <= 0) return 1;
    const D = B / I.focusSigma;
    return 1 / (1 + I.focus * Math.exp(-D * D));
  }, E = (I) => {
    o.hovered = !0, I.pointerType !== "touch" && (o.pointerInside = !0, o.pointer = S(I)), x();
  }, R = () => {
    o.hovered = !1, o.pointerInside = !1, x();
  }, $ = (I) => {
    if (o.pressedAt = performance.now(), !r.current.draggable || I.pointerType === "mouse" && I.button !== 0) return;
    const [B, D] = S(I);
    I.pointerType !== "touch" && (o.pointer = [B, D]), o.drag = { id: I.pointerId, x: B, y: D, active: !1, samples: [], scale: T(), anchor: 0, offset: 0 };
  }, A = (I) => {
    const B = r.current;
    I.pointerType !== "touch" && (o.pointer = S(I), o.pointerInside = !0);
    const D = o.drag;
    if (D && I.pointerId === D.id) {
      const [W, le] = S(I), ve = B.vertical ? le - D.y : W - D.x, ie = B.vertical ? W - D.x : le - D.y;
      if (!D.active) {
        if (Math.abs(ve) < mk) return x();
        if (Math.abs(ie) > Math.abs(ve))
          return o.drag = null, x();
        D.active = !0, D.anchor = ve, D.offset = o.offset, o.move = null, o.seek = null, o.glide = !1, o.velocity = 0;
        try {
          e.setPointerCapture(I.pointerId);
        } catch {
        }
        e.setAttribute("data-dragging", "");
      }
      const he = D.offset - (ve - D.anchor) * D.scale, Se = o.period || 1;
      o.offset = (he % Se + Se) % Se, D.offset += o.offset - he;
      const je = performance.now();
      for (D.samples.push([je, ve]); D.samples.length > 2 && je - D.samples[0][0] > 100; ) D.samples.shift();
    }
    x();
  }, F = (I, B) => {
    const D = o.drag;
    if (!D || I.pointerId !== D.id || (o.drag = null, !D.active)) return;
    e.removeAttribute("data-dragging");
    try {
      e.releasePointerCapture(I.pointerId);
    } catch {
    }
    const W = r.current, le = performance.now();
    o.suppressUntil = le + 400;
    let ve = 0;
    const ie = D.samples;
    if (!B && ie.length > 1) {
      const [he, Se] = ie[0], [je, we] = ie[ie.length - 1];
      je > he && le - je < 80 && (ve = Lt(-(we - Se) / (je - he) * 1e3 * D.scale, -uh, uh));
    }
    if (W.step && !o.reduced) {
      const he = g(o.offset + ve * 0.35);
      y(he, Lt(0.3 + Math.abs(he - o.offset) / 1800, 0.3, 0.8)), o.velocity = 0;
    } else
      o.velocity = ve, o.glide = Math.abs(ve) > 30;
    x();
  }, j = (I) => F(I, !1), U = (I) => F(I, !0), Q = (I) => {
    performance.now() < o.suppressUntil && (I.preventDefault(), I.stopPropagation(), o.suppressUntil = 0);
  }, P = (I) => {
    r.current.draggable && I.preventDefault();
  }, G = (I) => {
    const B = I.target;
    if (performance.now() - o.pressedAt < 800) return;
    o.focused = !0;
    const D = o.items.find((W) => W.el.contains(B));
    if (D && o.geo) {
      const W = -o.offset - o.geo.lead + D.center - o.length / 2, le = o.geo.mode === "orbit" ? 1 : Math.max(0, o.length / 2 - D.size);
      Math.abs(W) > le && (o.move = null, o.seek = { from: o.offset, delta: W, t: 0, dur: Lt(0.35 + Math.abs(W) / 2e3, 0.35, 0.8) });
    }
    x();
  }, de = (I) => {
    e.contains(I.relatedTarget) || (o.focused = !1, x());
  }, Z = () => {
    (e.scrollLeft || e.scrollTop) && (e.scrollLeft = 0, e.scrollTop = 0);
  }, re = () => {
    const I = performance.now(), B = window.scrollY;
    if (o.scrollT && I > o.scrollT) {
      const D = (B - o.scrollY) / (I - o.scrollT) * 1e3;
      o.scrollVel += (Lt(D, -6e3, 6e3) - o.scrollVel) * 0.5;
    }
    o.scrollY = B, o.scrollT = I, r.current.scrollBoost > 0 && x();
  }, X = () => {
    o.reduced = !!(l != null && l.matches), x();
  };
  e.addEventListener("pointerenter", E), e.addEventListener("pointerleave", R), e.addEventListener("pointerdown", $), e.addEventListener("pointermove", A), e.addEventListener("pointerup", j), e.addEventListener("pointercancel", U), e.addEventListener("lostpointercapture", U), e.addEventListener("click", Q, !0), e.addEventListener("dragstart", P), e.addEventListener("focusin", G), e.addEventListener("focusout", de), e.addEventListener("scroll", Z), window.addEventListener("scroll", re, { passive: !0 }), (ae = l == null ? void 0 : l.addEventListener) == null || ae.call(l, "change", X);
  let se = null;
  const te = /* @__PURE__ */ new Set(), V = () => {
    if (d(), p(), se) {
      const I = n.children[0];
      for (const B of [e, I])
        B && !te.has(B) && (se.observe(B), te.add(B));
    }
    o.last = 0, o.raf && cancelAnimationFrame(o.raf), o.raf = 0, o.geo && o.period > 0 && N(performance.now());
  };
  typeof ResizeObserver < "u" ? se = new ResizeObserver(() => {
    p(), o.geo && o.period > 0 && M(performance.now()), x();
  }) : window.addEventListener("resize", V);
  let z = null;
  typeof IntersectionObserver < "u" && (z = new IntersectionObserver(
    (I) => {
      const B = I[I.length - 1];
      o.visible = B.isIntersecting, o.visible && x();
    },
    { threshold: 0.1 }
  ), z.observe(e));
  const be = () => {
    document.hidden || x();
  };
  return document.addEventListener("visibilitychange", be), { refresh: V, wake: x, destroy: () => {
    var I;
    o.destroyed = !0, o.raf && cancelAnimationFrame(o.raf), e.removeEventListener("pointerenter", E), e.removeEventListener("pointerleave", R), e.removeEventListener("pointerdown", $), e.removeEventListener("pointermove", A), e.removeEventListener("pointerup", j), e.removeEventListener("pointercancel", U), e.removeEventListener("lostpointercapture", U), e.removeEventListener("click", Q, !0), e.removeEventListener("dragstart", P), e.removeEventListener("focusin", G), e.removeEventListener("focusout", de), e.removeEventListener("scroll", Z), window.removeEventListener("scroll", re), window.removeEventListener("resize", V), document.removeEventListener("visibilitychange", be), (I = l == null ? void 0 : l.removeEventListener) == null || I.call(l, "change", X), se == null || se.disconnect(), z == null || z.disconnect();
  }, state: o };
}, Vv = ee.memo(
  ({
    logos: e,
    speed: n = 120,
    direction: r = "left",
    width: a = "100%",
    logoHeight: l = 28,
    gap: o = 32,
    pauseOnHover: d,
    hoverSpeed: f,
    fadeOut: m = !0,
    fadeOutWidth: p = 0.12,
    scaleOnHover: v = !1,
    layout: b = "line",
    bend: g = 0.5,
    focus: y = 0,
    magnify: C = 0,
    tiltX: L = 0,
    tiltY: M = 0,
    step: N = !1,
    muted: x = 0,
    labels: S = "none",
    draggable: T = !0,
    scrollBoost: E = 0,
    intro: R = !0,
    renderItem: $,
    ariaLabel: A = "Partner logos",
    className: F,
    style: j
  }) => {
    const U = ee.useRef(null), Q = ee.useRef(null), P = ee.useRef(null), [{ copies: G, primary: de }, Z] = ee.useState({ copies: 3, primary: 1 }), [re] = ee.useState(R), X = r === "up" || r === "down", se = ee.useRef(null);
    se.current = {
      speed: n,
      dirSign: (X ? r === "up" : r !== "right") ? 1 : -1,
      hoverValue: f !== void 0 ? f : d === !1 ? void 0 : 0,
      vertical: X,
      layout: b,
      bend: g,
      focus: y,
      magnify: C,
      tiltX: L,
      tiltY: M,
      step: N,
      draggable: T,
      scrollBoost: E,
      intro: R,
      scaleOnHover: v,
      labels: S,
      links: e.some((ae) => ae.href)
    }, dh(() => {
      const ae = yk(U.current, Q.current, se, Z);
      return P.current = ae, () => {
        ae.destroy(), P.current = null;
      };
    }, []), dh(() => {
      var ae;
      (ae = P.current) == null || ae.refresh();
    }, [
      G,
      de,
      e,
      X,
      l,
      o,
      S,
      b,
      g,
      y,
      C,
      L,
      M,
      v
    ]), ee.useEffect(() => {
      var ae;
      (ae = P.current) == null || ae.wake();
    });
    const te = ee.useMemo(
      () => Array.from({ length: G }, (ae, I) => {
        const B = I === de;
        return /* @__PURE__ */ w.jsx("ul", { className: "logoloop__list", role: "list", "aria-hidden": B ? void 0 : !0, children: e.map((D, W) => {
          const le = `${I}-${W}`, ve = "node" in D, ie = $ ? $(D, le) : ve ? /* @__PURE__ */ w.jsx("span", { className: "logoloop__node", "aria-hidden": !!D.href && !D.ariaLabel, children: D.node }) : /* @__PURE__ */ w.jsx(
            "img",
            {
              src: D.src,
              srcSet: D.srcSet,
              sizes: D.sizes,
              width: D.width,
              height: D.height,
              alt: D.alt ?? "",
              title: D.title,
              loading: "eager",
              decoding: "async",
              draggable: !1,
              onLoad: () => {
                var we;
                return (we = P.current) == null ? void 0 : we.refresh();
              }
            }
          ), he = (S === "inline" || S === "below") && D.title ? D.title : null, Se = /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
            ie,
            he && /* @__PURE__ */ w.jsx("span", { className: "logoloop__label", "aria-hidden": !ve && !!D.alt, children: he })
          ] }), je = ve ? D.ariaLabel ?? D.title : D.alt ?? D.title;
          return /* @__PURE__ */ w.jsxs(
            "li",
            {
              className: "logoloop__item",
              role: "listitem",
              "data-color": D.hoverColor ? "" : void 0,
              style: D.hoverColor ? { "--logoloop-item-color": D.hoverColor } : void 0,
              children: [
                D.href ? /* @__PURE__ */ w.jsx(
                  "a",
                  {
                    className: "logoloop__content",
                    href: D.href,
                    "data-link": D.spa ? "" : void 0,
                    "aria-label": je || "logo link",
                    target: D.spa ? void 0 : "_blank",
                    rel: D.spa ? void 0 : "noreferrer noopener",
                    draggable: !1,
                    tabIndex: B ? void 0 : -1,
                    children: Se
                  }
                ) : /* @__PURE__ */ w.jsx("div", { className: "logoloop__content", children: Se }),
                S === "hover" && D.title && /* @__PURE__ */ w.jsx("span", { className: "logoloop__tip", "aria-hidden": "true", children: D.title })
              ]
            },
            le
          );
        }) }, I);
      }),
      [G, de, e, $, S]
    ), V = m ? gk(p, X) : void 0, z = Lt(x, 0, 1), be = {
      width: X ? xd(a) === "100%" ? void 0 : xd(a) : xd(a) ?? "100%",
      "--logoloop-gap": `${o}px`,
      "--logoloop-logoHeight": `${l}px`,
      ...z > 0 && {
        "--logoloop-gray": Math.min(1, z * 2).toFixed(3),
        "--logoloop-dim": (1 - z * 0.6).toFixed(3)
      },
      ...V && { WebkitMaskImage: V, maskImage: V },
      ...j
    }, oe = [
      "logoloop",
      X ? "logoloop--vertical" : "logoloop--horizontal",
      v && "logoloop--scale-hover",
      F
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ w.jsx(
      "div",
      {
        ref: U,
        className: oe,
        style: be,
        role: "region",
        "aria-label": A,
        "data-intro": re ? "" : void 0,
        "data-draggable": T ? "" : void 0,
        "data-muted": z > 0 ? "" : void 0,
        "data-labels": S !== "none" ? S : void 0,
        children: /* @__PURE__ */ w.jsx("div", { className: "logoloop__track", ref: Q, children: te })
      }
    );
  }
);
Vv.displayName = "LogoLoop";
const bk = [
  {
    src: "/static/brand-logos/ktm.svg",
    alt: "KTM",
    title: "KTM",
    href: "/bikes?make=KTM",
    spa: !0,
    hoverColor: "#ff6600"
  },
  {
    src: "/static/brand-logos/triumph.svg",
    alt: "Triumph",
    title: "Triumph",
    href: "/bikes?make=Triumph",
    spa: !0,
    hoverColor: "#e2e8f0"
  },
  {
    src: "/static/brand-logos/royal-enfield.svg",
    alt: "Royal Enfield",
    title: "Royal Enfield",
    href: "/bikes?make=Royal%20Enfield",
    spa: !0,
    hoverColor: "#f59e0b"
  },
  {
    src: "/static/brand-logos/yamaha.svg",
    alt: "Yamaha",
    title: "Yamaha",
    href: "/bikes?make=Yamaha",
    spa: !0,
    hoverColor: "#3b82f6"
  },
  {
    src: "/static/brand-logos/ducati.svg",
    alt: "Ducati",
    title: "Ducati",
    href: "/bikes?make=Ducati",
    spa: !0,
    hoverColor: "#ef4444"
  },
  {
    src: "/static/brand-logos/kawasaki.svg",
    alt: "Kawasaki",
    title: "Kawasaki",
    href: "/bikes?make=Kawasaki",
    spa: !0,
    hoverColor: "#22c55e"
  },
  {
    src: "/static/brand-logos/bmw.svg",
    alt: "BMW Motorrad",
    title: "BMW Motorrad",
    href: "/bikes?make=BMW",
    spa: !0,
    hoverColor: "#38bdf8"
  },
  {
    src: "/static/brand-logos/honda.svg",
    alt: "Honda",
    title: "Honda",
    href: "/bikes?make=Honda",
    spa: !0,
    hoverColor: "#f87171"
  },
  {
    src: "/static/brand-logos/suzuki.svg",
    alt: "Suzuki",
    title: "Suzuki",
    href: "/bikes?make=Suzuki",
    spa: !0,
    hoverColor: "#60a5fa"
  },
  {
    src: "/static/brand-logos/aprilia.svg",
    alt: "Aprilia",
    title: "Aprilia",
    href: "/bikes?make=Aprilia",
    spa: !0,
    hoverColor: "#fb7185"
  }
];
function kk() {
  return /* @__PURE__ */ w.jsxs("div", { className: "brand-loop-strip", "aria-label": "Featured motorcycle marques", children: [
    /* @__PURE__ */ w.jsxs("div", { className: "brand-loop-header", children: [
      /* @__PURE__ */ w.jsxs("span", { className: "eyebrow-label", children: [
        /* @__PURE__ */ w.jsx("span", { className: "status-dot" }),
        "Marques & Engineering Partners"
      ] }),
      /* @__PURE__ */ w.jsx("span", { className: "small-text muted", children: "Select any brand to filter verified motorcycles" })
    ] }),
    /* @__PURE__ */ w.jsx(
      Vv,
      {
        logos: bk,
        speed: 75,
        direction: "left",
        logoHeight: 38,
        gap: 56,
        hoverSpeed: 0,
        scaleOnHover: !0,
        fadeOut: !0,
        fadeOutWidth: 0.12,
        muted: 0.22,
        labels: "hover",
        ariaLabel: "Motorcycle brand loop"
      }
    )
  ] });
}
function xk(e) {
  const n = String(e.make || "").toUpperCase(), r = String(e.model || "").toUpperCase();
  return n.includes("KTM") || r.includes("DUKE") ? "DUKE" : r.includes("TRIPLE") ? "TRIPLE" : r.includes("CLASSIC") ? "CLASSIC" : r.includes("R15") ? "RACING" : r.split(/\s+/)[0] || "MOTO";
}
const wk = [
  { make: "ktm", model: "390 duke" },
  { make: "royal enfield", model: "classic 350" },
  { make: "triumph", model: "street triple 765" },
  { make: "yamaha", model: "yzf-r15m" }
];
function Bv(e) {
  if (!e.length) return [];
  const n = [], r = /* @__PURE__ */ new Set();
  for (const a of wk) {
    const l = e.find((o) => {
      var m, p;
      if (r.has(o.id)) return !1;
      const d = String(((m = o.vehicle) == null ? void 0 : m.make) || "").toLowerCase(), f = String(((p = o.vehicle) == null ? void 0 : p.model) || "").toLowerCase();
      return d.includes(a.make) && f.includes(a.model);
    });
    l && (n.push(l), r.add(l.id));
  }
  return n;
}
function _k(e) {
  if (!e.length) return [];
  const n = Bv(e);
  if (n.length >= 4) return n.slice(0, 4);
  const r = new Set(n.map((l) => l.id)), a = e.filter((l) => !r.has(l.id));
  return [...n, ...a].slice(0, 4);
}
async function Sk(e) {
  var G, de;
  const n = ke.publicSettings.platform_title || "AutoSphere Moto";
  e.innerHTML = `
    <section class="moto-hero" aria-label="Featured Motorcycle Studio Stage">
      <div class="moto-hero-left-rail">
        <div class="hero-left-actions">
          <button type="button" id="hero-rail-compare" class="hero-rail-icon" title="Add spotlight bike to comparison" aria-pressed="false">+</button>
          <button type="button" id="hero-rail-fav" class="hero-rail-icon" title="Save spotlight bike" aria-pressed="false">★</button>
          <a href="/compare" data-link class="hero-rail-icon" title="Open Bike Comparison">⇄</a>
        </div>
        <div class="rail-vert-line" aria-hidden="true"></div>
        <div class="moto-hero-arrows">
          <button type="button" id="hero-prev-btn" class="hero-arrow-btn" aria-label="Previous motorcycle">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
          </button>
          <button type="button" id="hero-next-btn" class="hero-arrow-btn" aria-label="Next motorcycle">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
          </button>
        </div>
      </div>

      <div class="moto-hero-stage">
        <span class="moto-hero-kicker" id="hero-kicker">THE</span>
        <div class="moto-hero-bgword" id="hero-bgword" aria-hidden="true">MOTO</div>
        <div class="moto-hero-bike" id="hero-bike-stage">
          <div class="state-box" style="background:transparent;border:none;">
            <div class="spinner"></div>
          </div>
        </div>
        <div class="moto-hero-caption" id="hero-caption">
          <h1 class="moto-hero-model-line">AUTOSPHERE MOTORCYCLES</h1>
        </div>
      </div>

      <div class="moto-hero-right-rail">
        <span class="hero-vertical-label">READY TO RIDE</span>
        <div class="hero-step-list" id="hero-step-list" role="tablist" aria-label="Spotlight motorcycle selector"></div>
        <a href="/bikes" data-link id="hero-fab-link" class="moto-hero-fab" title="Inspect active motorcycle" aria-label="Inspect active motorcycle">↘</a>
      </div>
    </section>

    <div id="home-brand-loop-host" class="container"></div>

    <section id="our-lineup" class="arch-section" aria-labelledby="lineup-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">02</span>
          <span class="arch-num-tag">Motorcycles</span>
        </div>
        <div class="arch-title-block">
          <h2 id="lineup-title">Motor <span>&amp;</span> Lineup</h2>
          <p>4 flagship motorcycles across naked streetfighters, supersports, and classic cruisers. Select up to 3 bikes to compare side-by-side.</p>
        </div>
        <a href="/bikes" data-link class="btn btn-secondary btn-sm">All Bikes →</a>
      </div>

      <div class="lineup-controls">
        <div class="flex-row">
          <label class="lineup-search-box" aria-label="Search motorcycles">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input type="search" id="hs-q" placeholder="Search KTM, Triumph, Classic 350, R15…" autocomplete="off" />
          </label>

          <div class="lineup-chips" aria-label="Motorcycle quick filters">
            <button type="button" class="hs-chip" data-chip="all" aria-pressed="true">All Bikes</button>
            <button type="button" class="hs-chip" data-chip="ppi" aria-pressed="false">PPI Verified</button>
            <button type="button" class="hs-chip" data-chip="under_250k" aria-pressed="false">Under ₹2.5L</button>
            <button type="button" class="hs-chip" id="hs-clear-btn" hidden>Reset</button>
          </div>
        </div>

        <div class="flex-row">
          <span class="small-text muted" id="lineup-count"></span>
          <a href="/compare" data-link id="home-cmp-btn" class="btn btn-outline-orange btn-sm">Compare Bikes (0) →</a>
        </div>
      </div>

      <div id="home-bikes-grid" class="other-grid">
        <div class="state-box" style="grid-column:1/-1;"><div class="spinner"></div><p>Loading motorcycles...</p></div>
      </div>
      <div id="home-lineup-more" class="flex-between" style="margin-top:22px;" hidden></div>
    </section>

    <section id="home-compare-section" class="arch-section" aria-labelledby="compare-sec-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">03</span>
          <span class="arch-num-tag">Head to Head</span>
        </div>
        <div class="arch-title-block">
          <h2 id="compare-sec-title">Bike <span>&amp;</span> Compare</h2>
          <p>Put any two platform motorcycles head-to-head on price, mileage, engine cc, and verified inspection status.</p>
        </div>
        <a href="/compare" data-link class="btn btn-primary btn-sm">Full 3-Bike Matrix →</a>
      </div>

      <div id="home-quick-compare" class="card">
        <div class="state-box"><div class="spinner"></div><p>Loading quick comparison...</p></div>
      </div>
    </section>

    <section class="arch-section" aria-labelledby="lifecycle-sec-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">04</span>
          <span class="arch-num-tag">Lifecycle</span>
        </div>
        <div class="arch-title-block">
          <h2 id="lifecycle-sec-title">Own <span>&amp;</span> Maintain</h2>
          <p>${k(n)} connects external bike evaluation, 12-section PPI inspections, My Bike Garage, and Reverse Auction spare parts.</p>
        </div>
        <a href="/account" data-link class="btn btn-secondary btn-sm">Account / Demo Sign In</a>
      </div>

      <div class="spec-cards">
        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">01</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Pre-Purchase Inspection &amp; External Evaluation.</strong> 12-section bike checklists, photo evidence, and indicative valuation ranges before buying.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Checklist integrity</dt><dd>Untested ≠ passed</dd></div>
            <div><dt>Verdicts</dt><dd>BUY / NEGOTIATE / AVOID</dd></div>
            <div><dt>PDF Export</dt><dd>ReportLab v1+</dd></div>
          </dl>
          <div class="flex-row">
            <a href="/inspections" data-link class="btn btn-secondary btn-sm">Open Inspections</a>
            <a href="/vehicle-want" data-link class="btn btn-ghost btn-sm">Evaluate Bike</a>
          </div>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">02</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17l6-6 4 4 6-8"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>My Bike Garage Ownership.</strong> Service logs, RC/Insurance/PUC expiry alerts, expense charts, and shareable resale summaries.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Records</dt><dd>User vs provider-verified</dd></div>
            <div><dt>Documents</dt><dd>RC · Insurance · PUC</dd></div>
          </dl>
          <a href="/garage" data-link class="btn btn-secondary btn-sm" style="align-self:flex-start;">Open My Garage</a>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">03</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M4.9 4.9l2.1 2.1m10 10l2.1 2.1M2 12h3m14 0h3"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Motorcycle Parts &amp; Reverse Auction.</strong> Fitment-matched spares and competing seller quotes.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Fitment</dt><dd>Confirmed vs Possible</dd></div>
            <div><dt>Orders</dt><dd>Simulated Demo Checkout</dd></div>
          </dl>
          <div class="flex-row">
            <a href="/parts" data-link class="btn btn-secondary btn-sm">Parts Finder</a>
            <a href="/reverse-auction" data-link class="btn btn-ghost btn-sm">Reverse Auction</a>
          </div>
        </div>
      </div>
    </section>
  `;
  let r = [], a = [], l = 0, o = "all", d = "";
  const f = document.getElementById("hero-kicker"), m = document.getElementById("hero-bgword"), p = document.getElementById("hero-bike-stage"), v = document.getElementById("hero-caption"), b = document.getElementById("hero-step-list"), g = document.getElementById("hero-fab-link"), y = document.getElementById("hero-rail-compare"), C = document.getElementById("hero-rail-fav"), L = document.getElementById("home-bikes-grid"), M = document.getElementById("home-lineup-more"), N = document.getElementById("lineup-count"), x = document.getElementById("hs-q"), S = document.getElementById("hs-clear-btn"), T = document.getElementById("home-cmp-btn"), E = document.getElementById("home-quick-compare"), R = () => {
    const Z = mn().length;
    if (T && (T.textContent = `Compare Bikes (${Z}) →`), a[l]) {
      const re = a[l].id, X = mn().includes(re);
      y && (y.classList.toggle("active", X), y.setAttribute("aria-pressed", String(X)), y.textContent = X ? "✓" : "+");
      const se = document.getElementById("hero-inline-compare");
      se && (se.textContent = X ? "✓ In Comparison" : "+ Compare");
    }
  }, $ = () => {
    if (!e.isConnected) {
      window.removeEventListener("autosphere:compare-change", $);
      return;
    }
    R();
  };
  window.addEventListener("autosphere:compare-change", $);
  const A = (Z) => {
    var be, oe, ae;
    if (!a.length) return;
    l = (Z + a.length) % a.length;
    const re = a[l], X = re.vehicle, se = (oe = (be = re.gallery) == null ? void 0 : be[0]) == null ? void 0 : oe.url;
    f.textContent = X.make.toUpperCase(), m.textContent = xk(X), p.innerHTML = se ? `<img src="${k(se)}" alt="${k(X.year + " " + X.make + " " + X.model)}" fetchpriority="${l === 0 ? "high" : "auto"}" decoding="async" style="object-fit:contain;width:100%;height:100%;background:transparent;" />` : or(), p.classList.add("is-3d"), p.style.setProperty("--hero-rotate-y", "0deg"), p.style.setProperty("--hero-rotate-x", "0deg"), p.onpointermove = (I) => {
      if (I.pointerType === "touch") return;
      const B = p.getBoundingClientRect(), D = ((I.clientX - B.left) / B.width - 0.5) * 2, W = ((I.clientY - B.top) / B.height - 0.5) * 2;
      p.style.setProperty("--hero-rotate-y", `${D * 8}deg`), p.style.setProperty("--hero-rotate-x", `${W * -5}deg`);
    }, p.onpointerleave = () => {
      p.style.setProperty("--hero-rotate-y", "0deg"), p.style.setProperty("--hero-rotate-x", "0deg");
    }, p.ondblclick = () => {
      p.style.setProperty("--hero-rotate-y", "0deg"), p.style.setProperty("--hero-rotate-x", "0deg");
    };
    const te = () => {
      window.appNavigate && window.appNavigate(`/listings/${re.id}`);
    };
    p.onclick = te, p.setAttribute("role", "button"), p.setAttribute("tabindex", "0"), p.setAttribute("aria-label", `Inspect ${X.year} ${X.make} ${X.model}`), p.onkeydown = (I) => {
      (I.key === "Enter" || I.key === " ") && (I.preventDefault(), te());
    };
    const V = mn().includes(re.id), z = Ou().includes(re.id);
    v.innerHTML = `
      <h1 class="moto-hero-model-line">${k(`${X.make} ${X.model}`.toUpperCase())}</h1>
      <div class="moto-hero-sub-meta">
        <span class="moto-hero-price">${xe(re.asking_price)} · ${k(X.year)} · ${zt(X.odometer_km)}</span>
        ${re.approved_inspection ? nt(`PPI ${re.approved_inspection.recommendation}`, "success", "✓") : ""}
        <a href="/listings/${re.id}" data-link class="btn btn-primary btn-sm">Inspect Bike →</a>
        <button type="button" id="hero-inline-compare" class="btn btn-secondary btn-sm">${V ? "✓ In Comparison" : "+ Compare"}</button>
      </div>
    `, (ae = document.getElementById("hero-inline-compare")) == null || ae.addEventListener("click", () => {
      const I = Ko(re.id);
      if (I.limitHit) {
        ne(`Compare up to ${Xr} motorcycles at once.`, "error");
        return;
      }
      Yo(document), R(), document.getElementById("hero-inline-compare").textContent = I.selected ? "✓ In Comparison" : "+ Compare";
    }), g && g.setAttribute("href", `/listings/${re.id}`), y && (y.classList.toggle("active", V), y.setAttribute("aria-pressed", String(V)), y.textContent = V ? "✓" : "+"), C && (C.classList.toggle("active", z), C.setAttribute("aria-pressed", String(z))), b.querySelectorAll(".hero-step-num").forEach((I, B) => {
      const D = B === l;
      I.classList.toggle("active", D), I.setAttribute("aria-selected", String(D));
    });
  };
  y == null || y.addEventListener("click", () => {
    const Z = a[l];
    if (!Z) return;
    if (Ko(Z.id).limitHit) {
      ne(`Compare up to ${Xr} motorcycles at once.`, "error");
      return;
    }
    Yo(document), R();
  }), C == null || C.addEventListener("click", () => {
    const Z = a[l];
    if (!Z) return;
    const re = Av(Z.id);
    C.classList.toggle("active", re), C.setAttribute("aria-pressed", String(re)), ne(re ? "Saved motorcycle to favorites." : "Removed from favorites.", "info");
  }), (G = document.getElementById("hero-prev-btn")) == null || G.addEventListener("click", () => A(l - 1)), (de = document.getElementById("hero-next-btn")) == null || de.addEventListener("click", () => A(l + 1));
  const F = 4, j = () => {
    const Z = !!(d.trim() || o !== "all");
    S.hidden = !Z;
    const re = d.trim().toLowerCase(), X = r.filter((te) => {
      var z;
      const V = te.vehicle;
      return !(o === "ppi" && !te.approved_inspection || o === "under_250k" && Number(te.asking_price) > 25e4 || re && !`${V.year} ${V.make} ${V.model} ${V.variant || ""} ${V.city || ""} ${V.engine_spec || ""} ${((z = te.seller) == null ? void 0 : z.display_name) || ""}`.toLowerCase().includes(re));
    });
    let se;
    if (Z)
      se = X.slice(0, F);
    else {
      const te = Bv(X);
      if (te.length >= F)
        se = te.slice(0, F);
      else {
        const V = new Set(te.map((be) => be.id)), z = X.filter((be) => !V.has(be.id));
        se = [...te, ...z].slice(0, F);
      }
    }
    if (N && (N.textContent = X.length > F ? `Featured ${se.length} of ${X.length} motorcycles` : `${se.length} motorcycle${se.length === 1 ? "" : "s"}`), !se.length) {
      L.innerHTML = `<div style="grid-column:1/-1;">${sn(
        "No matching motorcycles",
        "Try resetting filters or evaluate an external motorcycle directly.",
        '<a href="/vehicle-want" data-link class="btn btn-primary btn-sm">Evaluate External Bike →</a>'
      )}</div>`, M && (M.hidden = !0);
      return;
    }
    if (L.innerHTML = se.map((te) => Vu(te, { highlightQuery: d.trim() })).join(""), Fu(L), Bu(L), M)
      if (X.length > F) {
        const te = d.trim() ? `/bikes?q=${encodeURIComponent(d.trim())}` : "/bikes";
        M.hidden = !1, M.innerHTML = `
          <span class="small-text muted">Showing the top ${se.length} flagship matches out of ${X.length} approved motorcycles.</span>
          <a href="${te}" data-link class="btn btn-secondary btn-sm">Explore All ${X.length} Motorcycles →</a>
        `;
      } else
        M.hidden = !0, M.innerHTML = "";
  };
  let U = null;
  x.addEventListener("input", (Z) => {
    d = Z.target.value, clearTimeout(U), U = setTimeout(j, 60);
  }), e.querySelectorAll("[data-chip]").forEach((Z) => {
    Z.addEventListener("click", () => {
      o = Z.dataset.chip, e.querySelectorAll("[data-chip]").forEach((re) => {
        re.setAttribute("aria-pressed", re.dataset.chip === o ? "true" : "false");
      }), j();
    });
  }), S.addEventListener("click", () => {
    d = "", o = "all", x.value = "", e.querySelectorAll("[data-chip]").forEach((Z) => {
      Z.setAttribute("aria-pressed", Z.dataset.chip === "all" ? "true" : "false");
    }), j();
  });
  const Q = () => {
    if (r.length < 2) {
      E.innerHTML = sn(
        "Need at least 2 motorcycles for comparison",
        "Seed demo listings or add a second motorcycle listing to compare specs side-by-side."
      );
      return;
    }
    let Z = r[0].id, re = r[1].id;
    const X = r.find((V) => String(V.vehicle.make).toLowerCase().includes("ktm")), se = r.find((V) => String(V.vehicle.make).toLowerCase().includes("triumph"));
    X && se && (Z = X.id, re = se.id);
    const te = () => {
      var B, D, W, le, ve, ie;
      const V = r.find((he) => he.id === Number(Z)) || r[0], z = r.find((he) => he.id === Number(re)) || r[1] || r[0], be = Math.min(Number(V.asking_price), Number(z.asking_price)), oe = Math.min(Number(V.vehicle.odometer_km), Number(z.vehicle.odometer_km)), ae = (/* @__PURE__ */ new Set([Number(V.asking_price), Number(z.asking_price)])).size > 1, I = (/* @__PURE__ */ new Set([Number(V.vehicle.odometer_km), Number(z.vehicle.odometer_km)])).size > 1;
      E.innerHTML = `
        <div class="grid grid-2" style="margin-bottom:18px;">
          <div class="field">
            <label for="qc-bike-a">Motorcycle A</label>
            <select id="qc-bike-a">
              ${r.map((he) => `<option value="${he.id}" ${he.id === V.id ? "selected" : ""}>${k(he.vehicle.year)} ${k(he.vehicle.make)} ${k(he.vehicle.model)} (${xe(he.asking_price)})</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="qc-bike-b">Motorcycle B</label>
            <select id="qc-bike-b">
              ${r.map((he) => `<option value="${he.id}" ${he.id === z.id ? "selected" : ""}>${k(he.vehicle.year)} ${k(he.vehicle.make)} ${k(he.vehicle.model)} (${xe(he.asking_price)})</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="compare-matrix-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Metric</th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(D = (B = V.gallery) == null ? void 0 : B[0]) != null && D.url ? `<img src="${k(V.gallery[0].url)}" alt="${k(V.vehicle.model)}" />` : or()}</div>
                  <strong>${k(V.vehicle.make)} ${k(V.vehicle.model)}</strong>
                </th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(le = (W = z.gallery) == null ? void 0 : W[0]) != null && le.url ? `<img src="${k(z.gallery[0].url)}" alt="${k(z.vehicle.model)}" />` : or()}</div>
                  <strong>${k(z.vehicle.make)} ${k(z.vehicle.model)}</strong>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Asking Price</td>
                <td class="tabular"><strong>${xe(V.asking_price)}</strong>${ae && Number(V.asking_price) === be ? '<span class="cmp-winner">Lower</span>' : ""}</td>
                <td class="tabular"><strong>${xe(z.asking_price)}</strong>${ae && Number(z.asking_price) === be ? '<span class="cmp-winner">Lower</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Year &amp; Odometer</td>
                <td class="tabular">${k(V.vehicle.year)} · ${zt(V.vehicle.odometer_km)}${I && Number(V.vehicle.odometer_km) === oe ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
                <td class="tabular">${k(z.vehicle.year)} · ${zt(z.vehicle.odometer_km)}${I && Number(z.vehicle.odometer_km) === oe ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Engine / Spec</td>
                <td>${k(V.vehicle.engine_spec || V.vehicle.fuel_type)}</td>
                <td>${k(z.vehicle.engine_spec || z.vehicle.fuel_type)}</td>
              </tr>
              <tr>
                <td class="cmp-metric-col">PPI Status</td>
                <td>${V.approved_inspection ? nt(`PPI ${V.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
                <td>${z.approved_inspection ? nt(`PPI ${z.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex-between" style="margin-top:16px;">
          <span class="small-text muted">Need 3 motorcycles, completeness scores, and difference highlighting?</span>
          <a href="/compare?ids=${V.id},${z.id}" data-link class="btn btn-primary btn-sm">Open Full Comparison Matrix →</a>
        </div>
      `, (ve = document.getElementById("qc-bike-a")) == null || ve.addEventListener("change", (he) => {
        Z = Number(he.target.value), te();
      }), (ie = document.getElementById("qc-bike-b")) == null || ie.addEventListener("change", (he) => {
        re = Number(he.target.value), te();
      });
    };
    te();
  }, P = document.getElementById("home-brand-loop-host");
  P && qu(P, Du.createElement(kk));
  try {
    if (r = (await ce("/api/listings?category=bike&page_size=50")).items || [], !r.length) {
      f.textContent = "AUTOSPHERE", m.textContent = "MOTO", p.innerHTML = or(), L.innerHTML = `<div style="grid-column:1/-1;">${sn(
        "No approved motorcycles yet",
        "Sign in as a seller or admin to publish verified motorcycle listings.",
        '<a href="/account" data-link class="btn btn-primary btn-sm">Account &amp; Sign In →</a>'
      )}</div>`, E.innerHTML = sn("No motorcycles loaded", "Add verified listings to compare motorcycles.");
      return;
    }
    a = _k(r), b.innerHTML = a.map(
      (re, X) => `
        <button
          type="button"
          class="hero-step-num${X === 0 ? " active" : ""}"
          data-hero-idx="${X}"
          role="tab"
          aria-selected="${X === 0 ? "true" : "false"}"
          title="${k(re.vehicle.make + " " + re.vehicle.model)}"
        >0${X + 1}</button>`
    ).join(""), b.querySelectorAll("[data-hero-idx]").forEach((re) => {
      re.addEventListener("click", () => A(Number(re.dataset.heroIdx)));
    }), A(0), j(), Q(), R();
  } catch (Z) {
    L.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${k(Z.message)}</div>`;
  }
}
const $k = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderHome: Sk
}, Symbol.toStringTag, { value: "Module" })), Ck = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none"
}, jt = ee.forwardRef(({ color: e = "currentColor", size: n = 24, strokeWidth: r, absoluteStrokeWidth: a = !1, className: l = "", altIcon: o, showAlt: d = !1, icon: f, primaryColor: m, secondaryColor: p, disableSecondaryOpacity: v = !1, ...b }, g) => {
  const y = r !== void 0 ? a ? Number(r) * 24 / Number(n) : r : void 0, C = y !== void 0 ? {
    strokeWidth: y,
    stroke: "currentColor"
  } : {}, L = {
    ref: g,
    ...Ck,
    width: n,
    height: n,
    color: m || e,
    className: l,
    ...C,
    ...b
  }, N = [...d && o ? o : f].sort(([, x], [, S]) => {
    const T = x.opacity !== void 0;
    return S.opacity !== void 0 ? 1 : T ? -1 : 0;
  }).map(([x, S]) => {
    const T = S.opacity !== void 0, E = T && !v ? S.opacity : void 0, R = p ? {
      ...S.stroke !== void 0 ? {
        stroke: T ? p : m || e
      } : {
        fill: T ? p : m || e
      }
    } : {};
    return ee.createElement(x, {
      ...S,
      ...C,
      ...R,
      opacity: E,
      key: S.key
    });
  });
  return ee.createElement("svg", L, N);
});
jt.displayName = "HugeiconsIcon";
const Ek = [
  ["path", { d: "M11 6H15.5C17.9853 6 20 8.01472 20 10.5C20 12.9853 17.9853 15 15.5 15H4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6.99998 12C6.99998 12 4.00001 14.2095 4 15C3.99999 15.7906 7 18 7 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Mk = [
  ["path", { d: "M9.5 8V14.5C9.5 15.8807 10.6193 17 12 17C13.3807 17 14.5 15.8807 14.5 14.5V6.5C14.5 4.01472 12.4853 2 10 2C7.51472 2 5.5 4.01472 5.5 6.5V15.5C5.5 19.0899 8.41015 22 12 22C15.5899 22 18.5 19.0899 18.5 15.5V6", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], bh = [
  ["path", { d: "M18.9991 19L5 5.00098", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19 5L5.00092 18.999", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Pk = [
  ["path", { d: "M18.9905 19H19M18.9905 19C18.3678 19.6175 17.2393 19.4637 16.4479 19.4637C15.4765 19.4637 15.0087 19.6537 14.3154 20.347C13.7251 20.9374 12.9337 22 12 22C11.0663 22 10.2749 20.9374 9.68457 20.347C8.99128 19.6537 8.52349 19.4637 7.55206 19.4637C6.76068 19.4637 5.63218 19.6175 5.00949 19C4.38181 18.3776 4.53628 17.2444 4.53628 16.4479C4.53628 15.4414 4.31616 14.9786 3.59938 14.2618C2.53314 13.1956 2.00002 12.6624 2 12C2.00001 11.3375 2.53312 10.8044 3.59935 9.73817C4.2392 9.09832 4.53628 8.46428 4.53628 7.55206C4.53628 6.76065 4.38249 5.63214 5 5.00944C5.62243 4.38178 6.7556 4.53626 7.55208 4.53626C8.46427 4.53626 9.09832 4.2392 9.73815 3.59937C10.8044 2.53312 11.3375 2 12 2C12.6625 2 13.1956 2.53312 14.2618 3.59937C14.9015 4.23907 15.5355 4.53626 16.4479 4.53626C17.2393 4.53626 18.3679 4.38247 18.9906 5C19.6182 5.62243 19.4637 6.75559 19.4637 7.55206C19.4637 8.55858 19.6839 9.02137 20.4006 9.73817C21.4669 10.8044 22 11.3375 22 12C22 12.6624 21.4669 13.1956 20.4006 14.2618C19.6838 14.9786 19.4637 15.4414 19.4637 16.4479C19.4637 17.2444 19.6182 18.3776 18.9905 19Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 12.8929C9 12.8929 10.2 13.5447 10.8 14.5C10.8 14.5 12.6 10.75 15 9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Lk = [
  ["path", { d: "M13.5 13L17 9M14 15C14 16.1046 13.1046 17 12 17C10.8954 17 10 16.1046 10 15C10 13.8954 10.8954 13 12 13C13.1046 13 14 13.8954 14 15Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6 12C6 8.68629 8.68629 6 12 6C13.0929 6 14.1175 6.29218 15 6.80269", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M2.50006 12.0001C2.50006 7.52172 2.50006 5.28255 3.8913 3.8913C5.28255 2.50006 7.52172 2.50006 12.0001 2.50006C16.4784 2.50006 18.7176 2.50006 20.1088 3.8913C21.5001 5.28255 21.5001 7.52172 21.5001 12.0001C21.5001 16.4784 21.5001 18.7176 20.1088 20.1088C18.7176 21.5001 16.4784 21.5001 12.0001 21.5001C7.52172 21.5001 5.28255 21.5001 3.8913 20.1088C2.50006 18.7176 2.50006 16.4784 2.50006 12.0001Z", stroke: "currentColor", strokeWidth: "1.5", key: "2" }]
], Tk = [
  ["circle", { cx: "15", cy: "12", r: "3", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 21C10.6569 21 12 19.6569 12 18V15H9C7.34315 15 6 16.3431 6 18C6 19.6569 7.34315 21 9 21Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 9V15H9C7.34315 15 6 13.6569 6 12C6 10.3431 7.34315 9 9 9H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12 3V9H9C7.34315 9 6 7.65685 6 6C6 4.34315 7.34315 3 9 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M12 3V9H15C16.6569 9 18 7.65685 18 6C18 4.34315 16.6569 3 15 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
], Ak = [
  ["path", { d: "M9.72727 2C6.46607 2 4.83546 2 3.70307 2.79784C3.37862 3.02643 3.09058 3.29752 2.8477 3.60289C2 4.66867 2 6.20336 2 9.27273V11.8182C2 14.7814 2 16.2629 2.46894 17.4462C3.22281 19.3486 4.81714 20.8491 6.83836 21.5586C8.09563 22 9.66981 22 12.8182 22C14.6173 22 15.5168 22 16.2352 21.7478C17.3902 21.3424 18.3012 20.4849 18.732 19.3979C19 18.7217 19 17.8751 19 16.1818V15.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15 7.5C15 7.5 15.5 7.5 16 8.5C16 8.5 17.5882 6 19 5.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M22 7C22 9.76142 19.7614 12 17 12C14.2386 12 12 9.76142 12 7C12 4.23858 14.2386 2 17 2C19.7614 2 22 4.23858 22 7Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M2 12C2 13.8409 3.49238 15.3333 5.33333 15.3333C5.99912 15.3333 6.78404 15.2167 7.43137 15.3901C8.00652 15.5442 8.45576 15.9935 8.60988 16.5686C8.78333 17.216 8.66667 18.0009 8.66667 18.6667C8.66667 20.5076 10.1591 22 12 22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], Rk = [
  ["path", { d: "M7.42857 3.36201C11.3996 0.664089 17.136 2.12432 19.2301 6.41803M10.8571 21.9236C15.5839 22.5822 20 18.8952 20 14.2103V10.3333M7.42857 20.6058C5.35602 19.1977 4 16.8583 4 14.2103V9.75757C4 8.57285 4.27144 7.44988 4.75704 6.44444", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 13.8C16 16.1196 14.2091 18 12 18C9.79086 18 8 16.1196 8 13.8V10.2C8 9.55584 8.13811 8.94555 8.38493 8.4M12 6C14.2091 6 16 7.8804 16 10.2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 10.5L12 13.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], jk = [
  ["path", { d: "M7 19H13C15.8284 19 17.2426 19 18.1213 18.1213C19 17.2426 19 15.8284 19 13V10M19 10C19.7002 10 21.0085 11.9943 21.5 12.5M19 10C18.2998 10 16.9915 11.9943 16.5 12.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M5 7L5 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["circle", { cx: "5", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["circle", { cx: "19", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "3" }],
  ["circle", { cx: "5", cy: "19", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "4" }]
], Nk = [
  ["path", { d: "M10 20.5675C6.57143 21.7248 3.71429 20.5675 2 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10 22V18.7579C10 18.1596 10.1839 17.6396 10.4804 17.1699C10.6838 16.8476 10.5445 16.3904 10.1771 16.2894C7.13394 15.4528 5 14.1077 5 9.64606C5 8.48611 5.38005 7.39556 6.04811 6.4464C6.21437 6.21018 6.29749 6.09208 6.31748 5.9851C6.33746 5.87813 6.30272 5.73852 6.23322 5.45932C5.95038 4.32292 5.96871 3.11619 6.39322 2.02823C6.39322 2.02823 7.27042 1.74242 9.26698 2.98969C9.72282 3.27447 9.95075 3.41686 10.1515 3.44871C10.3522 3.48056 10.6206 3.41384 11.1573 3.28041C11.8913 3.09795 12.6476 3 13.5 3C14.3524 3 15.1087 3.09795 15.8427 3.28041C16.3794 3.41384 16.6478 3.48056 16.8485 3.44871C17.0493 3.41686 17.2772 3.27447 17.733 2.98969C19.7296 1.74242 20.6068 2.02823 20.6068 2.02823C21.0313 3.11619 21.0496 4.32292 20.7668 5.45932C20.6973 5.73852 20.6625 5.87813 20.6825 5.9851C20.7025 6.09207 20.7856 6.21019 20.9519 6.4464C21.6199 7.39556 22 8.48611 22 9.64606C22 14.1077 19.8661 15.4528 16.8229 16.2894C16.4555 16.3904 16.3162 16.8476 16.5196 17.1699C16.8161 17.6396 17 18.1596 17 18.7579V22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Ik = [
  ["path", { d: "M15.5 14.5C18.8137 14.5 21.5 11.8137 21.5 8.5C21.5 5.18629 18.8137 2.5 15.5 2.5C12.1863 2.5 9.5 5.18629 9.5 8.5C9.5 9.38041 9.68962 10.2165 10.0303 10.9697L2.5 18.5V21.5H5.5V19.5H7.5V17.5H9.5L13.0303 13.9697C13.7835 14.3104 14.6196 14.5 15.5 14.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17.5 6.5L16.5 7.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Dk = [
  ["path", { d: "M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M8.42857 10L13.5196 16.3964C13.716 16.6432 13.9002 16.8767 14.2159 16.9639C14.3466 17 14.4882 17 14.7714 17C15.0515 17 15.1915 17 15.2984 16.9455C15.5894 16.7973 15.5714 16.4841 15.5714 16.2V13.4286M8.42857 10V7M8.42857 10V17M8.42857 7H9.53035C10.0067 7 10.2448 7 10.4514 7.10018C10.6581 7.20035 10.8056 7.38733 11.1006 7.76128L15.5714 13.4286M8.42857 7H7M8.42857 17H7M8.42857 17H10M15.5714 7V13.4286M15.5714 7H14M15.5714 7H17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Ok = [
  ["path", { d: "M21.0477 3.05293C18.8697 0.707363 2.48648 6.4532 2.50001 8.551C2.51535 10.9299 8.89809 11.6617 10.6672 12.1581C11.7311 12.4565 12.016 12.7625 12.2613 13.8781C13.3723 18.9305 13.9301 21.4435 15.2014 21.4996C17.2278 21.5892 23.1733 5.342 21.0477 3.05293Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M11.4999 12.5L14.9999 9", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Vk = [
  ["path", { d: "M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M21.011 14.0965C21.5329 13.9558 21.7939 13.8854 21.8969 13.7508C22 13.6163 22 13.3998 22 12.9669V11.0332C22 10.6003 22 10.3838 21.8969 10.2493C21.7938 10.1147 21.5329 10.0443 21.011 9.90358C19.0606 9.37759 17.8399 7.33851 18.3433 5.40087C18.4817 4.86799 18.5509 4.60156 18.4848 4.44529C18.4187 4.28902 18.2291 4.18134 17.8497 3.96596L16.125 2.98673C15.7528 2.77539 15.5667 2.66972 15.3997 2.69222C15.2326 2.71472 15.0442 2.90273 14.6672 3.27873C13.208 4.73448 10.7936 4.73442 9.33434 3.27864C8.95743 2.90263 8.76898 2.71463 8.60193 2.69212C8.43489 2.66962 8.24877 2.77529 7.87653 2.98663L6.15184 3.96587C5.77253 4.18123 5.58287 4.28891 5.51678 4.44515C5.45068 4.6014 5.51987 4.86787 5.65825 5.4008C6.16137 7.3385 4.93972 9.37763 2.98902 9.9036C2.46712 10.0443 2.20617 10.1147 2.10308 10.2492C2 10.3838 2 10.6003 2 11.0332V12.9669C2 13.3998 2 13.6163 2.10308 13.7508C2.20615 13.8854 2.46711 13.9558 2.98902 14.0965C4.9394 14.6225 6.16008 16.6616 5.65672 18.5992C5.51829 19.1321 5.44907 19.3985 5.51516 19.5548C5.58126 19.7111 5.77092 19.8188 6.15025 20.0341L7.87495 21.0134C8.24721 21.2247 8.43334 21.3304 8.6004 21.3079C8.76746 21.2854 8.95588 21.0973 9.33271 20.7213C10.7927 19.2644 13.2088 19.2643 14.6689 20.7212C15.0457 21.0973 15.2341 21.2853 15.4012 21.3078C15.5682 21.3303 15.7544 21.2246 16.1266 21.0133L17.8513 20.034C18.2307 19.8187 18.4204 19.711 18.4864 19.5547C18.5525 19.3984 18.4833 19.132 18.3448 18.5991C17.8412 16.6616 19.0609 14.6226 21.011 14.0965Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], Bk = [
  ["path", { d: "M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Fk = [
  ["path", { d: "M13 9.25V3.75C13 2.7835 13.7835 2 14.75 2C15.7165 2 16.5 2.7835 16.5 3.75V9.25C16.5 10.2165 15.7165 11 14.75 11C13.7835 11 13 10.2165 13 9.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7.5 20.25V14.75C7.5 13.7835 8.2835 13 9.25 13C10.2165 13 11 13.7835 11 14.75V20.25C11 21.2165 10.2165 22 9.25 22C8.2835 22 7.5 21.2165 7.5 20.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M14.75 13L20.25 13C21.2165 13 22 13.7835 22 14.75C22 15.7165 21.2165 16.5 20.25 16.5L14.75 16.5C13.7835 16.5 13 15.7165 13 14.75C13 13.7835 13.7835 13 14.75 13Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.75 7.5L9.25 7.5C10.2165 7.5 11 8.2835 11 9.25C11 10.2165 10.2165 11 9.25 11L3.75 11C2.7835 11 2 10.2165 2 9.25C2 8.2835 2.7835 7.5 3.75 7.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M7 3.75C7 4.7165 7.7835 5.5 8.75 5.5H10.5V3.75C10.5 2.7835 9.7165 2 8.75 2C7.7835 2 7 2.7835 7 3.75Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M17 20.25C17 19.2835 16.2165 18.5 15.25 18.5H13.5V20.25C13.5 21.2165 14.2835 22 15.25 22C16.2165 22 17 21.2165 17 20.25Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }],
  ["path", { d: "M20.25 7C19.2835 7 18.5 7.7835 18.5 8.75L18.5 10.5H20.25C21.2165 10.5 22 9.7165 22 8.75C22 7.7835 21.2165 7 20.25 7Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "6" }],
  ["path", { d: "M3.75 17C4.7165 17 5.5 16.2165 5.5 15.25V13.5L3.75 13.5C2.7835 13.5 2 14.2835 2 15.25C2 16.2165 2.7835 17 3.75 17Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "7" }]
], Fv = [
  ["path", { d: "M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], qv = [
  ["path", { d: "M5 14L8.5 17.5L19 6.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], qk = [
  ["path", { d: "M3.74416 16.1113L8.66248 12.5982C9.18807 12.2228 9.5 11.6167 9.5 10.9708V7.5C9.5 4.73858 11.7386 2.5 14.5 2.5H18L14.9811 6.81268C14.7029 7.2102 14.7501 7.75013 15.0932 8.09325L15.9068 8.90675C16.2499 9.24987 16.7898 9.29714 17.1873 9.01888L21.5 6V9.5C21.5 12.2614 19.2614 14.5 16.5 14.5H13.0292C12.3833 14.5 11.7772 14.8119 11.4018 15.3375L7.88869 20.2558C7.33099 21.0366 6.43055 21.5 5.47105 21.5C3.83018 21.5 2.5 20.1698 2.5 18.529C2.5 17.5695 2.96338 16.669 3.74416 16.1113Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Xd = typeof window > "u" ? ee.useEffect : ee.useLayoutEffect, zk = {
  dark: {
    "--mb-surface": "linear-gradient(180deg, #1f2228 0%, #15171c 100%)",
    "--mb-edge": "rgba(255, 255, 255, 0.09)",
    "--mb-highlight": "rgba(255, 255, 255, 0.06)",
    "--mb-shadow": "0 24px 48px -28px rgba(0, 0, 0, 0.85), 0 8px 18px -12px rgba(0, 0, 0, 0.6)",
    "--mb-tile": "linear-gradient(180deg, #323640 0%, #242730 100%)",
    "--mb-tile-edge": "rgba(255, 255, 255, 0.08)",
    "--mb-tile-highlight": "rgba(255, 255, 255, 0.12)",
    "--mb-tile-shadow": "0 4px 10px -4px rgba(0, 0, 0, 0.7)",
    "--mb-well": "rgba(255, 255, 255, 0.03)",
    "--mb-well-edge": "rgba(255, 255, 255, 0.07)",
    "--mb-ink": "#f4f4f5",
    "--mb-muted": "rgba(235, 237, 242, 0.66)",
    "--mb-faint": "rgba(235, 237, 242, 0.34)",
    "--mb-line": "rgba(235, 237, 242, 0.1)",
    "--mb-secondary": "#a1a1aa",
    "--mb-secondary-ink": "#121016",
    "--mb-cursor-stroke": "rgba(18, 16, 22, 0.9)",
    "--mb-ring": "rgba(18, 16, 22, 0.85)",
    "--mb-focus": "rgba(255, 90, 0, 0.6)",
    "--mb-glow-alpha": 0.85,
    "--mb-spot-alpha": 0.09
  },
  light: {
    "--mb-surface": "linear-gradient(180deg, #ffffff 0%, #f7f7f9 100%)",
    "--mb-edge": "rgba(24, 24, 27, 0.08)",
    "--mb-highlight": "rgba(255, 255, 255, 1)",
    "--mb-shadow": "0 24px 48px -30px rgba(24, 24, 27, 0.28), 0 8px 18px -14px rgba(24, 24, 27, 0.16)",
    "--mb-tile": "linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)",
    "--mb-tile-edge": "rgba(24, 24, 27, 0.08)",
    "--mb-tile-highlight": "rgba(255, 255, 255, 1)",
    "--mb-tile-shadow": "0 4px 10px -5px rgba(24, 24, 27, 0.22)",
    "--mb-well": "rgba(24, 24, 27, 0.025)",
    "--mb-well-edge": "rgba(24, 24, 27, 0.06)",
    "--mb-ink": "#18181b",
    "--mb-muted": "rgba(24, 24, 27, 0.6)",
    "--mb-faint": "rgba(24, 24, 27, 0.3)",
    "--mb-line": "rgba(24, 24, 27, 0.08)",
    "--mb-secondary": "#71717a",
    "--mb-secondary-ink": "#ffffff",
    "--mb-cursor-stroke": "#ffffff",
    "--mb-ring": "#ffffff",
    "--mb-focus": "rgba(24, 24, 27, 0.4)",
    "--mb-glow-alpha": 0.5,
    "--mb-spot-alpha": 0.035
  }
}, kh = { dark: [255, 90, 0], light: [24, 24, 27] }, Hk = 150, Uk = 200, xh = 80, wh = 5, _h = 5, Wk = [
  { title: "Analytics", description: "Track user behavior", visual: "analytics" },
  { title: "Dashboard", description: "Centralized data view", visual: "dashboard" },
  {
    title: "Collaboration",
    description: "Work together seamlessly",
    visual: "collaboration",
    colSpan: 2,
    rowSpan: 2
  },
  { title: "Automation", description: "Streamline workflows", visual: "automation", colSpan: 2, rowSpan: 2 },
  { title: "Integration", description: "Connect favorite tools", visual: "integration" },
  { title: "Security", description: "Enterprise-grade protection", visual: "security" }
], Hs = (e, n, r) => Math.min(r, Math.max(n, e)), Vt = (e) => e, Sh = (e) => {
  if (!e) return null;
  const n = String(e).trim(), r = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(n);
  if (r) {
    const l = r[1].length === 3 ? r[1].replace(/./g, (o) => o + o) : r[1];
    return [0, 2, 4].map((o) => parseInt(l.slice(o, o + 2), 16));
  }
  const a = n.match(/[\d.]+/g);
  return a && a.length >= 3 && /^(rgba?\(|[\d.\s,]+$)/i.test(n) ? a.slice(0, 3).map((l) => Hs(Math.round(parseFloat(l)), 0, 255)) : null;
}, Gk = (e) => {
  const [n, r, a] = e.map((l) => l / 255);
  return 0.2126 * n + 0.7152 * r + 0.0722 * a > 0.55 ? "#121016" : "#ffffff";
}, ts = [3.1, 3.8, 3.5, 4.9, 4.4, 5.8, 5.3, 6.9, 6.5, 8.2, 9.4, 12.4], Kk = (e, n, r) => {
  const o = Math.min(...e) * 0.7, d = Math.max(...e), f = e.map((C, L) => [
    L / (e.length - 1) * n,
    6 + (1 - (C - o) / (d - o)) * (r - 6 - 2)
  ]), m = f.length, p = [];
  for (let C = 0; C < m - 1; C++)
    p.push((f[C + 1][1] - f[C][1]) / (f[C + 1][0] - f[C][0]));
  const v = f.map((C, L) => L === 0 ? p[0] : L === m - 1 ? p[m - 2] : p[L - 1] * p[L] > 0 ? (p[L - 1] + p[L]) / 2 : 0);
  for (let C = 0; C < m - 1; C++) {
    if (p[C] === 0) {
      v[C] = 0, v[C + 1] = 0;
      continue;
    }
    const L = v[C] / p[C], M = v[C + 1] / p[C], N = L * L + M * M;
    if (N > 9) {
      const x = 3 / Math.sqrt(N);
      v[C] = x * L * p[C], v[C + 1] = x * M * p[C];
    }
  }
  let b = `M${f[0][0].toFixed(2)},${f[0][1].toFixed(2)}`;
  const g = [];
  for (let C = 0; C < m - 1; C++) {
    const [L, M] = f[C], [N, x] = f[C + 1], S = (N - L) / 3, T = [L + S, M + v[C] * S], E = [N - S, x - v[C + 1] * S];
    b += ` C${T[0].toFixed(2)},${T[1].toFixed(2)} ${E[0].toFixed(2)},${E[1].toFixed(2)} ${N.toFixed(2)},${x.toFixed(2)}`;
    for (let R = 0; R < 12; R++) {
      const $ = R / 12, A = 1 - $;
      g.push([
        A * A * A * L + 3 * A * A * $ * T[0] + 3 * A * $ * $ * E[0] + $ * $ * $ * N,
        A * A * A * M + 3 * A * A * $ * T[1] + 3 * A * $ * $ * E[1] + $ * $ * $ * x
      ]);
    }
  }
  g.push(f[m - 1]);
  const y = `${b} L${n.toFixed(2)},${r.toFixed(2)} L0,${r.toFixed(2)} Z`;
  return { line: b, area: y, samples: g };
}, Yk = (e, n) => {
  let r = 1;
  for (; r < e.length - 1 && e[r][0] < n; ) r++;
  const [a, l] = e[r - 1], [o, d] = e[r], f = o === a ? 0 : Hs((n - a) / (o - a), 0, 1);
  return l + (d - l) * f;
}, Qk = () => {
  const e = ee.useRef(null), n = ee.useRef(null), r = ee.useRef(null), a = ee.useRef(null), l = ee.useRef(null), o = ee.useRef(null), [d, f] = ee.useState(null);
  Xd(() => {
    const b = n.current;
    if (!b) return;
    const g = () => {
      const C = { width: b.clientWidth, height: b.clientHeight };
      f(
        (L) => L && L.width === C.width && L.height === C.height ? L : C
      );
    };
    g();
    const y = new ResizeObserver(g);
    return y.observe(b), () => y.disconnect();
  }, []);
  const m = ee.useMemo(
    () => d && d.width > 4 && d.height > 4 ? Kk(ts, d.width, d.height) : null,
    [d]
  ), p = (b) => {
    const g = n.current, y = e.current, C = r.current, L = a.current, M = l.current, N = o.current;
    if (!m || !g || !y || !C || !L || !M || !N) return;
    const x = g.getBoundingClientRect(), S = Hs(b.clientX - x.left, 0, x.width), T = Yk(m.samples, S), E = S / Math.max(1, x.width) * (ts.length - 1), R = Math.floor(E), $ = Math.min(ts.length - 1, R + 1), A = ts[R] + (ts[$] - ts[R]) * (E - R);
    y.dataset.scrub = "", C.style.transform = `translateX(${S.toFixed(1)}px)`, L.style.transform = `translateY(${T.toFixed(1)}px)`, M.textContent = `${A.toFixed(1)}k`, N.textContent = `Mo ${Math.round(E) + 1}`;
  }, v = () => {
    e.current && delete e.current.dataset.scrub, l.current && (l.current.textContent = `${ts[ts.length - 1].toFixed(1)}k`), o.current && (o.current.textContent = "Verified");
  };
  return /* @__PURE__ */ w.jsxs(
    "div",
    {
      ref: e,
      className: "magic-bento__chart",
      onPointerMove: p,
      onPointerDown: p,
      onPointerLeave: v,
      children: [
        /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__figure", children: [
          /* @__PURE__ */ w.jsxs("span", { ref: l, className: "magic-bento__figure-value", children: [
            ts[ts.length - 1].toFixed(1),
            "k"
          ] }),
          /* @__PURE__ */ w.jsx("span", { ref: o, className: "magic-bento__figure-note", children: "Verified" })
        ] }),
        /* @__PURE__ */ w.jsxs("div", { ref: n, className: "magic-bento__plot", children: [
          m && d && /* @__PURE__ */ w.jsxs("svg", { viewBox: `0 0 ${d.width} ${d.height}`, "aria-hidden": "true", children: [
            /* @__PURE__ */ w.jsx("path", { className: "magic-bento__chart-area", d: m.area }),
            /* @__PURE__ */ w.jsx("path", { className: "magic-bento__chart-line", d: m.line, pathLength: "1" })
          ] }),
          /* @__PURE__ */ w.jsx("span", { ref: r, className: "magic-bento__scrub", children: /* @__PURE__ */ w.jsx("span", { ref: a, className: "magic-bento__scrub-dot" }) })
        ] })
      ]
    }
  );
}, $h = [42, 58, 49, 71, 63, 88, 76], Xk = () => /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__bars", children: [
  /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__figure", children: [
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__figure-value", children: "12-Point" }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__figure-note", children: "PPI Matrix" })
  ] }),
  /* @__PURE__ */ w.jsx("div", { className: "magic-bento__bars-plot", children: $h.map((e, n) => /* @__PURE__ */ w.jsx(
    "span",
    {
      className: "magic-bento__bar",
      "data-peak": e === Math.max(...$h) ? "" : void 0,
      style: Vt({ "--h": e / 100, "--i": n })
    },
    n
  )) })
] }), Ch = /* @__PURE__ */ w.jsx("svg", { width: "16", height: "18", viewBox: "0 0 16 18", "aria-hidden": "true", children: /* @__PURE__ */ w.jsx(
  "path",
  {
    d: "M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z",
    strokeWidth: "1.2",
    strokeLinejoin: "round"
  }
) }), Zk = () => /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__collab magic-bento__well", children: [
  /* @__PURE__ */ w.jsx("span", { className: "magic-bento__doc-title", children: "Inspection Dossier" }),
  /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__lines", children: [
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "92%" }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "78%" }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "86%" }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "44%" }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line magic-bento__line--gap", style: Vt({ "--w": "88%" }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "70%" }), children: /* @__PURE__ */ w.jsx("span", { className: "magic-bento__selection", style: Vt({ "--from": "18%", "--span": "58%" }), children: /* @__PURE__ */ w.jsx("span", { className: "magic-bento__caret" }) }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "82%" }) })
  ] }),
  /* @__PURE__ */ w.jsxs(
    "span",
    {
      className: "magic-bento__cursor magic-bento__cursor--primary",
      style: Vt({ "--x": "58%", "--y": "52%", "--i": 0, "--path": "magic-bento-path-a" }),
      children: [
        Ch,
        /* @__PURE__ */ w.jsx("span", { className: "magic-bento__cursor-name", children: "Inspector" })
      ]
    }
  ),
  /* @__PURE__ */ w.jsxs(
    "span",
    {
      className: "magic-bento__cursor magic-bento__cursor--secondary",
      style: Vt({ "--x": "30%", "--y": "24%", "--i": 1, "--path": "magic-bento-path-b" }),
      children: [
        Ch,
        /* @__PURE__ */ w.jsx("span", { className: "magic-bento__cursor-name", children: "Admin" })
      ]
    }
  )
] }), Eh = [
  { label: "Engine & Idle", time: "OK" },
  { label: "Brakes & Forks", time: "OK" },
  { label: "Docs & Chassis", time: "OK" },
  { label: "Report Signoff", time: "LIVE" }
], Jk = () => /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__flow", style: Vt({ "--n": Eh.length }), children: [
  /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__flow-trigger magic-bento__tile", children: [
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__flow-glyph", children: /* @__PURE__ */ w.jsx(jt, { icon: jk, size: 15, strokeWidth: 1.8 }) }),
    /* @__PURE__ */ w.jsxs("span", { className: "magic-bento__flow-copy", children: [
      /* @__PURE__ */ w.jsx("span", { className: "magic-bento__flow-name", children: "PPI Verification Pipeline" }),
      /* @__PURE__ */ w.jsx("span", { className: "magic-bento__flow-meta magic-bento__flow-hash", children: "12-section audit" })
    ] })
  ] }),
  /* @__PURE__ */ w.jsxs("ol", { className: "magic-bento__steps magic-bento__well", children: [
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__rail", "aria-hidden": "true", children: /* @__PURE__ */ w.jsx("span", { className: "magic-bento__rail-fill" }) }),
    Eh.map((e, n) => /* @__PURE__ */ w.jsxs("li", { className: "magic-bento__step", style: Vt({ "--i": n }), children: [
      /* @__PURE__ */ w.jsxs("span", { className: "magic-bento__status", children: [
        /* @__PURE__ */ w.jsx("span", { className: "magic-bento__pending" }),
        /* @__PURE__ */ w.jsx("span", { className: "magic-bento__spinner" }),
        /* @__PURE__ */ w.jsx("span", { className: "magic-bento__done", children: /* @__PURE__ */ w.jsx(jt, { icon: qv, size: 11, strokeWidth: 2.6 }) })
      ] }),
      e.label,
      /* @__PURE__ */ w.jsx("span", { className: "magic-bento__step-time", children: e.time })
    ] }, e.label))
  ] })
] }), _d = [
  { icon: Fk, x: "17%", y: "24%" },
  { icon: Nk, x: "83%", y: "24%" },
  { icon: Tk, x: "17%", y: "78%" },
  { icon: Dk, x: "83%", y: "78%" }
], ex = () => /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__hub", children: [
  /* @__PURE__ */ w.jsx("svg", { className: "magic-bento__hub-links", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: _d.map((e) => /* @__PURE__ */ w.jsx("line", { x1: parseFloat(e.x), y1: parseFloat(e.y), x2: "50", y2: "51", pathLength: "1" }, e.x + e.y)) }),
  _d.map((e, n) => /* @__PURE__ */ w.jsx(
    "span",
    {
      className: "magic-bento__packet",
      style: Vt({ "--x": e.x, "--y": e.y, "--i": n })
    },
    `packet-${n}`
  )),
  _d.map((e, n) => /* @__PURE__ */ w.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: Vt({ "--x": e.x, "--y": e.y, "--s": "26px", "--i": n + 1 }),
      children: /* @__PURE__ */ w.jsx(jt, { icon: e.icon, size: 14, strokeWidth: 1.8 })
    },
    e.x + e.y
  )),
  /* @__PURE__ */ w.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: Vt({ "--x": "50%", "--y": "51%", "--s": "34px", "--i": 0 }),
      children: /* @__PURE__ */ w.jsx(jt, { icon: Fv, size: 17, strokeWidth: 1.8 })
    }
  )
] }), tx = [
  { icon: Ik, label: "ID Check" },
  { icon: Rk, label: "RC Docs" }
], nx = () => /* @__PURE__ */ w.jsx("div", { className: "magic-bento__shield", children: tx.map((e, n) => /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__setting magic-bento__tile", children: [
  /* @__PURE__ */ w.jsx(jt, { icon: e.icon, size: 14, strokeWidth: 1.8 }),
  /* @__PURE__ */ w.jsx("span", { className: "magic-bento__setting-label", children: e.label }),
  /* @__PURE__ */ w.jsx("span", { className: "magic-bento__switch", style: Vt({ "--i": n }) })
] }, e.label)) }), sx = {
  analytics: Qk,
  dashboard: Xk,
  collaboration: Zk,
  automation: Jk,
  integration: ex,
  security: nx
}, Mh = /* @__PURE__ */ new Set([
  "magic-bento-draw",
  "magic-bento-fade",
  "magic-bento-grow",
  "magic-bento-pop",
  "magic-bento-select",
  "magic-bento-wait",
  "magic-bento-run",
  "magic-bento-check",
  "magic-bento-rail",
  "magic-bento-switch-track",
  "magic-bento-switch-knob"
]), rx = /* @__PURE__ */ new Set([
  "magic-bento-wait",
  "magic-bento-run",
  "magic-bento-check",
  "magic-bento-rail",
  "magic-bento-fade"
]), Ph = (e) => {
  var r, a;
  const n = (a = (r = e.effect) == null ? void 0 : r.getTiming) == null ? void 0 : a.call(r);
  return n ? n.iterations !== 1 / 0 : !1;
}, Lh = (e) => e.animationName || "", ix = ({
  items: e = Wk,
  columns: n = 4,
  rowHeight: r = 200,
  gap: a = 12,
  radius: l = 20,
  theme: o = "dark",
  glowColor: d = "255, 90, 0",
  textAutoHide: f = !0,
  enableBorderGlow: m = !0,
  enableSpotlight: p = !0,
  spotlightRadius: v = 300,
  enableStars: b = !1,
  particleCount: g = 24,
  enableTilt: y = !1,
  enableMagnetism: C = !1,
  clickEffect: L = !0,
  intro: M = !0,
  disableAnimations: N = !1,
  onItemClick: x,
  className: S = "",
  style: T
}) => {
  const E = ee.useRef(null), R = ee.useRef([]), $ = ee.useRef([]), A = ee.useRef([]), F = ee.useRef(null), [j, U] = ee.useState(Math.max(1, Math.round(n))), Q = o === "light" ? "light" : "dark", P = Sh(d) ?? kh[Q], G = {
    items: e,
    columns: Math.max(1, Math.round(n)),
    gap: Math.max(0, a),
    enableBorderGlow: m,
    enableSpotlight: p,
    spotlightRadius: Math.max(40, v),
    enableStars: b,
    particleCount: Hs(Math.round(g), 0, 120),
    enableTilt: y,
    enableMagnetism: C,
    clickEffect: L,
    intro: M,
    disableAnimations: N,
    onItemClick: x,
    glow: P
  }, de = ee.useRef(G);
  de.current = G, Xd(() => {
    const te = E.current;
    if (!te) return;
    const V = window.matchMedia("(prefers-reduced-motion: reduce)").matches, z = !de.current.disableAnimations && !V, be = z && de.current.intro;
    z ? te.dataset.motion = "" : delete te.dataset.motion, be ? te.dataset.intro = "" : delete te.dataset.intro;
    const oe = { x: -1e5, y: -1e5, inside: !1, down: -1 }, ae = { x: -1e5, y: -1e5, near: 0, ready: !1 }, I = [], B = { x: 0, y: 0, t: -1, duration: 1.1, reach: 800 };
    let D = [], W = null, le = !0, ve = 0, ie = 0, he = !0, Se = !be, je = 0, we = 0;
    const Ze = [], Fe = (fe) => (I[fe] || (I[fe] = {
      hot: 0,
      rx: 0,
      ry: 0,
      tx: 0,
      ty: 0,
      vrx: 0,
      vry: 0,
      vtx: 0,
      vty: 0,
      press: 1,
      vpress: 0,
      stars: 0,
      particles: null,
      active: !1,
      written: {}
    }), I[fe]), De = (fe, ye, Ie, Ye) => {
      ye.written[Ie] !== Ye && (ye.written[Ie] = Ye, fe.style.setProperty(Ie, Ye));
    }, Ae = () => {
      le = !1, W = te.getBoundingClientRect(), D = R.current.map((ye) => ye ? ye.getBoundingClientRect() : null);
      const fe = Math.min(window.devicePixelRatio || 1, 2);
      A.current.forEach((ye, Ie) => {
        const Ye = D[Ie];
        if (!ye || !Ye) return;
        const St = Math.max(1, Math.round(Ye.width * fe)), gn = Math.max(1, Math.round(Ye.height * fe));
        (ye.width !== St || ye.height !== gn) && (ye.width = St, ye.height = gn);
      });
    }, qe = (fe, ye) => {
      const Ie = de.current.particleCount, Ye = Fe(fe);
      return Ye.particles && Ye.particles.length === Ie || (Ye.particles = Array.from({ length: Ie }, () => ({
        x: Math.random() * ye.width,
        y: Math.random() * ye.height,
        vx: (Math.random() - 0.5) * 6,
        vy: -4 - Math.random() * 10,
        size: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        rate: 1.2 + Math.random() * 2.4
      }))), Ye.particles;
    }, We = (fe, ye, Ie, Ye, St, gn, Gn) => {
      const Rn = A.current[fe];
      if (!Rn) return;
      const an = Rn.getContext("2d");
      if (!an) return;
      const xs = Rn.width / Math.max(1, ye.width);
      if (an.setTransform(1, 0, 0, 1, 0, 0), an.clearRect(0, 0, Rn.width, Rn.height), Ie.stars < 4e-3) return;
      const _n = de.current, at = qe(fe, ye), Wt = _n.spotlightRadius * 0.75, [Bt, Pe, Kn] = _n.glow;
      an.setTransform(xs, 0, 0, xs, 0, 0);
      for (const ct of at) {
        ct.x += ct.vx * gn, ct.y += ct.vy * gn, ct.y < -4 && (ct.y = ye.height + 4, ct.x = Math.random() * ye.width), ct.x < -4 && (ct.x = ye.width + 4), ct.x > ye.width + 4 && (ct.x = -4);
        const Sn = Math.hypot(ct.x - Ye, ct.y - St) / Wt;
        if (Sn >= 1) continue;
        const Ws = 1 - Sn * Sn * (3 - 2 * Sn), jn = 0.55 + 0.45 * Math.sin(Gn * 1e-3 * ct.rate + ct.phase), is = Ie.stars * Ws * jn;
        is < 0.01 || (an.fillStyle = `rgba(${Bt}, ${Pe}, ${Kn}, ${is.toFixed(3)})`, an.beginPath(), an.arc(ct.x, ct.y, ct.size, 0, Math.PI * 2), an.fill());
      }
    }, Ge = (fe, ye) => {
      if (!(!z || !fe.getAnimations))
        for (const Ie of fe.getAnimations({ subtree: !0 })) {
          if (!ye.has(Lh(Ie)) || !Ph(Ie)) continue;
          const Ye = Ie.effect instanceof KeyframeEffect ? Ie.effect.target : null;
          Ye instanceof Element && Ye.classList.contains("magic-bento__cursor") || (Ie.currentTime = 0, Ie.play());
        }
    }, Be = (fe, ye, Ie) => {
      !z || !W || (B.x = fe, B.y = ye, B.t = 0, B.duration = Ie, B.reach = Math.max(
        Math.hypot(fe - W.left, ye - W.top),
        Math.hypot(fe - W.right, ye - W.top),
        Math.hypot(fe - W.left, ye - W.bottom),
        Math.hypot(fe - W.right, ye - W.bottom)
      ) + 140);
    }, Xe = (fe) => {
      ve = 0;
      const ye = Math.min(0.05, (fe - ie) / 1e3 || 0);
      ie = fe, le && Ae();
      const Ie = de.current, Ye = $.current;
      let St = !1;
      const gn = Ie.spotlightRadius * 0.5, Gn = oe.inside && W && oe.x > W.left - gn && oe.x < W.right + gn && oe.y > W.top - gn && oe.y < W.bottom + gn ? 1 : 0;
      !ae.ready && Gn && (ae.x = oe.x, ae.y = oe.y, ae.ready = !0);
      const Rn = 1 - Math.exp(-ye / 0.05);
      ae.x += (oe.x - ae.x) * Rn, ae.y += (oe.y - ae.y) * Rn;
      const an = 1 - Math.exp(-ye / (Gn > ae.near ? 0.12 : 0.4));
      ae.near += (Gn - ae.near) * an, Math.abs(Gn - ae.near) < 2e-3 ? ae.near = Gn : St = !0, Math.abs(oe.x - ae.x) + Math.abs(oe.y - ae.y) > 0.3 && (St = !0);
      let xs = 0, _n = 0;
      if (B.t >= 0) {
        B.t += ye;
        const at = Math.min(1, B.t / B.duration);
        xs = B.reach * (1 - Math.pow(1 - at, 2.2)), _n = Math.pow(1 - at, 1.3), at >= 1 ? (B.t = -1, _n = 0) : St = !0;
      }
      Ye.forEach((at, Wt) => {
        const Bt = D[Wt];
        if (!at || !Bt) return;
        const Pe = Fe(Wt), Kn = ae.x - Bt.left, ct = ae.y - Bt.top, Sn = oe.x - Bt.left, Ws = oe.y - Bt.top, jn = oe.inside && Se && Sn >= 0 && Ws >= 0 && Sn <= Bt.width && Ws <= Bt.height;
        jn !== Pe.active && (Pe.active = jn, jn ? (at.dataset.active = "", fe - (Ze[Wt] || -1e9) > 3200 && at.querySelector(".magic-bento__steps") && (Ze[Wt] = fe, Ge(at, rx))) : delete at.dataset.active);
        const is = jn && Ie.enableSpotlight ? 1 : 0;
        Pe.hot += (is - Pe.hot) * (1 - Math.exp(-ye / (is > Pe.hot ? 0.14 : 0.32))), Math.abs(is - Pe.hot) < 2e-3 ? Pe.hot = is : St = !0;
        const Yn = Hs(Sn / Math.max(1, Bt.width), 0, 1) - 0.5, ii = Hs(Ws / Math.max(1, Bt.height), 0, 1) - 0.5, ai = jn && Ie.enableTilt && z, va = jn && Ie.enableMagnetism && z, gr = [
          ai ? -ii * 2 * wh : 0,
          ai ? Yn * 2 * wh : 0,
          va ? Yn * 2 * _h : 0,
          va ? ii * 2 * _h : 0
        ], ya = [
          ["rx", "vrx"],
          ["ry", "vry"],
          ["tx", "vtx"],
          ["ty", "vty"]
        ], vr = Math.max(1, Math.ceil(ye / (1 / 240))), Gs = ye / vr;
        ya.forEach(([on, dt], li) => {
          for (let yr = 0; yr < vr; yr++)
            Pe[dt] += (170 * (gr[li] - Pe[on]) - 20 * Pe[dt]) * Gs, Pe[on] += Pe[dt] * Gs;
          Math.abs(gr[li] - Pe[on]) < 2e-3 && Math.abs(Pe[dt]) < 0.01 ? (Pe[on] = gr[li], Pe[dt] = 0) : St = !0;
        });
        const oi = oe.down === Wt && Ie.clickEffect && z ? 0.985 : 1;
        for (let on = 0; on < vr; on++)
          Pe.vpress += (420 * (oi - Pe.press) - 28 * Pe.vpress) * Gs, Pe.press += Pe.vpress * Gs;
        if (Math.abs(oi - Pe.press) < 2e-4 && Math.abs(Pe.vpress) < 1e-3 ? (Pe.press = oi, Pe.vpress = 0) : St = !0, De(at, Pe, "--mb-x", `${Kn.toFixed(1)}px`), De(at, Pe, "--mb-y", `${ct.toFixed(1)}px`), De(at, Pe, "--mb-near", (Ie.enableBorderGlow ? ae.near : 0).toFixed(3)), De(at, Pe, "--mb-hot", Pe.hot.toFixed(3)), De(at, Pe, "--mb-rx", `${Pe.rx.toFixed(3)}deg`), De(at, Pe, "--mb-ry", `${Pe.ry.toFixed(3)}deg`), De(at, Pe, "--mb-tx", `${Pe.tx.toFixed(2)}px`), De(at, Pe, "--mb-ty", `${Pe.ty.toFixed(2)}px`), De(at, Pe, "--mb-press", Pe.press.toFixed(4)), De(at, Pe, "--mb-wx", `${(B.x - Bt.left).toFixed(1)}px`), De(at, Pe, "--mb-wy", `${(B.y - Bt.top).toFixed(1)}px`), De(at, Pe, "--mb-wr", `${xs.toFixed(1)}px`), De(at, Pe, "--mb-wa", _n.toFixed(3)), Ie.enableStars && A.current[Wt]) {
          const on = jn && z ? 1 : 0;
          Pe.stars += (on - Pe.stars) * (1 - Math.exp(-ye / (on ? 0.3 : 0.5))), Pe.stars < 4e-3 && !on && (Pe.stars = 0), Pe.stars > 0 || on ? (We(Wt, Bt, Pe, Kn, ct, ye, fe), Pe.drawn = !0, St = !0) : Pe.drawn && (We(Wt, Bt, Pe, Kn, ct, ye, fe), Pe.drawn = !1);
        }
      }), St && he && (ve = requestAnimationFrame(Xe));
    }, He = () => {
      ve || !he || (ie = performance.now(), ve = requestAnimationFrame(Xe));
    }, st = (fe) => {
      if (!(fe instanceof Element)) return -1;
      const ye = fe.closest(".magic-bento__card");
      return ye instanceof HTMLElement ? $.current.indexOf(ye) : -1;
    }, rt = (fe) => {
      oe.x = fe.clientX, oe.y = fe.clientY, oe.inside = !0, He();
    }, _t = (fe) => {
      fe.relatedTarget || (oe.inside = !1, oe.down = -1, He());
    }, Mt = (fe) => {
      oe.x = fe.clientX, oe.y = fe.clientY, oe.inside = !0, oe.down = st(fe.target), He();
    }, Ut = () => {
      oe.down < 0 || (oe.down = -1, He());
    }, Jt = (fe, ye, Ie) => {
      const Ye = de.current, St = $.current[fe];
      St && (Ye.clickEffect && (le && Ae(), Be(ye, Ie, 1.1), Ge(St, Mh), Ze[fe] = performance.now()), He());
    }, Ne = (fe) => {
      const ye = st(fe.target), Ie = $.current[ye];
      if (Ie)
        if (fe.detail === 0) {
          const Ye = Ie.getBoundingClientRect();
          Jt(ye, Ye.left + Ye.width / 2, Ye.top + Ye.height / 2);
        } else Jt(ye, fe.clientX, fe.clientY);
    }, Me = (fe) => {
      if (fe.key !== "Enter" && fe.key !== " ") return;
      const ye = $.current[st(fe.target)];
      !ye || fe.target !== ye || ye.tagName === "A" || (fe.preventDefault(), ye.click());
    }, Ke = () => {
      le = !0, He();
    }, Re = new ResizeObserver(() => {
      const fe = de.current, ye = te.clientWidth, Ie = (St) => (ye - fe.gap * (St - 1)) / St, Ye = Ie(fe.columns) >= Hk ? fe.columns : fe.columns >= 2 && Ie(2) >= Uk ? 2 : 1;
      U(Ye), le = !0, He();
    });
    Re.observe(te);
    const ut = () => {
      Se = !0;
      let fe = 0;
      R.current.forEach((ye) => {
        ye && (ye.style.setProperty("--mb-delay", `${fe++ * xh}ms`), ye.dataset.state = "in");
      }), le && Ae(), we = window.setTimeout(() => {
        W && Be(W.left, W.top, 1.7), He();
      }, 260), je = window.setTimeout(
        () => {
          R.current.forEach((ye) => ye == null ? void 0 : ye.style.setProperty("--mb-delay", "0ms"));
        },
        fe * xh + 2600
      ), He();
    };
    let Ue = null;
    if (be && typeof IntersectionObserver < "u")
      Ue = new IntersectionObserver(
        (fe, ye) => {
          fe.some((Ie) => Ie.isIntersecting) && (ye.disconnect(), ut());
        },
        { threshold: 0.15 }
      ), Ue.observe(te);
    else if (R.current.forEach((fe) => {
      fe && (fe.style.setProperty("--mb-delay", "0ms"), fe.dataset.state = "in");
    }), z)
      for (const fe of te.getAnimations ? te.getAnimations({ subtree: !0 }) : [])
        Mh.has(Lh(fe)) && Ph(fe) && fe.finish();
    const lt = new IntersectionObserver((fe) => {
      he = fe.some((ye) => ye.isIntersecting), he && (le = !0, He());
    });
    return lt.observe(te), window.addEventListener("pointermove", rt, { passive: !0 }), window.addEventListener("pointerdown", Mt, { passive: !0 }), window.addEventListener("pointerup", Ut, { passive: !0 }), window.addEventListener("pointercancel", Ut, { passive: !0 }), window.addEventListener("scroll", Ke, { passive: !0, capture: !0 }), window.addEventListener("resize", Ke, { passive: !0 }), document.addEventListener("pointerout", _t), te.addEventListener("click", Ne), te.addEventListener("keydown", Me), F.current = {
      sync: () => {
        R.current.forEach((fe) => {
          !fe || !Se && be || fe.dataset.state !== "in" && (fe.style.setProperty("--mb-delay", "0ms"), fe.dataset.state = "in");
        }), le = !0, He();
      }
    }, () => {
      cancelAnimationFrame(ve), window.clearTimeout(je), window.clearTimeout(we), Ue == null || Ue.disconnect(), lt.disconnect(), Re.disconnect(), window.removeEventListener("pointermove", rt), window.removeEventListener("pointerdown", Mt), window.removeEventListener("pointerup", Ut), window.removeEventListener("pointercancel", Ut), window.removeEventListener("scroll", Ke, { capture: !0 }), window.removeEventListener("resize", Ke), document.removeEventListener("pointerout", _t), te.removeEventListener("click", Ne), te.removeEventListener("keydown", Me), F.current = null;
    };
  }, []), Xd(() => {
    var te;
    (te = F.current) == null || te.sync();
  }, [e, j, r, a, l, b, p, m]);
  const Z = kh[Q], re = Sh(d) ?? Z, X = Math.max(0, l), se = Math.max(1, j);
  return R.current.length = e.length, $.current.length = e.length, A.current.length = e.length, /* @__PURE__ */ w.jsx(
    "div",
    {
      ref: E,
      className: `magic-bento ${S}`.trim(),
      "data-autohide": f ? "" : void 0,
      "data-motion": N ? void 0 : "",
      "data-intro": M && !N ? "" : void 0,
      style: {
        ...Vt({
          ...zk[Q],
          "--mb-glow-rgb": P.join(", "),
          "--mb-accent-rgb": re.join(", "),
          "--mb-accent-ink": Gk(re),
          "--mb-radius": `${X}px`,
          "--mb-inner-radius": `${Math.round(Hs(X * 0.5, 6, 12))}px`,
          "--mb-pad": `${Math.round(Hs(X * 0.85, 14, 20))}px`,
          "--mb-spot-size": `${Math.max(40, v)}px`,
          "--mb-border-size": `${Math.round(Math.max(40, v) * 0.75)}px`
        }),
        gridTemplateColumns: `repeat(${se}, minmax(0, 1fr))`,
        gridAutoRows: `minmax(${r}px, auto)`,
        gap: `${Math.max(0, a)}px`,
        ...T
      },
      children: e.map((te, V) => {
        const z = te ?? {}, be = typeof z.visual == "string" ? sx[z.visual] : null, oe = be ? /* @__PURE__ */ w.jsx(be, {}) : typeof z.visual == "string" ? null : z.visual, ae = !!(z.href || z.onClick || x), I = (W) => {
          var le;
          (le = z.onClick) == null || le.call(z, W), x == null || x(z, V);
        }, B = {
          ref: (W) => {
            $.current[V] = W;
          },
          className: "magic-bento__card",
          "data-clickable": ae ? "" : void 0,
          "data-image": z.image ? "" : void 0,
          onClick: ae ? I : void 0
        }, D = /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
          z.image && /* @__PURE__ */ w.jsx("img", { className: "magic-bento__image", src: z.image, alt: "", draggable: !1 }),
          z.image && /* @__PURE__ */ w.jsx("span", { className: "magic-bento__scrim" }),
          p && /* @__PURE__ */ w.jsx("span", { className: "magic-bento__light" }),
          b && /* @__PURE__ */ w.jsx(
            "canvas",
            {
              ref: (W) => {
                A.current[V] = W;
              },
              className: "magic-bento__stars",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ w.jsx("div", { className: "magic-bento__content", children: z.content ?? /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
            (z.icon || z.label) && /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__header", children: [
              z.icon && /* @__PURE__ */ w.jsx("span", { className: "magic-bento__icon", children: z.icon }),
              z.label && /* @__PURE__ */ w.jsx("span", { className: "magic-bento__label", children: z.label })
            ] }),
            oe && /* @__PURE__ */ w.jsx("div", { className: "magic-bento__visual", "aria-hidden": "true", children: oe }),
            (z.title || z.description) && /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__text", children: [
              z.title && /* @__PURE__ */ w.jsx("h3", { className: "magic-bento__title", children: z.title }),
              z.description && /* @__PURE__ */ w.jsx("p", { className: "magic-bento__description", children: z.description })
            ] })
          ] }) }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__rim" }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__border" })
        ] });
        return /* @__PURE__ */ w.jsx(
          "div",
          {
            ref: (W) => {
              R.current[V] = W;
            },
            className: "magic-bento__cell",
            style: {
              gridColumn: `span ${Math.min(se, Math.max(1, Math.round(z.colSpan ?? 1)))}`,
              gridRow: `span ${Math.max(1, Math.round(z.rowSpan ?? 1))}`
            },
            children: z.href ? /* @__PURE__ */ w.jsx("a", { ...B, href: z.href, "data-link": z.spa ? "" : void 0, target: z.target, rel: z.rel, children: D }) : /* @__PURE__ */ w.jsx(
              "div",
              {
                ...B,
                role: ae ? "button" : void 0,
                tabIndex: ae ? 0 : void 0,
                "aria-label": ae ? z.title : void 0,
                children: D
              }
            )
          },
          z.id ?? V
        );
      })
    }
  );
};
function Th(e) {
  return e == null || Number.isNaN(Number(e)) ? "—" : "₹" + Number(e).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function ax(e) {
  return e == null ? "—" : Number(e).toLocaleString("en-IN") + " km";
}
function ox(e) {
  return e ? String(e).slice(0, 10) : "—";
}
function lx({
  item: e,
  fee: n,
  isInCompare: r,
  onBookPpi: a,
  onToggleCompare: l,
  onChatSeller: o,
  onAddToGarage: d,
  onReportListing: f,
  onNavigate: m
}) {
  var M, N;
  const p = e.vehicle || {}, v = e.gallery || [], b = e.seller || {}, g = e.completeness || { completeness_score: 0, factors: [], disclaimer: "" }, y = b.verified_badges || [], C = e.approved_inspection, L = [
    {
      id: "specs-overview",
      colSpan: 2,
      rowSpan: 2,
      content: /* @__PURE__ */ w.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ w.jsx(jt, { icon: Vk, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__label", children: "01 · Specifications & History" })
        ] }),
        /* @__PURE__ */ w.jsx("p", { className: "mb-bike-lead", children: e.description }),
        /* @__PURE__ */ w.jsxs("dl", { className: "mb-bike-dl", children: [
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Make & Model" }),
            /* @__PURE__ */ w.jsxs("dd", { children: [
              p.make,
              " ",
              p.model,
              " ",
              p.variant || ""
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Engine / Displacement" }),
            /* @__PURE__ */ w.jsx("dd", { children: p.engine_spec || "Not specified" })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Fuel & Gearbox" }),
            /* @__PURE__ */ w.jsxs("dd", { children: [
              p.fuel_type,
              " · ",
              p.transmission
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Model Year & Odometer" }),
            /* @__PURE__ */ w.jsxs("dd", { children: [
              p.year,
              " · ",
              ax(p.odometer_km)
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Exterior Finish" }),
            /* @__PURE__ */ w.jsx("dd", { children: p.color || "Studio Edition" })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Masked Reg Prefix" }),
            /* @__PURE__ */ w.jsx("dd", { children: p.reg_prefix_masked || "Hidden / Private" })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Location" }),
            /* @__PURE__ */ w.jsxs("dd", { children: [
              p.city || "India",
              p.state ? `, ${p.state}` : ""
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Listed Date" }),
            /* @__PURE__ */ w.jsx("dd", { children: ox(e.created_at) })
          ] })
        ] }),
        v.length > 1 && /* @__PURE__ */ w.jsx("div", { className: "mb-bike-thumbs", children: v.slice(1, 4).map((x) => /* @__PURE__ */ w.jsx("img", { src: x.url, alt: x.original_name || "Vehicle gallery", loading: "lazy" }, x.id)) })
      ] })
    },
    {
      id: "pricing-action",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ w.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ w.jsx(jt, { icon: Lk, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__label", children: "02 · Pricing & Quick Actions" })
        ] }),
        /* @__PURE__ */ w.jsxs("div", { className: "mb-bike-price-row", children: [
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("div", { className: "mb-bike-price", children: Th(e.asking_price) }),
            /* @__PURE__ */ w.jsxs("div", { className: "small-text muted", children: [
              e.negotiable ? "Negotiable asking price" : "Fixed asking price",
              " · ",
              e.listing_state.toUpperCase()
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { className: "flex-row", children: [
            /* @__PURE__ */ w.jsxs("button", { type: "button", className: "btn btn-primary btn-sm", onClick: a, children: [
              "Book PPI (",
              Th(n),
              ")"
            ] }),
            /* @__PURE__ */ w.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: l, children: r ? "✓ In Comparison" : "+ Compare Bike" }),
            /* @__PURE__ */ w.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: o, children: "Message Seller" })
          ] })
        ] })
      ] })
    },
    {
      id: "ppi-report",
      colSpan: 1,
      rowSpan: 1,
      icon: /* @__PURE__ */ w.jsx(jt, { icon: Pk, size: 16, strokeWidth: 1.8 }),
      label: "03 · PPI Status",
      title: C ? `Approved PPI: ${C.recommendation}` : "PPI Pending / On Demand",
      description: C ? `Report v${C.version} (${C.report_date}). Untested items never count as passed.` : "Book a 12-section visual & mechanical PPI before committing.",
      visual: C ? void 0 : "automation",
      href: C ? `/inspections?booking=${C.booking_id}` : void 0,
      spa: !!C,
      onClick: C ? void 0 : a
    },
    {
      id: "completeness",
      colSpan: 1,
      rowSpan: 1,
      icon: /* @__PURE__ */ w.jsx(jt, { icon: Ak, size: 16, strokeWidth: 1.8 }),
      label: "04 · Transparency",
      title: `Completeness: ${g.completeness_score} / 100`,
      description: g.disclaimer || "Reflects listing disclosure completeness, not mechanical condition.",
      visual: "dashboard"
    },
    {
      id: "seller-trust",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ w.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ w.jsx(jt, { icon: Bk, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__label", children: "05 · Seller Trust & Verified Records" })
        ] }),
        /* @__PURE__ */ w.jsxs("div", { className: "flex-between", style: { gap: 12, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("strong", { style: { fontSize: 16, color: "#fff" }, children: b.display_name || "Seller" }),
            /* @__PURE__ */ w.jsxs("div", { className: "small-text muted", children: [
              (b.seller_type || "").replaceAll("_", " "),
              " · ",
              b.city || "India",
              " ·",
              " ",
              (M = b.reputation) != null && M.rating_avg ? `${b.reputation.rating_avg} / 5 (${b.reputation.review_count} reviews)` : "No ratings yet"
            ] })
          ] }),
          /* @__PURE__ */ w.jsx("div", { className: "flex-row", children: y.length > 0 ? y.map((x) => /* @__PURE__ */ w.jsxs("span", { className: "badge badge-accent", children: [
            "✓ ",
            x.replaceAll("_", " ")
          ] }, x)) : /* @__PURE__ */ w.jsx("span", { className: "badge badge-warn", children: "○ No verified badges yet" }) })
        ] }),
        ((N = g.factors) == null ? void 0 : N.length) > 0 && /* @__PURE__ */ w.jsx("div", { className: "mb-bike-factors", children: g.factors.slice(0, 4).map((x) => /* @__PURE__ */ w.jsxs("span", { className: "badge badge-info", children: [
          "• ",
          x
        ] }, x)) })
      ] })
    },
    {
      id: "lifecycle-tools",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ w.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ w.jsx(jt, { icon: qk, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__label", children: "06 · Lifecycle & Ownership Tools" })
        ] }),
        /* @__PURE__ */ w.jsx("p", { className: "small-text muted", style: { margin: "2px 0 8px" }, children: "Carry this motorcycle into My Garage for service & document alerts, browse fitment-matched spare parts, or flag listing discrepancies." }),
        /* @__PURE__ */ w.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ w.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: d, children: "+ Add to My Garage" }),
          /* @__PURE__ */ w.jsx(
            "a",
            {
              href: `/parts?vehicle_category=bike&make=${encodeURIComponent(p.make || "")}&model=${encodeURIComponent(p.model || "")}&year=${p.year || ""}`,
              "data-link": !0,
              className: "btn btn-secondary btn-sm",
              onClick: (x) => {
                m && (x.preventDefault(), m(`/parts?vehicle_category=bike&make=${encodeURIComponent(p.make || "")}&model=${encodeURIComponent(p.model || "")}&year=${p.year || ""}`));
              },
              children: "Compatible Parts"
            }
          ),
          /* @__PURE__ */ w.jsx(
            "a",
            {
              href: `/compare?ids=${e.id}`,
              "data-link": !0,
              className: "btn btn-secondary btn-sm",
              onClick: (x) => {
                m && (x.preventDefault(), m(`/compare?ids=${e.id}`));
              },
              children: "Compare Matrix"
            }
          ),
          /* @__PURE__ */ w.jsx("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: f, children: "Report Listing" })
        ] })
      ] })
    }
  ];
  return /* @__PURE__ */ w.jsx(
    ix,
    {
      items: L,
      columns: 4,
      rowHeight: 184,
      gap: 14,
      radius: 14,
      theme: "dark",
      glowColor: "255, 90, 0",
      enableBorderGlow: !0,
      enableSpotlight: !0,
      spotlightRadius: 320,
      enableStars: !0,
      particleCount: 16,
      clickEffect: !0,
      textAutoHide: !1,
      intro: !0
    }
  );
}
async function cx(e) {
  var L;
  const n = "bike", r = "Motorcycles & Touring", a = new URLSearchParams(window.location.search);
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Marketplace · 2-Wheelers</span>
        <h1 class="h1" style="margin-top:10px;">${k(r)}</h1>
        <p class="muted">Filter motorcycles by make, model, budget, year, kilometres, fuel, transmission, and city. Add up to 3 bikes to compare side-by-side.</p>
      </div>
      <div class="flex-row">
        <a href="/compare" data-link class="btn btn-primary">Compare Bikes (${mn().length}) →</a>
        <a href="/vehicle-want" data-link class="btn btn-secondary">Found a bike elsewhere? Evaluate it</a>
      </div>
    </div>

    <form id="market-filter-form" class="card section-block">
      <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
        <div class="field">
          <label for="f-q">Keyword</label>
          <input id="f-q" name="q" value="${k(a.get("q") || "")}" placeholder="e.g. KTM, Triumph, Classic 350" />
        </div>
        <div class="field">
          <label for="f-make">Make</label>
          <select id="f-make" name="make" aria-label="Filter by Make">
            <option value="">All Makes</option>
          </select>
        </div>
        <div class="field">
          <label for="f-min-price">Min Price (₹)</label>
          <input id="f-min-price" name="min_price" type="number" min="0" value="${k(a.get("min_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-price">Max Price (₹)</label>
          <input id="f-max-price" name="max_price" type="number" min="0" value="${k(a.get("max_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-min-year">Min Year</label>
          <input id="f-min-year" name="min_year" type="number" min="1980" max="2027" value="${k(a.get("min_year") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-km">Max Km</label>
          <input id="f-max-km" name="max_km" type="number" min="0" value="${k(a.get("max_km") || "")}" />
        </div>
        <div class="field">
          <label for="f-fuel">Fuel</label>
          <select id="f-fuel" name="fuel_type">
            <option value="">Any Fuel</option>
            ${["Petrol", "Diesel", "CNG", "Electric", "Hybrid"].map((M) => `<option value="${M}" ${a.get("fuel_type") === M ? "selected" : ""}>${M}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-trans">Transmission</label>
          <select id="f-trans" name="transmission">
            <option value="">Any</option>
            ${["Manual", "Automatic", "CVT", "AMT"].map((M) => `<option value="${M}" ${a.get("transmission") === M ? "selected" : ""}>${M}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-location">City / State</label>
          <select id="f-location" name="location" aria-label="Filter by City or State">
            <option value="">All Locations</option>
          </select>
        </div>
        <div class="field">
          <label for="f-sort">Sort</label>
          <select id="f-sort" name="sort">
            <option value="newest">Featured / Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="year_desc">Newest Model Year</option>
            <option value="km_asc">Lowest Odometer</option>
          </select>
        </div>
      </div>
      <div class="flex-between" style="margin-top:16px;">
        <div class="flex-row">
          <button type="submit" class="btn btn-primary btn-sm">Apply Filters</button>
          <button type="button" id="reset-filters-btn" class="btn btn-ghost btn-sm">Reset Filters</button>
        </div>
        <span id="market-count" class="small-text muted"></span>
      </div>
    </form>

    <div id="market-results" class="other-grid">
      <div class="state-box"><div class="spinner"></div><p>Loading ${k(n)}s...</p></div>
    </div>
    <div id="market-pagination" class="flex-between" style="margin-top:24px;" hidden></div>
  `;
  const l = document.getElementById("market-filter-form"), o = l.querySelector("#f-make"), d = l.querySelector("#f-location"), f = (a.get("make") || "").trim(), m = (a.get("location") || "").trim();
  (a.get("fuel_type") || "").trim(), (a.get("transmission") || "").trim();
  const p = (a.get("sort") || "newest").trim();
  p && l.querySelector("#f-sort") && (l.querySelector("#f-sort").value = p);
  const v = async () => {
    o && (o.innerHTML = '<option value="">Loading makes...</option>', o.disabled = !0), d && (d.innerHTML = '<option value="">Loading locations...</option>', d.disabled = !0);
    try {
      const M = await ce("/api/bikes/filters"), N = Array.isArray(M.makes) ? M.makes : [], x = Array.isArray(M.states) ? M.states : [], S = Array.isArray(M.cities) ? M.cities : [];
      if (o) {
        const T = ['<option value="">All Makes</option>'];
        N.length ? N.forEach((R) => {
          T.push(`<option value="${k(R)}">${k(R)}</option>`);
        }) : T.push('<option value="" disabled>No makes available</option>'), f && !N.some((R) => R.toLowerCase() === f.toLowerCase()) && T.push(`<option value="${k(f)}">${k(f)}</option>`), o.innerHTML = T.join("");
        const E = N.find((R) => R.toLowerCase() === f.toLowerCase());
        o.value = E || f || "", o.disabled = !1;
      }
      if (d) {
        const T = ['<option value="">All Locations</option>'];
        !x.length && !S.length ? T.push('<option value="" disabled>No locations available</option>') : (x.length && T.push(`<optgroup label="States">${x.map(($) => `<option value="${k($)}">${k($)}</option>`).join("")}</optgroup>`), S.length && T.push(`<optgroup label="Cities">${S.map(($) => `<option value="${k($)}">${k($)}</option>`).join("")}</optgroup>`));
        const E = [...x, ...S];
        m && !E.some(($) => $.toLowerCase() === m.toLowerCase()) && T.push(`<option value="${k(m)}">${k(m)}</option>`), d.innerHTML = T.join("");
        const R = E.find(($) => $.toLowerCase() === m.toLowerCase());
        d.value = R || m || "", d.disabled = !1;
      }
    } catch {
      o && (o.innerHTML = `<option value="">All Makes (failed to load)</option>${f ? `<option value="${k(f)}" selected>${k(f)}</option>` : ""}`, o.disabled = !1), d && (d.innerHTML = `<option value="">All Locations (failed to load)</option>${m ? `<option value="${k(m)}" selected>${k(m)}</option>` : ""}`, d.disabled = !1);
    }
  };
  let b = Math.max(1, Number(a.get("page") || 1));
  const g = 24, y = async (M = b) => {
    var A, F;
    b = M;
    const N = document.getElementById("market-results"), x = document.getElementById("market-count"), S = document.getElementById("market-pagination"), T = new FormData(l), E = new URLSearchParams({ category: n, page: String(b), page_size: String(g) }), R = new URLSearchParams();
    for (const [j, U] of T.entries()) {
      const Q = String(U).trim();
      Q && (E.set(j, Q), (j !== "sort" || Q !== "newest") && R.set(j, Q));
    }
    b > 1 && R.set("page", String(b));
    const $ = R.toString() ? `${window.location.pathname}?${R.toString()}` : window.location.pathname;
    window.history.replaceState({}, "", $);
    try {
      const j = await ce(`/api/listings?${E.toString()}`), U = Number(j.total || 0), Q = Math.max(1, Math.ceil(U / g));
      if (x && (x.textContent = `${U} motorcycle${U === 1 ? "" : "s"} found`), !j.items.length) {
        N.innerHTML = `<div style="grid-column:1/-1;">${sn("No matching vehicles found", "Try broadening your price, year, or location filters.")}</div>`, S && (S.hidden = !0);
        return;
      }
      const P = String(T.get("q") || "").trim();
      N.innerHTML = j.items.map((G) => Vu(G, { highlightQuery: P })).join(""), Fu(N), Bu(N), S && (Q > 1 ? (S.hidden = !1, S.innerHTML = `
            <span class="small-text muted">Page ${b} of ${Q} (${U} total)</span>
            <div class="flex-row">
              <button type="button" id="mkt-prev-btn" class="btn btn-secondary btn-sm" ${b <= 1 ? "disabled" : ""}>← Previous</button>
              <button type="button" id="mkt-next-btn" class="btn btn-secondary btn-sm" ${b >= Q ? "disabled" : ""}>Next →</button>
            </div>
          `, (A = S.querySelector("#mkt-prev-btn")) == null || A.addEventListener("click", () => {
        y(b - 1), window.scrollTo({ top: 0, behavior: "smooth" });
      }), (F = S.querySelector("#mkt-next-btn")) == null || F.addEventListener("click", () => {
        y(b + 1), window.scrollTo({ top: 0, behavior: "smooth" });
      })) : (S.hidden = !0, S.innerHTML = ""));
    } catch (j) {
      N.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${k(j.message)}</div>`;
    }
  };
  let C = null;
  (L = l.querySelector("#f-q")) == null || L.addEventListener("input", () => {
    clearTimeout(C), C = setTimeout(() => y(1), 180);
  }), l.querySelectorAll("select").forEach((M) => {
    M.addEventListener("change", () => y(1));
  }), l.addEventListener("submit", (M) => {
    M.preventDefault(), y(1);
  }), document.getElementById("reset-filters-btn").addEventListener("click", () => {
    l.reset(), y(1);
  }), await v(), await y(b);
}
async function dx(e, n) {
  var a;
  e.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading vehicle showcase...</p></div>';
  try {
    let x = function(S) {
      N && qu(
        N,
        Du.createElement(lx, {
          item: o,
          fee: f,
          isInCompare: S,
          onBookPpi: y,
          onToggleCompare: g,
          onChatSeller: C,
          onAddToGarage: L,
          onReportListing: M,
          onNavigate: (T) => {
            var E;
            return (E = window.appNavigate) == null ? void 0 : E.call(window, T);
          }
        })
      );
    };
    var r = x;
    const o = (await ce(`/api/listings/${n}`)).listing, d = o.vehicle, f = ke.publicSettings.inspection_fee_bike, m = o.gallery && o.gallery.length ? `<img src="${k(o.gallery[0].url)}" alt="${k(d.year + " " + d.make + " " + d.model)}" loading="eager" decoding="async" onerror="this.onerror=null;this.outerHTML='<div class=&quot;img-fallback&quot; style=&quot;display:flex;align-items:center;justify-content:center;width:100%;height:260px;color:var(--muted);&quot;>Image unavailable</div>';" />` : or(), p = mn().includes(Number(o.id)), v = o.gallery && o.gallery.length > 1 ? `<div class="grid grid-2" style="margin-top:16px;">${o.gallery.slice(1).map((S) => `<img src="${k(S.url)}" alt="Additional vehicle view" style="width:100%;max-height:200px;object-fit:contain;border-radius:10px;background:var(--bg-deep);padding:8px;border:1px solid var(--border);" />`).join("")}</div>` : "", b = (((a = o.seller) == null ? void 0 : a.display_name) || "AS").split(" ").filter(Boolean).slice(0, 2).map((S) => S[0].toUpperCase()).join("") || "AS";
    e.innerHTML = `
      <section class="top-surface" aria-label="Vehicle Showroom Stage">
        <div class="showcase-inner">
          <div class="flex-between">
            <nav class="breadcrumb-line" aria-label="Breadcrumb">
              <a href="/" data-link>Home</a>
              <span>/</span>
              <a href="/bikes" data-link>Motorcycles</a>
              <span>/</span>
              <span>${k(d.year)} ${k(d.make)} ${k(d.model)}</span>
            </nav>
            <div class="flex-row">
              ${o.is_demo ? nt("DEMO DATA", "demo", "◈") : ""}
              ${nt(o.listing_state, "info", "•")}
              ${nt(`Docs: ${o.document_review_state.replaceAll("_", " ")}`, o.document_review_state === "reviewed" ? "success" : "warn", "✓")}
            </div>
          </div>

          <div class="poster-heading">
            <span class="eyebrow-label" style="justify-content:center;margin-bottom:10px;">
              <span class="status-dot"></span> ${k(d.city || "India")}${d.state ? `, ${k(d.state)}` : ""} · ${k(d.color || "Studio Edition")}
            </span>
            <small>${k(d.make)} · ${k(d.year)}</small>
            <h1>${k(d.model)} ${k(d.variant || "")}</h1>
          </div>

          <div class="photo-stage-box" id="detail-model-stage">
            ${m}
          </div>
        </div>

        <div class="spec-strip">
          <div class="spec-strip-cell spec-strip-price">
            <span class="label">${o.negotiable ? "Asking Price (Negotiable)" : "Fixed Asking Price"}</span>
            <span class="spec-value">${xe(o.asking_price)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Year</span>
            <span class="spec-value">${k(d.year)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Odometer</span>
            <span class="spec-value">${zt(d.odometer_km)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Fuel</span>
            <span class="spec-value">${k(d.fuel_type)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Transmission</span>
            <span class="spec-value">${k(d.transmission)}</span>
          </div>
          <div class="spec-strip-actions">
            <button type="button" id="btn-book-ppi" class="btn btn-accent btn-sm">Book PPI (${xe(f)})</button>
            <button type="button" id="btn-toggle-compare" class="btn btn-secondary btn-sm">${p ? "✓ In Comparison" : "+ Compare Bike"}</button>
            <button type="button" id="btn-chat-seller" class="btn btn-secondary btn-sm">Message Seller</button>
          </div>
        </div>
      </section>

      <section id="detail-magic-bento" class="section-block" aria-label="Technical Details, Inspection, and Seller Trust"></section>
    `;
    const g = () => {
      const S = Ko(o.id);
      if (S.limitHit)
        return ne("Compare up to 3 motorcycles at once. Remove one from the comparison bar first.", "error"), S;
      const T = document.getElementById("btn-toggle-compare");
      return T && (T.textContent = S.selected ? "✓ In Comparison" : "+ Compare Bike"), x(S.selected), S;
    }, y = () => {
      if (!ke.user) {
        ne("Please sign in first to book an inspection.", "error"), window.appNavigate(wn());
        return;
      }
      wt("Book Pre-Purchase Inspection (PPI/PDI)", `
        <div class="alert alert-demo" style="margin-bottom:14px;">
          <strong>Simulated Academic Checkout:</strong> Standard fee ${xe(f)} (Comprehensive 1.4x). No real money is charged.
        </div>
        <form id="ppi-book-form" class="form-grid">
          <div class="field">
            <label for="ppi-pkg">Inspection Package</label>
            <select id="ppi-pkg" name="package_type">
              <option value="ppi_standard">PPI Standard (${xe(f)})</option>
              <option value="ppi_comprehensive">PPI Comprehensive (${xe(Math.round(f * 1.4))})</option>
            </select>
          </div>
          <div class="field">
            <label for="ppi-date">Preferred Date</label>
            <input id="ppi-date" name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
          </div>
          <div class="field full">
            <label for="ppi-loc">Inspection Location</label>
            <input id="ppi-loc" name="location" required value="${k((d.city || "") + (d.state ? ", " + d.state : ""))}" />
          </div>
          <div class="field">
            <label for="ppi-pay">Simulated Payment Method</label>
            <select id="ppi-pay" name="payment_method">
              <option value="simulated_upi">Simulated UPI</option>
              <option value="simulated_card">Simulated Card</option>
              <option value="simulated_netbanking">Simulated Netbanking</option>
            </select>
          </div>
          <div class="field full">
            <label for="ppi-notes">Focus Notes (optional)</label>
            <textarea id="ppi-notes" name="notes" placeholder="Any specific checks requested (e.g. cold start, suspension noise)"></textarea>
          </div>
          <div class="field full">
            <button type="submit" class="btn btn-primary">Confirm Simulated PPI Booking</button>
          </div>
        </form>
      `, (S) => {
        S.querySelector("#ppi-book-form").addEventListener("submit", async (T) => {
          T.preventDefault();
          const E = new FormData(T.target);
          try {
            const R = await ce("/api/inspections/bookings", {
              method: "POST",
              body: {
                listing_id: o.id,
                package_type: E.get("package_type"),
                preferred_date: E.get("preferred_date"),
                location: E.get("location"),
                payment_method: E.get("payment_method"),
                notes: E.get("notes") || null
              }
            });
            ft(), ne(`Simulated PPI Booking #${R.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${R.booking.id}`);
          } catch (R) {
            ne(R.message, "error");
          }
        });
      });
    }, C = async () => {
      if (!ke.user) {
        ne("Please sign in to message the seller.", "error"), window.appNavigate(wn());
        return;
      }
      if (ke.user.id === o.seller_id) {
        ne("This is your own listing.", "info");
        return;
      }
      try {
        const S = await ce("/api/conversations", {
          method: "POST",
          body: {
            context_type: "listing",
            context_id: o.id,
            recipient_user_id: o.seller_id,
            initial_message: `Hi, I am interested in your ${d.year} ${d.make} ${d.model} (Listing #${o.id}).`
          }
        });
        window.appNavigate(`/messages?conv=${S.conversation.id}`);
      } catch (S) {
        ne(S.message, "error");
      }
    }, L = async () => {
      if (!ke.user) {
        ne("Sign in to add vehicles to My Garage.", "error"), window.appNavigate(wn());
        return;
      }
      try {
        await ce("/api/garage/vehicles", {
          method: "POST",
          body: { listing_id: o.id, current_odometer: d.odometer_km, purchase_price: o.asking_price }
        }), ne("Added to My Garage with smart maintenance reminders!", "success"), window.appNavigate("/garage");
      } catch (S) {
        ne(S.message, "error");
      }
    }, M = () => {
      if (!ke.user) {
        ne("Sign in to report a listing.", "error");
        return;
      }
      wt("Report Listing", `
        <form id="report-listing-form" class="form-grid">
          <div class="field full">
            <label for="rep-reason">Reason</label>
            <input id="rep-reason" name="reason" required placeholder="e.g. Misleading odometer or suspicious details" />
          </div>
          <div class="field full">
            <label for="rep-details">Details</label>
            <textarea id="rep-details" name="details" required></textarea>
          </div>
          <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
        </form>
      `, (S) => {
        S.querySelector("#report-listing-form").addEventListener("submit", async (T) => {
          T.preventDefault();
          const E = new FormData(T.target);
          try {
            await ce("/api/complaints", {
              method: "POST",
              body: { target_type: "listing", target_id: o.id, reason: E.get("reason"), details: E.get("details") }
            }), ft(), ne("Complaint submitted for admin moderation.", "success");
          } catch (R) {
            ne(R.message, "error");
          }
        });
      });
    }, N = document.getElementById("detail-magic-bento");
    x(p), document.getElementById("btn-toggle-compare").addEventListener("click", g), document.getElementById("btn-book-ppi").addEventListener("click", y), document.getElementById("btn-chat-seller").addEventListener("click", C);
  } catch (l) {
    e.innerHTML = `<div class="alert alert-danger">${k(l.message)}</div>`;
  }
}
const Ah = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderListingDetail: dx,
  renderMarketplace: cx
}, Symbol.toStringTag, { value: "Module" }));
function Rh(e = "") {
  const n = String(e || "").match(/(\d+(?:\.\d+)?)\s*cc/i);
  return n ? Number(n[1]) : null;
}
function ux(e) {
  if (!e.length) return "";
  const n = Math.max(...e.map((d) => Number(d.asking_price) || 1), 1), r = Math.max(...e.map((d) => Number(d.vehicle.odometer_km) || 1), 1), a = 54, l = e.length * a + 34, o = e.map((d, f) => {
    const m = d.vehicle, p = f * a + 22, v = Math.max(12, Math.round(Number(d.asking_price) / n * 230)), b = Math.max(12, Math.round(Number(m.odometer_km) / r * 230));
    return `
        <text x="6" y="${p + 12}" font-size="11.5" font-weight="700" fill="#ffffff">${k(m.make)} ${k(m.model)}</text>
        <rect x="175" y="${p}" width="${v}" height="12" rx="2" fill="#ff5a00"/>
        <text x="${182 + v}" y="${p + 10}" font-size="10.5" fill="#ffb185">${k(xe(d.asking_price))}</text>
        <rect x="175" y="${p + 17}" width="${b}" height="10" rx="2" fill="#4be398"/>
        <text x="${182 + b}" y="${p + 26}" font-size="10.5" fill="#adb4c2">${k(zt(m.odometer_km))}</text>
      `;
  }).join("");
  return `
    <div class="card section-block">
      <div class="flex-between" style="margin-bottom:10px;">
        <h2 class="h3">Visual Price vs. Odometer Snapshot</h2>
        <div class="flex-row small-text muted">
          <span><span style="display:inline-block;width:10px;height:10px;background:#ff5a00;border-radius:2px;margin-right:4px;"></span>Asking Price</span>
          <span><span style="display:inline-block;width:10px;height:10px;background:#4be398;border-radius:2px;margin-right:4px;"></span>Odometer (km)</span>
        </div>
      </div>
      <svg viewBox="0 0 540 ${l}" width="100%" role="img" aria-label="Motorcycle price and odometer visual comparison">${o}</svg>
    </div>`;
}
async function px(e) {
  var m;
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Side-by-Side Specification Matrix</span>
        <h1 class="h1" style="margin-top:10px;">Compare Motorcycles</h1>
        <p class="muted">Compare up to 3 motorcycles across price, mileage, engine displacement, PPI inspection verdict, and seller trust checks.</p>
      </div>
      <div class="flex-row">
        <a href="/bikes" data-link class="btn btn-secondary btn-sm">Browse All Bikes</a>
        <button type="button" id="cmp-clear-btn" class="btn btn-ghost btn-sm">Clear Selection</button>
      </div>
    </div>

    <div id="compare-root">
      <div class="state-box"><div class="spinner"></div><p>Loading motorcycles for comparison...</p></div>
    </div>
  `;
  const n = document.getElementById("compare-root");
  let r = [], a = /* @__PURE__ */ new Map(), l = !1;
  try {
    r = (await ce("/api/bikes/options")).items || [];
  } catch (p) {
    n.innerHTML = `<div class="alert alert-danger">${k(p.message)}</div>`;
    return;
  }
  if (!r.length) {
    n.innerHTML = sn(
      "No motorcycles available to compare",
      "Publish or approve a bike listing first.",
      '<a href="/bikes" data-link class="btn btn-primary btn-sm">Go to Motorcycles</a>'
    );
    return;
  }
  const d = (new URLSearchParams(window.location.search).get("ids") || "").split(",").map((p) => Number(p.trim())).filter((p, v, b) => p && b.indexOf(p) === v && r.some((g) => g.id === p));
  if (d.length)
    zs(d);
  else {
    const p = mn().filter((v, b, g) => g.indexOf(v) === b && r.some((y) => y.id === v));
    p.length !== mn().length && zs(p);
  }
  const f = async () => {
    var Q;
    const p = mn().filter((P) => r.some((G) => G.id === P)).slice(0, 3), v = [p[0] || "", p[1] || "", p[2] || ""], b = p.length >= 2 ? p.filter((P) => !a.has(P)) : [];
    if (b.length)
      try {
        const P = await ce(`/api/listings?ids=${b.join(",")}&page_size=${b.length}`);
        for (const G of P.items || [])
          a.set(G.id, G);
      } catch (P) {
        n.innerHTML = `<div class="alert alert-danger">${k(P.message)}</div>`;
        return;
      }
    const g = p.length >= 2 ? p.map((P) => a.get(P)).filter(Boolean) : p.map((P) => {
      const G = r.find((de) => de.id === P);
      return G ? { id: G.id, asking_price: G.asking_price, vehicle: { year: G.year, make: G.make, model: G.model, odometer_km: 0 }, gallery: [] } : null;
    }).filter(Boolean), y = g.map((P) => Number(P.asking_price)), C = g.map((P) => Number(P.vehicle.odometer_km)), L = g.map((P) => Number(P.vehicle.year)), M = g.length ? Math.min(...y) : null, N = g.length ? Math.min(...C) : null, x = g.length ? Math.max(...L) : null, S = new Set(y).size > 1, T = new Set(C).size > 1, E = new Set(L).size > 1, R = g.map((P) => Rh(P.vehicle.engine_spec)).filter((P) => P !== null), $ = R.length ? Math.max(...R) : null, A = g.length ? Math.max(...g.map((P) => {
      var G;
      return Number(((G = P.completeness) == null ? void 0 : G.completeness_score) || 0);
    })) : null, F = (/* @__PURE__ */ new Date()).getFullYear(), j = g.length < 2 ? [] : [
      {
        label: "Asking Price",
        values: g.map((P) => {
          const G = S && Number(P.asking_price) === M;
          return `<strong>${xe(P.asking_price)}</strong>${G ? '<span class="cmp-winner">Lowest Price</span>' : ""}`;
        }),
        raw: g.map((P) => String(P.asking_price))
      },
      {
        label: "Negotiability",
        values: g.map((P) => P.negotiable ? "Negotiable" : "Fixed price"),
        raw: g.map((P) => String(!!P.negotiable))
      },
      {
        label: "Model Year",
        values: g.map((P) => {
          const G = E && Number(P.vehicle.year) === x;
          return `${k(P.vehicle.year)}${G ? '<span class="cmp-winner">Newest</span>' : ""}`;
        }),
        raw: g.map((P) => String(P.vehicle.year))
      },
      {
        label: "Odometer",
        values: g.map((P) => {
          const G = T && Number(P.vehicle.odometer_km) === N;
          return `${zt(P.vehicle.odometer_km)}${G ? '<span class="cmp-winner">Lowest Km</span>' : ""}`;
        }),
        raw: g.map((P) => String(P.vehicle.odometer_km))
      },
      {
        label: "Avg. Annual Usage",
        values: g.map((P) => {
          const G = Math.max(1, F - Number(P.vehicle.year));
          return `${zt(Math.round(Number(P.vehicle.odometer_km) / G))} / yr`;
        }),
        raw: g.map((P) => String(Math.round(Number(P.vehicle.odometer_km) / Math.max(1, F - Number(P.vehicle.year)))))
      },
      {
        label: "Engine / Displacement",
        values: g.map((P) => {
          const G = Rh(P.vehicle.engine_spec), de = g.length > 1 && G !== null && $ !== null && G === $ && new Set(R).size > 1;
          return `${k(P.vehicle.engine_spec || "Not specified")}${de ? '<span class="cmp-winner">Largest CC</span>' : ""}`;
        }),
        raw: g.map((P) => String(P.vehicle.engine_spec || ""))
      },
      {
        label: "Fuel & Gearbox",
        values: g.map((P) => `${k(P.vehicle.fuel_type)} · ${k(P.vehicle.transmission)}`),
        raw: g.map((P) => `${P.vehicle.fuel_type}|${P.vehicle.transmission}`)
      },
      {
        label: "Color Finish",
        values: g.map((P) => k(P.vehicle.color || "Not specified")),
        raw: g.map((P) => String(P.vehicle.color || ""))
      },
      {
        label: "Location",
        values: g.map((P) => `${k(P.vehicle.city || "India")}${P.vehicle.state ? `, ${k(P.vehicle.state)}` : ""}`),
        raw: g.map((P) => `${P.vehicle.city}|${P.vehicle.state}`)
      },
      {
        label: "Approved PPI Verdict",
        values: g.map(
          (P) => P.approved_inspection ? `${nt(`PPI ${P.approved_inspection.recommendation}`, P.approved_inspection.recommendation === "BUY" ? "success" : "warn", "✓")} <div class="small-text muted" style="margin-top:4px;">${k(P.approved_inspection.report_date)}</div>` : '<span class="muted">No approved PPI yet</span>'
        ),
        raw: g.map((P) => {
          var G;
          return ((G = P.approved_inspection) == null ? void 0 : G.recommendation) || "none";
        })
      },
      {
        label: "Listing Completeness",
        values: g.map((P) => {
          var Z;
          const G = (Z = P.completeness) == null ? void 0 : Z.completeness_score;
          if (G == null) return "—";
          const de = g.length > 1 && Number(G) === A && new Set(g.map((re) => {
            var X;
            return (X = re.completeness) == null ? void 0 : X.completeness_score;
          })).size > 1;
          return `${G} / 100${de ? '<span class="cmp-winner">Most Complete</span>' : ""}`;
        }),
        raw: g.map((P) => {
          var G;
          return String(((G = P.completeness) == null ? void 0 : G.completeness_score) ?? "");
        })
      },
      {
        label: "Document Review",
        values: g.map(
          (P) => nt(String(P.document_review_state || "pending").replaceAll("_", " "), P.document_review_state === "reviewed" ? "success" : "warn", "•")
        ),
        raw: g.map((P) => P.document_review_state)
      },
      {
        label: "Seller & Trust Badges",
        values: g.map((P) => {
          var G, de, Z;
          return `
          <div><strong>${k(((G = P.seller) == null ? void 0 : G.display_name) || "Seller")}</strong> <span class="small-text muted">(${k((((de = P.seller) == null ? void 0 : de.seller_type) || "").replaceAll("_", " "))})</span></div>
          <div class="flex-row" style="margin-top:6px;">${Rv(((Z = P.seller) == null ? void 0 : Z.verified_badges) || [])}</div>
        `;
        }),
        raw: g.map((P) => {
          var G, de;
          return `${(G = P.seller) == null ? void 0 : G.display_name}|${(((de = P.seller) == null ? void 0 : de.verified_badges) || []).join(",")}`;
        })
      },
      {
        label: "Lifecycle Actions",
        values: g.map((P) => `
          <div class="flex-row">
            <a href="/listings/${P.id}" data-link class="btn btn-primary btn-sm">Inspect →</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(P.vehicle.make)}&model=${encodeURIComponent(P.vehicle.model)}&year=${P.vehicle.year}" data-link class="btn btn-secondary btn-sm">Parts</a>
          </div>
        `),
        raw: g.map((P) => String(P.id)),
        alwaysShow: !0
      }
    ], U = l ? j.filter((P) => P.alwaysShow || new Set(P.raw).size > 1) : j;
    n.innerHTML = `
      <div class="card section-block">
        <div class="flex-between" style="margin-bottom:14px;">
          <div>
            <h2 class="h3">Select Two Motorcycles to Compare</h2>
            <p class="small-text muted" style="margin:0;">Select two motorcycles to compare (up to 3 supported), or click <strong>+ Compare</strong> on any listing card.</p>
          </div>
          ${g.length >= 2 ? `
          <label class="flex-row small-text" style="cursor:pointer;">
            <input type="checkbox" id="cmp-diff-toggle" ${l ? "checked" : ""} style="width:auto;" />
            <span>Highlight Differences Only</span>
          </label>` : ""}
        </div>

        <div class="compare-slot-bar">
          ${[0, 1, 2].map((P) => {
      const G = Number(v[P]) || 0, de = new Set(
        v.map((Z, re) => re !== P ? Number(Z) : 0).filter(Boolean)
      );
      return `
            <div class="field">
              <div class="flex-between" style="margin-bottom:4px;">
                <label for="cmp-slot-${P}" style="margin:0;">Motorcycle ${P + 1}${P === 2 ? " (Optional)" : ""}</label>
                ${G ? `<button type="button" class="btn btn-ghost btn-sm cmp-slot-clear-btn" data-slot="${P}" style="padding:2px 8px;font-size:11px;">Clear</button>` : ""}
              </div>
              <select id="cmp-slot-${P}" class="cmp-slot-select" data-slot="${P}">
                <option value="">— Select a motorcycle —</option>
                ${r.map((Z) => {
        var se, te, V;
        const re = G === Z.id, X = de.has(Z.id);
        return `
                  <option value="${Z.id}" ${re ? "selected" : ""} ${X ? "disabled" : ""}>
                    ${k(Z.year ?? ((se = Z.vehicle) == null ? void 0 : se.year))} ${k(Z.make ?? ((te = Z.vehicle) == null ? void 0 : te.make))} ${k(Z.model ?? ((V = Z.vehicle) == null ? void 0 : V.model))} (${xe(Z.asking_price)})${X ? " — Already selected" : ""}
                  </option>`;
      }).join("")}
              </select>
            </div>`;
    }).join("")}
        </div>
      </div>

      ${g.length < 2 ? sn(
      g.length === 0 ? "Select two motorcycles to compare" : "Select one more motorcycle to compare",
      g.length === 0 ? "Choose Motorcycle 1 and Motorcycle 2 from the dropdowns above to view the side-by-side specification comparison." : `${k(g[0].vehicle.year)} ${k(g[0].vehicle.make)} ${k(g[0].vehicle.model)} is selected. Pick a second motorcycle above to start comparing.`
    ) : `
        <div class="compare-matrix-wrap section-block">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Specification</th>
                ${g.map((P) => {
      var Z, re;
      const G = P.vehicle;
      return `
                      <th class="compare-bike-head">
                        <div class="compare-bike-photo">${(re = (Z = P.gallery) == null ? void 0 : Z[0]) != null && re.url ? `<img src="${k(P.gallery[0].url)}" alt="${k(G.year + " " + G.make + " " + G.model)}" />` : or()}</div>
                        <div class="flex-between" style="align-items:flex-start;">
                          <div>
                            <div class="small-text" style="color:var(--accent);font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">${k(G.make)} · ${k(G.year)}</div>
                            <a href="/listings/${P.id}" data-link style="font-size:17px;font-weight:800;color:#ffffff;text-transform:uppercase;">${k(G.model)}</a>
                            <div class="small-text muted">${k(G.variant || "")}</div>
                          </div>
                          <button type="button" class="btn btn-ghost btn-sm cmp-remove-btn" data-id="${P.id}" title="Remove from comparison">✕</button>
                        </div>
                      </th>`;
    }).join("")}
              </tr>
            </thead>
            <tbody>
              ${U.map((P) => `
                    <tr class="${new Set(P.raw).size > 1 ? "cmp-row-diff" : ""}">
                      <td class="cmp-metric-col">${k(P.label)}</td>
                      ${P.values.map((de) => `<td class="tabular">${de}</td>`).join("")}
                    </tr>`).join("")}
            </tbody>
          </table>
        </div>

        ${ux(g)}
      `}
    `, (Q = document.getElementById("cmp-diff-toggle")) == null || Q.addEventListener("change", (P) => {
      l = P.target.checked, f();
    }), n.querySelectorAll(".cmp-slot-select").forEach((P) => {
      P.addEventListener("change", () => {
        const G = [];
        n.querySelectorAll(".cmp-slot-select").forEach((de) => {
          const Z = Number(de.value);
          Z && !G.includes(Z) && G.push(Z);
        }), zs(G), f();
      });
    }), n.querySelectorAll(".cmp-slot-clear-btn").forEach((P) => {
      P.addEventListener("click", () => {
        const G = Number(P.dataset.slot), de = document.getElementById(`cmp-slot-${G}`);
        de && (de.value = "");
        const Z = [];
        n.querySelectorAll(".cmp-slot-select").forEach((re) => {
          const X = Number(re.value);
          X && !Z.includes(X) && Z.push(X);
        }), zs(Z), f();
      });
    }), n.querySelectorAll(".cmp-remove-btn").forEach((P) => {
      P.addEventListener("click", () => {
        const G = Number(P.dataset.id);
        zs(mn().filter((de) => de !== G)), f();
      });
    });
  };
  (m = document.getElementById("cmp-clear-btn")) == null || m.addEventListener("click", () => {
    Wb(), f();
  }), f();
}
const fx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderBikeCompare: px
}, Symbol.toStringTag, { value: "Module" })), mx = Array.from({ length: 22 }, (e, n) => 2026 - n), hx = [
  { value: 500, label: "Up to 1,000 km (~500 km)" },
  { value: 2e3, label: "1,000 – 3,000 km (~2,000 km)" },
  { value: 5e3, label: "3,000 – 7,000 km (~5,000 km)" },
  { value: 8500, label: "7,000 – 10,000 km (~8,500 km)" },
  { value: 12500, label: "10,000 – 15,000 km (~12,500 km)" },
  { value: 18e3, label: "15,000 – 20,000 km (~18,000 km)" },
  { value: 25e3, label: "20,000 – 30,000 km (~25,000 km)" },
  { value: 35e3, label: "30,000 – 45,000 km (~35,000 km)" },
  { value: 5e4, label: "45,000 – 60,000 km (~50,000 km)" },
  { value: 75e3, label: "60,000+ km (~75,000 km)" }
], Sd = [
  75e3,
  1e5,
  125e3,
  15e4,
  175e3,
  2e5,
  245e3,
  275e3,
  3e5,
  35e4,
  4e5,
  5e5,
  65e4,
  85e4,
  1e6,
  125e4,
  15e5,
  18e5,
  22e5,
  26e5,
  3e6,
  35e5,
  5e6
], gx = [
  "Ahmedabad",
  "Bengaluru",
  "Chandigarh",
  "Chennai",
  "Delhi NCR",
  "Gurugram",
  "Hyderabad",
  "Jaipur",
  "Kochi",
  "Kolkata",
  "Mumbai",
  "New Delhi",
  "Pune",
  "Surat"
], jh = {
  bike: [
    { make: "Aprilia", model: "RS 457", variant: "Racing Stripes", asking_price: 41e4 },
    { make: "BMW", model: "G 310 RR", variant: "Style Sport", asking_price: 295e3 },
    { make: "Bajaj", model: "Pulsar NS200", variant: "ABS", asking_price: 102e3 },
    { make: "Ducati", model: "Monster SP", variant: "Ohlins Edition", asking_price: 159e4 },
    { make: "Honda", model: "CB350", variant: "DLX Pro", asking_price: 179e3 },
    { make: "KTM", model: "390 Duke", variant: "Gen-3 LC4c", asking_price: 288e3 },
    { make: "KTM", model: "250 Duke", variant: "Gen-3 SOHC", asking_price: 226e3 },
    { make: "Kawasaki", model: "Ninja ZX-6R", variant: "636 Supersport", asking_price: 1095e3 },
    { make: "Royal Enfield", model: "Classic 350", variant: "Signals Marsh Grey", asking_price: 196e3 },
    { make: "Royal Enfield", model: "Meteor 350", variant: "Supernova", asking_price: 182e3 },
    { make: "Suzuki", model: "Gixxer SF 250", variant: "MotoGP Edition", asking_price: 186e3 },
    { make: "TVS", model: "Apache RTR 160", variant: "4V Dual Disc", asking_price: 94e3 },
    { make: "Triumph", model: "Speed 400", variant: "TR-Series", asking_price: 254e3 },
    { make: "Yamaha", model: "R15 V4", variant: "MotoGP Edition", asking_price: 156e3 }
  ]
};
function vx(e, n) {
  let r = e[0], a = 1 / 0;
  for (const l of e) {
    const o = Math.abs(l - n);
    o < a && (a = o, r = l);
  }
  return r;
}
function yx(e, n) {
  var d;
  const r = e.valuation, a = e.request, l = !!(e.saved && (a != null && a.id)), o = Array.isArray(r.comparables) ? r.comparables : [];
  return `
    <div class="card">
      <div class="flex-between">
        <div>
          <h2 class="h2">Indicative Valuation Result</h2>
          <p class="small-text muted" style="margin:2px 0 0;">
            ${k(a.year)} ${k(a.make)} ${k(a.model)} ${k(a.variant || "")}
          </p>
        </div>
        <div class="flex-row">
          ${l ? nt(`Saved #${a.id}`, "success", "✓") : nt("Guest Preview", "warn", "◐")}
          ${nt(`Confidence: ${r.confidence}`, r.confidence === "medium" ? "info" : "warn", "◐")}
        </div>
      </div>

      ${a.photo_url ? `
        <div style="margin:12px 0;">
          <img src="${k(a.photo_url)}" alt="Uploaded motorcycle reference" style="max-height:170px;border-radius:8px;border:1px solid var(--border);object-fit:contain;background:var(--bg-deep);padding:4px;" />
        </div>` : ""}

      <div class="price-tag" style="font-size:1.55rem;margin:10px 0 6px;color:var(--accent-text);">
        ${xe(r.estimate_low)} – ${xe(r.estimate_high)}
      </div>
      <p class="small-text muted">
        Estimate Date: ${k(r.estimate_date)} • Asking Price: ${xe(a.asking_price)} • Odometer: ${zt(a.odometer_km)}
      </p>

      ${r.asking_assessment ? `<p class="alert alert-info small-text" style="margin:10px 0;">${k(r.asking_assessment)}</p>` : ""}

      <p class="small-text"><strong>Data Basis (${r.comparables_count ?? o.length} comparables):</strong> ${k(r.data_basis)}</p>

      ${o.length ? `
        <div class="table-wrap" style="margin:10px 0 12px;">
          <table>
            <thead>
              <tr>
                <th>Comparable Bike</th>
                <th>Year</th>
                <th>Odometer</th>
                <th>Price</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              ${o.map(
    (f) => `
                <tr>
                  <td>${f.listing_id ? `<a href="/listings/${f.listing_id}" data-link><strong>${k(f.make)} ${k(f.model)}</strong></a>` : `${k(f.make)} ${k(f.model)}`}</td>
                  <td class="tabular">${k(f.year)}</td>
                  <td class="tabular">${zt(f.odometer_km)}</td>
                  <td class="tabular"><strong>${xe(f.price)}</strong></td>
                  <td class="small-text muted">${k(String(f.source || "").replaceAll("_", " "))}</td>
                </tr>`
  ).join("")}
            </tbody>
          </table>
        </div>` : ""}

      <p class="small-text"><strong>Missing / Unverified Factors:</strong></p>
      <ul class="small-text muted" style="padding-left:18px;margin-bottom:10px;">
        ${(r.missing_info || []).map((f) => `<li>${k(f)}</li>`).join("")}
      </ul>
      <div class="alert alert-warn small-text">${k(r.limitations)}</div>

      <div style="border-top:1px solid var(--border);margin-top:14px;padding-top:14px;">
        ${l ? `
          <div class="form-grid" style="margin-bottom:10px;">
            <div class="field">
              <label for="vw-ppi-pkg">PPI Package</label>
              <select id="vw-ppi-pkg">
                <option value="ppi_standard">PPI Standard (${xe(n)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${xe(Math.round(n * 1.4))})</option>
              </select>
            </div>
            <div class="field">
              <label for="vw-ppi-date">Preferred Date</label>
              <input id="vw-ppi-date" type="date" value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
            </div>
          </div>
          <div class="flex-row">
            <button type="button" id="vw-book-ppi-btn" class="btn btn-primary btn-sm">🔍 Book PPI Inspection</button>
            <a href="/bikes?make=${encodeURIComponent(a.make)}" data-link class="btn btn-secondary btn-sm">Browse Similar Bikes</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(a.make)}&model=${encodeURIComponent(a.model)}&year=${encodeURIComponent(a.year)}" data-link class="btn btn-ghost btn-sm">Check Parts</a>
          </div>
        ` : `
          <div class="flex-row">
            <a href="${k(wn())}" data-link class="btn btn-primary btn-sm">Sign In to Save &amp; Book PPI →</a>
            <a href="/bikes?make=${encodeURIComponent(a.make)}" data-link class="btn btn-secondary btn-sm">Browse Similar Bikes</a>
          </div>
        `}
      </div>
    </div>

    ${(d = e.similar_listings) != null && d.length ? `
      <div class="card">
        <h3 class="h3">Similar Platform Motorcycles</h3>
        <div id="vw-similar-grid" class="similar-bikes-grid" style="padding-top:12px;">
          ${e.similar_listings.map(Vu).join("")}
        </div>
      </div>` : ""}
  `;
}
async function bx(e) {
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> External Motorcycle Evaluation</span>
        <h1 class="h1" style="margin-top:10px;">Evaluate a Bike</h1>
        <p class="muted">
          Found a motorcycle offline or on another portal? Enter its details to get an <strong>indicative estimate range</strong>
          (not a certified valuation), inspect real comparable bikes, or book an independent PPI/PDI inspection.
        </p>
      </div>
      <a href="/bikes" data-link class="btn btn-secondary btn-sm">Browse Platform Bikes</a>
    </div>

    <div class="grid grid-2 section-block" style="align-items:start;">
      <form id="vehicle-want-form" class="card form-grid">
        <h2 class="h2 full">External Motorcycle Details</h2>
        <div class="field">
          <label for="vw-cat">Category</label>
          <select id="vw-cat" name="category" required>
            <option value="bike" selected>Motorcycle (2-Wheeler)</option>
          </select>
        </div>
        <div class="field">
          <label for="vw-year">Year</label>
          <select id="vw-year" name="year" required>
            ${mx.map((R) => `<option value="${R}" ${R === 2022 ? "selected" : ""}>${R}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-make">Make</label>
          <select id="vw-make" name="make" required></select>
        </div>
        <div class="field">
          <label for="vw-model">Model</label>
          <select id="vw-model" name="model" required></select>
        </div>
        <div class="field">
          <label for="vw-variant">Variant (optional)</label>
          <select id="vw-variant" name="variant">
            <option value="">-- Any / Standard Variant --</option>
          </select>
        </div>
        <div class="field">
          <label for="vw-km">Odometer (km)</label>
          <select id="vw-km" name="odometer_km" required>
            ${hx.map((R) => `<option value="${R.value}" ${R.value === 8500 ? "selected" : ""}>${k(R.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-price">Seller Asking Price (₹)</label>
          <select id="vw-price" name="asking_price" required>
            ${Sd.map((R, $) => {
    const A = $ === 0 ? `Under ₹1,00,000 (~${xe(R)})` : $ === Sd.length - 1 ? `${xe(R)}+` : xe(R);
    return `<option value="${R}" ${R === 245e3 ? "selected" : ""}>${k(A)}</option>`;
  }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-loc">City / Location</label>
          <select id="vw-loc" name="location" required></select>
        </div>
        <div class="field full">
          <label for="vw-photo">Optional Reference Photo (JPEG/PNG/WEBP${ke.user ? "" : " — sign in to attach"})</label>
          <input id="vw-photo" type="file" accept="image/jpeg,image/png,image/webp" ${ke.user ? "" : "disabled"} />
        </div>
        <div class="field full">
          <label for="vw-notes">Notes</label>
          <textarea id="vw-notes" name="notes" placeholder="Condition notes, known service history, or seller claims"></textarea>
        </div>
        <div class="field full">
          <label style="display:flex;align-items:center;gap:8px;font-weight:500;">
            <input type="checkbox" id="vw-consent" name="seller_contact_consent" style="width:auto;" />
            I have consent to provide seller appointment/contact note for PPI scheduling
          </label>
        </div>
        <div class="field full hidden" id="vw-contact-wrap">
          <label for="vw-contact">Seller Appointment / Contact Note (stored only with consent)</label>
          <input id="vw-contact" name="seller_contact_note" placeholder="Preferred call window or dealership branch" />
        </div>
        <div class="field full">
          <button type="submit" class="btn btn-primary">
            ${ke.user ? "Generate &amp; Save Indicative Estimate" : "Preview Indicative Estimate"}
          </button>
        </div>
      </form>

      <div class="stack">
        <div id="vw-result-box" class="stack">
          <div class="card">
            <h2 class="h2">How Indicative Valuation Works</h2>
            <p class="small-text muted">
              The estimator matches your target motorcycle against approved platform listings and synthetic academic reference points,
              adjusting transparently for age and odometer mileage. Missing condition/document details are flagged explicitly.
            </p>
            ${ke.user ? "" : `
              <div class="alert alert-info small-text" style="margin-top:8px;">
                Visitors can preview instant estimates immediately. <a href="${k(wn())}" data-link><strong>Sign in</strong></a> to save evaluations and convert any request into a PPI booking.
              </div>`}
          </div>
        </div>

        <div id="vw-history-box" class="card">
          <div class="flex-between" style="margin-bottom:8px;">
            <h3 class="h3" style="margin:0;">Your Saved Evaluations</h3>
            ${ke.user ? "" : `<a href="${k(wn())}" data-link class="btn btn-ghost btn-sm">Sign In</a>`}
          </div>
          <div id="vw-history-list" class="small-text muted">
            ${ke.user ? "Loading saved evaluations..." : "Sign in to save evaluations and revisit them anytime."}
          </div>
        </div>
      </div>
    </div>
  `;
  const n = document.getElementById("vw-cat"), r = document.getElementById("vw-make"), a = document.getElementById("vw-model"), l = document.getElementById("vw-variant"), o = document.getElementById("vw-price"), d = document.getElementById("vw-loc");
  let f = [], m = !1, p = 0;
  o.addEventListener("change", () => {
    m = !0;
  });
  const v = (R = []) => {
    var j;
    const $ = d.value || ((j = ke.user) == null ? void 0 : j.city) || "Pune", A = /* @__PURE__ */ new Set([...gx, ...R.filter(Boolean)]);
    A.add($);
    const F = [...A].sort((U, Q) => U.localeCompare(Q));
    d.innerHTML = F.map((U) => `<option value="${k(U)}">${k(U)}</option>`).join(""), d.value = A.has($) ? $ : F[0] || "Pune";
  }, b = () => {
    if (m) return;
    const R = r.value, $ = a.value, A = f.find(
      (F) => F.make === R && F.model === $ && Number(F.asking_price) > 0
    );
    A && (o.value = String(vx(Sd, Number(A.asking_price))));
  }, g = () => {
    const R = l.value, $ = r.value, A = a.value, F = [
      ...new Set(
        f.filter((j) => j.make === $ && j.model === A && j.variant).map((j) => String(j.variant).trim())
      )
    ].sort((j, U) => j.localeCompare(U));
    l.innerHTML = [
      '<option value="">-- Any / Standard Variant --</option>',
      ...F.map((j) => `<option value="${k(j)}">${k(j)}</option>`)
    ].join(""), l.value = F.includes(R) ? R : "";
  }, y = () => {
    const R = a.value, $ = r.value, A = [
      ...new Set(f.filter((F) => F.make === $).map((F) => F.model))
    ].sort((F, j) => F.localeCompare(j));
    a.innerHTML = A.map((F) => `<option value="${k(F)}">${k(F)}</option>`).join(""), A.includes(R) ? a.value = R : $ === "KTM" && A.includes("390 Duke") ? a.value = "390 Duke" : A.length && (a.value = A[0]), g(), b();
  }, C = () => {
    const R = r.value, $ = [...new Set(f.map((A) => A.make))].sort((A, F) => A.localeCompare(F));
    r.innerHTML = $.map((A) => `<option value="${k(A)}">${k(A)}</option>`).join(""), $.includes(R) ? r.value = R : $.includes("KTM") ? r.value = "KTM" : $.length && (r.value = $[0]), y();
  }, L = async (R) => {
    const $ = ++p, A = jh[R] || jh.bike;
    f = [...A], C();
    try {
      const F = await ce(`/api/listings?category=${encodeURIComponent(R)}&page_size=100`);
      if ($ !== p || !e.isConnected) return;
      const j = (F.items || []).map((Q) => ({
        make: Q.vehicle.make,
        model: Q.vehicle.model,
        variant: Q.vehicle.variant || "",
        asking_price: Number(Q.asking_price) || 0,
        city: Q.vehicle.city || ""
      })), U = /* @__PURE__ */ new Map();
      [...j, ...A].forEach((Q) => {
        const P = `${Q.make.toLowerCase()}|${Q.model.toLowerCase()}|${String(Q.variant || "").toLowerCase()}`;
        U.has(P) || U.set(P, Q);
      }), f = [...U.values()], v(j.map((Q) => Q.city)), C();
    } catch {
    }
  };
  v(), L(n.value), n.addEventListener("change", () => {
    m = !1, L(n.value);
  }), r.addEventListener("change", y), a.addEventListener("change", () => {
    g(), b();
  });
  const M = document.getElementById("vw-consent"), N = document.getElementById("vw-contact-wrap");
  M.addEventListener("change", () => {
    N.classList.toggle("hidden", !M.checked);
  });
  const x = (R) => {
    const $ = document.getElementById("vw-similar-grid");
    $ && (Fu($), Bu($));
    const A = document.getElementById("vw-book-ppi-btn");
    A && (R != null && R.id) && A.addEventListener("click", () => {
      ot(A, async () => {
        var F, j;
        try {
          const U = ((F = document.getElementById("vw-ppi-pkg")) == null ? void 0 : F.value) || "ppi_standard", Q = ((j = document.getElementById("vw-ppi-date")) == null ? void 0 : j.value) || new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10), P = await ce("/api/inspections/bookings", {
            method: "POST",
            body: {
              vehicle_request_id: R.id,
              package_type: U,
              preferred_date: Q,
              location: R.location,
              notes: `External vehicle evaluation #${R.id}: ${R.year} ${R.make} ${R.model}`,
              payment_method: "simulated_upi"
            }
          });
          ne(`Simulated PPI Booking #${P.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${P.booking.id}`);
        } catch (U) {
          ne(U.message, "error");
        }
      });
    });
  }, S = (R) => {
    const $ = document.getElementById("vw-result-box"), A = ke.publicSettings.inspection_fee_bike;
    $.innerHTML = yx(R, A), x(R.request);
  }, T = async () => {
    if (!ke.user) return;
    const R = document.getElementById("vw-history-list");
    try {
      const $ = await ce("/api/vehicle-want");
      if (!$.requests.length) {
        R.textContent = "No saved evaluations yet. Submit the form to generate one.";
        return;
      }
      R.innerHTML = $.requests.map(
        (A) => `
          <div style="border-top:1px solid var(--border);padding:10px 0;" class="flex-between">
            <div>
              <strong>${k(A.year)} ${k(A.make)} ${k(A.model)}</strong> — Asking ${xe(A.asking_price)}
              <div class="small-text muted">
                Indicative: ${xe(A.estimate_low)} – ${xe(A.estimate_high)} (${Tn(A.estimate_date)})
              </div>
              <div style="margin-top:4px;">${nt(A.status.replaceAll("_", " "), A.status === "inspection_requested" ? "success" : "info", "•")}</div>
            </div>
            <div class="flex-row">
              <button type="button" class="btn btn-secondary btn-sm vw-view-btn" data-id="${A.id}">Open</button>
              <button type="button" class="btn btn-ghost btn-sm vw-del-btn" data-id="${A.id}" title="Delete evaluation">✕</button>
            </div>
          </div>`
      ).join(""), R.querySelectorAll(".vw-view-btn").forEach((A) => {
        A.addEventListener("click", async () => {
          try {
            const F = await ce(`/api/vehicle-want/${A.dataset.id}`);
            S(F);
          } catch (F) {
            ne(F.message, "error");
          }
        });
      }), R.querySelectorAll(".vw-del-btn").forEach((A) => {
        A.addEventListener("click", async () => {
          try {
            await ce(`/api/vehicle-want/${A.dataset.id}`, { method: "DELETE" }), ne("Evaluation removed.", "info"), T();
          } catch (F) {
            ne(F.message, "error");
          }
        });
      });
    } catch {
      R.textContent = "Unable to load evaluation history.";
    }
  };
  await T();
  const E = document.getElementById("vehicle-want-form");
  E.addEventListener("submit", (R) => {
    R.preventDefault(), ot(E, async () => {
      const $ = new FormData(E), A = {
        category: $.get("category"),
        make: $.get("make"),
        model: $.get("model"),
        variant: $.get("variant") || null,
        year: Number($.get("year")),
        odometer_km: Number($.get("odometer_km")),
        asking_price: Number($.get("asking_price")),
        location: $.get("location"),
        notes: $.get("notes") || null,
        seller_contact_consent: M.checked,
        seller_contact_note: $.get("seller_contact_note") || null,
        photo_file_id: null
      };
      try {
        if (!ke.user) {
          const U = await ce("/api/vehicle-want/preview", { method: "POST", body: A });
          S(U), ne("Indicative valuation preview generated!", "success");
          return;
        }
        const F = document.getElementById("vw-photo");
        if (F.files && F.files[0]) {
          const U = await vs(F.files[0], "private_doc", "vehicle_request");
          A.photo_file_id = U.file.id;
        }
        const j = await ce("/api/vehicle-want", { method: "POST", body: A });
        S(j), ne("Evaluation saved!", "success"), T();
      } catch (F) {
        ne(F.message, "error");
      }
    });
  });
}
const kx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderVehicleWant: bx
}, Symbol.toStringTag, { value: "Module" }));
async function xx(e) {
  if (!ke.user) {
    e.innerHTML = sn(
      "Sign in to manage Pre-Purchase Inspections (PPI/PDI)",
      "Customers, inspectors, garage partners, and admins can track inspection bookings, 12-section checklists, evidence, and PDF reports.",
      `<a href="${k(wn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const n = new URLSearchParams(window.location.search);
  let r = n.get("booking") ? Number(n.get("booking")) : null, a = 0;
  const l = Nt("inspector", "garage_partner", "admin");
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Diagnostics &amp; Evidence</span>
        <h1 class="h1" style="margin-top:10px;">Pre-Purchase Inspections (PPI / PDI)</h1>
        <p class="muted">12-section component checklist, photo evidence, repair estimates, and admin-reviewed BUY / NEGOTIATE / AVOID reports.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="mine">My Bookings</button>
        ${l ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="assigned">Assigned to Me</button>' : ""}
        ${Nt("admin") ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="all">All Bookings (Admin)</button>' : ""}
      </div>
    </div>

    <div class="alert alert-warn section-block small-text">
      <strong>Inspection Integrity Policy:</strong> Items marked <code>not_tested</code> or <code>not_checked</code> NEVER count as passed.
      A visual inspection is not a full mechanical diagnosis and cannot guarantee hidden defects do not exist.
    </div>

    <div class="inspections-layout">
      <div class="card">
        <h2 class="h3">Inspection Bookings</h2>
        <div id="insp-list" class="stack"><div class="spinner"></div></div>
      </div>
      <div id="insp-detail" class="card">
        <p class="muted">Select an inspection booking on the left to view checklist findings, evidence, and report.</p>
      </div>
    </div>
  `;
  let o = Nt("inspector", "garage_partner") && !Nt("admin") ? "assigned" : "mine";
  const d = () => {
    e.querySelectorAll(".scope-tab").forEach((p) => {
      const v = p.dataset.scope === o;
      p.classList.toggle("btn-primary", v), p.classList.toggle("btn-secondary", !v), p.setAttribute("aria-pressed", String(v));
    }), e.querySelectorAll(".insp-item-btn").forEach((p) => {
      const v = Number(p.dataset.id) === Number(r);
      p.classList.toggle("active", v), p.setAttribute("aria-pressed", String(v)), v ? p.setAttribute("aria-current", "true") : p.removeAttribute("aria-current");
    });
  }, f = async (p = !1) => {
    const v = document.getElementById("insp-list"), b = document.getElementById("insp-detail");
    d();
    try {
      const g = await ce(`/api/inspections/bookings?scope=${o}`);
      if (!g.bookings.length) {
        r = null, v.innerHTML = `<p class="small-text muted">No bookings in '${k(o)}' view. Book a PPI from any motorcycle listing or Evaluate a Bike.</p>`, !p && b && (delete b.dataset.loaded, b.classList.remove("is-loading"), b.innerHTML = '<p class="muted">No inspection bookings found in this view.</p>');
        return;
      }
      (!r || !g.bookings.some((y) => Number(y.id) === Number(r))) && (p || (r = Number(g.bookings[0].id))), v.innerHTML = g.bookings.map(
        (y) => `
          <button type="button" class="insp-item-btn${Number(y.id) === Number(r) ? " active" : ""}" data-id="${y.id}" aria-pressed="${Number(y.id) === Number(r) ? "true" : "false"}">
            <div class="flex-between">
              <strong>#${y.id} • ${k(y.year)} ${k(y.make)} ${k(y.model)}</strong>
              ${bt(y.status)}
            </div>
            <div class="small-text muted">${k(y.location)} • Preferred: ${Tn(y.preferred_date)}</div>
            <div class="small-text muted">Fee: ${xe(y.fee_amount)} (${k(y.payment_status)})</div>
          </button>`
      ).join(""), v.querySelectorAll(".insp-item-btn").forEach((y) => {
        y.addEventListener("click", () => m(y.dataset.id));
      }), d(), !p && r && await m(r);
    } catch (g) {
      v.innerHTML = `<div class="alert alert-danger">${k(g.message)}</div>`;
    }
  }, m = async (p) => {
    const v = document.getElementById("insp-detail");
    r = Number(p), d();
    const b = ++a;
    v.dataset.loaded === "1" ? v.classList.add("is-loading") : v.innerHTML = '<div class="spinner"></div>';
    try {
      const g = await ce(`/api/inspections/bookings/${p}`);
      if (b !== a) return;
      v.classList.remove("is-loading"), v.dataset.loaded = "1";
      const y = g.booking, C = g.vehicle, L = g.assignments[0] || null, M = Nt("admin") || L && L.assignee_user_id === ke.user.id && (L.assignee_type !== "garage_partner" || L.acceptance_state === "accepted"), N = L && L.assignee_user_id === ke.user.id && L.acceptance_state === "pending", x = g.report ? `
          <div class="alert ${g.report.recommendation === "BUY" ? "alert-success" : g.report.recommendation === "AVOID" ? "alert-danger" : "alert-warn"}">
            <div class="flex-between">
              <div>
                <strong>Recommendation: ${k(g.report.recommendation)}</strong> (Report v${g.report.version} • ${k(g.report.report_date)})
              </div>
              ${bt(g.report.review_status)}
            </div>
            <p style="margin-top:6px;">${k(g.report.recommendation_reasons)}</p>
            <p class="small-text">
              <strong>Estimated Repair Band:</strong> ${xe(g.report.repair_total_low)} – ${xe(g.report.repair_total_high)}<br/>
              <strong>Assumptions:</strong> ${k(g.report.repair_assumptions)}
            </p>
            ${g.report.market_val_low !== null ? `
              <p class="small-text">
                <strong>Market Range:</strong> ${xe(g.report.market_val_low)} – ${xe(g.report.market_val_high)}
                | <strong>Negotiation Band:</strong> ${xe(g.report.negotiation_low)} – ${xe(g.report.negotiation_high)}<br/>
                <em>Basis: ${k(g.report.valuation_basis)}</em>
              </p>` : `<p class="small-text"><em>${k(g.report.valuation_basis || "Market valuation omitted due to sparse comparables.")}</em></p>`}
            <p class="small-text"><strong>Limitations:</strong> ${k(g.report.limitations)}</p>
            <a href="/api/inspections/bookings/${y.id}/report.pdf" target="_blank" class="btn btn-secondary btn-sm">⬇ Download PDF Report</a>
          </div>` : `<div class="alert alert-info small-text">
             ${g.pending_report_count > 0 ? "An inspection report was submitted and is awaiting admin review/approval." : "No formal report submitted yet."}
           </div>`;
      v.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">Booking #${y.id} — ${k(C.year)} ${k(C.make)} ${k(C.model)}</h2>
            <p class="small-text muted">${zt(C.odometer_km)} • ${k(y.location)} • Customer: ${k(g.customer.full_name)}</p>
          </div>
          ${bt(y.status)}
        </div>

        ${L ? `
          <div class="alert alert-info small-text" style="margin-bottom:10px;">
            <strong>Assigned To:</strong> ${k(L.assignee_name)} (${k(L.assignee_type)}) —
            Acceptance: ${bt(L.acceptance_state)}
            ${N ? `
              <div class="flex-row" style="margin-top:8px;">
                <button type="button" class="btn btn-success btn-sm" id="btn-accept-assign">Accept Assignment</button>
                <button type="button" class="btn btn-danger btn-sm" id="btn-reject-assign">Reject Assignment</button>
              </div>` : ""}
          </div>` : '<div class="alert alert-warn small-text" style="margin-bottom:10px;">Awaiting admin assignment to an inspector or garage partner.</div>'}

        ${x}

        <div class="flex-between" style="margin:14px 0 8px;">
          <h3 class="h3">12-Section Checklist (${g.checklist_summary.checked}/${g.checklist_summary.total} checked, ${g.checklist_summary.not_tested_or_unchecked} not tested)</h3>
        </div>

        <form id="checklist-form" class="stack">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Component</th>
                  <th>State</th>
                  <th>Condition</th>
                  <th>Severity</th>
                  <th>Repair Est (₹)</th>
                  <th>Defect / Remarks</th>
                </tr>
              </thead>
              <tbody>
                ${g.checklist.map(
        (S) => `
                  <tr data-key="${k(S.item_key)}">
                    <td><strong>${k(S.item_label)}</strong><div class="small-text muted">${k(S.section.replaceAll("_", " "))}</div></td>
                    <td>
                      <select class="ck-state" ${M ? "" : "disabled"}>
                        <option value="not_tested" ${S.state === "not_tested" ? "selected" : ""}>not_tested</option>
                        <option value="not_checked" ${S.state === "not_checked" ? "selected" : ""}>not_checked</option>
                        <option value="not_applicable" ${S.state === "not_applicable" ? "selected" : ""}>not_applicable</option>
                        <option value="checked" ${S.state === "checked" ? "selected" : ""}>checked</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-cond" ${M ? "" : "disabled"}>
                        <option value="na" ${S.condition_rating === "na" ? "selected" : ""}>na</option>
                        <option value="good" ${S.condition_rating === "good" ? "selected" : ""}>good</option>
                        <option value="fair" ${S.condition_rating === "fair" ? "selected" : ""}>fair</option>
                        <option value="attention" ${S.condition_rating === "attention" ? "selected" : ""}>attention</option>
                        <option value="critical" ${S.condition_rating === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-sev" ${M ? "" : "disabled"}>
                        <option value="none" ${S.severity === "none" ? "selected" : ""}>none</option>
                        <option value="minor" ${S.severity === "minor" ? "selected" : ""}>minor</option>
                        <option value="moderate" ${S.severity === "moderate" ? "selected" : ""}>moderate</option>
                        <option value="major" ${S.severity === "major" ? "selected" : ""}>major</option>
                        <option value="critical" ${S.severity === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td style="min-width:130px;">
                      <input type="number" class="ck-low" value="${S.repair_est_low}" min="0" placeholder="Min" style="width:60px;" ${M ? "" : "disabled"} />
                      <input type="number" class="ck-high" value="${S.repair_est_high}" min="0" placeholder="Max" style="width:60px;" ${M ? "" : "disabled"} />
                    </td>
                    <td style="min-width:160px;">
                      <input type="text" class="ck-defect" value="${k(S.defect_description || S.remarks || "")}" placeholder="Findings / remarks" ${M ? "" : "disabled"} />
                    </td>
                  </tr>`
      ).join("")}
              </tbody>
            </table>
          </div>
          ${M ? '<button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Save Checklist Progress</button>' : ""}
        </form>

        <div class="section-block" style="margin-top:16px;">
          <h3 class="h3">Photo Evidence (${g.evidence.length})</h3>
          <div class="grid grid-3" style="margin-bottom:10px;">
            ${g.evidence.map(
        (S) => `
              <div class="card" style="padding:8px;">
                <img src="${k(S.url)}" alt="${k(S.caption)}" style="width:100%;height:110px;object-fit:cover;border-radius:6px;" />
                <div class="small-text" style="margin-top:4px;">${k(S.caption)}</div>
              </div>`
      ).join("") || '<p class="small-text muted">No evidence uploaded yet.</p>'}
          </div>
          ${M ? `
            <form id="evidence-form" class="flex-row">
              <input type="file" id="ev-file" accept="image/jpeg,image/png,image/webp" required />
              <input type="text" id="ev-caption" placeholder="Caption linked to finding" required style="padding:6px 10px;border:1px solid var(--border-strong);border-radius:6px;" />
              <button type="submit" class="btn btn-secondary btn-sm">Upload Evidence</button>
            </form>` : ""}
        </div>

        ${M ? `
          <form id="submit-report-form" class="card" style="background:var(--surface-alt);margin-top:14px;">
            <h3 class="h3">Submit / Update PPI Report for Admin Approval</h3>
            <div class="form-grid">
              <div class="field">
                <label for="rep-rec">Recommendation</label>
                <select id="rep-rec" name="recommendation">
                  <option value="BUY">BUY</option>
                  <option value="NEGOTIATE" selected>NEGOTIATE</option>
                  <option value="AVOID">AVOID</option>
                </select>
              </div>
              <div class="field full">
                <label for="rep-reasons">Reasons &amp; Key Findings</label>
                <textarea id="rep-reasons" name="recommendation_reasons" required placeholder="Summarize verified strengths, defects, and items not tested"></textarea>
              </div>
              <div class="field full">
                <label for="rep-assump">Repair Estimate Assumptions</label>
                <input id="rep-assump" name="repair_assumptions" required value="Estimates based on aftermarket/OEM workshop parts & local labour bands." />
              </div>
              <div class="field full">
                <button type="submit" class="btn btn-primary btn-sm">Submit Report Version</button>
              </div>
            </div>
          </form>` : ""}
      `, N && (v.querySelector("#btn-accept-assign").addEventListener("click", async () => {
        try {
          await ce(`/api/inspections/bookings/${y.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "accepted", response_note: "Accepted by partner" }
          }), ne("Assignment accepted!", "success"), await m(y.id), f(!0);
        } catch (S) {
          ne(S.message, "error");
        }
      }), v.querySelector("#btn-reject-assign").addEventListener("click", async () => {
        try {
          await ce(`/api/inspections/bookings/${y.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "rejected", response_note: "Unavailable for slot" }
          }), ne("Assignment rejected.", "info"), await m(y.id), f(!0);
        } catch (S) {
          ne(S.message, "error");
        }
      })), M && (v.querySelector("#checklist-form").addEventListener("submit", async (S) => {
        S.preventDefault(), await ot(S.target, async () => {
          const T = [];
          v.querySelectorAll("tbody tr[data-key]").forEach((E) => {
            T.push({
              item_key: E.dataset.key,
              state: E.querySelector(".ck-state").value,
              condition_rating: E.querySelector(".ck-cond").value,
              severity: E.querySelector(".ck-sev").value,
              repair_est_low: Number(E.querySelector(".ck-low").value || 0),
              repair_est_high: Number(E.querySelector(".ck-high").value || 0),
              defect_description: E.querySelector(".ck-defect").value || null
            });
          });
          try {
            await ce(`/api/inspections/bookings/${y.id}/checklist`, { method: "PUT", body: { items: T } }), ne("Checklist saved! (Untested items remain strictly marked not passed.)", "success"), await m(y.id), f(!0);
          } catch (E) {
            ne(E.message, "error");
          }
        });
      }), v.querySelector("#evidence-form").addEventListener("submit", async (S) => {
        S.preventDefault(), await ot(S.target, async () => {
          const T = v.querySelector("#ev-file").files[0], E = v.querySelector("#ev-caption").value;
          try {
            const R = await vs(T, "inspection_evidence", "inspection_booking", y.id);
            await ce(`/api/inspections/bookings/${y.id}/evidence`, {
              method: "POST",
              body: { file_id: R.file.id, caption: E }
            }), ne("Evidence photo uploaded!", "success"), await m(y.id);
          } catch (R) {
            ne(R.message, "error");
          }
        });
      }), v.querySelector("#submit-report-form").addEventListener("submit", async (S) => {
        S.preventDefault(), await ot(S.target, async () => {
          const T = new FormData(S.target);
          try {
            await ce(`/api/inspections/bookings/${y.id}/report`, {
              method: "POST",
              body: {
                recommendation: T.get("recommendation"),
                recommendation_reasons: T.get("recommendation_reasons"),
                repair_assumptions: T.get("repair_assumptions")
              }
            }), ne("Report submitted for admin approval!", "success"), await m(y.id), f(!0);
          } catch (E) {
            ne(E.message, "error");
          }
        });
      }));
    } catch (g) {
      if (b !== a) return;
      v.classList.remove("is-loading"), delete v.dataset.loaded, v.innerHTML = `<div class="alert alert-danger">${k(g.message)}</div>`;
    }
  };
  e.querySelectorAll(".scope-tab").forEach((p) => {
    p.addEventListener("click", () => {
      o = p.dataset.scope, r = null, f();
    });
  }), await f();
}
const wx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderInspections: xx
}, Symbol.toStringTag, { value: "Module" })), _x = Array.from({ length: 22 }, (e, n) => 2026 - n), Sx = [
  { value: 0, label: "Brand New (0 km)" },
  { value: 500, label: "Up to 1,000 km (~500 km)" },
  { value: 1500, label: "1,000 – 2,500 km (~1,500 km)" },
  { value: 2500, label: "2,500 – 4,000 km (~2,500 km)" },
  { value: 4500, label: "4,000 – 6,000 km (~4,500 km)" },
  { value: 7500, label: "6,000 – 10,000 km (~7,500 km)" },
  { value: 1e4, label: "10,000 – 15,000 km (~10,000 km)" },
  { value: 15e3, label: "15,000 – 20,000 km (~15,000 km)" },
  { value: 2e4, label: "20,000 – 30,000 km (~20,000 km)" },
  { value: 3e4, label: "30,000 – 45,000 km (~30,000 km)" },
  { value: 45e3, label: "45,000 – 60,000 km (~45,000 km)" },
  { value: 6e4, label: "60,000+ km (~60,000 km)" }
], $x = [
  75e3,
  1e5,
  125e3,
  15e4,
  175e3,
  2e5,
  245e3,
  275e3,
  3e5,
  35e4,
  4e5,
  5e5,
  65e4,
  85e4,
  1e6,
  125e4,
  15e5,
  18e5,
  22e5,
  26e5,
  3e6,
  35e5
], Cx = [
  "Ahmedabad",
  "Bengaluru",
  "Chandigarh",
  "Chennai",
  "Delhi NCR",
  "Gurugram",
  "Hyderabad",
  "Jaipur",
  "Kochi",
  "Kolkata",
  "Mumbai",
  "New Delhi",
  "Pune",
  "Surat"
], Ex = [
  { make: "Aprilia", model: "RS 457", variant: "Racing Stripes", engine_spec: "457 cc Parallel-Twin · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "BMW", model: "G 310 RR", variant: "Style Sport", engine_spec: "312 cc Single · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Ducati", model: "Monster SP", variant: "Ohlins Edition", engine_spec: "937 cc Testastretta 11° · 6-Speed DQS", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Honda", model: "CB350RS", variant: "New Hue Edition", engine_spec: "348 cc Single · 5-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "KTM", model: "390 Duke", variant: "Gen-3 LC4c", engine_spec: "399 cc LC4c · 6-Speed QS", fuel_type: "Petrol", transmission: "Manual" },
  { make: "KTM", model: "250 Duke", variant: "Gen-3 SOHC", engine_spec: "249 cc Single · 6-Speed QS+", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Kawasaki", model: "Ninja ZX-6R", variant: "636 Supersport", engine_spec: "636 cc Inline-4 · 6-Speed KQS", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Royal Enfield", model: "Classic 350", variant: "Signals Marsh Grey", engine_spec: "349 cc J-Series · 5-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Suzuki", model: "Gixxer SF 250", variant: "MotoGP Edition", engine_spec: "249 cc SOCS · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Triumph", model: "Speed 400", variant: "TR-Series", engine_spec: "398 cc TR-Series · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Yamaha", model: "YZF-R15M", variant: "World GP / Carbon", engine_spec: "155 cc VVA · 6-Speed QS", fuel_type: "Petrol", transmission: "Manual" }
];
function Mx() {
  const e = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
  return [
    { value: e(0), label: `Today (${e(0)})` },
    { value: e(30), label: `1 Month Ago (${e(30)})` },
    { value: e(90), label: `3 Months Ago (${e(90)})` },
    { value: e(180), label: `6 Months Ago (${e(180)})` },
    { value: e(365), label: `1 Year Ago (${e(365)})` },
    { value: e(730), label: `2 Years Ago (${e(730)})` },
    { value: e(1095), label: `3 Years Ago (${e(1095)})` },
    { value: e(1460), label: `4 Years Ago (${e(1460)})` },
    { value: e(1825), label: `5 Years Ago (${e(1825)})` }
  ];
}
function xn(e, n, r = n) {
  if (!e) return;
  const a = String(n ?? "");
  if (a && !Array.from(e.options).some((l) => l.value === a)) {
    const l = document.createElement("option");
    l.value = a, l.textContent = r || a, e.appendChild(l);
  }
  e.value = a;
}
async function Px(e) {
  if (!ke.user) {
    e.innerHTML = sn(
      "Sign in to access My Garage",
      "Manage your motorcycles, service records, maintenance reminders, fuel/repair expenses, RC/Insurance/PUC documents, and shareable resale summaries.",
      `<a href="${k(wn())}" data-link class="btn btn-primary">Sign In / Register</a>`
    );
    return;
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Ownership &amp; Maintenance</span>
        <h1 class="h1" style="margin-top:10px;">My Bike Garage</h1>
        <p class="muted">Complete motorcycle ownership dashboard: bike health, service history, parts replacements, reminders, expenses &amp; documents.</p>
      </div>
      <button type="button" id="btn-add-garage-vehicle" class="btn btn-primary">+ Add Motorcycle to Garage</button>
    </div>
    <div id="garage-root"><div class="state-box"><div class="spinner"></div><p>Loading your motorcycles...</p></div></div>
  `;
  let n = null, r = !1;
  const a = async () => {
    var b, g;
    let o = [];
    try {
      o = (await ce("/api/listings?category=bike&page_size=100")).items || [];
    } catch {
      o = [];
    }
    const d = [
      ...o.map((y) => ({
        make: y.vehicle.make,
        model: y.vehicle.model,
        variant: y.vehicle.variant || "",
        engine_spec: y.vehicle.engine_spec || "",
        fuel_type: y.vehicle.fuel_type || "Petrol",
        transmission: y.vehicle.transmission || "Manual",
        city: y.vehicle.city || ""
      })),
      ...Ex
    ], f = [
      .../* @__PURE__ */ new Set([
        ...Cx,
        ...d.map((y) => y.city).filter(Boolean),
        ...(b = ke.user) != null && b.city ? [ke.user.city] : []
      ])
    ].sort((y, C) => y.localeCompare(C)), m = f.includes((g = ke.user) == null ? void 0 : g.city) ? ke.user.city : "Pune", p = [...new Set(d.map((y) => y.engine_spec).filter(Boolean))].sort((y, C) => y.localeCompare(C)), v = Mx();
    wt(
      "Add Motorcycle to My Garage",
      `
      <form id="add-gv-form" class="form-grid">
        <div class="field full">
          <label for="gv-import-listing">Quick Import from Platform Marketplace (Optional)</label>
          <select id="gv-import-listing" name="listing_id">
            <option value="">-- Enter external motorcycle via dropdowns below --</option>
            ${o.map(
        (y) => `<option value="${y.id}" data-make="${k(y.vehicle.make)}" data-model="${k(y.vehicle.model)}" data-variant="${k(y.vehicle.variant || "")}" data-year="${y.vehicle.year}" data-odo="${y.vehicle.odometer_km}" data-fuel="${k(y.vehicle.fuel_type)}" data-trans="${k(y.vehicle.transmission)}" data-engine="${k(y.vehicle.engine_spec || "")}" data-price="${y.asking_price}" data-city="${k(y.vehicle.city || "")}">
                  ${k(y.vehicle.year)} ${k(y.vehicle.make)} ${k(y.vehicle.model)} (${xe(y.asking_price)})
                </option>`
      ).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-cat">Category</label>
          <select id="gv-cat" name="category" required>
            <option value="bike" selected>Motorcycle (2-Wheeler)</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-year">Year</label>
          <select id="gv-year" name="year" required>
            ${_x.map((y) => `<option value="${y}" ${y === 2023 ? "selected" : ""}>${y}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-make">Make</label>
          <select id="gv-make" name="make" required></select>
        </div>
        <div class="field">
          <label for="gv-model">Model</label>
          <select id="gv-model" name="model" required></select>
        </div>
        <div class="field">
          <label for="gv-variant">Variant</label>
          <select id="gv-variant" name="variant">
            <option value="">-- Any / Standard Variant --</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-engine">Engine / CC</label>
          <select id="gv-engine" name="engine_spec">
            <option value="">-- Select Engine / CC --</option>
            ${p.map((y) => `<option value="${k(y)}">${k(y)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-odo">Current Odometer (km)</label>
          <select id="gv-odo" name="current_odometer" required>
            ${Sx.map((y) => `<option value="${y.value}" ${y.value === 4500 ? "selected" : ""}>${k(y.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-fuel">Fuel</label>
          <select id="gv-fuel" name="fuel_type" required>
            <option value="Petrol" selected>Petrol</option>
            <option value="Electric">Electric</option>
            <option value="Flex-Fuel / E20">Flex-Fuel / E20</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-trans">Transmission</label>
          <select id="gv-trans" name="transmission" required>
            <option value="Manual" selected>Manual</option>
            <option value="Automatic">Automatic / DCT</option>
            <option value="CVT">CVT</option>
            <option value="Single-Speed">Single-Speed (Electric)</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-city">City</label>
          <select id="gv-city" name="city">
            ${f.map((y) => `<option value="${k(y)}" ${y === m ? "selected" : ""}>${k(y)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-price">Purchase Price (₹, optional)</label>
          <select id="gv-price" name="purchase_price">
            <option value="">-- Optional: Select Purchase Price --</option>
            ${$x.map((y, C) => {
        const L = C === 0 ? `Under ₹1,00,000 (~${xe(y)})` : xe(y);
        return `<option value="${y}">${k(L)}</option>`;
      }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-pdate">Purchase Date (optional)</label>
          <select id="gv-pdate" name="purchase_date">
            <option value="">-- Optional: Select Purchase Date --</option>
            ${v.map((y) => `<option value="${k(y.value)}">${k(y.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field full"><label for="gv-nick">Nickname (optional)</label><input id="gv-nick" name="nickname" placeholder="e.g. Weekend Canyon Bike" /></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Add Motorcycle &amp; Generate Smart Reminders</button></div>
      </form>
      `,
      (y) => {
        const C = y.querySelector("#gv-import-listing"), L = y.querySelector("#gv-make"), M = y.querySelector("#gv-model"), N = y.querySelector("#gv-variant"), x = y.querySelector("#gv-engine"), S = y.querySelector("#gv-year"), T = y.querySelector("#gv-odo"), E = y.querySelector("#gv-fuel"), R = y.querySelector("#gv-trans"), $ = y.querySelector("#gv-city"), A = y.querySelector("#gv-price"), F = () => {
          const P = L.value, G = M.value, de = d.filter((X) => X.make === P && X.model === G), Z = [...new Set(de.map((X) => X.variant).filter(Boolean))].sort((X, se) => X.localeCompare(se));
          N.innerHTML = [
            '<option value="">-- Any / Standard Variant --</option>',
            ...Z.map((X) => `<option value="${k(X)}">${k(X)}</option>`)
          ].join(""), Z.length && (N.value = Z[0]);
          const re = de[0];
          re != null && re.engine_spec && xn(x, re.engine_spec), re != null && re.fuel_type && xn(E, re.fuel_type), re != null && re.transmission && xn(R, re.transmission);
        }, j = () => {
          const P = L.value, G = [...new Set(d.filter((de) => de.make === P).map((de) => de.model))].sort((de, Z) => de.localeCompare(Z));
          M.innerHTML = G.map((de) => `<option value="${k(de)}">${k(de)}</option>`).join(""), P === "KTM" && G.includes("390 Duke") ? M.value = "390 Duke" : G.length && (M.value = G[0]), F();
        }, U = [...new Set(d.map((P) => P.make))].sort((P, G) => P.localeCompare(G));
        L.innerHTML = U.map((P) => `<option value="${k(P)}">${k(P)}</option>`).join(""), L.value = U.includes("KTM") ? "KTM" : U[0] || "", j(), L.addEventListener("change", () => {
          C && (C.value = ""), j();
        }), M.addEventListener("change", () => {
          C && (C.value = ""), F();
        }), [N, x, S, E, R, $].forEach((P) => {
          P.addEventListener("change", () => {
            C && (C.value = "");
          });
        }), C && C.addEventListener("change", () => {
          const P = C.selectedOptions[0];
          !P || !P.value || (xn(L, P.dataset.make || ""), j(), xn(M, P.dataset.model || ""), F(), P.dataset.variant && xn(N, P.dataset.variant), P.dataset.year && xn(S, P.dataset.year), P.dataset.odo && xn(T, P.dataset.odo, `${Number(P.dataset.odo).toLocaleString("en-IN")} km (Listing Odometer)`), P.dataset.fuel && xn(E, P.dataset.fuel), P.dataset.trans && xn(R, P.dataset.trans), P.dataset.engine && xn(x, P.dataset.engine), P.dataset.price && xn(A, P.dataset.price, `${xe(P.dataset.price)} (Listing Price)`), P.dataset.city && xn($, P.dataset.city));
        });
        const Q = y.querySelector("#add-gv-form");
        Q.addEventListener("submit", (P) => {
          P.preventDefault(), ot(Q, async () => {
            const G = new FormData(Q), de = G.get("listing_id");
            try {
              n = (await ce("/api/garage/vehicles", {
                method: "POST",
                body: de ? {
                  listing_id: Number(de),
                  current_odometer: Number(G.get("current_odometer")),
                  purchase_price: G.get("purchase_price") ? Number(G.get("purchase_price")) : null,
                  purchase_date: G.get("purchase_date") || null,
                  nickname: G.get("nickname") || null
                } : {
                  category: G.get("category"),
                  year: Number(G.get("year")),
                  make: G.get("make"),
                  model: G.get("model"),
                  variant: G.get("variant") || null,
                  engine_spec: G.get("engine_spec") || null,
                  current_odometer: Number(G.get("current_odometer")),
                  fuel_type: G.get("fuel_type"),
                  transmission: G.get("transmission"),
                  city: G.get("city") || null,
                  purchase_price: G.get("purchase_price") ? Number(G.get("purchase_price")) : null,
                  purchase_date: G.get("purchase_date") || null,
                  nickname: G.get("nickname") || null
                }
              })).garage_vehicle.id, ft(), ne("Motorcycle added with smart maintenance reminders!", "success"), l();
            } catch (Z) {
              ne(Z.message, "error");
            }
          });
        });
      }
    );
  }, l = async () => {
    var d, f, m;
    const o = document.getElementById("garage-root");
    try {
      const p = await ce("/api/garage/vehicles");
      if (!p.vehicles.length) {
        o.innerHTML = sn(
          "Your garage is empty",
          "Add a motorcycle you own or import any platform bike to track services, reminders, expenses, and documents.",
          '<button type="button" id="btn-empty-add-gv" class="btn btn-primary btn-sm">+ Add Motorcycle to Garage</button>'
        ), (d = o.querySelector("#btn-empty-add-gv")) == null || d.addEventListener("click", a);
        return;
      }
      (!n || !p.vehicles.some((x) => x.garage_vehicle.id === n)) && (n = p.vehicles[0].garage_vehicle.id);
      const v = p.vehicles.find((x) => x.garage_vehicle.id === n), b = v.garage_vehicle, g = v.vehicle, y = v.ownership_cost, C = v.health_summary, L = b.share_token ? `${window.location.origin}/garage/shared/${b.share_token}` : "", M = r ? v.expenses : v.expenses.slice(0, 5), N = ke.publicSettings.inspection_fee_bike || 699;
      o.innerHTML = `
        <div class="flex-row section-block">
          ${p.vehicles.map((x) => {
        const S = x.garage_vehicle, T = x.vehicle;
        return `<button type="button" class="btn ${S.id === n ? "btn-primary" : "btn-secondary"} btn-sm garage-tab" data-id="${S.id}">
                ${k(S.nickname || `${T.year} ${T.make} ${T.model}`)}
              </button>`;
      }).join("")}
        </div>

        <div class="card section-block">
          <div class="flex-between">
            <div>
              <h2 class="h2">${k(g.year)} ${k(g.make)} ${k(g.model)} ${k(g.variant || "")}</h2>
              <p class="small-text muted tabular">
                Odometer: ${zt(b.current_odometer)} • ${k(g.fuel_type)} • ${k(g.transmission)}
                ${g.engine_spec ? ` • ${k(g.engine_spec)}` : ""}
                • Source: ${k(b.acquired_source)}
              </p>
              ${b.notes ? `<p class="small-text muted" style="margin:4px 0 0;">${k(b.notes)}</p>` : ""}
            </div>
            <div class="flex-row">
              ${bt(C.status)}
              <a href="/parts?garage_vehicle_id=${b.id}" data-link class="btn btn-primary btn-sm">⚙ Compatible Parts</a>
              <button type="button" id="btn-book-gv-ppi" class="btn btn-secondary btn-sm">🔍 Book Checkup</button>
              <button type="button" id="btn-edit-gv" class="btn btn-secondary btn-sm">✎ Edit Bike</button>
              <button type="button" id="btn-del-gv" class="btn btn-ghost btn-sm" title="Remove from garage">🗑 Remove</button>
            </div>
          </div>

          <div class="kpi-grid" style="margin-top:14px;">
            <div class="kpi-card">
              <div class="kpi-label">Total Ownership Cost</div>
              <div class="kpi-value">${xe(y.total_cost_of_ownership)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Services &amp; Parts</div>
              <div class="kpi-value">${xe(y.service_total + y.standalone_replacement_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Expenses Logged</div>
              <div class="kpi-value">${xe(y.expense_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Reminders &amp; Doc Alerts</div>
              <div class="kpi-value">${C.overdue_reminders + C.due_soon_reminders + C.expiring_or_expired_docs}</div>
            </div>
          </div>

          <div class="alert ${b.share_enabled ? "alert-info" : ""} small-text flex-between" style="margin-top:14px;">
            ${b.share_enabled && b.share_token ? `
              <div>
                <strong>Sanitized Resale Summary Active:</strong>
                <a href="/garage/shared/${k(b.share_token)}" data-link>/garage/shared/${k(b.share_token)}</a>
                <span class="muted"> (Private RC/Insurance files &amp; contact info remain strictly hidden.)</span>
              </div>
              <div class="flex-row">
                <button type="button" id="btn-copy-share" class="btn btn-secondary btn-sm">📋 Copy Link</button>
                <button type="button" id="btn-share-summary" class="btn btn-ghost btn-sm">Disable</button>
              </div>
            ` : `
              <span class="muted">Generate a sanitized resale-preparation link showing verified service &amp; parts history without exposing private RC/insurance docs.</span>
              <button type="button" id="btn-share-summary" class="btn btn-secondary btn-sm">🔗 Enable Resale Summary</button>
            `}
          </div>
        </div>

        <div class="grid grid-2 section-block">
          <div class="card">
            <div class="card-header">
              <h3 class="h3">Chronological Service &amp; Repair History</h3>
              <button type="button" id="btn-add-service" class="btn btn-secondary btn-sm">+ Log Service</button>
            </div>
            <p class="small-text muted">Distinguishes <code>user_entered</code> vs <code>provider_verified</code> records.</p>
            ${v.services.length ? `
              <div class="stack">
                ${v.services.map(
        (x) => `
                  <div style="border-top:1px solid var(--border);padding-top:8px;">
                    <div class="flex-between">
                      <strong>${Tn(x.service_date)} • ${k(x.workshop_name)}</strong>
                      <div class="flex-row">
                        ${nt(x.record_source === "provider_verified" ? "Provider Verified" : "User Entered", x.record_source === "provider_verified" ? "success" : "info", x.record_source === "provider_verified" ? "✓" : "✎")}
                        <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="services" data-id="${x.id}" title="Delete service record">✕</button>
                      </div>
                    </div>
                    <div class="small-text">${k(x.work_performed)}</div>
                    <div class="small-text muted tabular">
                      ${zt(x.odometer_km)} • Cost: ${xe(x.total_cost)}
                      ${x.attachment_url ? ` • <a href="${k(x.attachment_url)}" target="_blank">📎 Bill</a>` : ""}
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No service records logged yet.</p>'}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Smart Maintenance Reminders</h3>
              <button type="button" id="btn-add-reminder" class="btn btn-secondary btn-sm">+ Add Reminder</button>
            </div>
            ${v.reminders.length ? `
              <div class="stack">
                ${v.reminders.map(
        (x) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>${k(x.title)}</strong>
                      <div class="small-text muted">
                        ${x.due_date ? `Due: ${Tn(x.due_date)}` : ""}
                        ${x.due_odometer ? `• ${zt(x.due_odometer)}` : ""}
                        (${k(x.source)})
                      </div>
                    </div>
                    <div class="flex-row">
                      ${bt(x.computed_status)}
                      ${x.computed_status !== "completed" ? `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${x.id}" data-next="completed">Done</button>` : `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${x.id}" data-next="upcoming">Reopen</button>`}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="reminders" data-id="${x.id}" title="Delete reminder">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No maintenance reminders yet.</p>'}
          </div>
        </div>

        <div class="grid grid-2 section-block">
          <div class="card">
            <div class="card-header">
              <h3 class="h3">Ownership Cost Breakdown &amp; Expenses</h3>
              <button type="button" id="btn-add-expense" class="btn btn-secondary btn-sm">+ Log Expense</button>
            </div>
            ${Kb(y.expense_by_category)}
            <div class="stack" style="margin-top:10px;">
              ${M.map(
        (x) => `
                <div class="flex-between small-text" style="border-top:1px solid var(--border);padding-top:6px;">
                  <span>
                    ${Tn(x.expense_date)} • <strong>${k(x.category)}</strong>
                    ${x.description ? ` — ${k(x.description)}` : ""}
                    ${x.attachment_url ? ` <a href="${k(x.attachment_url)}" target="_blank">[Receipt]</a>` : ""}
                  </span>
                  <div class="flex-row">
                    <strong class="tabular">${xe(x.amount)}</strong>
                    <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="expenses" data-id="${x.id}" title="Delete expense">✕</button>
                  </div>
                </div>`
      ).join("")}
            </div>
            ${v.expenses.length > 5 ? `
              <button type="button" id="btn-toggle-expenses" class="btn btn-ghost btn-sm" style="margin-top:8px;">
                ${r ? "Show Recent 5" : `Show All ${v.expenses.length} Expenses`}
              </button>` : ""}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Documents &amp; Expiry Manager (Access-Controlled)</h3>
              <button type="button" id="btn-add-doc" class="btn btn-secondary btn-sm">+ Add Document</button>
            </div>
            <p class="small-text muted">RC, Insurance, PUC &amp; bills stay strictly private to your account.</p>
            ${v.documents.length ? `
              <div class="stack">
                ${v.documents.map(
        (x) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>[${k(x.doc_type.toUpperCase())}] ${k(x.title)}</strong>
                      <div class="small-text muted">Ref: ${k(x.doc_number_masked || "—")} • Expiry: ${Tn(x.expiry_date)}</div>
                    </div>
                    <div class="flex-row">
                      ${bt(x.expiry_status)}
                      ${x.file_url ? `<a href="${k(x.file_url)}" target="_blank" class="btn btn-ghost btn-sm">Open</a>` : ""}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="documents" data-id="${x.id}" title="Delete document">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No documents stored yet.</p>'}

            <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;"/>
            <div class="card-header">
              <h3 class="h3">Parts Replacement Tracker</h3>
              <button type="button" id="btn-add-replacement" class="btn btn-secondary btn-sm">+ Log Part</button>
            </div>
            ${v.replacements.length ? `
              <div class="stack small-text">
                ${v.replacements.map(
        (x) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                    <span>
                      ${Tn(x.replaced_date)} • <strong>${k(x.part_name)}</strong> (${k(x.part_type)})
                      ${x.brand ? ` • ${k(x.brand)}` : ""}
                    </span>
                    <div class="flex-row">
                      <span class="tabular">${xe(x.cost)}</span>
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="replacements" data-id="${x.id}" title="Delete replacement">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No part replacements tracked yet.</p>'}
          </div>
        </div>
      `, o.querySelectorAll(".garage-tab").forEach((x) => {
        x.addEventListener("click", () => {
          n = Number(x.dataset.id), r = !1, l();
        });
      }), (f = document.getElementById("btn-toggle-expenses")) == null || f.addEventListener("click", () => {
        r = !r, l();
      }), o.querySelectorAll(".toggle-rem-btn").forEach((x) => {
        x.addEventListener("click", async () => {
          try {
            await ce(`/api/garage/reminders/${x.dataset.id}`, {
              method: "PATCH",
              body: { status: x.dataset.next }
            }), ne(`Reminder marked ${x.dataset.next}!`, "success"), l();
          } catch (S) {
            ne(S.message, "error");
          }
        });
      }), o.querySelectorAll(".del-rec-btn").forEach((x) => {
        x.addEventListener("click", async () => {
          try {
            await ce(`/api/garage/${x.dataset.kind}/${x.dataset.id}`, { method: "DELETE" }), ne("Record deleted.", "info"), l();
          } catch (S) {
            ne(S.message, "error");
          }
        });
      }), (m = document.getElementById("btn-copy-share")) == null || m.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(L), ne("Resale summary link copied!", "success");
        } catch {
          ne(L, "info");
        }
      }), document.getElementById("btn-share-summary").addEventListener("click", async () => {
        try {
          const x = await ce(`/api/garage/vehicles/${b.id}/share?enabled=${!b.share_enabled}`, { method: "POST" });
          ne(x.share_enabled ? "Resale summary sharing enabled." : "Sharing disabled.", "success"), l();
        } catch (x) {
          ne(x.message, "error");
        }
      }), document.getElementById("btn-book-gv-ppi").addEventListener("click", () => {
        wt(
          "Book Garage Diagnostic Inspection (PPI / PDI)",
          `
          <div class="alert alert-demo small-text" style="margin-bottom:12px;">
            <strong>Simulated Checkout:</strong> Standard fee ${xe(N)} (Comprehensive ${xe(Math.round(N * 1.4))}).
          </div>
          <form id="gv-ppi-form" class="form-grid">
            <div class="field">
              <label>Package</label>
              <select name="package_type">
                <option value="ppi_standard">PPI Standard (${xe(N)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${xe(Math.round(N * 1.4))})</option>
              </select>
            </div>
            <div class="field"><label>Preferred Date</label><input name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" /></div>
            <div class="field full"><label>Inspection Location</label><input name="location" required value="${k(g.city || ke.user.city || "Pune")}" /></div>
            <div class="field"><label>Payment Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="simulated_netbanking">Simulated Netbanking</option></select></div>
            <div class="field full"><label>Focus Notes</label><textarea name="notes" placeholder="e.g. Pre-resale full health certification"></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Booking</button></div>
          </form>
          `,
          (x) => {
            const S = x.querySelector("#gv-ppi-form");
            S.addEventListener("submit", (T) => {
              T.preventDefault(), ot(S, async () => {
                const E = new FormData(S);
                try {
                  const R = await ce("/api/inspections/bookings", {
                    method: "POST",
                    body: {
                      garage_vehicle_id: b.id,
                      package_type: E.get("package_type"),
                      preferred_date: E.get("preferred_date"),
                      location: E.get("location"),
                      payment_method: E.get("payment_method"),
                      notes: E.get("notes") || null
                    }
                  });
                  ft(), ne(`Inspection Booking #${R.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${R.booking.id}`);
                } catch (R) {
                  ne(R.message, "error");
                }
              });
            });
          }
        );
      }), document.getElementById("btn-edit-gv").addEventListener("click", () => {
        wt(
          "Edit Garage Motorcycle",
          `
          <form id="g-edit-form" class="form-grid">
            <div class="field"><label>Nickname</label><input name="nickname" value="${k(b.nickname || "")}" /></div>
            <div class="field"><label>Current Odometer (km)</label><input name="current_odometer" type="number" min="0" required value="${b.current_odometer}" /></div>
            <div class="field"><label>Purchase Price (₹)</label><input name="purchase_price" type="number" min="0" value="${b.purchase_price ?? ""}" /></div>
            <div class="field"><label>Purchase Date</label><input name="purchase_date" type="date" value="${k(b.purchase_date || "")}" /></div>
            <div class="field"><label>Color</label><input name="color" value="${k(g.color || "")}" /></div>
            <div class="field"><label>City</label><input name="city" value="${k(g.city || "")}" /></div>
            <div class="field full"><label>Notes</label><textarea name="notes">${k(b.notes || "")}</textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Changes</button></div>
          </form>
          `,
          (x) => {
            const S = x.querySelector("#g-edit-form");
            S.addEventListener("submit", (T) => {
              T.preventDefault(), ot(S, async () => {
                const E = new FormData(S);
                try {
                  await ce(`/api/garage/vehicles/${b.id}`, {
                    method: "PATCH",
                    body: {
                      nickname: E.get("nickname") || null,
                      current_odometer: Number(E.get("current_odometer")),
                      purchase_price: E.get("purchase_price") ? Number(E.get("purchase_price")) : null,
                      purchase_date: E.get("purchase_date") || null,
                      color: E.get("color") || null,
                      city: E.get("city") || null,
                      notes: E.get("notes") || null
                    }
                  }), ft(), ne("Garage vehicle updated!", "success"), l();
                } catch (R) {
                  ne(R.message, "error");
                }
              });
            });
          }
        );
      }), document.getElementById("btn-del-gv").addEventListener("click", () => {
        wt(
          "Remove Motorcycle from Garage",
          `
          <p>Are you sure you want to remove <strong>${k(g.year)} ${k(g.make)} ${k(g.model)}</strong> and all its associated service, reminder, expense, and document entries from My Garage?</p>
          <div class="flex-row" style="margin-top:16px;">
            <button type="button" id="confirm-del-gv" class="btn btn-danger btn-sm">Yes, Remove Vehicle</button>
            <button type="button" id="cancel-del-gv" class="btn btn-ghost btn-sm">Cancel</button>
          </div>
          `,
          (x) => {
            x.querySelector("#cancel-del-gv").addEventListener("click", ft), x.querySelector("#confirm-del-gv").addEventListener("click", async () => {
              try {
                await ce(`/api/garage/vehicles/${b.id}`, { method: "DELETE" }), n = null, ft(), ne("Vehicle removed from garage.", "info"), l();
              } catch (S) {
                ne(S.message, "error");
              }
            });
          }
        );
      }), document.getElementById("btn-add-service").addEventListener("click", () => {
        wt("Log Service Record", `
          <form id="g-svc-form" class="form-grid">
            <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${b.current_odometer}"/></div>
            <div class="field"><label>Workshop Name</label><input name="workshop_name" required placeholder="e.g. Authorized Service / Local Garage"/></div>
            <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" required min="0" value="3500"/></div>
            <div class="field full"><label>Work Performed</label><textarea name="work_performed" required placeholder="Engine oil change, filter replacement, chain tension & brake cleaning"></textarea></div>
            <div class="field"><label>Replaced Part Name (optional)</label><input name="replaced_part_name" placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Part Type</label><select name="replaced_part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field full"><label>Service Bill Attachment (optional, private)</label><input id="svc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Service Entry</button></div>
          </form>
        `, (x) => {
          const S = x.querySelector("#g-svc-form");
          S.addEventListener("submit", (T) => {
            T.preventDefault(), ot(S, async () => {
              const E = new FormData(S), R = x.querySelector("#svc-file-input");
              try {
                let $ = null;
                R.files && R.files[0] && ($ = (await vs(R.files[0], "garage_doc", "garage_vehicle", b.id)).file.id), await ce(`/api/garage/vehicles/${b.id}/services`, {
                  method: "POST",
                  body: {
                    service_date: E.get("service_date"),
                    odometer_km: Number(E.get("odometer_km")),
                    workshop_name: E.get("workshop_name"),
                    work_performed: E.get("work_performed"),
                    total_cost: Number(E.get("total_cost")),
                    replaced_part_name: E.get("replaced_part_name") || null,
                    replaced_part_type: E.get("replaced_part_type"),
                    attachment_file_id: $
                  }
                }), ft(), ne("Service entry saved!", "success"), l();
              } catch ($) {
                ne($.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-expense").addEventListener("click", () => {
        wt("Log Vehicle Expense", `
          <form id="g-exp-form" class="form-grid">
            <div class="field"><label>Date</label><input name="expense_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Category</label><select name="category"><option value="fuel">Fuel</option><option value="repair">Repair</option><option value="maintenance">Maintenance</option><option value="insurance">Insurance</option><option value="accessory">Accessory</option><option value="tax_fee">Tax / Fee</option></select></div>
            <div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" value="1500"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" value="${b.current_odometer}"/></div>
            <div class="field full"><label>Description</label><input name="description" placeholder="e.g. Full tank petrol / Insurance renewal"/></div>
            <div class="field full"><label>Receipt Attachment (optional, private)</label><input id="exp-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Expense</button></div>
          </form>
        `, (x) => {
          const S = x.querySelector("#g-exp-form");
          S.addEventListener("submit", (T) => {
            T.preventDefault(), ot(S, async () => {
              const E = new FormData(S), R = x.querySelector("#exp-file-input");
              try {
                let $ = null;
                R.files && R.files[0] && ($ = (await vs(R.files[0], "garage_doc", "garage_vehicle", b.id)).file.id), await ce(`/api/garage/vehicles/${b.id}/expenses`, {
                  method: "POST",
                  body: {
                    expense_date: E.get("expense_date"),
                    category: E.get("category"),
                    amount: Number(E.get("amount")),
                    odometer_km: E.get("odometer_km") ? Number(E.get("odometer_km")) : null,
                    description: E.get("description") || null,
                    attachment_file_id: $
                  }
                }), ft(), ne("Expense logged!", "success"), l();
              } catch ($) {
                ne($.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-reminder").addEventListener("click", () => {
        wt("Add Maintenance Reminder", `
          <form id="g-rem-form" class="form-grid">
            <div class="field full"><label>Title</label><input name="title" required placeholder="e.g. Coolant Flush &amp; Chain Tension Check"/></div>
            <div class="field"><label>Category</label><input name="category" required value="maintenance"/></div>
            <div class="field"><label>Due Date</label><input name="due_date" type="date"/></div>
            <div class="field"><label>Due Odometer (km)</label><input name="due_odometer" type="number" value="${b.current_odometer + 3500}"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Create Reminder</button></div>
          </form>
        `, (x) => {
          const S = x.querySelector("#g-rem-form");
          S.addEventListener("submit", (T) => {
            T.preventDefault(), ot(S, async () => {
              const E = new FormData(S);
              try {
                await ce(`/api/garage/vehicles/${b.id}/reminders`, {
                  method: "POST",
                  body: {
                    title: E.get("title"),
                    category: E.get("category"),
                    due_date: E.get("due_date") || null,
                    due_odometer: E.get("due_odometer") ? Number(E.get("due_odometer")) : null
                  }
                }), ft(), ne("Reminder added!", "success"), l();
              } catch (R) {
                ne(R.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-doc").addEventListener("click", () => {
        wt("Upload Private Vehicle Document", `
          <form id="g-doc-form" class="form-grid">
            <div class="field"><label>Document Type</label><select name="doc_type"><option value="rc">RC</option><option value="insurance">Insurance</option><option value="puc">PUC</option><option value="service_bill">Service Bill</option><option value="warranty">Warranty</option></select></div>
            <div class="field"><label>Title</label><input name="title" required placeholder="e.g. Comprehensive Motor Policy"/></div>
            <div class="field"><label>Masked Ref #</label><input name="doc_number_masked" placeholder="e.g. POL-****-9921"/></div>
            <div class="field"><label>Expiry Date</label><input name="expiry_date" type="date"/></div>
            <div class="field full"><label>Attachment (PDF/JPG/PNG, strictly private)</label><input id="doc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Document</button></div>
          </form>
        `, (x) => {
          const S = x.querySelector("#g-doc-form");
          S.addEventListener("submit", (T) => {
            T.preventDefault(), ot(S, async () => {
              const E = new FormData(S), R = x.querySelector("#doc-file-input");
              try {
                let $ = null;
                R.files && R.files[0] && ($ = (await vs(R.files[0], "garage_doc", "garage_vehicle", b.id)).file.id), await ce(`/api/garage/vehicles/${b.id}/documents`, {
                  method: "POST",
                  body: {
                    doc_type: E.get("doc_type"),
                    title: E.get("title"),
                    doc_number_masked: E.get("doc_number_masked") || null,
                    expiry_date: E.get("expiry_date") || null,
                    file_id: $
                  }
                }), ft(), ne("Private document saved!", "success"), l();
              } catch ($) {
                ne($.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-replacement").addEventListener("click", () => {
        wt("Log Replaced Part", `
          <form id="g-rep-form" class="form-grid">
            <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Brand</label><input name="brand" placeholder="e.g. Brembo, OEM"/></div>
            <div class="field"><label>Part Type</label><select name="part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field"><label>Date</label><input name="replaced_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${b.current_odometer}"/></div>
            <div class="field"><label>Cost (₹)</label><input name="cost" type="number" required min="0" value="1800"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Replacement</button></div>
          </form>
        `, (x) => {
          const S = x.querySelector("#g-rep-form");
          S.addEventListener("submit", (T) => {
            T.preventDefault(), ot(S, async () => {
              const E = new FormData(S);
              try {
                await ce(`/api/garage/vehicles/${b.id}/replacements`, {
                  method: "POST",
                  body: {
                    part_name: E.get("part_name"),
                    brand: E.get("brand") || null,
                    part_type: E.get("part_type"),
                    replaced_date: E.get("replaced_date"),
                    odometer_km: Number(E.get("odometer_km")),
                    cost: Number(E.get("cost"))
                  }
                }), ft(), ne("Replacement logged!", "success"), l();
              } catch (R) {
                ne(R.message, "error");
              }
            });
          });
        });
      });
    } catch (p) {
      o.innerHTML = `<div class="alert alert-danger">${k(p.message)}</div>`;
    }
  };
  document.getElementById("btn-add-garage-vehicle").addEventListener("click", a), await l();
}
async function Lx(e, n) {
  e.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading shared resale summary...</p></div>';
  try {
    const r = await ce(`/api/garage/shared/${encodeURIComponent(n)}`), a = r.vehicle;
    e.innerHTML = `
      <div class="section-block">
        <h1 class="h1">Resale-Preparation Service Summary</h1>
        <p class="alert alert-info small-text">${k(r.privacy_notice)}</p>
      </div>
      <div class="card section-block">
        <h2 class="h2">${k(a.year)} ${k(a.make)} ${k(a.model)} ${k(a.variant || "")} (${k(a.category.toUpperCase())})</h2>
        <p class="muted">Current Odometer: ${zt(r.current_odometer)} • Fuel: ${k(a.fuel_type)} • Transmission: ${k(a.transmission)}</p>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3 class="h3">Recorded Service History (${r.services.length})</h3>
          ${r.services.map(
      (l) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;">
              <div class="flex-between">
                <strong>${Tn(l.service_date)} • ${k(l.workshop_name)}</strong>
                ${nt(l.record_source === "provider_verified" ? "Provider Verified" : "User Entered", l.record_source === "provider_verified" ? "success" : "info", "•")}
              </div>
              <div class="small-text">${k(l.work_performed)} (${zt(l.odometer_km)})</div>
            </div>`
    ).join("") || '<p class="small-text muted">No services logged.</p>'}
        </div>
        <div class="card">
          <h3 class="h3">Parts Replaced (${r.replacements.length})</h3>
          ${r.replacements.map(
      (l) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;" class="small-text">
              <strong>${k(l.part_name)}</strong> (${k(l.part_type)}) — ${Tn(l.replaced_date)} at ${zt(l.odometer_km)}
            </div>`
    ).join("") || '<p class="small-text muted">No part replacements logged.</p>'}
        </div>
      </div>
    `;
  } catch (r) {
    e.innerHTML = `<div class="alert alert-danger">${k(r.message)}</div>`;
  }
}
const Nh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderGarage: Px,
  renderSharedGarageSummary: Lx
}, Symbol.toStringTag, { value: "Module" })), Tx = Array.from({ length: 22 }, (e, n) => 2026 - n), Ax = [
  "Brake Pad",
  "Chain",
  "Air Filter",
  "Oil Filter",
  "Clutch",
  "Battery",
  "Sensor",
  "Bearing",
  "Shock",
  "Spark Plug",
  "Headlight",
  "Mirror",
  "Handlebar",
  "Indicator",
  "Exhaust"
];
function Fr(e, n, r = n) {
  if (!e) return;
  const a = String(n ?? "");
  if (a && !Array.from(e.options).some((l) => l.value === a)) {
    const l = document.createElement("option");
    l.value = a, l.textContent = r || a, e.appendChild(l);
  }
  e.value = a;
}
async function Rx(e) {
  const n = new URLSearchParams(window.location.search);
  let r = n.get("system_zone") || "", a = [];
  if (ke.user)
    try {
      a = (await ce("/api/garage/vehicles")).vehicles || [];
    } catch {
      a = [];
    }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Motorcycle Compatibility &amp; OEM Fitment</span>
        <h1 class="h1" style="margin-top:10px;">Motorcycle Parts Finder</h1>
        <p class="muted">Auto-filter from My Garage, compare OEM vs Aftermarket vs Used prices, inspect 2-wheeler system zones, or check assistive image cues.</p>
      </div>
      <a id="parts-ra-header-cta" href="/reverse-auction" data-link class="btn btn-primary">Can't find it? Post Reverse Auction Request</a>
    </div>

    <div id="parts-alerts-bar" class="section-block" hidden></div>

    <section id="parts-companies-section" class="section-block">
      <div class="flex-between" style="margin-bottom:12px;">
        <div>
          <span class="eyebrow-label"><span class="status-dot"></span> Verified Parts Suppliers</span>
          <h2 class="h2" style="margin-top:6px;">AutoSphere Parts Companies</h2>
        </div>
        <span id="parts-companies-count" class="small-text muted">Loading suppliers...</span>
      </div>
      <div id="parts-companies-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px;">
        <div class="state-box"><div class="spinner"></div><p>Loading parts companies...</p></div>
      </div>
    </section>

    <div class="parts-finder-layout section-block">
      <form id="parts-filter-form" class="card form-grid">
        <div class="field full">
          <label for="p-gv">Auto-Filter by My Garage Vehicle</label>
          <select id="p-gv" name="garage_vehicle_id">
            <option value="">-- Optional: Select from My Garage --</option>
            ${a.map(
    (T) => `<option value="${T.garage_vehicle.id}" ${String(T.garage_vehicle.id) === n.get("garage_vehicle_id") ? "selected" : ""}>
                  ${k(T.vehicle.year)} ${k(T.vehicle.make)} ${k(T.vehicle.model)}
                </option>`
  ).join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-cat">Category</label>
          <select id="p-cat" name="vehicle_category">
            <option value="" ${n.get("vehicle_category") ? "" : "selected"}>All Vehicles (Bike &amp; Car)</option>
            <option value="bike" ${n.get("vehicle_category") === "bike" ? "selected" : ""}>Motorcycle (2-Wheeler)</option>
            <option value="car" ${n.get("vehicle_category") === "car" ? "selected" : ""}>Car (4-Wheeler)</option>
          </select>
        </div>
        <div class="field">
          <label for="p-make">Make</label>
          <select id="p-make" name="make">
            <option value="">All Makes</option>
          </select>
        </div>
        <div class="field">
          <label for="p-model">Model</label>
          <select id="p-model" name="model">
            <option value="">All Models</option>
          </select>
        </div>
        <div class="field">
          <label for="p-year">Year</label>
          <select id="p-year" name="year">
            <option value="">All Years</option>
            ${Tx.map((T) => `<option value="${T}" ${String(T) === (n.get("year") || "") ? "selected" : ""}>${T}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-oem">OEM Part Number</label>
          <select id="p-oem" name="oem_number">
            <option value="">All OEM Part Numbers</option>
          </select>
        </div>
        <div class="field">
          <label for="p-cond">Condition</label>
          <select id="p-cond" name="condition">
            <option value="">All Conditions</option>
            <option value="new_oem" ${n.get("condition") === "new_oem" ? "selected" : ""}>New OEM</option>
            <option value="new_aftermarket" ${n.get("condition") === "new_aftermarket" ? "selected" : ""}>New Aftermarket</option>
            <option value="refurbished" ${n.get("condition") === "refurbished" ? "selected" : ""}>Refurbished</option>
            <option value="used" ${n.get("condition") === "used" ? "selected" : ""}>Used</option>
          </select>
        </div>
        <div class="field full">
          <label for="p-q">Part Name / Keyword</label>
          <select id="p-q" name="q">
            <option value="">All Parts / Keywords</option>
          </select>
        </div>
        <div class="field full flex-row">
          <button type="submit" class="btn btn-primary btn-sm">Search Compatible Parts</button>
          <button type="button" id="btn-parts-reset" class="btn btn-ghost btn-sm">Reset Filters</button>
          <button type="button" id="btn-img-identify" class="btn btn-secondary btn-sm">📷 Assistive Part-Image Helper</button>
        </div>
      </form>

      <div id="parts-diagram-host"></div>
    </div>

    <div id="parts-active-banner" class="section-block" hidden></div>

    <div id="parts-results" class="stack">
      <div class="state-box"><div class="spinner"></div><p>Searching spare parts...</p></div>
    </div>
  `;
  const l = document.getElementById("p-make"), o = document.getElementById("p-model"), d = document.getElementById("p-year"), f = document.getElementById("p-oem"), m = document.getElementById("p-q");
  let p = [];
  const v = (T = o.value) => {
    const E = l.value.trim().toLowerCase(), R = [
      ...new Set(
        p.filter(($) => !E || $.make.toLowerCase() === E).map(($) => $.model)
      )
    ].sort(($, A) => $.localeCompare(A));
    o.innerHTML = [
      '<option value="">All Models</option>',
      ...R.map(($) => `<option value="${k($)}">${k($)}</option>`)
    ].join(""), Fr(o, T || "");
  }, b = (T, E) => {
    const R = [...new Set(p.map(($) => $.make))].sort(($, A) => $.localeCompare(A));
    l.innerHTML = [
      '<option value="">All Makes</option>',
      ...R.map(($) => `<option value="${k($)}">${k($)}</option>`)
    ].join(""), Fr(l, T || ""), v(E);
  }, g = (T, E) => {
    const R = [...new Set(T.filter(Boolean))].sort(($, A) => $.localeCompare(A));
    f.innerHTML = [
      '<option value="">All OEM Part Numbers</option>',
      ...R.map(($) => `<option value="${k($)}">${k($)}</option>`)
    ].join(""), Fr(f, E || "");
  }, y = (T, E) => {
    const R = [...new Set(T.filter(Boolean))].sort((A, F) => A.localeCompare(F)), $ = [
      '<option value="">All Parts / Keywords</option>',
      '<optgroup label="Common Part Keywords">',
      ...Ax.map((A) => `<option value="${k(A)}">${k(A)}</option>`),
      "</optgroup>",
      '<optgroup label="Catalog Parts">',
      ...R.map((A) => `<option value="${k(A)}">${k(A)}</option>`),
      "</optgroup>"
    ];
    m.innerHTML = $.join(""), Fr(m, E || "");
  };
  n.get("year") && Fr(d, n.get("year")), b(n.get("make") || "", n.get("model") || ""), g([], n.get("oem_number") || ""), y([], n.get("q") || "");
  const C = async () => {
    const T = document.getElementById("parts-companies-grid"), E = document.getElementById("parts-companies-count");
    if (T)
      try {
        const $ = (await ce("/api/parts/companies")).companies || [];
        if (E && (E.textContent = `${$.length} active supplier${$.length === 1 ? "" : "s"}`), !$.length) {
          T.innerHTML = sn("No parts companies found", "Active parts suppliers will appear here once added to the database.");
          return;
        }
        T.innerHTML = $.map(
          (A) => `
        <article class="card" style="padding:14px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;">
            ${A.logo_url ? `<img src="${k(A.logo_url)}" alt="${k(A.company_name)} logo" style="width:58px;height:58px;border-radius:12px;object-fit:contain;background:transparent;flex-shrink:0;"/>` : ""}
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.98rem;line-height:1.25;">${k(A.company_name)}</strong>
              <span class="small-text muted">${k(A.city)}, ${k(A.state)}</span>
            </div>
          </div>
          <p class="small-text" style="margin:0;color:var(--text-secondary);">${k(A.specialization)}</p>
          <p class="small-text muted" style="margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${k(A.description)}</p>
          <div class="flex-between" style="margin-top:auto;padding-top:6px;">
            <span class="badge badge-info">${A.product_count || 0} products</span>
            <button type="button" class="btn btn-secondary btn-sm view-company-btn" data-company-id="${A.id}">View Catalog →</button>
          </div>
        </article>`
        ).join(""), T.querySelectorAll(".view-company-btn").forEach((A) => {
          A.addEventListener("click", async () => {
            const F = A.dataset.companyId;
            wt("Parts Company Catalog", '<div class="state-box"><div class="spinner"></div><p>Loading company products...</p></div>', async (j) => {
              try {
                const U = await ce(`/api/parts/companies/${F}/products`), Q = U.company, P = U.products || [];
                j.innerHTML = `
                <div style="display:flex;gap:14px;align-items:center;margin-bottom:14px;">
                  ${Q.logo_url ? `<img src="${k(Q.logo_url)}" alt="${k(Q.company_name)}" style="width:72px;height:72px;border-radius:14px;object-fit:contain;background:transparent;"/>` : ""}
                  <div>
                    <h3 style="margin:0;">${k(Q.company_name)}</h3>
                    <div class="small-text muted">${k(Q.specialization)} • ${k(Q.city)}, ${k(Q.state)}</div>
                    <div class="small-text muted">${k(Q.address)}</div>
                    <div class="small-text muted">Contact (Demo): ${k(Q.contact_email)} • ${k(Q.contact_phone_masked)}</div>
                  </div>
                </div>
                <p class="small-text" style="margin-bottom:14px;">${k(Q.description)}</p>
                ${P.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;">
                        ${P.map(
                  (G) => `
                          <div class="card" style="padding:10px;display:flex;flex-direction:column;gap:6px;">
                            ${G.image_url ? `<img src="${k(G.image_url)}" alt="${k(G.name)}" style="width:100%;height:126px;object-fit:contain;background:transparent;border-radius:8px;"/>` : ""}
                            <strong class="small-text">${k(G.name)}</strong>
                            <div class="small-text muted">${k(G.brand)} • ${k(G.category)}</div>
                            <div class="flex-between">
                              <strong>${xe(G.price)}</strong>
                              ${nt(G.condition.replaceAll("_", " "), G.condition === "new_oem" ? "success" : "info", "•")}
                            </div>
                            <div class="small-text muted">Stock: ${G.stock_qty} • Fits ${(G.fitments || []).length} model(s)</div>
                          </div>`
                ).join("")}
                      </div>` : '<p class="muted">No active products listed for this supplier.</p>'}
              `;
              } catch (U) {
                j.innerHTML = `<div class="alert alert-danger">${k(U.message)}</div>`;
              }
            });
          });
        });
      } catch (R) {
        E && (E.textContent = "Unavailable"), T.innerHTML = `<div class="alert alert-danger">${k(R.message)}</div>`;
      }
  };
  Promise.allSettled([
    ce("/api/bikes/models"),
    ce("/api/parts")
  ]).then(([T, E]) => {
    if (!e.isConnected) return;
    const R = [], $ = [], A = [];
    T.status === "fulfilled" && (T.value.models || []).forEach((j) => {
      j.brand && j.model && R.push({ make: j.brand, model: j.model });
    }), E.status === "fulfilled" && (E.value.parts || []).forEach((j) => {
      j.name && A.push(j.name), j.oem_number && $.push(j.oem_number), (j.fitments || []).forEach((U) => {
        U.make && U.model && R.push({ make: U.make, model: U.model });
      });
    });
    const F = /* @__PURE__ */ new Map();
    R.forEach((j) => {
      const U = `${j.make.toLowerCase()}|${j.model.toLowerCase()}`;
      F.has(U) || F.set(U, j);
    }), p = [...F.values()], b(l.value, o.value), g($, f.value), y(A, m.value);
  });
  const L = () => {
    const T = new FormData(document.getElementById("parts-filter-form")), E = new URLSearchParams({ new: "1" });
    return T.get("make") && E.set("make", String(T.get("make")).trim()), T.get("model") && E.set("model", String(T.get("model")).trim()), T.get("year") && E.set("year", String(T.get("year")).trim()), T.get("q") && E.set("part_name", String(T.get("q")).trim()), T.get("oem_number") && E.set("oem_number", String(T.get("oem_number")).trim()), T.get("garage_vehicle_id") && E.set("garage_vehicle_id", String(T.get("garage_vehicle_id")).trim()), `/reverse-auction?${E.toString()}`;
  }, M = () => {
    const T = document.getElementById("parts-ra-header-cta");
    T && T.setAttribute("href", L());
  }, N = async () => {
    const T = document.getElementById("parts-alerts-bar");
    if (!(!T || !ke.user))
      try {
        const R = (await ce("/api/parts/alerts")).alerts || [];
        if (!R.length) {
          T.hidden = !0, T.innerHTML = "";
          return;
        }
        T.hidden = !1, T.innerHTML = `
        <div class="card" style="padding:14px 18px;">
          <div class="flex-between" style="margin-bottom:8px;">
            <strong class="small-text" style="text-transform:uppercase;letter-spacing:0.1em;">🔔 Your Active Stock Alerts (${R.length})</strong>
            <span class="small-text muted">Click a part to filter or ✕ to mute alert</span>
          </div>
          <div class="flex-row">
            ${R.map(
          ($) => `
              <span class="compare-dock-chip">
                <button type="button" class="btn btn-ghost btn-sm jump-alert-part" data-q="${k($.part_name)}" style="padding:0 4px;text-transform:none;">
                  ${k($.part_name)} (${$.active_listings_count} seller${$.active_listings_count === 1 ? "" : "s"})
                </button>
                <button type="button" class="compare-dock-rm remove-alert-chip" data-part-id="${$.part_id}" title="Remove alert">✕</button>
              </span>`
        ).join("")}
          </div>
        </div>
      `, T.querySelectorAll(".jump-alert-part").forEach(($) => {
          $.addEventListener("click", () => {
            Fr(m, $.dataset.q), S();
          });
        }), T.querySelectorAll(".remove-alert-chip").forEach(($) => {
          $.addEventListener("click", async () => {
            try {
              await ce(`/api/parts/${$.dataset.partId}/alerts`, { method: "DELETE" }), ne("Availability alert removed.", "info"), N(), S();
            } catch (A) {
              ne(A.message, "error");
            }
          });
        });
      } catch {
        T.hidden = !0;
      }
  }, x = () => {
    const T = document.getElementById("parts-diagram-host");
    T.innerHTML = Gb("bike", r), T.querySelectorAll("[data-zone]").forEach((E) => {
      const R = () => {
        r = E.dataset.zone, x(), S();
      };
      E.addEventListener("click", R), E.addEventListener("keydown", ($) => {
        ($.key === "Enter" || $.key === " ") && ($.preventDefault(), R());
      });
    });
  }, S = async () => {
    var A;
    const T = document.getElementById("parts-results"), E = document.getElementById("parts-active-banner"), R = new FormData(document.getElementById("parts-filter-form")), $ = new URLSearchParams();
    for (const [F, j] of R.entries())
      String(j).trim() && $.set(F, String(j).trim());
    r && $.set("system_zone", r), M();
    try {
      const F = await ce(`/api/parts?${$.toString()}`);
      if (F.target_vehicle || r) {
        const j = F.target_vehicle;
        E.hidden = !1, E.innerHTML = `
          <div class="alert alert-info flex-between small-text">
            <div>
              ${j ? `<strong>Active Fitment Target:</strong> ${k(j.year)} ${k(j.make)} ${k(j.model)} ${k(j.variant || "")}` : ""}
              ${r ? ` ${j ? "•" : ""} <strong>Zone:</strong> ${k(r.replaceAll("_", " ").toUpperCase())}` : ""}
              <span class="muted"> — Found ${F.parts.length} matching part${F.parts.length === 1 ? "" : "s"}.</span>
            </div>
            ${r ? '<button type="button" id="clear-zone-banner" class="btn btn-ghost btn-sm">Clear Zone</button>' : ""}
          </div>
        `, (A = E.querySelector("#clear-zone-banner")) == null || A.addEventListener("click", () => {
          r = "", x(), S();
        });
      } else
        E.hidden = !0, E.innerHTML = "";
      if (!F.parts.length) {
        T.innerHTML = sn(
          "No matching parts found",
          "Try clearing filters or post a Reverse Auction request so verified parts sellers can quote you directly.",
          `<a href="${k(L())}" data-link class="btn btn-primary btn-sm">Post Reverse Auction Request →</a>`
        );
        return;
      }
      T.innerHTML = F.parts.map((j) => {
        const U = j.fitment_status === "confirmed_fit" ? nt("Confirmed fit", "accent", "✓") : nt("Possible match — verify before purchase", "warn", "?"), Q = (j.fitments || []).slice(0, 4).map((P) => `${P.make} ${P.model} (${P.year_from}–${P.year_to})`).join(", ");
        return `
          <article class="card">
            <div class="flex-between" style="gap:16px;align-items:flex-start;">
              <div style="display:flex;gap:14px;align-items:flex-start;min-width:0;">
                ${j.image_url ? `<img src="${k(j.image_url)}" alt="${k(j.name)}" style="width:110px;height:82px;object-fit:contain;background:transparent;border-radius:10px;flex-shrink:0;"/>` : ""}
                <div style="min-width:0;">
                  <h2 class="h2">${k(j.name)} <span class="small-text muted">(${k(j.brand)})</span></h2>
                  <div class="flex-row">
                    ${U}
                    ${nt(j.system_zone.replaceAll("_", " "), "info", "⚙")}
                    ${j.oem_number ? `<span class="mono-tag">OEM: ${k(j.oem_number)}</span>` : ""}
                    ${j.is_safety_critical ? nt("Safety-Critical Component", "danger", "!") : ""}
                  </div>
                </div>
              </div>
              <div style="text-align:right;">
                ${j.min_price !== null ? `<div class="price-tag">${xe(j.min_price)}${j.max_price > j.min_price ? " – " + xe(j.max_price) : ""}</div>` : '<div class="small-text muted">Out of stock</div>'}
                <button
                  type="button"
                  class="btn ${j.user_alert_active ? "btn-secondary" : "btn-ghost"} btn-sm alert-part-btn"
                  data-part-id="${j.id}"
                  data-active="${j.user_alert_active ? "1" : "0"}"
                >
                  ${j.user_alert_active ? "🔔 Alert Active (Mute)" : "🔔 Availability Alert"}
                </button>
              </div>
            </div>

            <p class="small-text muted" style="margin-top:8px;">
              ${k(j.fitment_reason)} ${k(j.description || "")}
              ${Q ? `<br/><strong>Fits:</strong> ${k(Q)}${j.fitments.length > 4 ? ` +${j.fitments.length - 4} more` : ""}` : ""}
            </p>
            ${j.safety_warning ? `<div class="alert alert-danger small-text" style="margin:8px 0;">${k(j.safety_warning)}</div>` : ""}

            ${j.listings.length ? `
              <div class="table-wrap" style="margin-top:10px;">
                <table>
                  <thead>
                    <tr>
                      <th>Seller &amp; Location</th>
                      <th>Condition</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Warranty &amp; Returns</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${j.listings.map(
          (P) => `
                      <tr>
                        <td>
                          <div style="display:flex;align-items:center;gap:8px;">
                            ${P.company_logo_url ? `<img src="${k(P.company_logo_url)}" alt="${k(P.company_name || P.seller_name)}" style="width:28px;height:28px;border-radius:6px;object-fit:contain;background:transparent;flex-shrink:0;"/>` : ""}
                            <div>
                              <strong>${k(P.company_name || P.seller_name)}</strong>
                              <div class="small-text muted">${k(P.location)}</div>
                            </div>
                          </div>
                        </td>
                        <td>${nt(P.condition.replaceAll("_", " "), P.condition === "new_oem" ? "success" : "info", "•")}</td>
                        <td class="tabular"><strong>${xe(P.price)}</strong></td>
                        <td>${P.stock_qty > 0 ? P.stock_qty : '<span class="muted">0</span>'}</td>
                        <td class="small-text">${k(P.warranty_terms)}<div class="muted">${k(P.return_terms)}</div></td>
                        <td>
                          ${P.stock_qty > 0 ? `
                            <button
                              type="button"
                              class="btn btn-primary btn-sm buy-part-btn"
                              data-listing-id="${P.id}"
                              data-part-name="${k(j.name)}"
                              data-price="${P.price}"
                              data-stock="${P.stock_qty}"
                            >
                              Order (Simulated)
                            </button>` : '<span class="badge badge-warn">Out of Stock</span>'}
                        </td>
                      </tr>`
        ).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">Out of stock across active sellers — set an Availability Alert or post a Reverse Auction request.</p>'}

            ${j.alternatives && j.alternatives.length ? `
              <div class="flex-row small-text muted" style="margin-top:10px;">
                <strong>Alternatives in ${k(j.system_zone.replaceAll("_", " "))}:</strong>
                ${j.alternatives.map(
          (P) => `<button type="button" class="btn btn-ghost btn-sm jump-alt-part" data-q="${k(P.name)}" style="padding:2px 8px;text-transform:none;">${k(P.name)} (${k(P.brand)})</button>`
        ).join("")}
              </div>` : ""}
          </article>`;
      }).join(""), T.querySelectorAll(".jump-alt-part").forEach((j) => {
        j.addEventListener("click", () => {
          document.getElementById("p-q").value = j.dataset.q, document.getElementById("p-oem").value = "", S();
        });
      }), T.querySelectorAll(".alert-part-btn").forEach((j) => {
        j.addEventListener("click", async () => {
          var Q;
          if (!ke.user) {
            ne("Sign in to enable availability alerts.", "error"), window.appNavigate(wn());
            return;
          }
          const U = j.dataset.active === "1";
          try {
            if (U)
              await ce(`/api/parts/${j.dataset.partId}/alerts`, { method: "DELETE" }), ne("Availability alert muted.", "info");
            else {
              const P = (Q = document.getElementById("p-gv")) == null ? void 0 : Q.value, G = P ? `?garage_vehicle_id=${encodeURIComponent(P)}` : "";
              await ce(`/api/parts/${j.dataset.partId}/alerts${G}`, { method: "POST" }), ne("Availability alert enabled!", "success");
            }
            N(), S();
          } catch (P) {
            ne(P.message, "error");
          }
        });
      }), T.querySelectorAll(".buy-part-btn").forEach((j) => {
        j.addEventListener("click", () => {
          if (!ke.user) {
            ne("Please sign in to place a simulated parts order.", "error"), window.appNavigate(wn());
            return;
          }
          const U = Number(j.dataset.price), Q = Math.max(1, Number(j.dataset.stock || 1));
          wt("Confirm Simulated Part Order", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>Academic Prototype Notice:</strong> This creates a simulated demo order only. No real charge occurs.
            </div>
            <p>Item: <strong>${k(j.dataset.partName)}</strong> — Unit Price: <strong>${xe(U)}</strong> (Stock: ${Q})</p>
            <form id="sim-part-order-form" class="form-grid">
              <div class="field"><label>Quantity</label><input id="spo-qty" name="quantity" type="number" min="1" max="${Q}" value="1" required/></div>
              <div class="field"><label>Simulated Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="direct_agreed">Direct Offline Agreed</option></select></div>
              <div class="field full"><div class="small-text">Estimated Total: <strong id="spo-total" class="tabular">${xe(U)}</strong></div></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Order</button></div>
            </form>
          `, (P) => {
            const G = P.querySelector("#spo-qty"), de = P.querySelector("#spo-total");
            G.addEventListener("input", () => {
              const re = Math.max(1, Math.min(Q, Number(G.value || 1)));
              de.textContent = xe(re * U);
            });
            const Z = P.querySelector("#sim-part-order-form");
            Z.addEventListener("submit", (re) => {
              re.preventDefault(), ot(Z, async () => {
                var se;
                const X = new FormData(Z);
                try {
                  const te = await ce("/api/parts/orders", {
                    method: "POST",
                    body: {
                      part_listing_id: Number(j.dataset.listingId),
                      quantity: Number(X.get("quantity")),
                      payment_method: X.get("payment_method"),
                      confirm_simulated_order: !0
                    }
                  });
                  ft(), ne(`Simulated Order #${te.order.id} created! Ref: ${((se = te.order.simulated_payment) == null ? void 0 : se.simulated_ref) || ""}`, "success"), S();
                } catch (te) {
                  ne(te.message, "error");
                }
              });
            });
          });
        });
      });
    } catch (F) {
      T.innerHTML = `<div class="alert alert-danger">${k(F.message)}</div>`;
    }
  };
  document.getElementById("parts-filter-form").addEventListener("submit", (T) => {
    T.preventDefault(), S();
  }), document.getElementById("btn-parts-reset").addEventListener("click", () => {
    document.getElementById("p-gv").value = "", document.getElementById("p-cat").value = "", l.value = "", v(""), d.value = "", f.value = "", document.getElementById("p-cond").value = "", m.value = "", r = "", x(), S();
  }), document.getElementById("p-gv").addEventListener("change", (T) => {
    T.target.value && (l.value = "", v(""), d.value = ""), S();
  }), l.addEventListener("change", () => {
    l.value && (document.getElementById("p-gv").value = ""), v(""), S();
  }), [o, d].forEach((T) => {
    T.addEventListener("change", () => {
      T.value && (document.getElementById("p-gv").value = ""), S();
    });
  }), [f, document.getElementById("p-cond"), m].forEach((T) => {
    T == null || T.addEventListener("change", () => {
      S();
    });
  }), document.getElementById("btn-img-identify").addEventListener("click", () => {
    if (!ke.user) {
      ne("Sign in to use the assistive part-image helper.", "error"), window.appNavigate(wn());
      return;
    }
    wt("Assistive Part-Image Identification Helper", `
      <div class="alert alert-warn small-text" style="margin-bottom:10px;">
        <strong>Limitation:</strong> Image-based recognition provides assistive category cues only. An image alone NEVER confirms vehicle fitment.
      </div>
      <form id="part-img-form" class="form-grid">
        <div class="field full"><label>Upload Part Photo (JPEG/PNG/WEBP)</label><input id="pi-file" type="file" accept="image/jpeg,image/png,image/webp" required/></div>
        <div class="field full"><label>Optional Hint (text/label on box)</label><input id="pi-hint" placeholder="e.g. brake pad, oil filter, chain kit"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Analyze Image Cues</button></div>
      </form>
      <div id="pi-out" style="margin-top:12px;"></div>
    `, (T) => {
      const E = T.querySelector("#part-img-form");
      E.addEventListener("submit", (R) => {
        R.preventDefault(), ot(E, async () => {
          var A;
          const $ = new FormData();
          $.append("file", T.querySelector("#pi-file").files[0]), $.append("hint_text", T.querySelector("#pi-hint").value || "");
          try {
            const F = await ce("/api/parts/identify-image", { method: "POST", body: $ });
            T.querySelector("#pi-out").innerHTML = `
              <div class="alert alert-info small-text">
                <strong>${k(F.fitment_label)}</strong><br/>
                ${F.suggestions.map((j) => `• <strong>${k(j.suggested_category)}</strong>: ${k(j.label)} (${k(j.confidence_note)})`).join("<br/>")}
                ${(A = F.candidate_parts) != null && A.length ? `<div style="margin-top:8px;"><strong>Candidate Catalog Parts:</strong> ${F.candidate_parts.map((j) => `<button type="button" class="btn btn-ghost btn-sm apply-cue-part" data-zone="${k(j.system_zone)}" style="padding:2px 6px;text-transform:none;">${k(j.name)}</button>`).join(" ")}</div>` : ""}
                <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
                ${k(F.disclaimer)}
              </div>`, T.querySelectorAll(".apply-cue-part").forEach((j) => {
              j.addEventListener("click", () => {
                r = j.dataset.zone, ft(), x(), S();
              });
            });
          } catch (F) {
            ne(F.message, "error");
          }
        });
      });
    });
  }), x(), await Promise.all([C(), N(), S()]);
}
const jx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderPartsFinder: Rx
}, Symbol.toStringTag, { value: "Module" }));
function Nx(e) {
  if (e.status === "accepted") return "Order Confirmed";
  if (e.status === "cancelled") return "Cancelled";
  if (e.status === "expired") return "Expired";
  const n = new Date(e.expires_at).getTime() - Date.now();
  if (n <= 0) return "Expired";
  const r = Math.floor(n / 36e5), a = Math.floor(n % 36e5 / 6e4);
  return `${r}h ${a}m remaining`;
}
async function Ix(e) {
  if (!ke.user) {
    e.innerHTML = sn(
      "Sign in to use Reverse Auction (Buyer Request / Seller Quotation)",
      "Post a spare-part requirement for your motorcycle, receive competing quotations from parts sellers, counteroffer, and create a clearly labelled simulated order.",
      `<a href="${k(wn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const n = new URLSearchParams(window.location.search), r = Nt("parts_seller", "admin"), a = Nt("admin");
  let l = [];
  try {
    l = (await ce("/api/garage/vehicles")).vehicles || [];
  } catch {
    l = [];
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Buyer Requests &amp; Competing Quotes</span>
        <h1 class="h1" style="margin-top:10px;">Reverse Auction</h1>
        <p class="muted">Buyers submit part requirements; verified parts sellers compete with quotations, warranty, and delivery terms.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="mine">My Part Requests</button>
        ${r ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="matching">Matching Open Requests</button>' : ""}
        ${r ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="my_quotes">My Seller Quotes</button>' : ""}
        ${a ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="all">All Requests (Admin)</button>' : ""}
        <button type="button" id="btn-new-part-req" class="btn btn-primary">+ Post Part Request</button>
      </div>
    </div>

    <div class="alert alert-demo small-text section-block">
      <strong>Simulated Order Policy:</strong> Accepting a quotation requires explicit confirmation and creates a clearly labelled
      <strong>SIMULATED ORDER</strong> for academic prototype demonstration. No real funds are transferred.
    </div>

    <div id="ra-list" class="stack"><div class="spinner"></div></div>
  `;
  let o = r && !Nt("customer") ? "matching" : "mine";
  const d = () => {
    e.querySelectorAll(".ra-scope").forEach((p) => {
      const v = p.dataset.scope === o;
      p.classList.toggle("btn-primary", v), p.classList.toggle("btn-secondary", !v), p.setAttribute("aria-pressed", String(v));
    });
  }, f = (p = {}) => {
    wt(
      "Post Reverse Auction Part Request",
      `
      <form id="new-req-form" class="form-grid">
        <div class="field full">
          <label for="ra-gv-pick">Auto-fill from My Garage (optional)</label>
          <select id="ra-gv-pick" name="garage_vehicle_id">
            <option value="">-- Enter manually --</option>
            ${l.filter((v) => v.vehicle.category === "bike").map(
        (v) => `<option value="${v.garage_vehicle.id}" ${String(v.garage_vehicle.id) === String(p.garage_vehicle_id || "") ? "selected" : ""} data-cat="bike" data-make="${k(v.vehicle.make)}" data-model="${k(v.vehicle.model)}" data-year="${v.vehicle.year}">${k(v.vehicle.year)} ${k(v.vehicle.make)} ${k(v.vehicle.model)}</option>`
      ).join("")}
          </select>
        </div>
        <input type="hidden" id="ra-cat" name="vehicle_category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label for="ra-year">Year</label><input id="ra-year" name="year" type="number" min="1980" max="2027" value="${k(p.year || "2024")}" required/></div>
        <div class="field">
          <label for="ra-make">Make</label>
          <select id="ra-make" name="make" required disabled>
            <option value="">Loading makes...</option>
          </select>
        </div>
        <div class="field">
          <label for="ra-model">Model</label>
          <select id="ra-model" name="model" required disabled>
            <option value="">Select model</option>
          </select>
        </div>
        <div class="field">
          <label for="ra-part-category">Part Category</label>
          <select id="ra-part-category" name="part_category" required disabled>
            <option value="">Loading categories...</option>
          </select>
        </div>
        <div class="field">
          <label for="ra-part-name">Part Name</label>
          <select id="ra-part-name" name="part_name" required disabled>
            <option value="">Select part name</option>
          </select>
        </div>
        <div class="field"><label for="ra-oem">OEM Number (optional)</label><input id="ra-oem" name="oem_number" value="${k(p.oem_number || "")}"/></div>
        <div class="field"><label for="ra-cond">Condition Preference</label><select id="ra-cond" name="condition_pref"><option value="any">Any</option><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
        <div class="field"><label for="ra-qty">Quantity</label><input id="ra-qty" name="quantity" type="number" min="1" value="1" required/></div>
        <div class="field"><label for="ra-budget">Max Budget (₹, optional)</label><input id="ra-budget" name="budget_max" type="number" min="100"/></div>
        <div class="field"><label for="ra-loc">Location</label><input id="ra-loc" name="location" required value="${k(ke.user.city || "Pune")}"/></div>
        <div class="field"><label for="ra-exp">Expiry (hours)</label><input id="ra-exp" name="expires_in_hours" type="number" min="1" max="720" value="72"/></div>
        <div class="field full"><label for="ra-notes">Notes</label><textarea id="ra-notes" name="notes" placeholder="Specify brand preference, OEM code, or urgent delivery needs"></textarea></div>
        <div id="ra-form-error" class="alert alert-danger small-text full hidden" role="alert"></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Post Part Request</button></div>
      </form>
      `,
      (v) => {
        const b = v.querySelector("#ra-gv-pick"), g = v.querySelector("#ra-make"), y = v.querySelector("#ra-model"), C = v.querySelector("#ra-part-category"), L = v.querySelector("#ra-part-name"), M = v.querySelector("#ra-form-error"), N = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), S = (F, j) => {
          const U = (F || "").trim(), Q = (j || "").trim();
          !U || !Q || (N.has(U) || N.set(U, /* @__PURE__ */ new Set()), N.get(U).add(Q));
        }, T = (F, j) => {
          const U = (F || "").trim(), Q = (j || "").trim();
          !U || !Q || (x.has(U) || x.set(U, /* @__PURE__ */ new Set()), x.get(U).add(Q));
        }, E = (F, j = "") => {
          const U = (F || "").trim();
          if (!U) {
            y.innerHTML = '<option value="">Select model</option>', y.value = "", y.disabled = !0;
            return;
          }
          const Q = N.get(U) || /* @__PURE__ */ new Set(), P = Array.from(Q).sort((de, Z) => de.localeCompare(Z));
          j && !P.some((de) => de.toLowerCase() === j.toLowerCase()) && P.unshift(j), y.innerHTML = [
            '<option value="">Select model</option>',
            ...P.map((de) => `<option value="${k(de)}">${k(de)}</option>`)
          ].join("");
          const G = P.find((de) => de.toLowerCase() === (j || "").toLowerCase());
          y.value = G || "", y.disabled = !1;
        }, R = (F, j = "") => {
          const U = (F || "").trim();
          if (!U) {
            L.innerHTML = '<option value="">Select part name</option>', L.value = "", L.disabled = !0;
            return;
          }
          const Q = x.get(U) || /* @__PURE__ */ new Set(), P = Array.from(Q).sort((de, Z) => de.localeCompare(Z));
          j && !P.some((de) => de.toLowerCase() === j.toLowerCase()) && P.unshift(j), L.innerHTML = [
            '<option value="">Select part name</option>',
            ...P.map((de) => `<option value="${k(de)}">${k(de)}</option>`)
          ].join("");
          const G = P.find((de) => de.toLowerCase() === (j || "").toLowerCase());
          L.value = G || "", L.disabled = !1;
        }, $ = () => {
          const F = b.selectedOptions[0];
          if (F && F.value) {
            v.querySelector("#ra-cat").value = F.dataset.cat, v.querySelector("#ra-year").value = F.dataset.year;
            const j = F.dataset.make || "", U = F.dataset.model || "";
            S(j, U);
            const Q = Array.from(N.keys()).find((P) => P.toLowerCase() === j.toLowerCase()) || j;
            if (Q && !Array.from(g.options).some((P) => P.value === Q)) {
              const P = document.createElement("option");
              P.value = Q, P.textContent = Q, g.appendChild(P);
            }
            g.value = Q, E(Q, U);
          }
        };
        g.addEventListener("change", () => {
          E(g.value, "");
        }), C.addEventListener("change", () => {
          R(C.value, "");
        }), b.addEventListener("change", $), Promise.all([
          ce("/api/catalog/motorcycles").catch(() => ({ motorcycles: [] })),
          ce("/api/catalog/part-categories").catch(() => ({ categories: [] })),
          ce("/api/catalog/parts").catch(() => ({ parts: [] }))
        ]).then(([F, j, U]) => {
          var de;
          (F.motorcycles || []).forEach((Z) => {
            S(Z.brand_name, Z.model_name);
          }), l.filter((Z) => Z.vehicle.category === "bike").forEach((Z) => S(Z.vehicle.make, Z.vehicle.model)), p.make && p.model && S(p.make, p.model);
          const Q = Array.from(N.keys()).sort((Z, re) => Z.localeCompare(re));
          if (g.innerHTML = [
            '<option value="">Select make</option>',
            ...Q.map((Z) => `<option value="${k(Z)}">${k(Z)}</option>`)
          ].join(""), g.disabled = !1, (j.categories || []).forEach((Z) => {
            Z.name && !x.has(Z.name) && x.set(Z.name, /* @__PURE__ */ new Set());
          }), (U.parts || []).forEach((Z) => {
            T(Z.category_name, Z.part_name);
          }), p.part_name) {
            const Z = p.part_category || ((de = (U.parts || []).find((re) => (re.part_name || "").toLowerCase() === p.part_name.toLowerCase())) == null ? void 0 : de.category_name) || "Brakes";
            T(Z, p.part_name), p._resolvedCategory = Z;
          }
          const P = Array.from(x.keys()).sort((Z, re) => Z.localeCompare(re));
          if (C.innerHTML = [
            '<option value="">Select part category</option>',
            ...P.map((Z) => `<option value="${k(Z)}">${k(Z)}</option>`)
          ].join(""), C.disabled = !1, b.value)
            $();
          else if (p.make) {
            const Z = Q.find((re) => re.toLowerCase() === p.make.toLowerCase()) || p.make;
            g.value = Z, E(Z, p.model || "");
          } else
            E("", "");
          const G = p._resolvedCategory || p.part_category || "";
          if (G) {
            const Z = P.find((re) => re.toLowerCase() === G.toLowerCase()) || G;
            C.value = Z, R(Z, p.part_name || "");
          } else
            R("", "");
        }).catch(() => {
          M.textContent = "Failed to load catalog dropdown options. Please close and try again.", M.classList.remove("hidden"), g.disabled = !1, C.disabled = !1;
        });
        const A = v.querySelector("#new-req-form");
        A.addEventListener("submit", (F) => {
          if (F.preventDefault(), M.classList.add("hidden"), !g.value || !y.value || !C.value || !L.value) {
            M.textContent = "Please select Make, Model, Part Category, and Part Name.", M.classList.remove("hidden");
            return;
          }
          ot(A, async () => {
            const j = new FormData(A);
            try {
              await ce("/api/reverse-auction/requests", {
                method: "POST",
                body: {
                  garage_vehicle_id: j.get("garage_vehicle_id") ? Number(j.get("garage_vehicle_id")) : null,
                  vehicle_category: j.get("vehicle_category"),
                  make: j.get("make"),
                  model: j.get("model"),
                  year: Number(j.get("year")),
                  part_name: j.get("part_name"),
                  part_category: j.get("part_category"),
                  oem_number: j.get("oem_number") || null,
                  condition_pref: j.get("condition_pref"),
                  quantity: Number(j.get("quantity")),
                  budget_max: j.get("budget_max") ? Number(j.get("budget_max")) : null,
                  location: j.get("location"),
                  expires_in_hours: Number(j.get("expires_in_hours")),
                  notes: j.get("notes") || null
                }
              }), ft(), o = "mine", ne("Reverse auction request posted!", "success"), m();
            } catch (U) {
              M.textContent = U.message, M.classList.remove("hidden"), ne(U.message, "error");
            }
          });
        });
      }
    );
  }, m = async () => {
    var v;
    d();
    const p = document.getElementById("ra-list");
    try {
      const b = await ce(`/api/reverse-auction/requests?scope=${o}`);
      if (!b.requests.length) {
        p.innerHTML = sn(
          "No part requests in this view",
          o === "mine" ? "Post a spare-part request or check Matching Open Requests if you sell parts." : "No matching open requests right now.",
          '<button type="button" id="ra-empty-post" class="btn btn-primary btn-sm">+ Post Part Request</button>'
        ), (v = p.querySelector("#ra-empty-post")) == null || v.addEventListener("click", () => f());
        return;
      }
      p.innerHTML = b.requests.map((g) => {
        const y = g.buyer_id === ke.user.id, C = ["open", "quoted", "reopened"].includes(g.status), L = r && !y && C, M = (y || a) && ["open", "quoted", "expired"].includes(g.status), N = (y || a) && C;
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">#${g.id} • ${k(g.part_name)} (Qty: ${g.quantity})</h2>
                <p class="small-text muted">
                  Vehicle: ${k(g.year)} ${k(g.make)} ${k(g.model)} ${k(g.variant || "")} (${k(g.vehicle_category)})
                  ${g.oem_number ? `• OEM: <code>${k(g.oem_number)}</code>` : ""}
                  • Condition Pref: ${k(g.condition_pref)} • Location: ${k(g.location)}
                  • Buyer: ${k(g.buyer_name)}
                </p>
              </div>
              <div style="text-align:right;">
                ${bt(g.status)}
                <div class="small-text muted" style="margin-top:4px;">⏱ ${k(Nx(g))}</div>
                ${g.budget_max ? `<div class="small-text">Target Budget: ${xe(g.budget_max)}</div>` : ""}
              </div>
            </div>
            ${g.notes ? `<p class="small-text">${k(g.notes)}</p>` : ""}

            <div class="flex-row" style="margin:8px 0;">
              ${L ? `<button type="button" class="btn btn-primary btn-sm quote-btn" data-req-id="${g.id}">Submit Seller Quotation</button>` : ""}
              ${M ? `<button type="button" class="btn btn-secondary btn-sm reopen-btn" data-req-id="${g.id}">↻ Reopen Request (+72h)</button>` : ""}
              ${N ? `<button type="button" class="btn btn-ghost btn-sm cancel-req-btn" data-req-id="${g.id}">✕ Cancel Request</button>` : ""}
              ${y ? "" : `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${g.id}" data-user-id="${g.buyer_id}" data-part="${k(g.part_name)}">💬 Message Buyer</button>`}
            </div>

            ${g.quotations.length ? `
              <div class="table-wrap" style="margin-top:8px;">
                <table>
                  <thead>
                    <tr>
                      <th>Seller &amp; Reputation</th>
                      <th>Fitment &amp; Condition</th>
                      <th>Quote Breakdown</th>
                      <th>Warranty &amp; ETA</th>
                      <th>Status &amp; Counteroffers</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${g.quotations.map((x) => {
          var j;
          const S = C && !["accepted", "rejected", "withdrawn"].includes(x.status), T = x.seller_id === ke.user.id, E = S && (y || T || a), R = S && (y || a), $ = S && (T || a), A = (j = x.counter_offers) != null && j.length ? x.counter_offers[x.counter_offers.length - 1] : null, F = S && A && A.status === "pending" && (A.sender_role === "buyer" && (T || a) || A.sender_role === "seller" && (y || a));
          return `
                        <tr>
                          <td>
                            <strong>${k(x.seller_name)}</strong>
                            <div class="small-text muted">${k(x.seller_city || "")} • ★ ${Number(x.seller_rating || 0).toFixed(1)} (${x.seller_completed_orders} orders)</div>
                          </td>
                          <td>
                            ${nt(x.fitment_label, x.fitment_confidence === "confirmed_fit" ? "accent" : "warn", "•")}
                            <div class="small-text muted">${k(x.condition.replaceAll("_", " "))}</div>
                          </td>
                          <td class="tabular">
                            Unit: ${xe(x.effective_unit_price)} × ${g.quantity}<br/>
                            Delivery: ${xe(x.delivery_fee)}<br/>
                            <strong>Total: ${xe(x.effective_total)}</strong>
                          </td>
                          <td class="small-text">${k(x.warranty_terms)}<div class="muted">${x.delivery_days} day(s)</div></td>
                          <td>
                            ${bt(x.status)}
                            ${x.counter_offers.map((U) => `<div class="small-text muted">${k(U.sender_role)}: ${xe(U.proposed_price)} (${k(U.status)})${U.message ? ` — “${k(U.message)}”` : ""}</div>`).join("")}
                          </td>
                          <td>
                            <div class="stack" style="gap:6px;">
                              ${F ? `
                                <button type="button" class="btn btn-success btn-sm co-resp-btn" data-quote-id="${x.id}" data-action="accepted">✓ Accept Counter (${xe(A.proposed_price)})</button>
                                <button type="button" class="btn btn-danger btn-sm co-resp-btn" data-quote-id="${x.id}" data-action="rejected">✕ Decline Counter</button>
                              ` : ""}
                              ${E ? `<button type="button" class="btn btn-secondary btn-sm counter-btn" data-quote-id="${x.id}" data-unit="${x.effective_unit_price}">Counteroffer</button>` : ""}
                              ${R ? `<button type="button" class="btn btn-primary btn-sm accept-btn" data-quote-id="${x.id}" data-unit="${x.effective_unit_price}" data-qty="${g.quantity}" data-deliv="${x.delivery_fee}" data-total="${x.effective_total}">Accept (Simulated Order)</button>` : ""}
                              ${$ ? `<button type="button" class="btn btn-ghost btn-sm withdraw-btn" data-quote-id="${x.id}">Withdraw Quote</button>` : ""}
                              ${y && !T ? `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${g.id}" data-user-id="${x.seller_id}" data-part="${k(g.part_name)}">💬 Message Seller</button>` : ""}
                            </div>
                          </td>
                        </tr>`;
        }).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">No quotations submitted yet.</p>'}
          </article>`;
      }).join(""), p.querySelectorAll(".reopen-btn").forEach((g) => {
        g.addEventListener("click", async () => {
          try {
            await ce(`/api/reverse-auction/requests/${g.dataset.reqId}/reopen`, { method: "POST" }), ne("Request reopened for 72 hours!", "success"), m();
          } catch (y) {
            ne(y.message, "error");
          }
        });
      }), p.querySelectorAll(".cancel-req-btn").forEach((g) => {
        g.addEventListener("click", async () => {
          try {
            await ce(`/api/reverse-auction/requests/${g.dataset.reqId}/cancel`, { method: "POST" }), ne("Part request cancelled.", "info"), m();
          } catch (y) {
            ne(y.message, "error");
          }
        });
      }), p.querySelectorAll(".withdraw-btn").forEach((g) => {
        g.addEventListener("click", async () => {
          try {
            await ce(`/api/reverse-auction/quotations/${g.dataset.quoteId}/withdraw`, { method: "POST" }), ne("Quotation withdrawn.", "info"), m();
          } catch (y) {
            ne(y.message, "error");
          }
        });
      }), p.querySelectorAll(".co-resp-btn").forEach((g) => {
        g.addEventListener("click", async () => {
          try {
            await ce(`/api/reverse-auction/quotations/${g.dataset.quoteId}/counter/respond`, {
              method: "POST",
              body: { action: g.dataset.action }
            }), ne(`Counteroffer ${g.dataset.action}!`, g.dataset.action === "accepted" ? "success" : "info"), m();
          } catch (y) {
            ne(y.message, "error");
          }
        });
      }), p.querySelectorAll(".chat-ra-btn").forEach((g) => {
        g.addEventListener("click", async () => {
          try {
            const y = await ce("/api/conversations", {
              method: "POST",
              body: {
                context_type: "part_request",
                context_id: Number(g.dataset.reqId),
                recipient_user_id: Number(g.dataset.userId),
                initial_message: `Regarding Reverse Auction Request #${g.dataset.reqId} (${g.dataset.part})`
              }
            });
            window.appNavigate(`/messages?conv=${y.conversation.id}`);
          } catch (y) {
            ne(y.message, "error");
          }
        });
      }), p.querySelectorAll(".quote-btn").forEach((g) => {
        g.addEventListener("click", () => {
          wt(`Submit Quotation for Request #${g.dataset.reqId}`, `
            <form id="quote-form" class="form-grid">
              <div class="field"><label>Unit Price (₹)</label><input name="unit_price" type="number" min="1" required/></div>
              <div class="field"><label>Delivery Fee (₹)</label><input name="delivery_fee" type="number" min="0" value="150" required/></div>
              <div class="field"><label>Condition</label><select name="condition"><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
              <div class="field"><label>Fitment Confidence</label><select name="fitment_confidence"><option value="confirmed_fit">Confirmed fit</option><option value="possible_match">Possible match</option></select></div>
              <div class="field"><label>Delivery ETA (days)</label><input name="delivery_days" type="number" min="1" max="60" value="3" required/></div>
              <div class="field"><label>Warranty Terms</label><input name="warranty_terms" required value="6 months replacement warranty"/></div>
              <div class="field full"><label>Notes</label><textarea name="notes" placeholder="OEM verification or batch details"></textarea></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Submit Quotation</button></div>
            </form>
          `, (y) => {
            const C = y.querySelector("#quote-form");
            C.addEventListener("submit", (L) => {
              L.preventDefault(), ot(C, async () => {
                const M = new FormData(C);
                try {
                  await ce(`/api/reverse-auction/requests/${g.dataset.reqId}/quotations`, {
                    method: "POST",
                    body: {
                      unit_price: Number(M.get("unit_price")),
                      delivery_fee: Number(M.get("delivery_fee")),
                      condition: M.get("condition"),
                      fitment_confidence: M.get("fitment_confidence"),
                      delivery_days: Number(M.get("delivery_days")),
                      warranty_terms: M.get("warranty_terms"),
                      notes: M.get("notes") || null
                    }
                  }), ft(), ne("Quotation submitted!", "success"), m();
                } catch (N) {
                  ne(N.message, "error");
                }
              });
            });
          });
        });
      }), p.querySelectorAll(".counter-btn").forEach((g) => {
        g.addEventListener("click", () => {
          wt("Submit Counteroffer", `
            <form id="counter-form" class="form-grid">
              <div class="field full"><label>Proposed Unit Price (₹)</label><input name="proposed_price" type="number" min="1" required value="${k(g.dataset.unit)}"/></div>
              <div class="field full"><label>Message</label><input name="message" placeholder="e.g. Can you match this price with 2-day shipping?"/></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Send Counteroffer</button></div>
            </form>
          `, (y) => {
            const C = y.querySelector("#counter-form");
            C.addEventListener("submit", (L) => {
              L.preventDefault(), ot(C, async () => {
                const M = new FormData(C);
                try {
                  await ce(`/api/reverse-auction/quotations/${g.dataset.quoteId}/counter`, {
                    method: "POST",
                    body: { proposed_price: Number(M.get("proposed_price")), message: M.get("message") || null }
                  }), ft(), ne("Counteroffer sent!", "success"), m();
                } catch (N) {
                  ne(N.message, "error");
                }
              });
            });
          });
        });
      }), p.querySelectorAll(".accept-btn").forEach((g) => {
        g.addEventListener("click", () => {
          wt("Confirm Simulated Order Acceptance", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED ORDER CONFIRMATION:</strong><br/>
              Unit Price: ${xe(g.dataset.unit)} × ${k(g.dataset.qty)} + Delivery ${xe(g.dataset.deliv)} = <strong>${xe(g.dataset.total)}</strong>.<br/>
              This academic prototype records a simulated order and commission entry — no real payment is processed.
            </div>
            <form id="accept-quote-form" class="form-grid">
              <div class="field full">
                <label>Payment Mode (Simulated)</label>
                <select name="payment_method">
                  <option value="simulated_upi">Simulated UPI</option>
                  <option value="simulated_card">Simulated Card</option>
                  <option value="direct_agreed">Direct Offline Cash/Transfer</option>
                </select>
              </div>
              <div class="field full">
                <label style="display:flex;align-items:center;gap:8px;font-weight:500;">
                  <input type="checkbox" name="confirm_simulated_order" required style="width:auto;"/>
                  I confirm creating this clearly labelled simulated demo order.
                </label>
              </div>
              <div class="field full"><button type="submit" class="btn btn-success">Accept Quote &amp; Create Demo Order</button></div>
            </form>
          `, (y) => {
            const C = y.querySelector("#accept-quote-form");
            C.addEventListener("submit", (L) => {
              L.preventDefault(), ot(C, async () => {
                var N;
                const M = new FormData(C);
                try {
                  const x = await ce(`/api/reverse-auction/quotations/${g.dataset.quoteId}/accept`, {
                    method: "POST",
                    body: { confirm_simulated_order: !0, payment_method: M.get("payment_method") }
                  });
                  ft(), ne(`Simulated Order #${x.order.id} created! Ref: ${((N = x.order.simulated_payment) == null ? void 0 : N.simulated_ref) || ""}`, "success"), m();
                } catch (x) {
                  ne(x.message, "error");
                }
              });
            });
          });
        });
      });
    } catch (b) {
      p.innerHTML = `<div class="alert alert-danger">${k(b.message)}</div>`;
    }
  };
  e.querySelectorAll(".ra-scope").forEach((p) => {
    p.addEventListener("click", () => {
      o = p.dataset.scope, m();
    });
  }), document.getElementById("btn-new-part-req").addEventListener("click", () => f()), await m(), n.get("new") === "1" && f({
    make: n.get("make") || "",
    model: n.get("model") || "",
    year: n.get("year") || "2024",
    part_name: n.get("part_name") || "",
    oem_number: n.get("oem_number") || "",
    garage_vehicle_id: n.get("garage_vehicle_id") || ""
  });
}
const Dx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderReverseAuction: Ix
}, Symbol.toStringTag, { value: "Module" })), zu = /* @__PURE__ */ ee.createContext({});
function pa(e) {
  const n = ee.useRef(null);
  return n.current === null && (n.current = e()), n.current;
}
const Ox = typeof window < "u", Zr = Ox ? ee.useLayoutEffect : ee.useEffect, xl = /* @__PURE__ */ ee.createContext(null);
function zv(e, n) {
  e.indexOf(n) === -1 && e.push(n);
}
function Zd(e, n) {
  const r = e.indexOf(n);
  r > -1 && e.splice(r, 1);
}
const ks = (e, n, r) => r > n ? n : r < e ? e : r;
function Vx(e, n) {
  return e;
}
const Wn = {}, Hu = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e), Hv = (e) => typeof e == "object" && e !== null, Uu = (e) => /^0[^.\s]+$/u.test(e);
// @__NO_SIDE_EFFECTS__
function Bx(e) {
  let n;
  return () => (n === void 0 && (n = e()), n);
}
const Xt = /* @__NO_SIDE_EFFECTS__ */ (e) => e, na = (...e) => e.reduce((n, r) => (a) => r(n(a))), Xo = /* @__NO_SIDE_EFFECTS__ */ (e, n, r) => {
  const a = n - e;
  return a ? (r - e) / a : 1;
};
class Jr {
  constructor() {
    this.subscriptions = [];
  }
  add(n) {
    return zv(this.subscriptions, n), () => this.remove(n);
  }
  remove(n) {
    Zd(this.subscriptions, n);
  }
  notify(n, r, a) {
    const l = this.subscriptions.length;
    if (l)
      if (l === 1)
        this.subscriptions[0](n, r, a);
      else
        for (let o = 0; o < l; o++) {
          const d = this.subscriptions[o];
          d && d(n, r, a);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const rn = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, sa = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, Fx = /* @__NO_SIDE_EFFECTS__ */ (e, n) => n ? e * (1e3 / n) : 0, Ih = /* @__PURE__ */ new Set();
function qx(e, n, r) {
  Ih.has(n) || (console.warn(Vx(n)), Ih.add(n));
}
const $d = (e, n, r) => e * (3 * (1 - e) * ((1 - e) * n + e * r) + e * e);
// @__NO_SIDE_EFFECTS__
function fa(e, n, r, a) {
  return e === n && r === a ? Xt : (l) => {
    let o = 0, d = 1, f = l;
    for (let m = 0; ; m++) {
      f >= o && f <= d || (f = (o + d) / 2);
      const p = $d(f, e, r) - l;
      if (p * p < 1e-28 || m === 40)
        break;
      p > 0 ? d = f : o = f, f -= p * 1e-7 / ($d(f + 1e-7, e, r) - l - p);
    }
    return $d(f, n, a);
  };
}
const Uv = /* @__NO_SIDE_EFFECTS__ */ (e) => (n) => n <= 0.5 ? e(2 * n) / 2 : (2 - e(2 * (1 - n))) / 2, Wv = /* @__NO_SIDE_EFFECTS__ */ (e) => (n) => 1 - e(1 - n), Gv = /* @__PURE__ */ fa(0.33, 1.53, 0.69, 0.99), Wu = /* @__PURE__ */ Wv(Gv), zx = /* @__PURE__ */ Uv(Wu), Hx = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * Wu(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), Gu = (e) => 1 - Math.sin(Math.acos(e)), Kv = /* @__PURE__ */ Wv(Gu), Ux = /* @__PURE__ */ Uv(Gu), Wx = /* @__PURE__ */ fa(0.42, 0, 1, 1), Gx = /* @__PURE__ */ fa(0, 0, 0.58, 1), Ku = /* @__PURE__ */ fa(0.42, 0, 0.58, 1), Yu = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number", Qu = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", Kx = {
  linear: Xt,
  easeIn: Wx,
  easeInOut: Ku,
  easeOut: Gx,
  circIn: Gu,
  circInOut: Ux,
  circOut: Kv,
  backIn: Wu,
  backInOut: zx,
  backOut: Gv,
  anticipate: Hx
}, Yx = (e) => typeof e == "string", ra = (e) => {
  if (/* @__PURE__ */ Qu(e)) {
    const [n, r, a, l] = e;
    return /* @__PURE__ */ fa(n, r, a, l);
  } else if (Yx(e))
    return Kx[e];
  return e;
}, Et = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let No;
function Qx() {
  No = void 0;
}
const mt = {
  now: () => (No === void 0 && mt.set(Et.isProcessing || Wn.useManualTiming ? Et.timestamp : performance.now()), No),
  set: (e) => {
    No = e, queueMicrotask(Qx);
  }
}, wl = (e) => e.startsWith("--");
function Zo(e, n, r) {
  wl(n) ? e.style.setProperty(n, r) : e.style[n] = r;
}
const Xx = (e, n, r) => e.animate(n, r), Zx = (e, n, r) => new Animation(new KeyframeEffect(e, n, r)), Jd = 10;
function _l(e, { repeat: n, repeatType: r = "loop" }, a, l = 1) {
  let o, d, f = 0;
  for (let v = 0; v < e.length; v++) {
    const b = e[v];
    b !== null && (f++ || (o = b), d = b);
  }
  const p = l < 0 || n && r !== "loop" && n % 2 === 1 ? 0 : f - 1;
  return !p || a === void 0 ? p ? d : o : a;
}
const Sl = (e, n, r = 10) => {
  let a = "";
  const l = Math.max(Math.round(n / r), 2);
  for (let o = 0; o < l; o++)
    a += Math.round(e(o / (l - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${a.substring(0, a.length - 2)})`;
}, Xu = 2e4;
function $l(e, n = 50, r = Xu, a) {
  let l = 0, o = e.next(l);
  for (; !o.done && l < r; )
    l += n, o = e.next(l);
  return l >= r ? 1 / 0 : l;
}
function Yv(e, n = 100, r) {
  const { keyframes: a, velocity: l } = e, o = a && a[a.length - 1] - a[0], d = r({
    ...e,
    velocity: l && o ? l * n / o : l,
    keyframes: [0, n]
  }), f = Math.min($l(d), Xu);
  return {
    type: "keyframes",
    ease: (m) => d.next(f * m).value / n,
    duration: /* @__PURE__ */ sa(f)
  };
}
const Dh = 100, Oh = 10, Jx = 1, ew = 800, Qv = 0.3, tw = 0.3, nw = 0.01, sw = 2, rw = 5e-3, iw = 0.5, aw = 0.01, ow = 10, Vh = 0.05, Xv = (e) => e < 0 ? 1 / Math.max(1 + e, Vh) : Math.max(1 - e, Vh);
function Zv(e, n) {
  if (!(e > 1))
    return 1;
  const r = Math.sqrt(e * e - 1), a = e - r, l = e + r, o = 2 * r * Math.exp(-n) * (1 + n);
  return Jv((d) => l * Math.exp(-a * d) - a * Math.exp(-l * d) - o, (d) => Math.exp(-l * d) - Math.exp(-a * d), n) / n;
}
function eu(e, n) {
  return e * Math.sqrt(1 - n * n);
}
const lw = 12;
function Jv(e, n, r) {
  let a = r;
  for (let l = 1; l < lw; l++)
    a = a - e(a) / n(a);
  return a;
}
const Cd = 1e-3;
function cw({ duration: e = ew, bounce: n = Qv }) {
  let r, a;
  const l = Xv(n);
  e = ks(aw, ow, /* @__PURE__ */ sa(e)), l < 1 ? (r = (p) => {
    const v = p * l, b = v * e, g = eu(p, l), y = Math.exp(-b);
    return Cd - v / g * y;
  }, a = (p) => {
    const b = p * l * e, g = l * l * p * p * e, y = Math.exp(-b), C = eu(p * p, l);
    return (-r(p) + Cd > 0 ? -1 : 1) * -g * y / C;
  }) : (r = (p) => {
    const v = Math.exp(-p * e), b = p * e + 1;
    return -Cd + v * b;
  }, a = (p) => {
    const v = Math.exp(-p * e), b = -p * (e * e);
    return v * b;
  });
  const o = 5 / e, d = Jv(r, a, o), f = d * Zv(l, d * e), m = f * f;
  return {
    stiffness: m,
    damping: l * 2 * Math.sqrt(m),
    duration: /* @__PURE__ */ rn(e)
  };
}
const tu = (e, n) => (n ? e >= 0 : e > 0) && e < 1 / 0;
function Ed(e, n) {
  if (tu(e, n))
    return e;
}
function ey(e) {
  const n = Ed(e.stiffness), r = Ed(e.damping, !0), a = Ed(e.mass), l = {
    ...e,
    stiffness: n ?? Dh,
    damping: r ?? Oh,
    mass: a ?? Jx,
    isResolvedFromDuration: !1,
    // stiffness/damping/mass overrides duration/bounce
    isTimeDefined: (n ?? r ?? a) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
  };
  if (l.isTimeDefined) {
    if (e.visualDuration) {
      const o = Xv(e.bounce || 0), d = 2 * Math.PI / (e.visualDuration * 1.2) * Zv(o, 2 * Math.PI / 1.2);
      l.stiffness = d * d, l.damping = 2 * o * Math.sqrt(l.stiffness);
    } else
      Object.assign(l, cw(l)), l.isResolvedFromDuration = !0;
    (!tu(l.stiffness) || !tu(l.damping, !0)) && (l.stiffness = Dh, l.damping = Oh);
  }
  return l;
}
function Bh(e = tw, n = Qv) {
  const r = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: n
  } : e, a = r.keyframes[0], l = r.keyframes[r.keyframes.length - 1], o = { done: !1, value: a }, { stiffness: d, damping: f, mass: m, duration: p, isResolvedFromDuration: v, isTimeDefined: b } = ey(r), g = ($) => v ? 0 : -/* @__PURE__ */ sa($), y = f / (2 * Math.sqrt(d * m)), C = /* @__PURE__ */ sa(Math.sqrt(d / m)), L = y * C, M = {
    target: l,
    delta: l - a,
    velocity: g(r.velocity) || 0,
    restSpeed: 0,
    restDelta: 0
  }, N = () => {
    const $ = Math.abs(M.delta) < 5;
    M.restSpeed = r.restSpeed || ($ ? nw : sw), M.restDelta = r.restDelta || ($ ? rw : iw);
  };
  N();
  let x, S, T;
  if (y < 1) {
    const $ = eu(C, y), A = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    T = () => {
      A.A = (M.velocity + L * M.delta) / $, A.sinC = L * A.A + M.delta * $, A.cosC = L * M.delta - A.A * $;
    };
    const F = (j) => {
      j !== A.t && (A.t = j, A.env = Math.exp(-L * j), A.sin = Math.sin($ * j), A.cos = Math.cos($ * j));
    };
    x = (j) => (F(j), M.target - A.env * (A.A * A.sin + M.delta * A.cos)), S = (j) => (F(j), A.env * (A.sinC * A.sin + A.cosC * A.cos));
  } else if (y === 1) {
    const $ = { C: 0 };
    T = () => {
      $.C = M.velocity + C * M.delta;
    }, x = (A) => M.target - Math.exp(-C * A) * (M.delta + $.C * A), S = (A) => Math.exp(-C * A) * (C * $.C * A - M.velocity);
  } else {
    const $ = C * Math.sqrt(y * y - 1), A = L - $, F = L + $, j = $ < 1 || b ? 1 / 0 : 300 / $, U = (P, G) => Math.exp(G > j ? (L - P) * j - L * G : -P * G), Q = { S: 0, F: 0 };
    T = () => {
      const P = (M.velocity + L * M.delta) / $;
      Q.S = (M.delta + P) / 2, Q.F = (M.delta - P) / 2;
    }, x = (P) => M.target - Q.S * U(A, P) - Q.F * U(F, P), S = (P) => A * Q.S * U(A, P) + F * Q.F * U(F, P);
  }
  T();
  const E = v && p || null, R = {
    calculatedDuration: E,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: ($, A) => {
      M.target = $[$.length - 1], M.delta = M.target - $[0], M.velocity = g(A), r.restSpeed && r.restDelta || N(), R.calculatedDuration = E, o.done = !1, T();
    },
    velocity: ($) => /* @__PURE__ */ rn(S($)),
    next: ($) => {
      const A = x($);
      if (v)
        o.done = $ >= p;
      else {
        const F = /* @__PURE__ */ rn(S($));
        o.done = Math.abs(F) <= M.restSpeed && Math.abs(M.target - A) <= M.restDelta;
      }
      return o.value = o.done ? M.target : A, o;
    },
    toString: () => {
      const $ = Math.min($l(R), Xu), A = Sl((F) => R.next($ * F).value, $, 30);
      return $ + "ms " + A;
    }
  };
  return R;
}
const ei = /* @__PURE__ */ Object.assign(Bh, {
  applyToOptions: (e) => {
    const n = Yv(e, 100, Bh);
    return e.ease = n.ease, e.duration = /* @__PURE__ */ rn(n.duration), e.type = "keyframes", e;
  }
});
function ia({ keyframes: e, velocity: n = 0, power: r = 0.8, timeConstant: a = 325, bounceDamping: l = 10, bounceStiffness: o = 500, modifyTarget: d, min: f, max: m, restDelta: p = 0.5, restSpeed: v }) {
  const b = e[0], g = {
    done: !1,
    value: b
  }, y = ($) => $ < f || $ > m, C = ($) => f === void 0 ? m : m === void 0 || Math.abs(f - $) < Math.abs(m - $) ? f : m;
  let L = r * n;
  const M = b + L, N = d ? d(M) : M;
  N !== M && (L = N - b);
  const x = ($) => -L * Math.exp(-$ / a), S = ($) => {
    const A = x($);
    g.done = Math.abs(A) <= p, g.value = g.done ? N : $ ? N + A : b;
  };
  let T, E;
  const R = ($) => {
    y(g.value) && (T = $, E = ei({
      keyframes: [g.value, C(g.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -x($) / a * 1e3,
      damping: l,
      stiffness: o,
      restDelta: p,
      restSpeed: v
    }));
  };
  return R(0), {
    calculatedDuration: null,
    next: ($) => {
      let A = !1;
      return !E && T === void 0 && (A = !0, S($), R($)), T !== void 0 && $ >= T ? E.next($ - T) : (!A && S($), g);
    }
  };
}
const Md = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function dw(e) {
  let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), a = !1, l = !1, o;
  const d = /* @__PURE__ */ new Set();
  let f;
  function m(v) {
    d.has(v) && (r.add(v), e());
    try {
      (o = v)(f);
    } catch (b) {
      queueMicrotask(() => {
        throw b;
      });
    }
  }
  const p = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (v, b = !1, g = !1) => {
      const y = g && a, C = y ? n : r;
      return b && d.add(v), y && v !== o && C.delete(v), C.add(v), v;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (v) => {
      r.delete(v), d.delete(v);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (v) => {
      if (f = v, a) {
        l = !0;
        return;
      }
      a = !0;
      const b = n;
      n = r, r = b, n.forEach(m), n.clear(), o = void 0, a = !1, l && (l = !1, p.process(v));
    }
  };
  return p;
}
const uw = 40;
function ty(e, n, r = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let a = !1, l = !0;
  const o = () => a = !0, d = {}, f = {};
  for (const S of Md) {
    const T = d[S] = dw(o);
    f[S] = (E, R = !1, $ = !1) => (a || N(), T.schedule(E, R, $));
  }
  const { setup: m, read: p, resolveKeyframes: v, preUpdate: b, update: g, preRender: y, render: C, postRender: L } = d, M = () => {
    const S = Wn.useManualTiming, T = S ? r.timestamp : performance.now();
    a = !1, S || (r.delta = l ? 1e3 / 60 : Math.max(Math.min(T - r.timestamp, uw), 1)), r.timestamp = T, r.isProcessing = !0, m.process(r), p.process(r), v.process(r), b.process(r), g.process(r), y.process(r), C.process(r), L.process(r), r.isProcessing = !1, a && n && (l = !1, e(M));
  }, N = () => {
    a = !0, l = !0, r.isProcessing || e(M);
  };
  return { schedule: f, cancel: (S) => {
    for (let T = 0; T < Md.length; T++)
      d[Md[T]].cancel(S);
  }, state: r, steps: d };
}
const Zu = /* @__PURE__ */ ty(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Xt, !0, Et), et = Zu.schedule, An = Zu.cancel, Pd = Zu.steps, pw = (e) => {
  const n = ({ timestamp: r }) => e(r);
  return {
    start: (r = !0) => et.update(n, r),
    stop: () => An(n),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Et.isProcessing ? Et.timestamp : mt.now()
  };
}, Yr = (e) => Math.round(e * 1e5) / 1e5, ny = (e) => (n) => typeof n == "string" && n.startsWith(e), fw = /* @__PURE__ */ ny("--"), mw = /* @__PURE__ */ ny("var(--"), Cl = (e) => mw(e) ? hw.test(e.split("/*")[0].trim()) : !1, hw = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Ld(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
const Ju = (e) => typeof e == "number", sy = {
  test: Ju,
  parse: parseFloat,
  transform: (e) => e
}, aa = {
  test: Ju,
  parse: parseFloat,
  transform: (e) => ks(0, 1, e)
}, Eo = {
  test: Ju,
  parse: parseFloat,
  transform: (e) => e,
  default: 1
}, ry = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, gw = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, ep = (e, n) => (r) => !!(typeof r == "string" && gw.test(r) && r.startsWith(e) || n && r != null && Object.prototype.hasOwnProperty.call(r, n)), iy = (e, n, r) => (a) => {
  if (typeof a != "string")
    return a;
  const [l, o, d, f] = a.match(ry);
  return {
    [e]: parseFloat(l),
    [n]: parseFloat(o),
    [r]: parseFloat(d),
    alpha: f !== void 0 ? parseFloat(f) : 1
  };
}, Td = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: (e) => Math.round(ks(0, 255, e))
}, ay = ({ red: e, green: n, blue: r, alpha: a = 1 }) => "rgba(" + Td.transform(e) + ", " + Td.transform(n) + ", " + Td.transform(r) + ", " + Yr(aa.transform(a)) + ")", Hr = {
  test: /* @__PURE__ */ ep("rgb", "red"),
  parse: /* @__PURE__ */ iy("red", "green", "blue"),
  transform: ay
}, Mo = (e, n, r) => {
  const a = e.substring(1 + n * r, 1 + (n + 1) * r);
  return r > 1 ? a : a + a;
};
function vw(e) {
  const n = e.length > 5 ? 2 : 1, r = Mo(e, 3, n);
  return {
    red: parseInt(Mo(e, 0, n), 16),
    green: parseInt(Mo(e, 1, n), 16),
    blue: parseInt(Mo(e, 2, n), 16),
    alpha: r ? parseInt(r, 16) / 255 : 1
  };
}
const nu = {
  test: /* @__PURE__ */ ep("#"),
  parse: vw,
  transform: ay
}, ma = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
  test: (n) => typeof n == "string" && n.endsWith(e) && n.split(" ").length === 1,
  parse: parseFloat,
  transform: (n) => `${n}${e}`
}), hs = /* @__PURE__ */ ma("deg"), ss = /* @__PURE__ */ ma("%"), Ce = /* @__PURE__ */ ma("px"), yw = /* @__PURE__ */ ma("vh"), bw = /* @__PURE__ */ ma("vw"), Fh = {
  ...ss,
  parse: (e) => ss.parse(e) / 100,
  transform: (e) => ss.transform(e * 100)
}, Ur = {
  test: /* @__PURE__ */ ep("hsl", "hue"),
  parse: /* @__PURE__ */ iy("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: n, lightness: r, alpha: a = 1 }) => "hsla(" + Math.round(e) + ", " + ss.transform(Yr(n)) + ", " + ss.transform(Yr(r)) + ", " + Yr(aa.transform(a)) + ")"
}, ys = {
  test: (e) => Hr.test(e) || nu.test(e) || Ur.test(e),
  parse: (e) => Hr.test(e) ? Hr.parse(e) : Ur.test(e) ? Ur.parse(e) : nu.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? Hr.transform(e) : Ur.transform(e),
  getAnimatableNone: (e) => {
    const n = ys.parse(e);
    return n.alpha = 0, ys.transform(n);
  }
}, kw = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/, xw = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
function ww(e) {
  return isNaN(e) && typeof e == "string" && cy(e);
}
const oy = "number", ly = "color", _w = "var", Sw = "var(", qh = "${}", $w = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function cy(e) {
  const n = e.toString();
  return kw.test(n) || xw.test(n);
}
function ti(e) {
  const n = e.toString(), r = [], a = {
    color: [],
    number: [],
    var: []
  }, l = [];
  let o = 0;
  const f = n.replace($w, (m) => (ys.test(m) ? (a.color.push(o), l.push(ly), r.push(ys.parse(m))) : m.startsWith(Sw) ? (a.var.push(o), l.push(_w), r.push(m)) : (a.number.push(o), l.push(oy), r.push(parseFloat(m))), ++o, qh)).split(qh);
  return { values: r, split: f, indexes: a, types: l };
}
function Cw(e) {
  return ti(e).values;
}
function El({ split: e, types: n }) {
  const r = e.length;
  return (a) => {
    let l = "";
    for (let o = 0; o < r; o++)
      if (l += e[o], a[o] !== void 0) {
        const d = n[o];
        d === oy ? l += Yr(a[o]) : d === ly ? l += ys.transform(a[o]) : l += a[o];
      }
    return l;
  };
}
function Ew(e) {
  return El(ti(e));
}
const Mw = (e, n) => typeof e == "number" ? n != null && n.trim().endsWith("/") ? e : 0 : ys.test(e) ? ys.getAnimatableNone(e) : e;
function Pw(e) {
  const n = ti(e);
  return El(n)(n.values.map((a, l) => Mw(a, n.split[l])));
}
const rs = {
  test: ww,
  parse: Cw,
  createTransformer: Ew,
  getAnimatableNone: Pw
};
function Ad(e, n, r) {
  return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? e + (n - e) * 6 * r : r < 1 / 2 ? n : r < 2 / 3 ? e + (n - e) * (2 / 3 - r) * 6 : e;
}
function Lw({ hue: e, saturation: n, lightness: r, alpha: a }) {
  e /= 360, n /= 100, r /= 100;
  let l = 0, o = 0, d = 0;
  if (!n)
    l = o = d = r;
  else {
    const f = r < 0.5 ? r * (1 + n) : r + n - r * n, m = 2 * r - f;
    l = Ad(m, f, e + 1 / 3), o = Ad(m, f, e), d = Ad(m, f, e - 1 / 3);
  }
  return {
    red: Math.round(l * 255),
    green: Math.round(o * 255),
    blue: Math.round(d * 255),
    alpha: a
  };
}
function Jo(e, n) {
  return (r) => r > 0 ? n : e;
}
const vt = (e, n, r) => e + (n - e) * r, Tw = (e, n) => (r) => vt(e, n, r), Rd = (e, n, r) => {
  const a = e * e, l = r * (n * n - a) + a;
  return l < 0 ? 0 : Math.sqrt(l);
}, Aw = [nu, Hr, Ur], Rw = (e) => Aw.find((n) => n.test(e));
function zh(e) {
  const n = Rw(e);
  if (!n)
    return !1;
  let r = n.parse(e);
  return n === Ur && (r = Lw(r)), r;
}
const Hh = (e, n) => {
  const r = zh(e), a = zh(n);
  if (!r || !a)
    return Jo(e, n);
  const l = { ...r };
  return (o) => (l.red = Rd(r.red, a.red, o), l.green = Rd(r.green, a.green, o), l.blue = Rd(r.blue, a.blue, o), l.alpha = vt(r.alpha, a.alpha, o), Hr.transform(l));
}, su = /* @__PURE__ */ new Set(["none", "hidden"]);
function jw(e, n) {
  return su.has(e) ? (r) => r <= 0 ? e : n : (r) => r >= 1 ? n : e;
}
function tp(e) {
  return typeof e == "number" ? Tw : typeof e == "string" ? Cl(e) ? Jo : ys.test(e) ? Hh : Dw : Array.isArray(e) ? dy : typeof e == "object" ? ys.test(e) ? Hh : Nw : Jo;
}
function dy(e, n) {
  const r = [...e], a = r.length, l = e.map((o, d) => tp(o)(o, n[d]));
  return (o) => {
    for (let d = 0; d < a; d++)
      r[d] = l[d](o);
    return r;
  };
}
function Nw(e, n) {
  const r = { ...e, ...n }, a = {};
  for (const l in r)
    e[l] !== void 0 && n[l] !== void 0 && (a[l] = tp(e[l])(e[l], n[l]));
  return (l) => {
    for (const o in a)
      r[o] = a[o](l);
    return r;
  };
}
function Iw(e, n) {
  const r = [], a = { color: 0, var: 0, number: 0 };
  for (let l = 0; l < n.values.length; l++) {
    const o = n.types[l], d = e.indexes[o][a[o]], f = e.values[d] ?? 0;
    r[l] = f, a[o]++;
  }
  return r;
}
const Dw = (e, n) => {
  const r = ti(e), a = ti(n);
  return r.indexes.var.length === a.indexes.var.length && r.indexes.color.length === a.indexes.color.length && r.indexes.number.length >= a.indexes.number.length ? su.has(e) && !a.values.length || su.has(n) && !r.values.length ? jw(e, n) : na(dy(Iw(r, a), a.values), El(a)) : Jo(e, n);
}, Uh = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function Ow(e, n) {
  const r = Uh.exec(e);
  if (!r)
    return;
  const a = Uh.exec(n);
  if (!a || r[2] !== a[2])
    return;
  const l = r[2], o = parseFloat(r[1]), d = parseFloat(a[1]);
  return (f) => Yr(vt(o, d, f)) + l;
}
function np(e, n, r) {
  if (typeof e == "number" && typeof n == "number" && typeof r == "number")
    return vt(e, n, r);
  if (typeof e == "string" && typeof n == "string") {
    const l = Ow(e, n);
    if (l)
      return l;
  }
  return tp(e)(e, n);
}
function Vw(e, n, r) {
  const a = [], l = Wn.mix || np, o = e.length - 1;
  for (let d = 0; d < o; d++) {
    let f = (r == null ? void 0 : r(e[d], e[d + 1])) || l(e[d], e[d + 1]);
    if (n) {
      const m = Array.isArray(n) ? n[d] || Xt : n;
      f = na(m, f);
    }
    a.push(f);
  }
  return a;
}
function Bw(e, n, { clamp: r = !0, ease: a, mixer: l } = {}) {
  const o = e.length;
  if (o === 1)
    return () => n[0];
  if (o === 2 && n[0] === n[1])
    return () => n[1];
  const d = e[0] === e[1];
  e[0] > e[o - 1] && (e = [...e].reverse(), n = [...n].reverse());
  const f = Vw(n, a, l), m = f.length, p = (v) => {
    if (d && v < e[0])
      return n[0];
    let b = 0;
    if (m > 1)
      for (; b < e.length - 2 && !(v < e[b + 1]); b++)
        ;
    const g = /* @__PURE__ */ Xo(e[b], e[b + 1], v);
    return f[b](g);
  };
  return r ? (v) => p(ks(e[0], e[o - 1], v)) : p;
}
function uy(e) {
  const n = [0], r = e.length - 1;
  for (let a = 1; a <= r; a++)
    n.push(a / r);
  return n;
}
function Fw(e, n) {
  return e.map((r) => r * n);
}
function qw(e, n) {
  return e.map(() => n || Ku).splice(0, e.length - 1);
}
function gs(e) {
  return zw(e, np, Bw);
}
function zw({ duration: e = 300, keyframes: n, times: r, ease: a = "easeInOut", mixer: l }, o, d) {
  const f = typeof n[0] == "number" ? void 0 : l, m = /* @__PURE__ */ Yu(a) ? a.map(ra) : ra(a) || Ku, p = {
    done: !1,
    value: n[0]
  };
  let v = d ? -1 : 0;
  if (d && !f) {
    for (let C = 1; C < n.length; C++)
      if (n[C] !== n[C - 1]) {
        if (v >= 0) {
          v = -2;
          break;
        }
        v = C - 1;
      }
  }
  const b = r && r.length === n.length ? r : uy(n);
  if (v >= 0 || !d) {
    const C = b[v] * e, L = b[v + 1] * e, M = n[v], N = n[v + 1], x = Array.isArray(m) ? m[v] : m, S = (Wn.mix || o)(M, N), T = n.length - 2;
    return {
      calculatedDuration: e,
      next: (E) => (p.value = v && E < C ? S(0) : v < T && (E >= L || !e) ? typeof N == "number" ? N : S(1) : S(x(E >= L || !e ? 1 : E <= C ? 0 : (E - C) / (L - C))), p.done = E >= e, p)
    };
  }
  const g = Fw(b, e), y = d(g, n, {
    ease: Array.isArray(m) ? m : qw(n, m),
    mixer: f
  });
  return {
    calculatedDuration: e,
    next: (C) => (p.value = y(C), p.done = C >= e, p)
  };
}
const Hw = {
  decay: ia,
  inertia: ia,
  spring: ei
};
function py(e, n) {
  const { type: r } = e;
  typeof r == "string" && (e.type = r === "tween" || r === "keyframes" ? n : Hw[r]);
}
function Io(e, n) {
  var b;
  const { options: r } = e;
  py(r, gs);
  const { type: a, repeat: l = 0, repeatDelay: o = 0, repeatType: d, velocity: f = 0 } = r;
  let { keyframes: m } = r;
  const p = a || gs;
  if (n && p === gs && d !== "mirror") {
    Wh(e, r.duration ?? 300, l, o), e.generator = void 0, e.mixKeyframes = void 0;
    return;
  }
  if (e.mixKeyframes = void 0, p !== gs && typeof m[0] != "number") {
    const g = ((b = r.mixer) == null ? void 0 : b.call(r, m[0], m[1])) || np(m[0], m[1]);
    e.mixKeyframes = (y) => g(y / 100), m = [0, 100];
  }
  const v = p(m === r.keyframes ? r : { ...r, keyframes: m });
  d === "mirror" && (e.mirroredGenerator = p({
    ...r,
    keyframes: [...m].reverse(),
    velocity: -f
  })), v.calculatedDuration === null && (v.calculatedDuration = $l(v)), Wh(e, v.calculatedDuration, l, o), e.generator = v;
}
function Wh(e, n, r, a) {
  e.calculatedDuration = n, e.resolvedDuration = n + a, e.totalDuration = e.resolvedDuration * (r + 1) - a;
}
function fy(e, n, r) {
  const { generator: a, totalDuration: l, mixKeyframes: o, mirroredGenerator: d, resolvedDuration: f } = e, { keyframes: m, repeat: p, repeatType: v, repeatDelay: b } = e.options;
  if (r) {
    const L = e.delayState || (e.delayState = {
      done: !1,
      value: void 0
    });
    return L.value = m[0], L;
  }
  let g = n, y = a;
  if (p) {
    const L = Math.min(n, l) / f;
    let M = Math.floor(L), N = L % 1;
    !N && L >= 1 && (N = 1), N === 1 && M--, M = Math.min(M, p + 1), M % 2 && (v === "reverse" ? (N = 1 - N, b && (N -= b / f)) : v === "mirror" && (y = d)), g = ks(0, 1, N) * f;
  }
  const C = y.next(g);
  return o && (C.value = o(C.value)), C;
}
const Uw = 40, Ww = (e, n) => n - e > Uw && !Wn.useManualTiming ? n : e;
function my(e, n) {
  return {
    kind: e,
    animation: n,
    timestamp: mt.now(),
    frameTimestamp: Et.timestamp,
    frameIsProcessing: Et.isProcessing
  };
}
function Gw(e, n, r) {
  const a = globalThis.__MOTION_INSPECT__;
  if (a)
    try {
      a({
        ...my("animation-start", e),
        options: r ? { ...n, ...r } : n
      });
    } catch {
    }
}
function Kw(e, n) {
  const r = globalThis.__MOTION_INSPECT__;
  if (r)
    try {
      r({
        ...my("layout-animation-start", e),
        node: n
      });
    } catch {
    }
}
class hy {
  constructor() {
    this.isResolved = !1;
  }
  get finished() {
    return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((n) => {
      this._resolve = n;
    }));
  }
  /** @internal */
  updateFinished() {
    this._finished = this._resolve = void 0, this.isResolved = !1;
  }
  /** @internal */
  notifyFinished() {
    var n;
    this.isResolved = !0, (n = this._resolve) == null || n.call(this);
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(n, r) {
    return this.finished.then(n, r);
  }
}
const ni = /* @__PURE__ */ new WeakMap(), Do = {}, Yi = /* @__PURE__ */ new Set();
let gy = 0;
const ru = (e, n) => {
  n ? Yi.add(e) : Yi.delete(e), gy = Yi.size;
}, Yw = 6;
let ur = /* @__PURE__ */ new Map(), Un = /* @__PURE__ */ new Map();
const el = (e) => e.size >= Yw, vy = () => el(Un) || el(ur), Qw = (e) => el(Un) && Un.has(e) || el(ur) && ur.has(e), tl = /* @__PURE__ */ new Set();
let pr = 1e3 / 60, Qi = pr, nl = 0, sl = 0, lr = 0, Xi = 0, Po = 0, iu = 0, Zi = 0, zi;
const Xw = () => Xi = performance.now(), au = 4, yy = () => {
  const e = performance.now();
  if (!lr || e - Xi > 500)
    return Zi = 0;
  iu += Math.max(e - Zi - au - 1, 0), Zi = e, setTimeout(yy, au);
}, rl = { computer: 2e3, touch: 100, max: 500 };
let Gh;
const by = () => typeof matchMedia < "u" && (Gh || (Gh = matchMedia("(pointer:coarse)"))).matches, ou = (e) => Math.max(Un.size, ur.size) > e, ky = () => ou(by() ? rl.touch : rl.computer), Kh = (e) => Qi > pr * e && nl > (ou(rl.max) && by() ? ou(rl.max * 2) ? 1 / 0 : pr : Math.max(pr, sl) / 4);
let Ml = !1, il = 0, lu = 0, cu = 30;
const Zw = (e) => e.schedule(!0), du = (e) => {
  Ml = e, il = 12, lu = 0, e ? (tl.forEach(Zw), tl.clear()) : Yi.forEach(xy);
}, Jw = () => {
  const { timestamp: e } = Et;
  if (lr && e - lr < 500 && (Qi += (Math.min(e - lr, 100) - Qi) * 0.1, nl += (Math.max(iu - Po, 0) - nl) * 0.1, sl += (Po - sl) * 0.1, pr = Math.max(4, Math.min(pr, Qi))), lr = e, iu = 0, Po = (Xi = performance.now()) - e, !zi && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
    const n = new MessageChannel();
    zi = n.port2, n.port1.onmessage = () => {
      Po += performance.now() - Xi, requestAnimationFrame(Xw);
    };
  }
  Zi || (Zi = Xi, setTimeout(yy, au)), zi == null || zi.postMessage(0), !(il && --il) && (Ml ? Kh(1.1) ? lu = 0 : ++lu >= cu && (cu *= 2, du(!1)) : Kh(1.25) ? du(!0) : Yi.forEach(xy));
}, sp = (e) => !!(Do.mark = e2) && vy() && !Ml && ky() && !!tl.add(e), xy = (e) => e.isScrolling || sp(e) && e.demote(!0), al = (e) => tl.delete(e), wy = () => {
  ur = Un, Un = /* @__PURE__ */ new Map(), ur.forEach((e, n) => {
    var r;
    return ((r = e == null ? void 0 : e.animation) == null ? void 0 : r.state) === "running" && Un.set(n, e);
  }), vy() && ky() ? Jw() : (du(!0), Ml = !1, il = lr = nl = sl = 0, Qi = pr = 1e3 / 60, cu = 30), ur.size ? et.postRender(wy) : lr = 0;
}, e2 = (e, n) => {
  if (Un.has(e)) {
    n && Un.set(e, n);
    return;
  }
  Un.size || et.postRender(wy), Un.set(e, n);
};
class t2 extends hy {
  constructor(n, r, a, l, o) {
    super(), this.parent = n, this.options = r, this.value = a, this.plan = l, this.onDone = o, this.name = r.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => n2(this);
  }
  /**
   * Set the value, and call the transition's onUpdate.
   */
  update(n) {
    var r, a;
    this.value.set(n), (a = (r = this.plan.transition).onUpdate) == null || a.call(r, n);
  }
  /**
   * Keyframes are resolved: work out the generator and durations.
   */
  init() {
    this.resolver = void 0, !this.isStopped && (this.isReady = !0, this.composition && (this.canAccelerate = this.composition.canAccelerate(this.options)), Io(this, this.canAccelerate), this.parent.onTrackReady(this), this.composition && this.parent.state === "running" && _y(this));
  }
  /**
   * Its time in ms, delay included: the shared clock's, or where a
   * native scroll timeline has it.
   */
  at(n) {
    var r;
    return (this.scrollTimeline && ((r = this.group) == null ? void 0 : r.scrollTime(this))) ?? Py(this.parent, this, r2(this.parent, n));
  }
  sampleAt(n, r) {
    return this.sampleTime(this.at(n), r);
  }
  /**
   * Its value at a time in ms, delay included. Past its end that's its
   * final keyframe, unless `sampled`, which reads its generator there
   * too.
   */
  sampleTime(n, r, a) {
    this.generator || Io(this);
    const { options: l, totalDuration: o } = this;
    return n -= l.delay || 0, !a && n >= o && l.type !== ia ? _l(l.keyframes, l, r ? void 0 : l.finalKeyframe) : fy(this, Math.max(n, 0), n < 0).value;
  }
  /**
   * Whether its group runs it on the compositor.
   */
  isAccelerated() {
    const { group: n } = this;
    return n && !n.isJS && this.canAccelerate && !this.isDone && n.tracks.has(this);
  }
  /**
   * A `transform` moves from WAAPI to the main thread, while too many
   * elements repaint.
   */
  demote() {
    var r;
    const { parent: n } = this;
    this.native && (Ty(n, this), this.generator || Io(this), n.state === "running" && ((r = n.driver) == null || r.start()));
  }
  /**
   * And back, from where the clock has it. One that follows a timeline
   * from the main thread stays there, as WAAPI would run it on a clock.
   */
  schedule() {
    const { parent: n, pooled: r } = this;
    if (!(this.native || this.isDone || this.isStopped || n.isStopped || n.isCancelled || n.unfollow || !r))
      try {
        const a = Cy(this, ...r);
        a.playbackRate = n.playbackSpeed, uu(n, a);
      } catch {
      }
  }
  /**
   * Write where the compositor has it, and its velocity, to the value.
   */
  sync() {
    Ey(this, (n) => this.sampleAt(n, !0));
  }
  /**
   * What a group of animations holds for this value: the shared animation, while
   * the value plays in it.
   */
  get grouped() {
    return this.parent;
  }
  /**
   * The value now, while WAAPI plays it and doesn't set it.
   */
  liveValue() {
    return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(mt.now()) : void 0;
  }
  get state() {
    return this.isDone ? "finished" : this.isStopped ? "idle" : this.parent.state;
  }
  get startTime() {
    return this.parent.startTime;
  }
  get speed() {
    return this.parent.playbackSpeed;
  }
  set speed(n) {
    this.parent.speed = n;
  }
  /**
   * Finish this value now, at its end, or played backwards, its start.
   * Inertia has no target to end at, only where it is by now.
   */
  complete() {
    this.isDone || (this.update(this.options.type === ia ? this.sampleAt(mt.now()) : ip(this)), rp(this));
  }
}
function _y(e) {
  ap(e.parent, mt.now());
  const n = e.group = e.composition.join(e);
  n.isJS || n.schedule(!1);
}
function rp(e) {
  var a, l;
  const { parent: n, group: r } = e;
  e.isDone || n.numDone++, e.isDone = !0, e.notifyFinished(), e.onDone(), e.pooled && al(e), (l = (a = e.plan.transition).onComplete) == null || l.call(a), r && !r.isFinishing && r.release(e), (e.native || r) && Ay(n);
}
function ip(e) {
  const { options: n } = e;
  return _l(n.keyframes, n, n.finalKeyframe, e.parent.playbackSpeed);
}
function n2(e) {
  var n, r, a;
  e.isStopped || (e.parent.state === "idle" || ((r = (n = e.options).onStop) == null || r.call(n)), e.isStopped = !0, (a = e.resolver) == null || a.cancel(), Ry(e), p2(e.parent, e));
}
class s2 extends hy {
  constructor(n) {
    super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: n }, this.stop = () => this.stopAnimation();
  }
  updateTime(n) {
    this.currentTime = this.holdTime ?? Math.round(n - this.startTime) * this.playbackSpeed;
  }
  /**
   * Add a value. Its track joins the clock once init() is called with
   * its keyframes resolved.
   */
  add(n, r, a, l) {
    const o = new t2(this, n, r, a, l);
    return this.tracks.push(o), this.numPending++, o;
  }
  onTrackReady(n, r = n) {
    var f;
    Gw(r, n.options), this.numPending--, (f = this.js) == null || f.start();
    const { calculatedDuration: a, totalDuration: l, options: o } = n;
    a > this.calculatedDuration && (this.calculatedDuration = a);
    const d = l + (o.delay || 0);
    d > this.totalDuration && (this.totalDuration = d);
  }
  /**
   * Start the clock, once every value is added.
   */
  start() {
    o2(this), this.options.autoplay === !1 ? l2(this) : c2(this), a2(this, (n) => uu(this, n));
  }
  /**
   * Play a track on WAAPI, pooled with the animation's other WAAPI values:
   * the shared animation controls each one directly, with timing worked out once
   * for the plan.
   */
  pool(n, r, a) {
    if (n.name === "transform" && !a[0].pseudoElement && (n.pooled = [r, a], sp(n)))
      return n.init();
    n.resolver = void 0;
    const l = i2(n, a);
    let o;
    l && (nn == null ? void 0 : nn[0]) === this && nn[1] === r && nn[2] === l ? (nn[4][n.name] = n.options.keyframes, o = nn[3], ol.set(o, (ol.get(o) || 1) + 1), o.effect.setKeyframes(nn[4]), Pl(n.native = o, n)) : (o = Cy(n, r, a), l && o.effect.setKeyframes && (nn || queueMicrotask(() => nn = void 0), nn = [this, r, l, o, $y]));
    const { duration: d, iterations: f } = a[0];
    n.calculatedDuration = n.resolvedDuration = d, n.totalDuration = d * f, n.isReady = !0, this.onTrackReady(n), uu(this, o);
  }
  /**
   * Run the clock again, for values that move to the main thread.
   */
  get js() {
    return this.isOffloaded ? this.driver : void 0;
  }
  tick(n) {
    var L, M;
    if (this.startTime === null)
      return;
    ap(this, n);
    const { playbackSpeed: r, holdTime: a, totalDuration: l, tracks: o } = this;
    r && (this.startTime = Math.min(this.startTime, r > 0 ? n : n - l / r)), this.updateTime(n);
    const d = this.currentTime, f = r >= 0, m = a === null, p = this.state === "finished" && m, v = this.state === "running" && m, b = Ly(this);
    let g = this.numPending, y = 0, C = !1;
    for (let N = 0; N < o.length; N++) {
      const x = o[N];
      if (x.isDone || x.isStopped || !x.isReady)
        continue;
      const { options: S } = x, T = S.delay || 0, E = x.totalDuration, R = Py(this, x, d, b) - (f ? T : -T), $ = f ? R < 0 : R > E, A = p ? E : Math.max(R, 0);
      if (C || (C = !0, this.currentTime = A), x.native || !p && !this.isCancelling && x.isAccelerated()) {
        g++, y++;
        continue;
      }
      if ($ && !p && ((M = (L = x.value).get) == null ? void 0 : M.call(L)) === S.keyframes[0] && !x.plan.transition.onUpdate && !x.value.passiveEffect) {
        g++;
        continue;
      }
      x.generator || Io(x);
      const F = fy(x, A, $);
      let { value: j } = F;
      const U = !$ && (f ? x.calculatedDuration < 1 / 0 ? A >= E : F.done : A <= 0), Q = p || v && U;
      Q && S.type !== ia && (j = ip(x)), x.update(j), Q ? rp(x) : g++;
    }
    this.numOut && (this.tracks = o.filter((N) => !N.isStopped), this.numOut = 0), this.isOffloaded = g > 0 && g === y, !g && (v || p) && this.finish();
  }
  finish() {
    ll(this, "finished"), Ay(this);
  }
  stopAnimation() {
    for (const n of this.tracks)
      n.isStopped || jy(this, n);
    this.isStopped = !0, d2(this), this.state !== "idle" && (ll(this), Sy(this, "onStop")), u2(this);
  }
}
function r2(e, n) {
  return e.holdTime ?? Math.round((n - e.startTime) * e.playbackSpeed * 1e4) / 1e4;
}
function Sy(e, n) {
  var r, a;
  for (const l of e.tracks)
    l.isStopped || ((a = (r = l.options)[n]) == null || a.call(r));
}
let nn, $y;
const i2 = ({ name: e, plan: n, options: { delay: r, times: a, keyframes: l } }, [o, d]) => e !== "transform" && e !== "opacity" || o.pseudoElement || d || a ? "" : [
  o.duration,
  o.easing,
  o.iterations,
  o.direction,
  r,
  /**
   * Keyframe counts that differ would be spaced by the
   * browser over both, and a scroll timeline flattens the
   * easing of only some values.
   */
  l.length,
  n.base.allowFlatten
] + "", ol = /* @__PURE__ */ new WeakMap();
function Cy(e, n, [r, a]) {
  const { name: l, keyframes: o, times: d, delay: f } = e.options, m = $y = {
    [l]: o
  };
  d && (m.offset = d), a && (m.easing = a);
  const p = Xx(n, m, { ...r, delay: f });
  return Pl(e.native = p, e), p;
}
function uu(e, n) {
  if (e.isCancelled)
    return n.cancel();
  e.startTime !== null && (e.state === "paused" ? (n.pause(), n.currentTime = e.holdTime ?? 0) : (n.startTime = ap(e, mt.now()), e.holdTime === null || (n.currentTime = e.holdTime)));
}
function ap(e, n) {
  return e.startTime === e.pendingStartTime && (e.startTime = Ww(e.startTime, n)), e.pendingStartTime = void 0, e.startTime;
}
function a2(e, n, r) {
  for (const a of e.tracks) {
    const { native: l } = a;
    l && !a.isStopped && !a.isScrolling && n(l, a);
  }
}
function Ey(e, n) {
  const r = mt.now(), { state: a, playbackSpeed: l } = e.parent, o = n(r);
  return e.value.setWithVelocity(a === "running" && l ? n(r - Jd) : o, o, Jd), o;
}
const My = (e, n) => e.sampleTime(e.at(n), !1, !0);
function Py(e, { calculatedDuration: n, options: r }, a, l = Ly(e)) {
  return l ? a * (n + (r.delay || 0)) / l : a;
}
function Ly(e) {
  return e.unfollow && /* @__PURE__ */ rn(e.iterationDuration);
}
function Ty(e, n) {
  const r = n.native, a = n.options.pseudoElement;
  n.native = void 0, Pl(r, n, !1), (nn == null ? void 0 : nn[3]) === r && (nn = void 0);
  const l = (ol.get(r) || 1) - 1, o = l > 0;
  if (o && ol.set(r, l), o && r.effect.setKeyframes(r.effect.getKeyframes().map(({ [n.name]: d, ...f }) => f)), !n.isDone && e.startTime !== null) {
    const d = Ey(n, (f) => My(n, f));
    a || Ny(n, d);
  }
  a || o || r.cancel();
}
function Ay(e) {
  e.numDone < e.tracks.length - e.numOut || (e.startTime !== null && (e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration, ll(e, "finished")), e.isInterrupted || e.notifyFinished());
}
function o2(e) {
  const { driver: n = pw, startTime: r } = e.options;
  e.driver || (e.driver = n((l) => {
    var o;
    e.tick(l), e.isOffloaded && ((o = e.driver) == null || o.stop());
  })), Sy(e, "onPlay");
  const a = e.driver.now();
  e.state === "finished" ? (e.updateFinished(), e.startTime = a + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)) : e.holdTime !== null ? e.startTime = a - e.holdTime / (e.playbackSpeed || 1) : e.startTime || (e.startTime = r ?? (e.pendingStartTime = a)), e.holdTime = null, e.state = "running", e.driver.start();
}
function l2(e) {
  e.state = "paused", e.updateTime(mt.now()), e.holdTime = e.currentTime;
}
function c2(e, n, r) {
  for (const a of e.tracks) {
    const { group: l } = a;
    !a.composition || !a.isReady || a.isStopped || a.isDone || a.scrollTimeline || _y(a);
  }
}
function Ry(e) {
  const { value: n } = e;
  n.animation === e && (n.animation = void 0);
}
function d2(e) {
  e.tracks.forEach(Ry);
}
function u2(e) {
  var n;
  for (const r of e.tracks)
    (n = r.group) == null || n.release(r);
}
function ll(e, n = "idle") {
  var r;
  e.state = n, (r = e.driver) == null || r.stop(), e.driver = void 0, e.startTime = e.holdTime = null;
}
function jy(e, n) {
  if (n.pooled && al(n), n.native)
    Ty(e, n);
  else if (n.isAccelerated())
    n.sync();
  else {
    const r = mt.now();
    n.isReady && !n.isDone && e.startTime !== null && n.value.updatedAt !== r && (n.value.updatedAt = r, n.update(My(n, r)));
  }
}
function p2(e, n) {
  var r;
  jy(e, n), (r = n.group) == null || r.release(n), n.isReady || e.numPending--, n.isDone && (n.isDone = !1, e.numDone--), e.isInterrupted = !0, e.numOut++, e.numOut === e.tracks.length && ll(e);
}
function f2() {
  const e = this.tracks;
  if (Pl(this), !e[0].options.pseudoElement) {
    for (const n of e) {
      const r = ip(n);
      n.update(r), Ny(n, r);
    }
    this.cancel();
  }
  e.forEach((n) => n.isStopped || rp(n));
}
const Ny = (e, n) => {
  const r = e.value.owner.current;
  r && Zo(r, e.name, n);
};
function Pl(e, n, r = !0) {
  let a = e.tracks || [];
  for (const l of n ? [n] : a)
    l.pooled && ru(l, !!n && r);
  a = n ? a.filter((l) => l !== n).concat(r ? n : []) : [], e.tracks = a.length ? a : void 0, e.onfinish = a.length ? f2 : null;
}
const m2 = {};
function h2(e, n) {
  const r = /* @__PURE__ */ Bx(e);
  return () => m2[n] ?? r();
}
const cr = (e) => e * 180 / Math.PI, pu = (e) => {
  const n = cr(Math.atan2(e[1], e[0]));
  return fu(n);
}, g2 = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scaleZ: () => 1,
  scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
  rotate: pu,
  rotateZ: pu,
  skewX: (e) => cr(Math.atan(e[1])),
  skewY: (e) => cr(Math.atan(e[2])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, fu = (e) => (e = e % 360, e < 0 && (e += 360), e), Yh = pu, Qh = (e) => Math.hypot(e[0], e[1]), Xh = (e) => Math.hypot(e[4], e[5]), v2 = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Qh,
  scaleY: Xh,
  scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
  scale: (e) => (Qh(e) + Xh(e)) / 2,
  rotateX: (e) => fu(cr(Math.atan2(e[6], e[5]))),
  rotateY: (e) => fu(cr(Math.atan2(-e[2], e[0]))),
  rotateZ: Yh,
  rotate: Yh,
  skewX: (e) => cr(Math.atan(e[4])),
  skewY: (e) => cr(Math.atan(e[1])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function si(e) {
  return e.includes("scale") ? 1 : 0;
}
function op(e, n) {
  if (!e || e === "none")
    return si(n);
  const r = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
  if (!r)
    return si(n);
  const a = (r[1] ? v2 : g2)[n], l = r[2].split(",").map((o) => parseFloat(o));
  return typeof a == "function" ? a(l) : l[a];
}
let mu = !1, hu, gu;
function y2(e) {
  mu = !0;
  try {
    e();
  } finally {
    mu = !1, hu = gu = void 0;
  }
}
const Iy = (e, n) => ((!mu || e !== hu) && (hu = e, gu = getComputedStyle(e).transform || "none"), op(gu, n)), b2 = /* @__PURE__ */ new Set([
  "brightness",
  "contrast",
  "saturate",
  "opacity"
]);
function k2(e) {
  const [n, r] = e.slice(0, -1).split("(");
  if (n === "drop-shadow")
    return e;
  const [a] = r.match(ry) || [];
  if (!a)
    return e;
  const l = r.replace(a, "");
  let o = b2.has(n) ? 1 : 0;
  return a !== r && (o *= 100), n + "(" + o + l + ")";
}
const x2 = /\b([a-z-]*)\(.*?\)/gu, w2 = /* @__PURE__ */ Object.assign({}, rs, {
  getAnimatableNone: (e) => {
    const n = e.match(x2);
    return n ? n.map(k2).join(" ") : e;
  }
}), _2 = /* @__PURE__ */ Object.assign({}, rs, {
  getAnimatableNone: (e) => {
    const n = rs.parse(e);
    return rs.createTransformer(e)(n.map((a) => typeof a == "number" ? 0 : typeof a == "object" ? { ...a, alpha: 1 } : a));
  }
});
let Zh, Jh, jd;
function lp(e, n) {
  return e === Zh && n === Jh || (jd = (e === "filter" || e === "WebkitFilter" ? w2 : e === "mask" || e === "WebkitMask" ? _2 : rs).getAnimatableNone(n), Zh = e, Jh = n), jd;
}
function Dy(e) {
  for (let n = 1; n < e.length; n++)
    e[n] ?? (e[n] = e[n - 1]);
}
const bs = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "scaleZ",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], hn = /* @__PURE__ */ new Set([...bs, "pathRotation"]), eg = (e) => e === sy || e === Ce, S2 = /* @__PURE__ */ new Set(["x", "y", "z"]), $2 = /* @__PURE__ */ bs.filter((e) => !S2.has(e));
function C2(e) {
  const n = [];
  return $2.forEach((r) => {
    const a = e.getValue(r);
    if (a !== void 0) {
      const l = a.get(), o = si(r);
      if (l === o)
        return;
      n.push([r, l]), a.set(o);
    }
  }), n;
}
const E2 = /* @__PURE__ */ new Set(["bottom", "right"]);
function tg(e, n, r, a, l, o) {
  const d = parseFloat(e);
  if (!isNaN(d))
    return d;
  const { min: f, max: m } = n()[r], p = m - f;
  return o === "border-box" ? p : p - parseFloat(a) - parseFloat(l);
}
const ng = ({ transform: e }) => op(e, "x"), sg = ({ transform: e }) => op(e, "y"), Nd = {
  // Dimensions
  width: ({ width: e, paddingLeft: n = "0", paddingRight: r = "0", boxSizing: a }, l) => tg(e, l, "x", n, r, a),
  height: ({ height: e, paddingTop: n = "0", paddingBottom: r = "0", boxSizing: a }, l) => tg(e, l, "y", n, r, a),
  top: ({ top: e }) => parseFloat(e),
  left: ({ left: e }) => parseFloat(e),
  bottom: ({ top: e }, n) => {
    const { y: r } = n();
    return parseFloat(e) + (r.max - r.min);
  },
  right: ({ left: e }, n) => {
    const { x: r } = n();
    return parseFloat(e) + (r.max - r.min);
  },
  // Transform, including translate longform names
  x: ng,
  y: sg,
  translateX: ng,
  translateY: sg
}, fr = /* @__PURE__ */ new Set();
let vu = !1, yu = !1, M2 = !1;
function P2() {
  if (yu) {
    const e = [], n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
    fr.forEach((l) => {
      l.needsMeasurement && (e.push(l), n.add(l.element), E2.has(l.name) && r.add(l.element));
    });
    const a = /* @__PURE__ */ new Map();
    r.forEach((l) => {
      const o = C2(l);
      o.length && (a.set(l, o), l.render());
    }), e.forEach((l) => l.measureInitialState()), n.forEach((l) => {
      l.render();
      const o = a.get(l);
      o && o.forEach(([d, f]) => {
        var m;
        (m = l.getValue(d)) == null || m.set(f);
      });
    }), e.forEach((l) => l.measureEndState()), e.forEach((l) => {
      l.suspendedScrollY !== void 0 && window.scrollTo(0, l.suspendedScrollY);
    });
  }
  yu = !1, vu = !1, fr.forEach((e) => e.complete(M2)), fr.clear();
}
function L2() {
  y2(() => fr.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (yu = !0);
  }));
}
function T2(e, n, r) {
  if (typeof e == "string") {
    if (Hu(e) || Uu(e))
      return parseFloat(e);
    if (!rs.test(e) && rs.test(r))
      return lp(n, r);
  }
  return e ?? void 0;
}
function A2(e, n, r, a) {
  e.setCurrent(n), a && (r != null && r.latestValues) && (r.latestValues[a] = n);
}
class Oy {
  constructor(n, r, a, l, o, d = !1) {
    this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...n], this.onComplete = r, this.name = a, this.motionValue = l, this.element = o, this.isAsync = d;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (fr.add(this), vu || (vu = !0, et.read(L2), et.resolveKeyframes(P2))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: n, name: r, element: a, motionValue: l } = this;
    if (n[0] === null) {
      const o = l == null ? void 0 : l.get(), d = n[n.length - 1];
      if (o !== void 0)
        n[0] = o;
      else if (a && r) {
        const f = T2(a.readValue(r, d), r, d);
        f !== void 0 && (n[0] = f);
      }
      if (n[0] === void 0 && (n[0] = d), l && o === void 0) {
        const f = n[0];
        n.some((m) => m !== null && m !== f) ? A2(l, f, a, r) : l.set(f);
      }
    }
    Dy(n);
  }
  measureInitialState() {
  }
  measureEndState() {
  }
  complete(n = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, n), fr.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (fr.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const oa = (e, n) => n && typeof e == "number" ? n.transform(e) : e, rg = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: Math.round
}, Vy = {
  rotate: hs,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: hs,
  rotateX: hs,
  rotateY: hs,
  rotateZ: hs,
  scale: Eo,
  scaleX: Eo,
  scaleY: Eo,
  scaleZ: Eo,
  skew: hs,
  skewX: hs,
  skewY: hs,
  distance: Ce,
  translateX: Ce,
  translateY: Ce,
  translateZ: Ce,
  x: Ce,
  y: Ce,
  z: Ce,
  perspective: Ce,
  transformPerspective: Ce,
  opacity: aa,
  originX: Fh,
  originY: Fh,
  originZ: Ce
}, Qr = /* @__PURE__ */ Object.assign({
  // Border props
  borderWidth: Ce,
  borderTopWidth: Ce,
  borderRightWidth: Ce,
  borderBottomWidth: Ce,
  borderLeftWidth: Ce,
  borderRadius: Ce,
  borderTopLeftRadius: Ce,
  borderTopRightRadius: Ce,
  borderBottomRightRadius: Ce,
  borderBottomLeftRadius: Ce,
  // Positioning props
  width: Ce,
  maxWidth: Ce,
  height: Ce,
  maxHeight: Ce,
  top: Ce,
  right: Ce,
  bottom: Ce,
  left: Ce,
  inset: Ce,
  insetBlock: Ce,
  insetBlockStart: Ce,
  insetBlockEnd: Ce,
  insetInline: Ce,
  insetInlineStart: Ce,
  insetInlineEnd: Ce,
  // Spacing props
  padding: Ce,
  paddingTop: Ce,
  paddingRight: Ce,
  paddingBottom: Ce,
  paddingLeft: Ce,
  paddingBlock: Ce,
  paddingBlockStart: Ce,
  paddingBlockEnd: Ce,
  paddingInline: Ce,
  paddingInlineStart: Ce,
  paddingInlineEnd: Ce,
  margin: Ce,
  marginTop: Ce,
  marginRight: Ce,
  marginBottom: Ce,
  marginLeft: Ce,
  marginBlock: Ce,
  marginBlockStart: Ce,
  marginBlockEnd: Ce,
  marginInline: Ce,
  marginInlineStart: Ce,
  marginInlineEnd: Ce,
  // Typography
  fontSize: Ce,
  // Misc
  backgroundPositionX: Ce,
  backgroundPositionY: Ce
}, Vy, {
  zIndex: rg,
  // SVG
  fillOpacity: aa,
  strokeOpacity: aa,
  numOctaves: rg
}), R2 = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, ig = {}, bu = (e, n, r = oa(n, Vy[e])) => (ig[e] || (ig[e] = (R2[e] || e) + "(")) + r + ")", By = (e, n) => (typeof n == "number" ? n : parseFloat(n)) === (e.startsWith("scale") ? 1 : 0);
function Fy(e, n, r, a = bs) {
  let l = "";
  for (let d = 0; d < a.length; d++) {
    const f = a[d], m = e[f];
    if (m === void 0)
      continue;
    const p = r && (n[f] = oa(m, Qr[f]));
    By(f, m) || (l += (l && " ") + bu(f, m, p || void 0));
  }
  const o = e.pathRotation;
  return o && (l += (l && " ") + bu("rotate", o)), r ? r(n, l) : l || "none";
}
const Wr = ([e, n, r, a]) => `cubic-bezier(${e}, ${n}, ${r}, ${a})`, ku = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Wr([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Wr([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Wr([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Wr([0.33, 1.53, 0.69, 0.99])
}, Ll = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
]), j2 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, N2 = (e) => e.some((n) => typeof n == "string" && j2.test(n)), I2 = ({ mixer: e, keyframes: n }) => e && typeof n[0] != "number" && n.some((r, a) => a && e(n[a - 1], r)), D2 = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), qy = () => !Wn.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function zy(e, n) {
  const { onUpdate: r, transformTemplate: a } = e.motionValue.owner.getProps();
  return !r && !e.hasOnUpdate && (!n || !a) && e.type !== "inertia" && !I2(e);
}
function O2(e) {
  var p;
  const { motionValue: n, name: r, repeatDelay: a, repeatType: l, damping: o, keyframes: d } = e, f = !!(r && Ll.has(r));
  if (!f && !(r && D2.has(r)))
    return !1;
  const m = (p = n == null ? void 0 : n.owner) == null ? void 0 : p.current;
  return !(m instanceof HTMLElement) && !(m instanceof SVGElement) ? !1 : qy() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (f || N2(d)) && !a && l !== "mirror" && o !== 0 && zy(e, r === "transform");
}
const cp = /* @__PURE__ */ h2(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Id = {}, xu = 50, Dd = /* @__PURE__ */ new Map(), V2 = (e, n, r) => {
  e = Math.ceil(e);
  let a = Dd.get(e);
  if (!a) {
    const l = a = /* @__PURE__ */ new Set();
    Dd.set(e, a), setTimeout(() => {
      Dd.delete(e), l.forEach((o) => o());
    }, e - n);
  }
  return a.add(r), () => a.delete(r);
}, ag = 16, B2 = 100, og = /* @__PURE__ */ new WeakMap(), F2 = (e, n) => {
  let r = og.get(e);
  return (r == null ? void 0 : r[0]) !== n && og.set(e, r = [n, Sl(e, n + 1, 1)]), r[1];
}, q2 = (e, n) => {
  if (/* @__PURE__ */ Qu(e))
    return Wr(e);
  const r = typeof e == "string" && ku[e];
  return r && r[0] !== "c" ? r : F2(ra(e), n);
}, lg = (e, n) => e - n, Hy = (e) => e.motionValue.owner, Uy = (e) => ni.get(e), Od = ({ state: e }) => e === "idle" || e === "finished", ms = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed), Vd = (e) => e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed, ar = (e, n) => {
  var a;
  const r = e.getValue(n);
  return r ? r.get() : (a = e.latestValues) == null ? void 0 : a[n];
}, Bd = (e) => {
  let n = "";
  for (const r in e)
    n += bu(r, e[r]) + " ";
  return n || "none";
}, z2 = { canAccelerate: H2, join: K2 }, Wy = (e, n, r) => {
  var a;
  return (e !== "pathRotation" && hn.has(e) || r && e !== "transform" && Ll.has(e)) && ((a = n.owner) == null ? void 0 : a.current) instanceof HTMLElement && qy() && cp() ? z2 : void 0;
};
function H2(e) {
  var r;
  const n = Hy(e);
  return (
    /**
     * A literal transform, or pathRotation, replaces or adds to the
     * transform we'd build. styleEffect builds its own as "none".
     */
    (ar(n, "transform") || "none") === "none" && !ar(n, "pathRotation") && /**
     * Layout animations write transform every frame.
     */
    !((r = n.projection) != null && r.isProjecting()) && /**
     * onUpdate, transformTemplate, inertia and custom mixers stay on
     * the main thread. Mixer is asked last, as it's user code.
     */
    zy(e, !0)
  );
}
function U2(e, n) {
  const { startTime: r, calculatedDuration: a, resolvedDuration: l, totalDuration: o, options: d } = e;
  let { speed: f } = e;
  const { keyframes: m, repeat: p, repeatType: v, repeatDelay: b, type: g, delay: y } = d, C = ks(2, xu, Math.ceil(a / Jd));
  let { ease: L, times: M } = d, N = M || uy(m), x;
  if (!(l < 1 / 0) || !f || v === "mirror" || n && p || N.length !== m.length || N[0] || N[N.length - 1] !== 1 || N.some((F, j) => j && F <= N[j - 1]))
    return;
  if (g === gs)
    L ?? (L = "easeInOut"), x = N.slice(1).map((F, j) => q2(/* @__PURE__ */ Yu(L) ? L[j] || "linear" : L, C));
  else {
    const F = parseFloat(m[0]), j = parseFloat(m[1]) - F;
    if (!(Math.abs(j) > 0))
      return;
    N = [0, 1], x = [
      Sl((U) => (parseFloat(e.sampleTime(y + U * a, !0)) - F) / j, C + 1, 1)
    ];
  }
  let S = m, T = r + y / f, E = p ? l : o, R = p + 1;
  const $ = v === "reverse", A = () => {
    N.unshift(0), S = [S[0], ...S], x.unshift("linear");
  };
  if (n) {
    if (y) {
      const F = o / (y + o);
      N = N.map((j) => 1 - F + j * F), A();
    }
    T = E = 0, R = f = 1;
  } else if (p && b) {
    const F = a / l, j = $ ? (1 - F) / 2 : 0;
    N = [...N.map((U) => j + U * F), 1], S = [...S, S[S.length - 1]], x.push("linear"), $ && (A(), T -= j * l / f), R -= 1 - F - j;
  }
  return [
    T,
    E,
    R,
    /**
     * Over a scroll timeline nothing repeats, as checked above.
     */
    p && $ ? "alternate" : "normal",
    f,
    N,
    S,
    x
  ];
}
let qr;
const W2 = (e, n) => e.length === n.length && e.every((r, a) => r === n[a]);
let Hi;
const Fd = 100, G2 = (e) => {
  Hi || queueMicrotask(() => {
    const n = Hi;
    Hi = void 0, n.forEach((r) => r());
  }), (Hi || (Hi = [])).push(e);
};
function K2(e) {
  const n = Hy(e.options), r = Uy(n.current) || Y2(n);
  return r.tracks.add(e), r;
}
function Y2(e) {
  const n = e.current, r = /* @__PURE__ */ new Set();
  let a = {}, l = [], o = [];
  const d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Map();
  let m;
  const p = () => be(!0), v = (I) => {
    clearTimeout(m), I === void 0 || (m = setTimeout(p, I));
  };
  let b, g, y, C = 0, L = 0, M = !1, N = !1, x, S = !1, T = !1, E = !1, R = !1, $ = !1, A = -1 / 0;
  const F = (I) => {
    for (const B of r)
      if (B.name === I)
        return !0;
  }, j = () => {
    const I = {};
    let B;
    for (const D of bs) {
      const W = ar(e, D);
      W !== void 0 && (B = I[D] = W);
    }
    d.forEach((D) => {
      const W = ar(e, D);
      W !== void 0 && Zo(n, D, W);
    }), B !== void 0 && Zo(n, "transform", Fy(I, {}));
  }, U = (I = !0) => {
    I && j(), clearTimeout(m), x == null || x(), b = void 0, g && (g.onfinish = g.oncancel = null, g.cancel(), g = y = void 0, ae.isScrolling = !1, ru(ae, !1));
  }, Q = (I) => {
    const B = {};
    a = {}, o = [];
    for (const D of r) {
      const { name: W } = D;
      B[W] = D, hn.has(W) || (o.push(W), d.add(W), ms(D) && (a[W] = D.sampleAt(I)));
    }
    return l = bs.filter((D) => {
      const W = B[D];
      if (W && !ms(W))
        return !0;
      const le = a[D] = W ? W.sampleAt(I) : ar(e, D);
      return le !== void 0 && !By(D, le);
    }), B;
  }, P = () => {
    const I = l.length ? { transform: [] } : {};
    for (const B of o)
      I[B] = [];
    return I;
  }, G = (I, B) => {
    const D = Zx(n, I, B);
    return D.oncancel = () => g === D && oe(), g || ru(ae, !0), g = D;
  }, de = (I, B) => {
    var Ut, Jt;
    const D = {};
    let W, le = !1;
    const ve = [], ie = l.concat(o), he = {};
    for (const Ne of ie) {
      const Me = I[Ne];
      if (!Me || ms(Me))
        continue;
      const Ke = U2(Me, B);
      if (!Ke)
        return;
      D[Ne] = Ke;
      const { curve: Re } = Me.options;
      Re && !(((Ut = he[Re]) == null ? void 0 : Ut[1]) >= Ke[1]) && (he[Re] = Ke);
    }
    for (const Ne in D) {
      const Me = D[Ne], Ke = he[I[Ne].options.curve];
      if (Ke && (Me[1] = Ke[1], Me[7] = Ke[7]), W) {
        if (Me[2] !== W[2] || Me[3] !== W[3] || Me[4] !== W[4])
          return;
        le || (le = Math.abs(Me[0] - W[0]) > 1 || Math.abs(Me[1] - W[1]) > 1);
      }
      W || (W = Me);
    }
    if (!W)
      return null;
    let { 0: Se, 1: je, 2: we, 3: Ze, 4: Fe } = W;
    const De = Object.values(D);
    if (le) {
      if (we !== 1 || !(Fe > 0))
        return;
      Se = Math.min(...De.map((Me) => Me[0])), je = Math.max(...De.map(([Me, Ke]) => (Me - Se) * Fe + Ke));
      let Ne = Se;
      for (const [Me, Ke] of [...De].sort((Re, ut) => Re[0] - ut[0])) {
        if (Me > Ne + 1)
          return;
        Ne = Math.max(Ne, Me + Ke / Fe);
      }
      for (const Me of De) {
        const Ke = (Me[0] - Se) * Fe;
        Me[5] = Me[5].map((Re) => (Ke + Re * Me[1]) / je);
      }
    }
    for (const Ne of De)
      for (const Me of Ne[5])
        ve.includes(Me) || ve.push(Me);
    if (ve.sort(lg), De.every((Ne) => Ne[5].length === ve.length)) {
      const Ne = [], Me = P();
      let Ke = !0;
      for (let Re = 0; Re < ve.length; Re++) {
        const ut = {};
        let Ue;
        for (const lt of ie) {
          const fe = D[lt], ye = fe ? fe[6][Re] : a[lt];
          fe && ye !== fe[6][Re + 1] && (Ue && Ue !== fe[7][Re] && (Ke = !1), Ue = fe[7][Re]), Me[lt] ? Me[lt].push(ye) : ut[lt] = ye;
        }
        (Jt = Me.transform) == null || Jt.push(Bd(ut)), Re < ve.length - 1 && Ne.push(Ue || "linear");
      }
      if (Ke)
        return [
          Se,
          je,
          we,
          Ze,
          Fe,
          ve,
          Me,
          Ne
        ];
    }
    const Ae = we === 1 && !B, qe = (Ne) => Se + Ne * je / Fe, We = (Ne, Me) => {
      const Ke = Ne.length - 1, Re = Ne.indexOf(Me);
      return Re >= 0 || Me > Ne[Ke] ? Re >= 0 ? Re : Ke : Ne.findIndex((ut) => ut > Me) - 1;
    }, Ge = (Ne, Me) => Me >= 0 && Me < Ne.length - 1 && Ne[Me] !== Ne[Me + 1], Be = ve.slice(1).map((Ne, Me) => {
      let Ke = "linear", Re, ut = !0;
      for (const Ue in D) {
        const { 5: lt, 6: fe, 7: ye } = D[Ue], Ie = We(lt, ve[Me]);
        if (!Ge(fe, Ie))
          continue;
        const Ye = ye[Ie];
        ((lt[Ie] !== ve[Me] || lt[Ie + 1] !== Ne) && (B || Ye !== "linear") || Re && Re !== Ye) && (ut = !1), Ke = Re = Ye;
      }
      if (ut)
        return Ke;
    });
    let Xe = 0;
    if (Be.forEach((Ne, Me) => Ne === void 0 && (Xe += ve[Me + 1] - ve[Me])), Xe && !Ae)
      return;
    const He = Math.max(2 * ag * Fe / je, 2 * Xe / xu), st = [], rt = [], _t = P(), Mt = (Ne, Me, Ke) => {
      var ut;
      const Re = {};
      for (const Ue of ie) {
        let lt = a[Ue];
        if (D[Ue]) {
          const { 5: fe, 6: ye } = D[Ue], Ie = We(fe, ve[Me]);
          if (lt = ye[Math.max(Ie, 0)], Ge(ye, Ie) && (Ke || fe[Ie] !== Ne)) {
            const Ye = lt;
            if (lt = I[Ue].sampleAt(qe(Ne)), typeof lt != typeof Ye)
              return !0;
          }
        }
        _t[Ue] ? _t[Ue].push(lt) : Re[Ue] = lt;
      }
      (ut = _t.transform) == null || ut.push(Bd(Re)), st.push(Ne);
    };
    for (let Ne = 0; Ne < ve.length; Ne++) {
      if (Mt(ve[Ne], Ne))
        return;
      if (Ne < Be.length) {
        const Me = Be[Ne];
        if (Me === void 0) {
          for (let Ke = ve[Ne] + He; Ke < ve[Ne + 1] - He / 2; Ke += He)
            if (rt.push("linear"), Mt(Ke, Ne, !0))
              return;
        }
        rt.push(Me || "linear");
      }
    }
    return S = le, [
      Se,
      je,
      we,
      Ze,
      Fe,
      st,
      _t,
      rt
    ];
  }, Z = (I, B) => {
    const D = [B, l + "", o + ""];
    for (const ve of l.concat(o)) {
      const ie = I[ve];
      if (ie && !ms(ie)) {
        const { delay: he, velocity: Se, times: je, keyframes: we } = ie.options;
        D.push(ie.plan, ie.startTime, ie.speed, he, Se, je + "", we.length, ...we);
      } else
        D.push(a[ve]);
    }
    let W;
    if (qr && W2(qr[0], D))
      [, W, S] = qr;
    else {
      if (W = de(I), !W)
        return W;
      qr || et.postRender(() => qr = void 0), qr = [D, W, S];
    }
    const le = [...W];
    return le[6] = { ...W[6] }, le;
  }, re = (I, B) => {
    var je;
    let D = 1 / 0;
    const W = [], le = [];
    for (const we of r) {
      if (we.speed < 0)
        return;
      ms(we) || (le.push(we), D = Math.min(D, Vd(we)));
    }
    if (!(D < 1 / 0))
      return;
    const ve = D - B, ie = Math.max(ag, ve / xu);
    for (let we = B; we < D; we += ie)
      W.push(we);
    W.push(D);
    for (const we of le) {
      const { startTime: Ze, speed: Fe, resolvedDuration: De, options: Ae } = we, { delay: qe, repeat: We, repeatType: Ge } = Ae;
      if (!We || Ge !== "loop")
        continue;
      const Be = Ze + qe / Fe, Xe = De / Fe;
      for (let He = Be + Xe * Math.ceil((B - Be) / Xe); He < D; He += Xe)
        He > B && W.push(He, He + 0.01);
    }
    W.sort(lg);
    const he = (we, Ze) => {
      const Fe = I[we];
      return Fe && !ms(Fe) ? Fe.sampleAt(Ze) : a[we];
    }, Se = P();
    for (const we of W) {
      const Ze = {};
      for (const Fe of l)
        Ze[Fe] = he(Fe, we);
      (je = Se.transform) == null || je.push(Bd(Ze));
      for (const Fe of o)
        Se[Fe].push(he(Fe, we));
    }
    return [
      B,
      ve,
      1,
      "normal",
      1,
      W.map((we) => (we - B) / ve),
      Se
    ];
  }, X = (I) => {
    E = !1, f.clear();
    for (const qe of r)
      f.set(qe, [qe.at(I), qe.speed, ms(qe)]);
    const B = Q(I);
    S = !1;
    let D = Z(B, I);
    if (D === void 0 && (D = re(B, I)), U(!1), D === null)
      return j(), !0;
    if (!D)
      return;
    let [W, le, ve, ie, he, Se, je, we] = D, Ze = 0;
    if (ve === 1 && he > 0) {
      const qe = Object.values(je), We = (Xe) => qe.map((He) => He[Xe]) + "";
      let Ge = 0, Be = Se.length - 1;
      for (; Ge < Be && We(Ge + 1) === We(Ge); )
        Ge++;
      for (; Be > Ge && We(Be - 1) === We(Be); )
        Be--;
      if (Ge < Be) {
        const Xe = Se[Ge], He = Se[Be] - Xe;
        W += Xe * le / he, Ze = (1 - Se[Be]) * le, le *= He, Se = Se.slice(Ge, Be + 1).map((rt) => (rt - Xe) / He);
        for (const rt in je)
          je[rt] = je[rt].slice(Ge, Be + 1);
        we && (we = we.slice(Ge, Be));
        const st = Math.floor((W - Fd) / Fd) * Fd - I;
        if (st > 0)
          return r.forEach((rt) => rt.sync()), v(b = st), !0;
      }
    }
    let Fe = null, De = !1;
    for (const qe in je) {
      const We = je[qe];
      We.some((Ge) => Ge !== We[0]) ? (Fe || (Fe = {}))[qe] = We : De = !0;
    }
    De && j(), Fe && Se.length > 2 && (Fe.offset = Se, we != null && we.some((qe) => qe !== "linear") && (Fe.easing = we)), C = W - I, L = le * ve + Ze;
    const Ae = G(Fe, {
      duration: le,
      iterations: ve,
      direction: ie,
      endDelay: Ze,
      easing: Se.length > 2 ? "linear" : (we == null ? void 0 : we[0]) || "linear",
      fill: "both"
    });
    return he !== 1 && (Ae.playbackRate = he), Ae.startTime = mt.now() + C, ve < 1 / 0 && (Ae.onfinish = p), !0;
  }, se = (I) => {
    f.clear();
    const B = de(Q(mt.now()), !0);
    if (U(!1), !B)
      return B === null ? j() : oe(!0);
    const D = B[6];
    D.offset = B[5], D.easing = B[7];
    const W = G(D, { duration: 1e3, fill: "both" });
    W.timeline = I.timeline, I.onAttach ? I.onAttach(W) : W.play(), y = W, ae.isScrolling = !0, al(ae);
  }, te = () => r.size ? !1 : (R = !0, al(ae), Uy(n) === ae && ni.delete(n), ae.isJS || U(), !0), V = () => {
    var ve;
    const I = mt.now();
    if (ae.isJS || (ae.isFinishing = !0, r.forEach((ie) => {
      if (ie.state !== "running" || ie.scrollTimeline)
        return;
      const { speed: he } = ie;
      (he > 0 ? Vd(ie) <= I + 1 : he < 0 && ie.at(I) <= 1) && (ie.complete(), a[ie.name] = ar(e, ie.name), f.has(ie) || (M = !0));
    }), ae.isFinishing = !1), N = !1, R || (r.forEach((ie) => Od(ie) && r.delete(ie)), te()))
      return;
    let B = !1;
    for (const ie of r) {
      const { scrollTimeline: he } = ie;
      if (!ie.canAccelerate || B !== !1 && he !== B)
        return oe(!0);
      B = he;
    }
    if (!B && sp(ae))
      return oe(!0);
    ae.isJS && (ae.isJS = !1, M = !0);
    const D = M, W = $, le = T && g;
    if (M = $ = T = !1, B)
      return se(B);
    if (E || (E = !!le), !le && (D || E || !((ve = Id.retime) != null && ve.call(Id, r, f, g, b, C, L, v, I, W)))) {
      if (W) {
        if (I - A < B2)
          return oe();
        A = I;
      }
      if (!X(I))
        return oe(!0);
    } else if (b !== void 0 && !W)
      return;
    z(I), r.forEach((ie) => ms(ie) && ie.sync());
  }, z = (I) => {
    if (x == null || x(), !g || !S)
      return;
    let B = 1 / 0, D = 0;
    for (const W of r) {
      if (ms(W) || W.speed <= 0)
        continue;
      const le = Vd(W);
      le > I + 1 && (B = Math.min(B, le)), D = Math.max(D, le);
    }
    B < D - 1 && (x = V2(B, I, () => {
      const W = N;
      be(!1), T = !W;
    }));
  }, be = (I, B) => {
    R || (T = !1, M || (M = I), $ || ($ = !!B), N || (N = !0, Et.isProcessing ? et.render(V, !1, !0) : G2(V)));
  }, oe = (I) => {
    if (!(ae.isJS || R))
      return r.forEach((B) => {
        B.isAccelerated() && B.sync(), I || (B.canAccelerate = !1);
      }), ae.isJS = !0, f.clear(), U(), r.forEach((B) => {
        var D;
        return Od(B) || ((D = B.parent.js) == null ? void 0 : D.start());
      }), r.forEach((B) => B.scrollTimeline && B.observe()), !0;
  }, ae = {
    tracks: r,
    isJS: !1,
    isFinishing: !1,
    schedule: be,
    demote: oe,
    scrollTime(I) {
      var D;
      const B = !ae.isJS && ((D = y == null ? void 0 : y.effect) == null ? void 0 : D.getComputedTiming().progress);
      return typeof B == "number" ? B * I.iterationDuration * 1e3 : void 0;
    },
    /**
     * End the group now, rather than when it next builds, so the
     * element's transform is the caller's again as soon as its last
     * animation is stopped.
     */
    release(I) {
      Od(I) && r.delete(I), te() || be(!0);
    },
    /**
     * An outside write. Rebuild once, but if it keeps happening, move
     * to the main thread.
     */
    check() {
      if (!ae.isJS) {
        for (const I in a)
          if (ar(e, I) !== a[I] && !F(I))
            return be(!0, !0);
      }
    }
  };
  return ni.set(n, ae), ae;
}
function Gy(e, n) {
  if (e)
    return typeof e == "function" ? cp() ? Sl(e, n) : "ease-out" : /* @__PURE__ */ Qu(e) ? Wr(e) : Array.isArray(e) ? e.map((r) => Gy(r, n) || ku.easeOut) : ku[e];
}
function Ky(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
const Yy = (e) => Array.from(e).sort((n, r) => n.sortNodePosition(r));
function Qy(e, n, r, a = 0, l = 1, o) {
  const d = typeof r == "function";
  if (!d && !a)
    return 0;
  const f = (o || Yy(e)).indexOf(n), m = e.size;
  return d ? r(f, m) : l === 1 ? f * a : (m - 1 - f) * a;
}
const cg = 30, dg = (e) => !isNaN(parseFloat(e));
class Q2 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(n, r = {}) {
    this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(n), this.owner = r.owner;
  }
  setCurrent(n) {
    this.current = n, this.updatedAt = mt.now(), this.canTrackVelocity === null && n !== void 0 && (this.canTrackVelocity = dg(this.current));
  }
  setPrevFrameValue(n = this.current) {
    this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(n) {
    return this.on("change", n);
  }
  on(n, r) {
    var a;
    return n === "change" ? (this.addChangeSubscriber(r), () => this.removeChangeSubscriber(r)) : ((a = this.events || (this.events = {}))[n] || (a[n] = new Jr())).add(r);
  }
  /**
   * on("change"), without making a function to unsubscribe, for
   * subscribers that unsubscribe with removeChangeSubscriber().
   */
  addChangeSubscriber(n) {
    var r;
    const a = this.events;
    if (!(a != null && a.change) && !this.changeSubscriber)
      this.changeSubscriber = n;
    else {
      const l = (r = this.events || (this.events = {})).change || (r.change = new Jr());
      this.changeSubscriber && (l.add(this.changeSubscriber), this.changeSubscriber = void 0), l.add(n);
    }
  }
  removeChangeSubscriber(n) {
    var r, a;
    this.changeSubscriber === n ? this.changeSubscriber = void 0 : (a = (r = this.events) == null ? void 0 : r.change) == null || a.remove(n), this.stopIfUnobserved();
  }
  /**
   * If we have no more change listeners by the start
   * of the next frame, stop active animations.
   */
  stopIfUnobserved() {
    et.read(() => {
      var n, r;
      !this.changeSubscriber && !((r = (n = this.events) == null ? void 0 : n.change) != null && r.getSize()) && this.stop();
    });
  }
  clearListeners() {
    this.changeSubscriber = void 0;
    for (const n in this.events)
      this.events[n].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(n, r) {
    this.passiveEffect = n, this.stopPassiveEffect = r;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(n) {
    this.passiveEffect ? this.passiveEffect(n, this.boundUpdateAndNotify || (this.boundUpdateAndNotify = (r) => this.updateAndNotify(r))) : this.updateAndNotify(n);
  }
  setWithVelocity(n, r, a) {
    this.set(r), this.prev = void 0, this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt - a;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(n, r = !0) {
    var a;
    r && (this.updatedAt = mt.now(), this.stop()), this.updateAndNotify(n), this.prev = n, this.prevUpdatedAt = this.prevFrameValue = void 0, (a = this.stopPassiveEffect) == null || a.call(this);
  }
  dirty() {
    var a, l;
    const { current: n, changeSubscriber: r } = this;
    r ? r(n) : (l = (a = this.events) == null ? void 0 : a.change) == null || l.notify(n);
  }
  addDependent(n) {
    (this.dependents || (this.dependents = /* @__PURE__ */ new Set())).add(n);
  }
  removeDependent(n) {
    var r;
    (r = this.dependents) == null || r.delete(n);
  }
  updateAndNotify(n) {
    const r = mt.now(), a = this.prev = this.current;
    if (this.updatedAt !== r && (this.prevFrameValue = a, this.prevUpdatedAt = this.updatedAt), this.current = n, this.updatedAt = r, this.canTrackVelocity === null && n !== void 0 && (this.canTrackVelocity = dg(n)), n !== a && (this.dirty(), this.dependents))
      for (const l of this.dependents)
        l.dirty();
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    var r, a;
    const n = (a = (r = this.animation) == null ? void 0 : r.liveValue) == null ? void 0 : a.call(r);
    return n === void 0 ? this.current : n;
  }
  /**
   * The value as last set. Unlike get(), this doesn't read an animation
   * running on the compositor, which renders the value itself.
   */
  getCurrent() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const n = mt.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || n - this.updatedAt > cg)
      return 0;
    const r = Math.min(this.updatedAt - this.prevUpdatedAt, cg), { current: a, prevFrameValue: l } = this;
    return /* @__PURE__ */ Fx(typeof a == "number" && typeof l == "number" ? a - l : parseFloat(a) - parseFloat(l), r);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(n) {
    return new Promise((r) => this.run(n, r));
  }
  /**
   * As start(), without making a promise, for animations started
   * internally, which complete through their own controls.
   */
  run(n, r) {
    var o, d;
    this.stop(), this.hasAnimated = !0;
    let a = !1, l;
    l = n(() => {
      var f, m;
      a = !0, (m = (f = this.events) == null ? void 0 : f.animationComplete) == null || m.notify(), this.animation === l && (this.animation = void 0), r == null || r();
    }), a || (this.animation = l), (d = (o = this.events) == null ? void 0 : o.animationStart) == null || d.notify();
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    var n, r;
    this.animation && (this.animation.stop(), (r = (n = this.events) == null ? void 0 : n.animationCancel) == null || r.notify()), this.animation = void 0;
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    var n, r, a, l;
    (n = this.dependents) == null || n.clear(), (a = (r = this.events) == null ? void 0 : r.destroy) == null || a.notify(), this.clearListeners(), this.stop(), (l = this.stopPassiveEffect) == null || l.call(this);
  }
}
function la(e, n) {
  return new Q2(e, n);
}
const ug = (e, n) => n === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(rs.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function X2(e) {
  const n = e[0];
  if (e.length === 1)
    return !0;
  for (let r = 0; r < e.length; r++)
    if (e[r] !== n)
      return !0;
}
function Z2(e, n, r, a) {
  const l = e[0];
  if (l === null)
    return !1;
  if (n === "display" || n === "visibility")
    return !0;
  const o = e[e.length - 1], d = ug(l, n), f = ug(o, n);
  return !d || !f ? !1 : X2(e) || (r === "spring" || Ky(r)) && a;
}
const J2 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, e_ = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), t_ = {
  type: "keyframes",
  duration: 0.8
}, n_ = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, s_ = (e, { keyframes: n }) => n.length > 2 ? t_ : hn.has(e) ? e.startsWith("scale") ? e_(n[1]) : J2 : n_;
function Xy(e, n) {
  if (e != null && e.inherit && n) {
    const { inherit: r, ...a } = e;
    return { ...n, ...a };
  }
  return e;
}
function dp(e, n) {
  const r = (e == null ? void 0 : e[n]) ?? (e == null ? void 0 : e.default) ?? e;
  return r !== e ? Xy(r, e) : r;
}
const r_ = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed",
  "out",
  "mixer"
]);
function i_(e) {
  for (const n in e)
    if (!r_.has(n))
      return !0;
  return !1;
}
function Zy(e) {
  e.duration = 0, e.type = "keyframes";
}
function a_(e) {
  e.autoplay ?? (e.autoplay = !0), e.delay ?? (e.delay = 0), e.type ?? (e.type = "keyframes"), e.repeat ?? (e.repeat = 0), e.repeatDelay ?? (e.repeatDelay = 0), e.repeatType ?? (e.repeatType = "loop");
}
function o_(e, n) {
  if (e === n)
    return !0;
  let r = 0;
  for (const a in e) {
    if (a !== "delay" && a !== "times" && !l_(e[a], n[a]))
      return !1;
    r++;
  }
  for (const a in n)
    r--;
  return r === 0;
}
const l_ = (e, n) => e === n || Array.isArray(e) && Array.isArray(n) && e.length === n.length && e.every((r, a) => r === n[a]);
function c_(e, n, r, a) {
  const l = {
    ease: "easeOut",
    ...n,
    name: e,
    element: a,
    hasOnUpdate: !!n.onUpdate
  };
  l.onUpdate = l.onComplete = l.velocity = void 0, i_(n) || Object.assign(l, s_(e, { keyframes: r })), l.duration && (l.duration = /* @__PURE__ */ rn(l.duration)), l.repeatDelay && (l.repeatDelay = /* @__PURE__ */ rn(l.repeatDelay));
  const o = l.type === !1 || l.duration === 0 && !l.repeatDelay, d = !!(Wn.instantAnimations || Wn.skipAnimations || a != null && a.shouldSkipAnimations || n.skipAnimations);
  return (o || d) && Zy(l), l.allowFlatten = !n.type && !n.ease, a_(l), {
    transition: n,
    base: l,
    isInstant: o,
    isSkipped: d,
    isLong: r.length > 2,
    target: r[1]
  };
}
function d_(e) {
  if (!("ease" in e)) {
    const { ease: n } = e.base;
    e.ease = /* @__PURE__ */ Yu(n) ? n : ra(n);
  }
  return e.ease;
}
function u_(e, n, r, a, l) {
  var f;
  const o = e.plans || (e.plans = {});
  let d = o[n];
  return (!d || !o_(d.transition, r) || d.isLong !== a.length > 2 || d.target !== a[1] && (d.target === 0 || a[1] === 0) || ((f = d.base.element) == null ? void 0 : f.shouldSkipAnimations) !== (l == null ? void 0 : l.shouldSkipAnimations)) && (d = o[n] = c_(n, r, a, l)), d;
}
function pg(e, n) {
  const { type: r, repeat: a = 0, repeatType: l, pseudoElement: o } = e;
  let { duration: d = 300 } = e;
  if (Ky(r))
    cp() && ({ duration: d, ease: n } = r.applyToOptions({ ...e }));
  else if (r !== gs)
    return !1;
  const f = Gy(n === "anticipate" || n === "backInOut" || n === "circInOut" ? ra(n) : n, d), m = Array.isArray(f);
  return [
    {
      duration: d,
      easing: m ? "linear" : f,
      fill: "both",
      iterations: a + 1,
      direction: l === "reverse" ? "alternate" : "normal",
      pseudoElement: o
    },
    m ? f : void 0
  ];
}
function p_(e, n) {
  const r = [...e];
  if (r[0] === null) {
    const a = n.get();
    r[0] = a ?? r[r.length - 1], a === void 0 && n.set(r[0]);
  }
  return Dy(r), r;
}
function f_(e, n) {
  const { keyframes: r } = e, a = Math.abs(parseFloat(r[1]) - parseFloat(r[0])) || 100, l = [
    e.stiffness,
    e.damping,
    e.mass,
    e.duration,
    e.bounce,
    e.visualDuration,
    e.restDelta,
    e.restSpeed
  ] + "", o = l + a;
  if (!n[o]) {
    const d = Yv(e, a, ei);
    n[o] = {
      ease: d.ease,
      duration: /* @__PURE__ */ rn(d.duration),
      type: gs,
      curve: l
    };
  }
  Object.assign(e, n[o]);
}
function m_(e, n, r, a, l) {
  const { options: o } = e, d = (m, p) => {
    const { name: v, type: b, velocity: g, delay: y } = o, C = Z2(m, v, b, g);
    if (C || ((Wn.instantAnimations || !y) && e.update(_l(m, o, p)), m[0] = m[m.length - 1], Zy(o), o.repeat = 0), o.finalKeyframe = p, o.keyframes = m, l && C && f_(o, l), C && !e.composition && O2(o)) {
      py(o, gs);
      const { plan: L } = e, M = o.type === gs ? L.waapi ?? (L.waapi = pg(o, L.base.ease)) : pg(o, L.base.ease);
      if (e.isStopped || n.isStopped)
        return;
      if (M)
        try {
          return n.pool(e, r.owner.current, M);
        } catch {
        }
    }
    e.init();
  }, f = a && (a.KeyframeResolver || Oy);
  if (f) {
    const m = new f(o.keyframes, d, o.name, r, a);
    e.resolver = m, m.scheduleResolve();
  } else
    d(p_(o.keyframes, r));
}
const up = (e, n, r, a, l = {}, o, d, f, m) => (p) => {
  const v = e || {}, b = dp(l, n) || {}, g = Array.isArray(a) ? a : [null, a], y = u_(v, n, b, g, d), { base: C } = y, L = y.isSkipped ? 0 : -((l.elapsed || 0) - /* @__PURE__ */ rn(b.delay || l.delay || 0));
  if (C.from !== void 0 && (g[0] = C.from), (y.isSkipped || y.isInstant && !L) && !m && r.get() !== void 0) {
    const F = _l(g, b);
    if (F !== void 0) {
      et.update(() => {
        var j, U;
        r.set(F), (j = b.onUpdate) == null || j.call(b, F), p(), (U = b.onComplete) == null || U.call(b);
      });
      return;
    }
  }
  const M = "velocity" in b ? b.velocity : r.getVelocity(), N = o == null ? void 0 : o(n, r, f), x = v.animation || (v.animation = new s2(C.driver)), S = x.options;
  C.autoplay === !1 && (S.autoplay = !1), S.startTime ?? (S.startTime = C.startTime);
  const T = m || C.isSync ? void 0 : d, E = {
    ...C,
    element: T,
    ease: N ? C.ease : d_(y),
    keyframes: g,
    times: b.times,
    delay: L,
    velocity: M,
    motionValue: r
  }, { type: R } = E, $ = N && (R === "spring" || R === ei) && !M && (v.springs || (v.springs = {})), A = x.add(E, r, y, p);
  return A.composition = N, m_(A, x, r, T, $), e || x.start(), A;
}, h_ = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function g_(e) {
  const n = h_.exec(e);
  if (!n)
    return [,];
  const [, r, a, l] = n;
  return [`--${r ?? a}`, l];
}
function pp(e, n, r = 1) {
  const [a, l] = g_(e);
  if (!a)
    return;
  const o = window.getComputedStyle(n).getPropertyValue(a);
  if (o) {
    const d = o.trim();
    return Hu(d) ? parseFloat(d) : d;
  }
  return Cl(l) ? pp(l, n, r + 1) : l;
}
const v_ = (e, n, r, a, l, o) => up(void 0, e, n, r, a, Wy, l, !1, o), Jy = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...bs
]);
function y_(e) {
  const n = [{}, {}];
  return e == null || e.values.forEach((r, a) => {
    n[0][a] = r.get(), n[1][a] = r.getVelocity();
  }), n;
}
function e0(e, n, r, a) {
  const l = (o) => typeof o == "function" ? o(r !== void 0 ? r : e.custom, ...y_(a)) : o;
  return n = l(n), typeof n == "string" && (n = e.variants && e.variants[n]), l(n);
}
function mr(e, n, r) {
  return e0(e.getProps(), n, r, e);
}
const t0 = (e, n) => {
  var r;
  return n === "exit" ? (r = e.presenceContext) == null ? void 0 : r.custom : void 0;
}, b_ = (e) => Array.isArray(e);
function k_(e, n, r) {
  e.hasValue(n) ? e.getValue(n).set(r) : e.addValue(n, la(r));
}
function x_(e) {
  return b_(e) ? e[e.length - 1] || 0 : e;
}
function n0(e, n) {
  const r = mr(e, n);
  let { transitionEnd: a = {}, transition: l = {}, ...o } = r || {};
  o = { ...o, ...a };
  for (const d in o) {
    const f = x_(o[d]);
    k_(e, d, f);
  }
}
const Ht = (e) => !!(e && e.getVelocity);
function w_(e) {
  return !!(Ht(e) && e.add);
}
function wu(e, n) {
  const r = e.getValue("willChange");
  if (w_(r))
    return r.add(n);
  if (!r && Wn.WillChange) {
    const a = new Wn.WillChange("auto");
    e.addValue("willChange", a), a.add(n);
  }
}
const s0 = "data-framer-appear-id";
function r0(e) {
  return e.props[s0];
}
const __ = typeof window < "u";
function S_({ protectedKeys: e, needsAnimating: n }, r) {
  const a = r in e && !n[r];
  return n[r] = !1, a;
}
function i0(e, n, { delay: r = 0, transitionOverride: a, type: l } = {}) {
  var M, N, x, S;
  let { transition: o, transitionEnd: d, ...f } = n;
  const m = e.getDefaultTransition();
  o = o ? Xy(o, m) : m;
  const p = o == null ? void 0 : o.reduceMotion, v = o == null ? void 0 : o.skipAnimations;
  a && (o = a);
  const b = [], g = {}, y = {}, C = l && ((M = e.animationState) == null ? void 0 : M.getState()[l]), L = o == null ? void 0 : o.path;
  L && (L.animateValues ? L.animateValues((T) => e.getValue(T, e.latestValues[T] ?? 0), f, o, r, b) : (N = L.animateVisualElement) == null || N.call(L, e, f, o, r, b));
  for (const T in f) {
    const E = e.getValue(T, e.latestValues[T] ?? null), R = f[T];
    if (R === void 0 || C && S_(C, T))
      continue;
    const $ = {
      delay: r,
      ...dp((C == null ? void 0 : C.out[T]) || o, T)
    };
    v && ($.skipAnimations = !0);
    const A = E.get();
    if (A !== void 0 && !E.isAnimating() && !Array.isArray(R) && R === A && !$.velocity) {
      et.update(() => E.set(R));
      continue;
    }
    let F = !1;
    if (__ && window.MotionHandoffAnimation) {
      const Q = r0(e);
      if (Q) {
        const P = window.MotionHandoffAnimation(Q, T, et);
        P !== null && ($.startTime = P, F = !0);
      }
    }
    wu(e, T);
    const j = p ?? e.shouldReduceMotion;
    E.run(up(F ? y : g, T, E, R, j && Jy.has(T) ? { type: !1 } : $, Wy, e, !1, F));
    const U = E.animation;
    U && b.push(U);
  }
  if ((x = g.animation) == null || x.start(), (S = y.animation) == null || S.start(), d) {
    const T = () => et.update(() => n0(e, d));
    b.length ? Promise.all(b).then(T) : T();
  }
  return b;
}
function _u(e, n, r = {}) {
  const a = mr(e, n, t0(e, r.type)), l = r.transitionOverride || ((a == null ? void 0 : a.transition) ?? (e.getDefaultTransition() || {})), o = () => Promise.all(a ? i0(e, a, r) : []), d = (m = 0) => {
    const { variantChildren: p } = e, { delayChildren: v = 0, staggerChildren: b, staggerDirection: g } = l, y = [], C = p && (typeof v == "function" || b) && Yy(p);
    return p == null || p.forEach((L) => {
      L.notify("AnimationStart", n), y.push(_u(L, n, {
        ...r,
        delay: m + (typeof v == "function" ? 0 : v) + Qy(p, L, v, b, g, C || void 0)
      }).then(() => L.notify("AnimationComplete", n)));
    }), Promise.all(y);
  }, { when: f } = l;
  return f ? f === "beforeChildren" ? o().then(() => d()) : d().then(o) : Promise.all([o(), d(r.delay)]);
}
function fg(e, n, r = {}) {
  return e.notify("AnimationStart", n), (Array.isArray(n) ? Promise.all(n.map((l) => _u(e, l, r))) : typeof n == "string" ? _u(e, n, r) : Promise.all(i0(e, mr(e, n, r.custom), r))).then(() => {
    e.notify("AnimationComplete", n);
  });
}
const $_ = {
  test: (e) => e === "auto",
  parse: (e) => e
}, C_ = (e) => (n) => n.test(e), E_ = [sy, Ce, ss, hs, bw, yw, $_], mg = (e) => E_.find(C_(e));
function M_(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Uu(e) : !0;
}
const P_ = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function L_(e, n, r) {
  let a = 0, l;
  for (; a < e.length && !l; ) {
    const o = e[a];
    typeof o == "string" && !P_.has(o) && cy(o) && (l = e[a]), a++;
  }
  if (l && r)
    for (const o of n)
      e[o] !== l && (e[o] = lp(r, l));
}
class T_ extends Oy {
  /**
   * Passes isAsync to the base constructor rather than setting it as a
   * class field, which would compile to a constructor that spreads
   * `arguments` into super(). That spread is slow in the interpreter,
   * and animate() constructs one resolver per value.
   */
  constructor(n, r, a, l, o) {
    super(n, r, a, l, o, !0);
  }
  /**
   * Keyframes that don't need reading from the DOM, or measuring,
   * resolve straight away rather than in the frame loop's batched read.
   */
  scheduleResolve() {
    if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement))
      return this.complete();
    super.scheduleResolve();
  }
  canReadNow() {
    const { unresolvedKeyframes: n, element: r, motionValue: a } = this, l = n[0] ?? (a == null ? void 0 : a.get());
    if (!(r != null && r.current) || l === void 0)
      return !1;
    for (let o = 0; o < n.length; o++)
      if (Ld(o ? n[o] : l))
        return !1;
    return !0;
  }
  readKeyframes() {
    const { unresolvedKeyframes: n, element: r, name: a } = this;
    if (!(r != null && r.current))
      return;
    super.readKeyframes();
    for (let v = 0; v < n.length; v++) {
      let b = n[v];
      if (typeof b == "string" && (b = b.trim(), Cl(b))) {
        const g = pp(b, r.current);
        g !== void 0 && (n[v] = g), v === n.length - 1 && (this.finalKeyframe = b);
      }
    }
    if (this.resolveNoneKeyframes(), !Jy.has(a) || n.length !== 2)
      return;
    const [l, o] = n;
    if (typeof l == "number" && typeof o == "number")
      return;
    const d = mg(l), f = mg(o), m = Ld(l), p = Ld(o);
    if (m !== p && Nd[a]) {
      this.needsMeasurement = !0;
      return;
    }
    if (d !== f)
      if (eg(d) && eg(f))
        for (let v = 0; v < n.length; v++) {
          const b = n[v];
          typeof b == "string" && (n[v] = parseFloat(b));
        }
      else Nd[a] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: n, name: r } = this, a = [];
    for (let l = 0; l < n.length; l++)
      (n[l] === null || M_(n[l])) && a.push(l);
    a.length && L_(n, a, r);
  }
  measure() {
    const { element: n, name: r } = this;
    return Nd[r](window.getComputedStyle(n.current), () => n.measureViewportBox());
  }
  measureInitialState() {
    var o;
    const { element: n, unresolvedKeyframes: r, name: a } = this;
    if (!(n != null && n.current))
      return;
    a === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), r[0] = this.measuredOrigin;
    const l = r[r.length - 1];
    l !== void 0 && ((o = this.motionValue) == null || o.jump(l, !1));
  }
  measureEndState() {
    var o;
    const { element: n, unresolvedKeyframes: r } = this;
    if (!(n != null && n.current))
      return;
    (o = this.motionValue) == null || o.jump(this.measuredOrigin, !1);
    const a = r.length - 1, l = r[a];
    r[a] = this.measure(), l !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = l), this.resolveNoneKeyframes();
  }
}
const A_ = /* @__PURE__ */ new WeakMap();
function Oo(e) {
  return Hv(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
function a0(e) {
  return Hv(e) && "ownerSVGElement" in e;
}
const cl = {};
function fp(e) {
  var n;
  return (n = cl.current) == null || n.add(e), e;
}
const mp = (e) => cl.current ? cl.current.bind(e) : e;
function R_(e, n, r) {
  var a;
  if (e == null)
    return [];
  if (e instanceof EventTarget)
    return [e];
  if (typeof e == "string") {
    const l = n ? n.current : ((a = cl.current) == null ? void 0 : a.root) || document, o = (r == null ? void 0 : r[e]) ?? l.querySelectorAll(e);
    return o ? Array.from(o) : [];
  }
  return Array.from(e).filter((l) => l != null);
}
const hg = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Gr = () => ({
  x: hg(),
  y: hg()
}), gg = () => ({ min: 0, max: 0 }), Tt = () => ({
  x: gg(),
  y: gg()
}), j_ = {}, vg = /* @__PURE__ */ new Map();
function N_(e) {
  let n = vg.get(e);
  if (!n) {
    const r = {
      nodes: [],
      flush: () => {
        const { nodes: a } = r;
        r.nodes = [];
        for (let l = 0; l < a.length; l++)
          a[l].flush();
        r.nodes.length && e(r.flush);
      }
    };
    vg.set(e, n = r);
  }
  return n;
}
class I_ {
  /**
   * @param step - The frameloop step writes are scheduled in. Defaults
   * to `frame.render`. Nodes that feed a render loop running in
   * `frame.render` (GPU scenes) should write in `frame.preRender`.
   * @param isSync - During a frame, write each change as it's made
   * rather than in `step`, for subjects a write can't make the browser
   * lay out, like plain objects and 3D scenes. Outside a frame, changes
   * still wait for `step`.
   */
  constructor(n = et.render, r) {
    this.step = n, this.isSync = r, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = N_(n);
  }
  /**
   * Bind `value` to `name`, writing it with `render` whenever it changes.
   *
   * @param render - Writes to the subject. Reads `latestValues`, or the
   * motion value itself. Keys that write the same thing pass the same
   * function, marked `shared`.
   */
  set(n, r, a) {
    this.unbind(n);
    const { latestValues: l, isSync: o, onChange: d } = this, f = {
      render: a,
      value: r,
      onChange: void 0
    };
    if (this.bindings[n] = f, r) {
      this.values.set(n, r);
      const m = r.get();
      m !== void 0 && (l[n] = m, a && !this.isSilent && this.schedule(a)), r.addChangeSubscriber(f.onChange = (p) => {
        o && Et.isProcessing ? a == null || a(p) : (l[n] = p, d == null || d.call(this, n), a && this.schedule(a));
      });
    } else a && this.schedule(a);
    return () => {
      this.bindings[n] === f && (this.unbind(n), this.values.delete(n));
    };
  }
  unbind(n) {
    const r = this.bindings[n];
    if (!r)
      return;
    const { render: a } = r;
    if (this.stop(r), a)
      if (a.shared)
        this.schedule(a);
      else {
        const { pending: l } = this;
        for (let o = 0; o < this.numPending; o++)
          l[o] === a && (l[o] = l[--this.numPending]);
      }
    this.bindings[n] = void 0;
  }
  /**
   * Stop a binding listening to its value.
   */
  stop({ value: n, onChange: r, stop: a }) {
    r && n.removeChangeSubscriber(r), a == null || a();
  }
  /**
   * Bind a key to the subject, with the motion value it has, if any.
   */
  bindValue(n, r) {
    this.bind ? this.bind(this.current, this, n, r) : this.set(n, r);
  }
  /**
   * Add a motion value and bind it to the subject, if there is one.
   * A value that starts undefined (it's read from the subject when it
   * animates) leaves the key's latest value in place.
   */
  addValue(n, r) {
    if (r === this.values.get(n))
      return;
    if (this.current)
      return this.bindValue(n, r);
    this.unbind(n), this.values.set(n, r);
    const a = r.get();
    a !== void 0 && (this.latestValues[n] = a);
  }
  /**
   * Remove a motion value and what binds it to the subject.
   */
  removeValue(n) {
    this.unbind(n), this.values.delete(n), delete this.latestValues[n];
  }
  getValue(n, r) {
    var l;
    let a = this.values.get(n);
    return !a && r !== void 0 && (a = la(r ?? ((l = this.getDefaultValue) == null ? void 0 : l.call(this, n)), {
      owner: this
    }), this.addValue(n, a)), a;
  }
  /**
   * The current value of a key, read from the subject if the node has
   * never been given one.
   */
  readValue(n, r) {
    var a;
    return this.latestValues[n] ?? (this.current && ((a = this.read) == null ? void 0 : a.call(this, this.current, n, r)));
  }
  queue(n) {
    const { pending: r, numPending: a } = this;
    for (let l = 0; l < a; l++)
      if (r[l] === n)
        return;
    r[this.numPending++] = n;
  }
  /**
   * Have the node flushed in its step. `immediate`, so a flush asked
   * for by something else in the same step runs in this frame.
   */
  requestFlush() {
    if (this.isScheduled)
      return;
    this.isScheduled = !0;
    const { batch: n } = this;
    n.nodes.length || this.step(n.flush, !1, !0), n.nodes.push(this);
  }
  schedule(n) {
    this.requestFlush(), this.queue(n);
  }
  /**
   * Run the pending writes. Resetting the count first means a write
   * scheduled while flushing lands in the next frame, as with the
   * frameloop itself.
   */
  flush() {
    this.isScheduled = !1, this.isAllPending && (this.isAllPending = !1, this.queueAll());
    const { pending: n, numPending: r } = this;
    this.numPending = 0;
    for (let a = 0; a < r; a++)
      n[a]();
  }
  /**
   * Queue every key that has a value, or with `test`, those it passes.
   * One that hasn't been read from the subject yet has nothing to
   * write, and writing first could change what is read.
   */
  queueAll(n) {
    var l;
    const { bindings: r, latestValues: a } = this;
    for (const o in r) {
      const d = (l = r[o]) == null ? void 0 : l.render;
      d && a[o] !== void 0 && (!n || n(o)) && this.queue(d);
    }
  }
  /**
   * Write every key now, e.g. so the subject can be measured.
   */
  render() {
    this.current && (this.isAllPending = !0, this.flush());
  }
  measureViewportBox() {
    return Tt();
  }
  getProps() {
    return j_;
  }
}
const hp = (e, n, r) => {
  const a = e.shared || (e.shared = {});
  return a[n] || (a[n] = Object.assign(r(), { shared: !0 }));
}, D_ = /^(c[xy]|r[xy]?)$/, Vo = (e, n) => oa(e.latestValues[n], Qr[n] || (D_.test(n) ? Ce : void 0)), O_ = {}, gp = (e, n, r) => {
  const a = hp(n, "transform", () => {
    const d = [], f = (g) => {
      var y, C;
      return (C = (y = n.values) == null ? void 0 : y.get(g)) == null ? void 0 : C.isAnimating();
    }, m = n.scheduleRender ? void 0 : d, { style: p } = e, v = e.ownerSVGElement !== void 0 && e.tagName !== "svg", b = () => {
      var M, N, x;
      (M = ni.get(e)) == null || M.check();
      const { latestValues: g } = n;
      if (g.transform)
        return;
      const { transformTemplate: y } = n.getProps(), C = Fy(g, y ? {} : O_, y, m), L = C === "none" && p.transform && p.transform !== "none" && d.some(f);
      p.transform = L ? "translateX(0px)" : C, L && ((N = n.schedule) == null || N.call(n, b)), v && (p.transformOrigin || (p.transformOrigin = "50% 50%"), p.transformBox || (p.transformBox = g.transformBox || ((x = n.getProps().style) == null ? void 0 : x.transformBox) || "fill-box"));
    };
    return Object.assign(b, { keys: d });
  }), { keys: l } = a, o = r ? bs.indexOf(r) : -1;
  if (o >= 0 && !l.includes(r)) {
    let d = l.length;
    for (; d && bs.indexOf(l[d - 1]) > o; )
      d--;
    l.splice(d, 0, r);
  }
  return a;
}, Tl = (e, n, r) => hn.has(r) ? gp(e, n, r) : r.startsWith("origin") ? hp(n, "origin", () => () => {
  e.style.transformOrigin = `${Vo(n, "originX") ?? "50%"} ${Vo(n, "originY") ?? "50%"} ${Vo(n, "originZ") ?? 0}`;
}) : V_(e, n, r), V_ = (e, n, r) => {
  const a = Ll.has(r);
  return () => {
    var l, o;
    if (!a) {
      const d = (l = n.values) == null ? void 0 : l.get(r);
      d != null && d.isAnimating() && ((o = Do.mark) == null || o.call(Do, e, d));
    }
    Zo(e, r, Vo(n, r));
  };
}, B_ = (e, n, r, a) => n.set(r, a, Tl(e, n, r)), F_ = (e, n) => {
  if (hn.has(n))
    return Iy(e, n);
  const r = getComputedStyle(e), a = wl(n) ? r.getPropertyValue(n) : r[n];
  return typeof a == "string" && a.trim() || 0;
};
function Su(e) {
  return e.replace(/([A-Z])/g, (n) => `-${n.toLowerCase()}`);
}
const o0 = [
  "transform",
  "opacity",
  "clipPath",
  "filter",
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function q_(e, n) {
  if (!(n in e))
    return !1;
  const r = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), n) || Object.getOwnPropertyDescriptor(e, n);
  return r && typeof r.set == "function";
}
const yg = (e, { latestValues: n }, r, a = r) => {
  const l = q_(e, a);
  !l && (a.startsWith("data") || a.startsWith("aria")) && (a = Su(a));
  const o = Qr[r] || Qr[a];
  return l ? () => {
    e[a] = oa(n[r], Qr[r]);
  } : () => {
    const d = oa(n[r], o);
    d == null ? e.removeAttribute(a) : e.setAttribute(a, String(d));
  };
}, z_ = (e) => hn.has(e) || e.startsWith("origin") || wl(e), l0 = (e, n, r) => {
  const { latestValues: a } = n;
  return r.startsWith("path") && !hn.has(r) ? r === "pathOffset" ? () => {
    e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dashoffset", `${-a.pathOffset}`);
  } : hp(n, "dash", () => () => {
    const { pathLength: l = 1, pathSpacing: o } = a;
    e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dasharray", `${l} ${o ?? 1 - Number(l)}`);
  }) : r.startsWith("attr") ? yg(e, n, r, c0(r)) : r === "d" ? () => {
    var o;
    const l = (o = a.d) == null ? void 0 : o.replace(/path\(|["')]/g, "");
    l === void 0 ? e.removeAttribute(r) : e.setAttribute(r, l);
  } : (z_(r) || r in e.style && !(r === "offset" && e.tagName === "stop") ? Tl : yg)(e, n, r);
}, H_ = (e, n, r, a) => n.set(r, a, l0(e, n, r)), U_ = (e, n) => {
  var r;
  return hn.has(n) ? ((r = Qr[n]) == null ? void 0 : r.default) || 0 : wl(n) || o0.includes(n) ? F_(e, n) || e.getAttribute(Su(n)) || 0 : (n = c0(n), e.getAttribute(Su(n)) ?? e.getAttribute(n) ?? void 0);
};
function c0(e) {
  return e.replace(/^attr([A-Z])/, (n, r) => r.toLowerCase());
}
function d0({ top: e, left: n, right: r, bottom: a }) {
  return {
    x: { min: n, max: r },
    y: { min: e, max: a }
  };
}
function W_({ x: e, y: n }) {
  return { top: n.min, right: e.max, bottom: n.max, left: e.min };
}
function G_(e, n) {
  if (!n)
    return e;
  const r = n({ x: e.left, y: e.top }), a = n({ x: e.right, y: e.bottom });
  return {
    top: r.y,
    left: r.x,
    bottom: a.y,
    right: a.x
  };
}
function u0(e, n) {
  return d0(G_(e.getBoundingClientRect(), n));
}
const K_ = /* @__PURE__ */ ty(queueMicrotask, !1), ca = K_.schedule;
function Y_() {
  const e = mt.now();
  Et.delta = ks(0, 1e3 / 60, e - Et.timestamp), Et.timestamp = e, Et.isProcessing = !0, Pd.update.process(Et), Pd.preRender.process(Et), Pd.render.process(Et), Et.isProcessing = !1;
}
const dr = {};
function Q_(e, n) {
  const r = mt.now();
  e = mp(e);
  const a = ({ timestamp: l }) => {
    const o = l - r;
    o >= n && (An(a), e(o - n));
  };
  return et.setup(a, !0), fp(() => An(a));
}
function X_(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function Z_(e) {
  return a0(e) && e.tagName === "svg";
}
function Bo(e) {
  return Ht(e) ? e.get() : e;
}
const $u = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
], bg = (e) => typeof e == "number" ? e : parseFloat(e);
function qd(e) {
  return e === void 0 || e === 1;
}
function Fo({ scale: e, scaleX: n, scaleY: r }) {
  return !qd(e) || !qd(n) || !qd(r);
}
const da = [
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skewX",
  "skewY"
];
function qs(e) {
  return Fo(e) || Cu(e) || p0(e);
}
function p0(e) {
  return e.z || e.rotate || e.rotateX || e.rotateY || e.rotateZ || e.skewX || e.skewY;
}
function Cu(e) {
  return kg(e.x) || kg(e.y);
}
function kg(e) {
  return e && e !== "0%";
}
const xg = (e) => typeof e == "number" || Ce.test(e);
function J_(e, n, r, a, l, o) {
  l ? (e.opacity = vt(0, r.opacity ?? 1, eS(a)), e.opacityExit = vt(n.opacity ?? 1, 0, tS(a))) : o && (e.opacity = vt(n.opacity ?? 1, r.opacity ?? 1, a));
  for (let d = 0; d < $u.length; d++) {
    const f = $u[d];
    let m = wg(n, f), p = wg(r, f);
    if (m === void 0 && p === void 0)
      continue;
    m || (m = 0), p || (p = 0), m === 0 || p === 0 || xg(m) === xg(p) ? (e[f] = Math.max(vt(bg(m), bg(p), a), 0), (ss.test(p) || ss.test(m)) && (e[f] += "%")) : e[f] = p;
  }
  for (let d = 0; d < da.length; d++) {
    const f = da[d];
    (n[f] || r[f]) && (e[f] = vt(n[f] || 0, r[f] || 0, a));
  }
}
function wg(e, n) {
  return e[n] !== void 0 ? e[n] : e.borderRadius;
}
const eS = /* @__PURE__ */ f0(0, 0.5, Kv), tS = /* @__PURE__ */ f0(0.5, 0.95, Xt);
function f0(e, n, r) {
  return (a) => a < e ? 0 : a > n ? 1 : r(/* @__PURE__ */ Xo(e, n, a));
}
const nS = (e, n, { x: r, y: a }) => {
  const l = e * e + n * n;
  return l < 1 ? 0 : -1e3 * (r * e + a * n) / l;
}, sS = (e, n = 300) => {
  const r = ks(0.25, 2, n / 300), { stiffness: a, damping: l } = ey({
    ...e,
    duration: e.duration && /* @__PURE__ */ rn(e.duration)
  });
  return { ...e, stiffness: a, damping: l * Math.sqrt(r), mass: r };
};
function Eu(e, n) {
  e.min = n.min, e.max = n.max;
}
function qn(e, n) {
  Eu(e.x, n.x), Eu(e.y, n.y);
}
function _g(e, n) {
  e.translate = n.translate, e.scale = n.scale, e.originPoint = n.originPoint, e.origin = n.origin;
}
function dl(e, n, r) {
  const a = e - r, l = n * a;
  return r + l;
}
function Sg(e, n, r, a, l) {
  return l !== void 0 && (e = dl(e, l, a)), dl(e, r, a) + n;
}
function Mu(e, n = 0, r = 1, a, l) {
  e.min = Sg(e.min, n, r, a, l), e.max = Sg(e.max, n, r, a, l);
}
function m0(e, { x: n, y: r }) {
  Mu(e.x, n.translate, n.scale, n.originPoint), Mu(e.y, r.translate, r.scale, r.originPoint);
}
const $g = 0.999999999999, Cg = 1.0000000000001;
function rS(e, n, r, a = !1) {
  var f, m, p, v;
  const l = r.length;
  if (!l)
    return;
  n.x = n.y = 1;
  let o, d;
  for (let b = 0; b < l; b++)
    o = r[b], d = o.projectionDelta, ((m = (f = o.options.visualElement) == null ? void 0 : f.props.style) == null ? void 0 : m.display) !== "contents" && (a === !0 && o.options.layoutScroll && o.scroll && o !== o.root && (Hn(e.x, -o.scroll.offset.x), Hn(e.y, -o.scroll.offset.y)), d && (n.x *= d.x.scale, n.y *= d.y.scale, m0(e, d)), a && (((p = a.path) == null ? void 0 : p[b]) || a) !== o && qs(o.latestValues) && qo(e, o.latestValues, (v = o.layout) == null ? void 0 : v.layoutBox));
  n.x < Cg && n.x > $g && (n.x = 1), n.y < Cg && n.y > $g && (n.y = 1);
}
function Hn(e, n) {
  e.min += n, e.max += n;
}
function Eg(e, n, r, a, l = 0.5) {
  const o = vt(e.min, e.max, l);
  Mu(e, n, r, o, a);
}
function Mg(e, n) {
  return typeof e == "string" ? parseFloat(e) / 100 * (n.max - n.min) : e;
}
function qo(e, n, r) {
  const a = r ?? e;
  Eg(e.x, Mg(n.x, a.x), n.scaleX, n.scale, n.originX), Eg(e.y, Mg(n.y, a.y), n.scaleY, n.scale, n.originY);
}
const h0 = 1e-4, iS = 1 - h0, aS = 1 + h0, g0 = 0.01, oS = 0 - g0, lS = 0 + g0;
function Zt(e) {
  return e.max - e.min;
}
function cS(e, n, r) {
  return Math.abs(e - n) <= r;
}
function Pg(e, n, r, a = 0.5) {
  e.origin = a, e.originPoint = vt(n.min, n.max, e.origin), e.scale = Zt(r) / Zt(n), e.translate = vt(r.min, r.max, e.origin) - e.originPoint, (e.scale >= iS && e.scale <= aS || isNaN(e.scale)) && (e.scale = 1), (e.translate >= oS && e.translate <= lS || isNaN(e.translate)) && (e.translate = 0);
}
function ul(e, n, r, a) {
  Pg(e.x, n.x, r.x, a == null ? void 0 : a.originX), Pg(e.y, n.y, r.y, a == null ? void 0 : a.originY);
}
function Lg(e, n, r, a = 0) {
  const l = a ? vt(r.min, r.max, a) : r.min;
  e.min = l + n.min, e.max = e.min + Zt(n);
}
function dS(e, n, r, a) {
  Lg(e.x, n.x, r.x, a == null ? void 0 : a.x), Lg(e.y, n.y, r.y, a == null ? void 0 : a.y);
}
function Tg(e, n, r, a = 0) {
  const l = a ? vt(r.min, r.max, a) : r.min;
  e.min = n.min - l, e.max = e.min + Zt(n);
}
function pl(e, n, r, a) {
  Tg(e.x, n.x, r.x, a == null ? void 0 : a.x), Tg(e.y, n.y, r.y, a == null ? void 0 : a.y);
}
function Ag(e, n, r, a, l) {
  return e -= n, e = dl(e, 1 / r, a), l !== void 0 && (e = dl(e, 1 / l, a)), e;
}
function uS(e, n = 0, r = 1, a = 0.5, l, o = e, d = e) {
  if (ss.test(n) && (n = parseFloat(n), n = vt(d.min, d.max, n / 100) - d.min), typeof n != "number")
    return;
  let f = vt(o.min, o.max, a);
  e === o && (f -= n), e.min = Ag(e.min, n, r, f, l), e.max = Ag(e.max, n, r, f, l);
}
function Rg(e, n, [r, a, l], o, d) {
  uS(e, n[r], n[a], n[l], n.scale, o, d);
}
const pS = ["x", "scaleX", "originX"], fS = ["y", "scaleY", "originY"];
function jg(e, n, r, a) {
  Rg(e.x, n, pS, r == null ? void 0 : r.x, a == null ? void 0 : a.x), Rg(e.y, n, fS, r == null ? void 0 : r.y, a == null ? void 0 : a.y);
}
const Ng = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e);
let Lo;
function Ig(e, n) {
  e.min = n(e.min), e.max = n(e.max);
}
function v0(e) {
  Lo ?? (Lo = Ng("applewebkit/") && !Ng("chrome/") ? Math.round : Xt), Ig(e.x, Lo), Ig(e.y, Lo);
}
function Dg(e) {
  return e.translate === 0 && e.scale === 1;
}
function vp(e) {
  return Dg(e.x) && Dg(e.y);
}
function Og(e, n) {
  return e.min === n.min && e.max === n.max;
}
function mS(e, n) {
  return Og(e.x, n.x) && Og(e.y, n.y);
}
function Vg(e, n) {
  return Math.round(e.min) === Math.round(n.min) && Math.round(e.max) === Math.round(n.max);
}
function y0(e, n) {
  return Vg(e.x, n.x) && Vg(e.y, n.y);
}
function Bg(e) {
  return Zt(e.x) / Zt(e.y);
}
function Fg(e, n) {
  return e.translate === n.translate && e.scale === n.scale && e.originPoint === n.originPoint;
}
class hS {
  constructor() {
    this.members = [];
  }
  add(n) {
    zv(this.members, n);
    for (let r = this.members.length - 1; r >= 0; r--) {
      const a = this.members[r];
      if (a === n || a === this.lead || a === this.prevLead)
        continue;
      const l = a.instance;
      (!l || l.isConnected === !1) && !a.snapshot && (Zd(this.members, a), a.unmount());
    }
    n.scheduleRender();
  }
  remove(n) {
    if (Zd(this.members, n), n === this.prevLead && (this.prevLead = void 0), n === this.lead) {
      const r = this.members[this.members.length - 1];
      r && this.promote(r);
    }
  }
  relegate(n) {
    var r;
    for (let a = this.members.indexOf(n) - 1; a >= 0; a--) {
      const l = this.members[a];
      if (l.isPresent !== !1 && ((r = l.instance) == null ? void 0 : r.isConnected) !== !1)
        return this.promote(l), !0;
    }
    return !1;
  }
  promote(n, r) {
    var l;
    const a = this.lead;
    if (n !== a && (this.prevLead = a, this.lead = n, n.show(), a)) {
      a.updateSnapshot(), n.scheduleRender();
      const { layoutDependency: o } = a.options, { layoutDependency: d } = n.options;
      (o === void 0 || o !== d) && (n.resumeFrom = a, r && (a.preserveOpacity = !0), a.snapshot && (n.snapshot = a.snapshot, n.snapshot.latestValues = a.animationValues || a.latestValues), (l = n.root) != null && l.isUpdating && (n.isLayoutDirty = !0)), n.options.crossfade === !1 && a.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((n) => {
      var r, a, l, o, d;
      (a = (r = n.options).onExitComplete) == null || a.call(r), (d = (l = n.resumingFrom) == null ? void 0 : (o = l.options).onExitComplete) == null || d.call(o);
    });
  }
  scheduleRender() {
    this.members.forEach((n) => n.instance && n.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    var n;
    (n = this.lead) != null && n.snapshot && (this.lead.snapshot = void 0);
  }
}
function qg(e, n) {
  return n.max === n.min ? 0 : e / (n.max - n.min) * 100;
}
const Ui = {
  correct: (e, n) => {
    if (!n.target)
      return e;
    if (typeof e == "string")
      if (Ce.test(e))
        e = parseFloat(e);
      else
        return e;
    const r = qg(e, n.target.x), a = qg(e, n.target.y);
    return `${r}% ${a}%`;
  }
};
let zg, zd, Hg;
const gS = {
  correct: (e, { treeScale: n, projectionDelta: r }) => {
    if (e !== zg) {
      const p = ti(e);
      zg = e, zd = p.values, Hg = El(p);
    }
    if (zd.length > 5)
      return e;
    const a = zd.slice(), l = Hg, o = typeof a[0] != "number" ? 1 : 0, d = r.x.scale * n.x, f = r.y.scale * n.y;
    a[0 + o] /= d, a[1 + o] /= f;
    const m = vt(d, f, 0.5);
    return typeof a[2 + o] == "number" && (a[2 + o] /= m), typeof a[3 + o] == "number" && (a[3 + o] /= m), l(a);
  }
}, vS = {
  borderRadius: /* @__PURE__ */ Object.assign({}, Ui, {
    applyTo: /* @__PURE__ */ $u.slice()
  }),
  borderTopLeftRadius: Ui,
  borderTopRightRadius: Ui,
  borderBottomLeftRadius: Ui,
  borderBottomRightRadius: Ui,
  boxShadow: gS
};
function yS(e, n, r) {
  let a = "";
  const l = e.x.translate / n.x, o = e.y.translate / n.y, d = (r == null ? void 0 : r.z) || 0;
  d ? a = `translate3d(${l}px, ${o}px, ${d}px) ` : (l || o) && (a = `translate(${l}px, ${o}px) `);
  let f = "";
  if (r) {
    const { transformPerspective: m } = r;
    m && (a = `perspective(${m}px) ${a}`);
    for (let p = 0; p < da.length; p++) {
      const v = da[p], b = r[v];
      b && (f += `${v}(${b}deg) `), !p && r.pathRotation && (f += `rotate(${r.pathRotation}deg) `);
    }
  }
  if (f) {
    (n.x !== 1 || n.y !== 1) && (a += `scale(${1 / n.x}, ${1 / n.y}) `), a += f;
    const m = e.x.scale * n.x, p = e.y.scale * n.y;
    (m !== 1 || p !== 1) && (a += `scale(${m}, ${p})`);
  } else e.x.scale !== 1 || e.y.scale !== 1 ? a += `scale(${e.x.scale}, ${e.y.scale})` : !a && (n.x !== 1 || n.y !== 1) && (a = "scale(1, 1)");
  return a || "none";
}
function ns(e) {
  return [e("x"), e("y")];
}
const bS = (e, n) => e.depth - n.depth;
class kS {
  constructor() {
    this.children = /* @__PURE__ */ new Set();
  }
  add(n) {
    this.children.add(n), this.sorted = void 0;
  }
  remove(n) {
    this.children.delete(n) && (this.sorted = void 0);
  }
  forEach(n) {
    const { children: r } = this, a = this.sorted || (this.sorted = [...r].sort(bS));
    for (let l = 0; l < a.length; l++) {
      const o = a[l];
      (a === this.sorted || r.has(o)) && n(o);
    }
  }
}
const zo = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, xS = 1e3, wS = () => {
  var e;
  return (e = window.matchMedia) != null && e.call(window, "(pointer: coarse)").matches ? 100 : 300;
};
let Pu = 0;
const Ho = [], _S = (e) => {
  const { projectionDelta: n, treeScale: r } = e;
  if (n.x.scale * r.x !== 1 || n.y.scale * r.y !== 1) {
    const a = e.animationValues || e.latestValues;
    for (const l in dr)
      if (a[l] !== void 0)
        return !0;
  }
}, Ug = (e) => _S(e) || Qw(e.instance), SS = (e) => {
  const { projectionDelta: n, treeScale: r } = e;
  (e.relativeTarget || e.targetDelta) && e.layout && n ? e.hasLayer ? Ug(e) ? e.hasLayer = !1 : Pu++ : e.hasLayer === void 0 && (!vp(n) || r.x !== 1 || r.y !== 1) && (Ug(e) ? e.hasLayer = !1 : Ho.push(e)) : e.hasLayer = void 0;
}, Wg = (e) => {
  var n;
  return !!((n = e.scroll) != null && n.wasRoot || e.options.layoutScroll || qs(e.latestValues));
}, Gg = (e, n, r, a) => Math.max(e.max, n.max) > r - a && Math.min(e.min, n.min) < r + a * 2, $S = (e, n, r, a, l) => !e.target || Wg(e) || e.path.some((o, d) => !!d && Wg(o)) || Gg(e.target.x, e.layout.layoutBox.x, n, a) && Gg(e.target.y, e.layout.layoutBox.y, r, l);
let CS = 0;
const fl = (e) => {
  var n;
  return e.instance && ((n = ni.get(e.instance)) == null ? void 0 : n.demote()) && e.resetSkewAndRotation();
};
function b0(e) {
  if (e.hasCheckedOptimisedAppear = !0, e.root === e)
    return;
  const { visualElement: n } = e.options;
  if (!n)
    return;
  const r = r0(n);
  if (window.MotionHasOptimisedAnimation(r, "transform")) {
    const { layout: l, layoutId: o } = e.options;
    window.MotionCancelOptimisedAnimation(r, "transform", et, !(l || o));
  }
  const { parent: a } = e;
  a && !a.hasCheckedOptimisedAppear && b0(a);
}
function k0(e) {
  var n;
  if (e)
    return e.options.allowProjection !== !1 && !((n = e.projection) != null && n.isMeasureOnly) ? e.projection : k0(e.parent);
}
function x0({ attachResizeListener: e, defaultParent: n, measureScroll: r, checkIsScrollRoot: a, resetTransform: l }) {
  return Object.assign(dr, {
    ...vS,
    ...dr
  }), class {
    /**
     * Create the projection node of a `motion` component's VisualElement,
     * from its props. This runs while the component renders, before its
     * children. It's here rather than in the component so React
     * bundles only include it with the features that supply a
     * ProjectionNode. Vanilla bundles that use the projection node
     * (drag(), animateLayout()) include it too, as a class static
     * can't be tree-shaken.
     */
    static create(d, f, m) {
      var T, E;
      const p = d.projection;
      if (p && !p.isMeasureOnly)
        return;
      const { layoutId: v, layout: b, drag: g, dragConstraints: y, layoutScroll: C, layoutRoot: L, layoutAnchor: M, layoutCrossfade: N } = f, x = d.projection = new this(d.latestValues, f["data-framer-portal-id"] ? void 0 : k0(d.parent));
      x.setOptions({
        layoutId: v,
        layout: b,
        alwaysMeasureLayout: !!g || y && X_(y),
        visualElement: d,
        /**
         * TODO: Update options in an effect. This could be tricky as it'll be too late
         * to update by the time layout animations run.
         * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
         * ensuring it gets called if there's no potential layout animations.
         *
         */
        animationType: typeof b == "string" ? b : "both",
        initialPromotionConfig: m,
        crossfade: N,
        layoutScroll: C,
        layoutRoot: L,
        layoutAnchor: M
      }), p != null && p.isMeasureOnly && ((T = p.upgrade) == null || T.call(p, [x])), d.current && !x.instance && x.mount(d.current);
      const S = (E = x.getStack()) == null ? void 0 : E.lead;
      S && !x.root.isUpdateBlocked() && (S.willUpdate(), S.scheduleCheckAfterUnmount());
    }
    constructor(d = {}, f = n == null ? void 0 : n()) {
      this.id = CS++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        var m;
        if (this.projectionUpdateScheduled = !1, this.nodes.forEach(PS), this.nodes.forEach(OS), this.nodes.forEach(VS), this.nodes.forEach(LS), Pu = gy, this.nodes.forEach(SS), Ho.length) {
          const { x: p, y: v } = ((m = this.scroll) == null ? void 0 : m.offset) || { x: 0, y: 0 }, { innerWidth: b, innerHeight: g } = window, y = Ho.filter((C) => C.hasLayer = $S(C, p, v, b, g));
          Pu + y.length > wS() && y.forEach((C) => C.hasLayer = !1), Ho.length = 0;
        }
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.written = {}, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.stacksChanged = 0, this.latestValues = d, this.root = f ? f.root || f : this, this.path = f ? [...f.path, f] : [], this.parent = f, this.depth = f ? f.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new kS());
    }
    addEventListener(d, f) {
      return this.eventHandlers.has(d) || this.eventHandlers.set(d, new Jr()), this.eventHandlers.get(d).add(f);
    }
    notifyListeners(d, ...f) {
      var m;
      (m = this.eventHandlers.get(d)) == null || m.notify(...f);
    }
    hasListeners(d) {
      return this.eventHandlers.has(d);
    }
    /**
     * Lifecycles
     */
    mount(d) {
      var v;
      if (this.instance)
        return;
      this.isSVG = a0(d) && !Z_(d), this.instance = d, this.written = {};
      const { layoutId: f, layout: m, visualElement: p } = this.options;
      if (p && !p.current && p.mount(d), this.inTree ? this.root.nodes.add(this) : Uo(this), (v = this.parent) == null || v.children.add(this), this.root.hasTreeAnimated && (m || f) && (this.isLayoutDirty = !0), e) {
        let b, g = 0;
        const y = () => this.root.updateBlockedByResize = !1;
        et.read(() => {
          g = window.innerWidth;
        }), e(d, () => {
          const C = window.innerWidth;
          C !== g && (g = C, this.root.updateBlockedByResize = !0, b == null || b(), b = Q_(y, 250), zo.hasAnimatedSinceResize && (zo.hasAnimatedSinceResize = !1, this.nodes.forEach(Qg)));
        });
      }
      f && this.root.registerSharedNode(f, this), this.addLayoutListener();
    }
    /**
     * Only register the layout animation handler if this node requires
     * layout animation. This is called on mount, and again whenever options
     * change, as `layout` or `layoutId` may be enabled after mount.
     */
    addLayoutListener() {
      const { layoutId: d, layout: f, visualElement: m, animate: p } = this.options;
      !this.instance || this.hasLayoutListener || p === !1 || !m || !(d || f) || (this.hasLayoutListener = !0, this.addEventListener("didUpdate", ({ delta: v, hasLayoutChanged: b, hasRelativeLayoutChanged: g, layout: y }) => {
        var S, T;
        if (this.isAnimationBlocked) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const C = this.options.transition || m.getDefaultTransition() || KS, { onLayoutAnimationStart: L, onLayoutAnimationComplete: M } = m.getProps(), N = !this.targetLayout || !y0(this.targetLayout, y), x = !b && g;
        if (this.options.layoutRoot || this.resumeFrom || x || b && (N || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const E = {
            ...dp(C, "layout"),
            onPlay: L,
            onComplete: M
          };
          (m.shouldReduceMotion || this.options.layoutRoot) && (E.delay = 0, E.type = !1), this.startAnimation(E), this.setAnimationOrigin(v, x, E.path);
        } else
          b || Qg(this), this.isLead() && ((T = (S = this.options).onExitComplete) == null || T.call(S));
        this.targetLayout = y;
      }));
    }
    unmount() {
      var d, f;
      this.options.layoutId && this.willUpdate(!0, !0), this.root.nodes.remove(this), (d = this.getStack()) == null || d.remove(this), (f = this.parent) == null || f.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), this.hasLayoutListener = !1, An(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    // Note: currently only running on root node
    startUpdate(d) {
      var f, m;
      this.isUpdateBlocked() || (this.isUpdating = !0, this.pageBoxes = /* @__PURE__ */ new Map(), (f = this.nodes) == null || f.forEach(BS), this.animationId++, d || ((m = this.nodes) == null || m.forEach(jS)));
    }
    getTransformTemplate() {
      const { visualElement: d } = this.options;
      return d == null ? void 0 : d.getProps().transformTemplate;
    }
    willUpdate(d = !0, f) {
      var b, g;
      if (this.root.hasTreeAnimated = !0, Uo(this, !0), this.root.isUpdateBlocked()) {
        (g = (b = this.options).onExitComplete) == null || g.call(b);
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && b0(this), !this.root.isUpdating && this.root.startUpdate(f), f && (this.root.pageBoxes = void 0), this.isLayoutDirty)
        return;
      fl(this), this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const C = this.path[y];
        w0(C), C.options.layoutRoot && C.willUpdate(!1), C.isAnimationBlocked && (C.dragSnapshot || (C.dragSnapshot = C.measure()), this.dragAncestor = C);
      }
      const { layoutId: m, layout: p } = this.options;
      if (m === void 0 && !p)
        return;
      const v = this.getTransformTemplate();
      this.prevTransformTemplateValue = v ? v(this.latestValues, "") : void 0, this.updateSnapshot(), d && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.pageBoxes = void 0, this.isUpdateBlocked()) {
        const f = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), f && this.nodes.forEach(AS), this.nodes.forEach(Kg);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Yg);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(NS), this.nodes.forEach(IS), this.nodes.forEach(DS), this.pageBoxes = /* @__PURE__ */ new Map(), this.nodes.forEach(ES), this.pageBoxes = void 0, this.nodes.forEach(MS)) : this.nodes.forEach(Yg), this.clearAllSnapshots(), Y_();
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, ca.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.pageBoxes = void 0, this.nodes.forEach(TS), this.sharedNodes.forEach((d, f) => d.members.length ? d.removeLeadSnapshot() : this.sharedNodes.delete(f) && this.stacksChanged++);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, et.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      et.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      var p, v;
      if (this.snapshot || !this.instance)
        return;
      const d = this.measure(), { x: f, y: m } = d.measuredBox;
      if (this.snapshot = Zt(f) || Zt(m) ? d : void 0, this.snapshot) {
        const { visualElement: b } = this.options, g = ((p = this.currentAnimation) == null ? void 0 : p.state) === "running", y = g && this.animationEdges;
        g && this.relativeTarget && (this.snapshot.relativeVelocity = ((v = this.relativeVelocity) == null ? void 0 : v.slice()) || []);
        const C = this.motionValue, L = y && (C.current - C.prevFrameValue) / (C.updatedAt - C.prevUpdatedAt) || 0, M = [0, 1, 2, 3, 4, 5].map((N) => {
          var x;
          return (N < 4 ? y && (this.edgeValues ? this.edgeVelocity(N) : -y[N] * L) : (x = b == null ? void 0 : b.getValue(N < 5 ? "x" : "y")) == null ? void 0 : x.getVelocity()) || 0;
        });
        M.some(Boolean) && (this.snapshot.velocity = M);
      }
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let m = 0; m < this.path.length; m++)
          this.path[m].updateScroll();
      const d = this.layout;
      this.layout = this.measure(!1), this.layoutCorrected || (this.layoutCorrected = Tt()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: f } = this.options;
      f == null || f.notify("LayoutMeasure", this.layout.layoutBox, d == null ? void 0 : d.layoutBox);
    }
    updateScroll(d = "measure") {
      const { scroll: f, instance: m } = this, { animationId: p } = this.root;
      if (this.options.layoutScroll && m && !(f && f.animationId === p && f.phase === d)) {
        const v = a(m);
        this.scroll = {
          animationId: p,
          phase: d,
          isRoot: v,
          offset: r(m),
          wasRoot: f ? f.isRoot : v
        };
      }
    }
    resetTransform() {
      if (!l)
        return;
      const d = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
      d && fl(this);
      const f = this.projectionDelta && !vp(this.projectionDelta), m = this.getTransformTemplate(), p = m ? m(this.latestValues, "") : void 0, v = p !== this.prevTransformTemplateValue;
      d && this.instance && (f || qs(this.latestValues) || v) && (l(this.instance, p), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(d = !0) {
      const f = this.measurePageBox();
      let m = this.removeElementScroll(f);
      return d && (m = this.removeTransform(m)), v0(m), {
        animationId: this.root.animationId,
        measuredBox: f,
        layoutBox: m,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var p;
      const { visualElement: d } = this.options;
      if (!d)
        return Tt();
      const f = d.measureViewportBox();
      if (!(((p = this.scroll) == null ? void 0 : p.wasRoot) || this.path.some(YS))) {
        const { scroll: v } = this.root;
        v && (Hn(f.x, v.offset.x), Hn(f.y, v.offset.y));
      }
      return f;
    }
    removeElementScroll(d) {
      var m;
      const f = Tt();
      if (qn(f, d), (m = this.scroll) != null && m.wasRoot)
        return f;
      for (let p = 0; p < this.path.length; p++) {
        const v = this.path[p], { scroll: b, options: g } = v;
        v !== this.root && b && g.layoutScroll && (b.wasRoot && qn(f, d), Hn(f.x, b.offset.x), Hn(f.y, b.offset.y));
      }
      return f;
    }
    applyTransform(d, f = !1, m, p, v = 0) {
      var g, y;
      const b = m || Tt();
      qn(b, d);
      for (let C = v; C < this.path.length; C++) {
        const L = this.path[C];
        !f && L.options.layoutScroll && L.scroll && L !== L.root && (Hn(b.x, -L.scroll.offset.x), Hn(b.y, -L.scroll.offset.y)), qs(L.latestValues) && qo(b, L.latestValues, (g = L.layout) == null ? void 0 : g.layoutBox);
      }
      return !p && qs(this.latestValues) && qo(b, this.latestValues, (y = this.layout) == null ? void 0 : y.layoutBox), b;
    }
    removeTransform(d) {
      var m;
      const f = Tt();
      qn(f, d);
      for (let p = 0; p < this.path.length; p++) {
        const v = this.path[p];
        if (!qs(v.latestValues))
          continue;
        let b;
        if (v.instance) {
          Fo(v.latestValues) && v.updateSnapshot();
          const { pageBoxes: g } = this.root;
          b = g == null ? void 0 : g.get(v), b || (b = Tt(), qn(b, v.measurePageBox()), g == null || g.set(v, b));
        }
        jg(f, v.latestValues, (m = v.snapshot) == null ? void 0 : m.layoutBox, b);
      }
      return qs(this.latestValues) && jg(f, this.latestValues), f;
    }
    setTargetDelta(d) {
      this.targetDelta = d, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(d) {
      this.options = { ...this.options, ...d }, this.addLayoutListener(), Uo(this);
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      const { relativeParent: d } = this;
      d && d.resolvedRelativeTargetAt !== Et.timestamp && d.resolveTargetDelta(!0);
    }
    resolveTargetDelta(d = !1) {
      var y, C;
      const f = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = f.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = f.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = f.isSharedProjectionDirty);
      const m = !!this.resumingFrom || this !== f;
      if (!(d || m && this.isSharedProjectionDirty || this.isProjectionDirty || (y = this.parent) != null && y.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: v, layoutId: b } = this.options;
      if (!this.layout || !(v || b))
        return;
      this.resolvedRelativeTargetAt = Et.timestamp;
      const g = this.getClosestProjectingParent();
      !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && (g != null && g.layout) ? this.createRelativeTarget(g, this.layout.layoutBox, g.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Tt(), this.targetWithTransforms = Tt()), this.relativeTarget && this.relativeTargetOrigin && ((C = this.relativeParent) != null && C.target) ? (this.forceRelativeParentToResolveTarget(), dS(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target, !0) : qn(this.target, this.layout.layoutBox), m0(this.target, this.targetDelta)) : qn(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && g && (!g.resumingFrom == !this.resumingFrom || /**
       * Shared layout animations within a layoutRoot
       * animate relative to it.
       */
      g.options.layoutRoot && !g.resumingFrom) && !g.options.layoutScroll && g.target && this.animationProgress !== 1 ? this.createRelativeTarget(g, this.target, g.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Fo(this.parent.latestValues) || Cu(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(d, f, m) {
      this.relativeParent = d, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Tt(), this.relativeTargetOrigin = Tt(), pl(this.relativeTargetOrigin, f, m, this.options.layoutAnchor || void 0), qn(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    /**
     * Before its element's node flushes: queue the keys the projection
     * can write over, if only the projection asked for the flush. If
     * anything else will be written to the element, forget what was
     * last written, so it's all written again.
     */
    prepareFlush(d) {
      d.isProjectionPending && (d.isProjectionPending = !1, d.isAllPending || d.queueAll(HS)), (d.numPending || d.isAllPending) && (this.written = {});
    }
    calcProjection() {
      var y, C;
      const d = this.getLead(), f = !!this.resumingFrom || this !== d;
      if (!(this.isProjectionDirty || (y = this.parent) != null && y.isProjectionDirty || f && (this.isSharedProjectionDirty || this.isTransformDirty) || this.resolvedRelativeTargetAt === Et.timestamp))
        return;
      const { layout: m, layoutId: p } = this.options;
      if (this.isTreeAnimating = !!((C = this.parent) != null && C.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(m || p))
        return;
      qn(this.layoutCorrected, this.layout.layoutBox);
      const v = this.treeScale.x, b = this.treeScale.y;
      rS(this.layoutCorrected, this.treeScale, this.path, f && (d.relativeTarget && !d.relativeParent.resumingFrom ? d.relativeParent : !0)), d.layout && !d.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (d.target = d.layout.layoutBox, d.targetWithTransforms = Tt());
      const { target: g } = d;
      if (!g) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (_g(this.prevProjectionDelta.x, this.projectionDelta.x), _g(this.prevProjectionDelta.y, this.projectionDelta.y)), ul(this.projectionDelta, this.layoutCorrected, g, this.latestValues), (this.treeScale.x !== v || this.treeScale.y !== b || !Fg(this.projectionDelta.x, this.prevProjectionDelta.x) || !Fg(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", g));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(d = !0) {
      var m;
      const f = this.options.visualElement;
      f != null && f.current && (f.isProjectionPending = !0, f.requestFlush()), d && ((m = this.getStack()) == null || m.scheduleRender()), this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Gr(), this.projectionDelta = Gr(), this.projectionDeltaWithTransform = Gr();
    }
    setAnimationOrigin(d, f = !1, m) {
      var A, F, j;
      const p = this.snapshot, v = p ? p.latestValues : {}, b = { ...this.latestValues }, g = Gr();
      (A = this.relativeParent) != null && A.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !f;
      const y = Tt(), C = (p == null ? void 0 : p.source) !== ((F = this.layout) == null ? void 0 : F.source), L = this.getStack(), M = !L || L.members.length <= 1, N = C && !M && this.options.crossfade !== !1 && !this.path.some(GS);
      this.animationProgress = 0;
      let x;
      const S = m == null ? void 0 : m.interpolateProjection(d), T = (j = this.layout) == null ? void 0 : j.layoutBox;
      let E = T && [T.x.min, T.x.max, T.y.min, T.y.max].map((U, Q) => {
        const { translate: P, scale: G, originPoint: de } = d[Q < 2 ? "x" : "y"];
        return (U - de) * (G - 1) + P;
      });
      E != null && E.every(isFinite) || (E = void 0), this.animationEdges = E, this.edgeValues = this.startVelocity = this.impulse = this.relativeVelocity = this.relativeStart = void 0;
      const R = p == null ? void 0 : p.velocity, $ = (p == null ? void 0 : p.relativeVelocity) || R;
      if ($ != null && $.slice(0, 4).some(Boolean) && this.getClosestProjectingParent() && (this.relativeStart = $), R && E) {
        const U = R.slice(0, 4).map((Q, P) => Q + (C ? R[4 + (P >> 1)] : 0));
        U.some(Boolean) && (this.startVelocity = S ? nS(d.x.translate, d.y.translate, { x: (U[0] + U[1]) / 2, y: (U[2] + U[3]) / 2 }) : U);
      }
      this.mixTargetDelta = (U) => {
        var de;
        const Q = U / 1e3, P = S == null ? void 0 : S(Q), G = this.edgeValues;
        for (let Z = 0; Z < 2; Z++) {
          const re = Z ? "y" : "x";
          G ? FS(g[re], d[re], this.layout.layoutBox[re], G[Z * 2], G[Z * 2 + 1]) : qS(g[re], d[re], Q);
        }
        if (P && (g.x.translate = P.x, g.y.translate = P.y), this.setTargetDelta(g), this.relativeTarget && this.relativeTargetOrigin && this.layout && ((de = this.relativeParent) != null && de.layout)) {
          pl(y, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0);
          const Z = this.relativeTargetOrigin, re = y;
          if (zS(this.relativeTarget, Z, re, Q), this.isSpringLayout) {
            const X = this.relativeTarget, se = this.impulse || 0, te = this.relativeStart, V = mt.now(), z = (V - this.relativeTime) / 1e3;
            this.relativeTime = V;
            const be = this.relativeVelocity || (this.relativeVelocity = [0, 0, 0, 0]);
            for (let oe = 0; oe < 4; oe++) {
              const ae = oe < 2 ? "x" : "y", I = oe & 1 ? "max" : "min";
              te && (X[ae][I] += te[oe] * se), x && z > 0 && (be[oe] = (X[ae][I] - x[ae][I]) / z);
            }
          }
          x && mS(this.relativeTarget, x) && (this.isProjectionDirty = !1), x || (x = Tt()), qn(x, this.relativeTarget);
        }
        C && (this.animationValues = b, J_(b, v, this.latestValues, Q, N, M)), (P == null ? void 0 : P.rotate) !== void 0 && (this.animationValues || (this.animationValues = b), this.animationValues.pathRotation = P.rotate), this.animationValues && this.scheduleRender(), this.animationProgress = Q;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(d) {
      var p, v, b;
      this.notifyListeners("animationStart");
      const f = this.isSpringLayout = d.type === "spring", { transition: m } = this.options;
      (p = this.currentAnimation) == null || p.stop(), (b = (v = this.resumingFrom) == null ? void 0 : v.currentAnimation) == null || b.stop(), this.resumingFrom && (this.resumingFrom.edgeValues = void 0), this.pendingAnimation && An(this.pendingAnimation), this.pendingAnimation = et.update(() => {
        var L;
        zo.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = la(0)), this.motionValue.jump(0, !1);
        const g = this.startVelocity;
        this.startVelocity = void 0;
        let y = d, C = 0;
        if (f) {
          if (d.mass === "auto") {
            const N = (L = this.layout) == null ? void 0 : L.layoutBox;
            y = sS(d, N && Math.sqrt(Zt(N.x) * Zt(N.y)));
          }
          const M = this.relativeStart;
          if ((g || M) && !d.repeat)
            if (typeof g == "number")
              C = g;
            else {
              const N = g && this.animationEdges;
              y = {
                ...y,
                type: (x) => {
                  const S = [
                    x.velocity,
                    ...g || []
                  ].map((A, F) => ei({
                    ...x,
                    keyframes: F ? [N[F - 1], 0] : x.keyframes,
                    velocity: A
                  })), T = S.length;
                  M && S.push(ei({
                    ...x,
                    keyframes: [0, 0],
                    velocity: 1e3,
                    restDelta: 0.5,
                    restSpeed: 5
                  }));
                  let E = 0;
                  const R = [], $ = {
                    calculatedDuration: null,
                    next: (A) => {
                      E = A;
                      const F = S[0].next(A);
                      let j = F.done;
                      for (let U = 1; U < S.length; U++) {
                        const { value: Q, done: P } = S[U].next(A);
                        U < T ? R[U - 1] = Q : this.impulse = Q / 1e3, j = j && P;
                      }
                      return N && (this.edgeValues = R), F.done = j, F;
                    }
                  };
                  return $.calculatedDuration = $l($), $.next(0), this.edgeVelocity = (A) => S[A + 1].velocity(E), $;
                }
              };
            }
        }
        this.motionValue.run(up(US(m), "", this.motionValue, [0, 1e3], {
          ...y,
          velocity: C,
          isSync: !0,
          onUpdate: (M) => {
            this.mixTargetDelta(M), d.onUpdate && d.onUpdate(M);
          },
          onComplete: () => {
            d.onComplete && d.onComplete(), this.completeAnimation();
          }
        })), this.currentAnimation = this.motionValue.animation, Kw(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      var d;
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0), (d = this.getStack()) == null || d.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = this.edgeValues = this.edgeVelocity = this.impulse = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      var d;
      this.currentAnimation && (this.edgeValues = this.impulse = void 0, (d = this.mixTargetDelta) == null || d.call(this, xS), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const d = this.getLead(), { targetWithTransforms: f, layout: m, latestValues: p } = d;
      let { target: v } = d;
      if (!(!f || !v || !m)) {
        if (this !== d && this.layout && _0(this.options.animationType, this.layout.layoutBox, m.layoutBox)) {
          const { layoutBox: b } = this.layout, g = v;
          v = this.target || Tt(), Zg(v.x, g.x, b.x), Zg(v.y, g.y, b.y);
        }
        qn(f, v), qo(f, p), ul(this.projectionDeltaWithTransform, this.layoutCorrected, f, p);
      }
    }
    registerSharedNode(d, f) {
      this.sharedNodes.has(d) || (this.sharedNodes.set(d, new hS()), this.stacksChanged++), this.sharedNodes.get(d).add(f);
      const p = f.options.initialPromotionConfig;
      f.promote({
        transition: p == null ? void 0 : p.transition,
        preserveFollowOpacity: p != null && p.shouldPreserveFollowOpacity ? p.shouldPreserveFollowOpacity(f) : void 0
      });
    }
    isLead() {
      const d = this.getStack();
      return d ? d.lead === this : !0;
    }
    getLead() {
      var d;
      return ((d = this.getStack()) == null ? void 0 : d.lead) || this;
    }
    getPrevLead() {
      var d;
      return (d = this.getStack()) == null ? void 0 : d.prevLead;
    }
    getStack() {
      const { layoutId: d } = this.options;
      if (!d)
        return;
      const { root: f } = this, m = f.stacksChanged + ":" + d;
      return this.stackFor !== m && (this.stack = f.sharedNodes.get(d), this.stackFor = m), this.stack;
    }
    promote({ needsReset: d, transition: f, preserveFollowOpacity: m } = {}) {
      var p;
      (p = this.getStack()) == null || p.promote(this, m), d && (this.projectionDelta = void 0, this.needsReset = !0), f && this.setOptions({ transition: f });
    }
    relegate() {
      var d;
      return ((d = this.getStack()) == null ? void 0 : d.relegate(this)) || !1;
    }
    resetSkewAndRotation() {
      const { visualElement: d } = this.options;
      if (!d)
        return;
      const { latestValues: f } = d;
      if (!p0(f))
        return;
      const m = {};
      ["z", "skew", "skewZ", ...da].forEach((p) => {
        f[p] && (m[p] = f[p], d.setStaticValue(p, 0), this.animationValues && (this.animationValues[p] = 0));
      }), d.render();
      for (const p in m)
        d.setStaticValue(p, m[p]), this.animationValues && (this.animationValues[p] = m[p]);
      d.scheduleRender();
    }
    applyProjectionStyles(d, f) {
      if (!this.instance || this.isSVG)
        return;
      const { written: m } = this, p = (x, S) => {
        m[x] !== S && (d[x] = m[x] = S);
      }, v = this.getLead(), b = (x) => {
        (x || this.wroteLayer) && !(f != null && f.willChange) && !this.latestValues.willChange && (this.wroteLayer = x, p("willChange", x ? "transform" : ""));
      };
      if (!this.isVisible && v !== this) {
        p("visibility", "hidden"), b();
        return;
      }
      const g = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, p("visibility", ""), p("opacity", ""), p("pointerEvents", Bo(f == null ? void 0 : f.pointerEvents) || ""), d.transform = g ? g(this.latestValues, "") : "none", b();
        return;
      }
      if (!this.projectionDelta || !this.layout || !v.target) {
        (this.options.layoutId || this.needsShow) && (this.needsShow = !1, p("visibility", ""), p("opacity", this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1), p("pointerEvents", Bo(f == null ? void 0 : f.pointerEvents) || "")), this.hasProjected && !qs(this.latestValues) && (d.transform = g ? g({}, "") : "none", this.hasProjected = !1), b();
        return;
      }
      p("visibility", "");
      const y = v.animationValues || v.latestValues, C = v !== this || Fo(this.latestValues) || Cu(this.latestValues) ? (this.applyTransformsToTarget(), this.projectionDeltaWithTransform) : this.projectionDelta;
      let L = yS(C, this.treeScale, y);
      b(L !== "none" && this.hasLayer), g && (L = g(y, L)), d.transform = L;
      const { x: M, y: N } = this.projectionDelta;
      p("transformOrigin", `${M.origin * 100}% ${N.origin * 100}% 0`), p("opacity", v.animationValues ? (
        /**
         * If the lead component is animating, assign this either
         * the entering/leaving opacity.
         */
        v === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit
      ) : (
        /**
        * Or we're not animating at all, set the lead component to
        * its layout opacity and other components to hidden.
        */
        v === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0
      ));
      for (const x in dr) {
        if (y[x] === void 0)
          continue;
        const { correct: S, applyTo: T, isCSSVariable: E } = dr[x], R = L === "none" ? y[x] : S(y[x], v);
        if (T) {
          const $ = T.length;
          for (let A = 0; A < $; A++)
            d[T[A]] = R;
        } else
          E ? d.setProperty(x, R) : d[x] = R;
      }
      this.options.layoutId && p("pointerEvents", v === this ? Bo(f == null ? void 0 : f.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = this.dragSnapshot = this.dragAncestor = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((d) => {
        var f;
        return (f = d.currentAnimation) == null ? void 0 : f.stop();
      }), this.root.nodes.forEach(Kg), this.root.sharedNodes.clear(), this.root.stacksChanged++;
    }
  };
}
function Uo(e, n) {
  var a;
  const { options: r } = e;
  !e.inTree && (n || r.layout || r.layoutId || r.alwaysMeasureLayout || !e.parent || (a = r.visualElement) != null && a.getProps().onBeforeLayoutMeasure) && (e.inTree = !0, e.parent && Uo(e.parent, !0), e.instance && (e.root.nodes.add(e), n && e.root.isUpdating && e.resetSkewAndRotation()));
}
function ES(e) {
  e.updateLayout(), RS(e);
}
function MS(e) {
  var r, a, l, o;
  const n = ((r = e.resumeFrom) == null ? void 0 : r.snapshot) || e.snapshot;
  if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
    const { layoutBox: d, measuredBox: f } = e.layout, { animationType: m } = e.options, p = n.source !== e.layout.source, v = (N, x) => {
      if (m === "size")
        ns((S) => {
          const T = Zt(N[S]);
          N[S].min = x[S].min, N[S].max = N[S].min + T;
        });
      else if (m === "x" || m === "y") {
        const S = m === "x" ? "y" : "x";
        Eu(N[S], x[S]);
      } else _0(m, n.layoutBox, d) && ns((S) => {
        const T = Zt(x[S]);
        N[S].max = N[S].min + T, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[S].max = e.relativeTarget[S].min + T);
      });
    }, b = p ? n.measuredBox : n.layoutBox;
    v(b, d);
    const g = Gr();
    ul(g, d, n.layoutBox);
    const y = Gr();
    ul(y, p ? e.applyTransform(f, !0) : d, b);
    const C = !vp(g);
    let L = !1;
    const M = e.getClosestProjectingParent();
    if ((!p || M != null && M.options.layoutRoot && ((a = e.resumeFrom) != null && a.path.includes(M))) && M && !M.resumeFrom) {
      const { snapshot: N, layout: x } = M;
      if (N && x) {
        const S = e.options.layoutAnchor || void 0, T = Tt();
        pl(T, p ? e.resumeFrom.applyTransform(n.layoutBox, !0, void 0, !0, M.depth + 1) : n.layoutBox, N.layoutBox, S);
        const E = Tt();
        pl(E, d, x.layoutBox, S), p && v(T, E), y0(T, E) || (L = !0), M.options.layoutRoot && (e.relativeTarget = E, e.relativeTargetOrigin = T, e.relativeParent = M);
      }
    }
    e.notifyListeners("didUpdate", {
      layout: d,
      snapshot: n,
      delta: y,
      layoutDelta: g,
      hasLayoutChanged: C,
      hasRelativeLayoutChanged: L
    });
  } else e.isLead() && ((o = (l = e.options).onExitComplete) == null || o.call(l));
  e.options.transition = void 0;
}
function PS(e) {
  e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function LS(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function TS(e) {
  e.clearSnapshot();
}
function Kg(e) {
  e.clearMeasurements();
}
function AS(e) {
  e.isLayoutDirty = !0, e.updateLayout();
}
function Yg(e) {
  e.isLayoutDirty = !1;
}
function RS(e) {
  const { snapshot: n, dragAncestor: r } = e, a = (r == null ? void 0 : r.isAnimationBlocked) && r.layout;
  if (!n || !a || e.resumeFrom || e.isAnimationBlocked)
    return;
  const l = r.dragSnapshot;
  ns((o) => Hn(n.layoutBox[o], a.layoutBox[o].min - l.layoutBox[o].min));
}
function w0(e) {
  e.shouldResetTransform = !0, fl(e), (typeof e.latestValues.x == "string" || typeof e.latestValues.y == "string") && (e.isLayoutDirty = !0), e.updateScroll("snapshot");
}
function jS(e) {
  e.isAnimationBlocked && e.layout && (e.path.forEach(w0), fl(e), e.dragSnapshot = e.measure());
}
function NS(e) {
  e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.dragSnapshot || e.layout, e.isLayoutDirty = !0);
}
function IS(e) {
  var n;
  e.relativeTarget && ((n = e.relativeParent) != null && n.isLayoutDirty) && (e.currentAnimation ? e.isLayoutDirty = !0 : (e.targetDelta = void 0, e.removeRelativeTarget()));
}
function DS(e) {
  const { visualElement: n } = e.options;
  n != null && n.getProps().onBeforeLayoutMeasure && n.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function Qg(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function OS(e) {
  e.resolveTargetDelta();
}
function VS(e) {
  e.calcProjection();
}
function BS(e) {
  e.resetSkewAndRotation();
}
function FS(e, n, r, a, l) {
  const o = r.max - r.min, d = o ? Math.max(0, (o + l - a) / o) : 1, f = e.originPoint = n.originPoint;
  e.origin = n.origin, e.scale = d, e.translate = r.min + a - (f + (r.min - f) * d);
}
function qS(e, n, r) {
  e.translate = vt(n.translate, 0, r), e.scale = vt(n.scale, 1, r), e.origin = n.origin, e.originPoint = n.originPoint;
}
function Xg(e, n, r, a) {
  e.min = vt(n.min, r.min, a), e.max = vt(n.max, r.max, a);
}
function zS(e, n, r, a) {
  Xg(e.x, n.x, r.x, a), Xg(e.y, n.y, r.y, a);
}
const HS = (e) => hn.has(e) || !!dr[e] || /^(transform|origin|opacity|visibility|pointerEvents)/.test(e);
let Kr;
function US(e) {
  Kr || (Kr = /* @__PURE__ */ new Map(), et.update(WS, !1, !0));
  let n = Kr.get(e);
  return n || Kr.set(e, n = {}), n;
}
function WS() {
  const e = Kr;
  Kr = void 0, e.forEach((n) => {
    var r;
    return (r = n.animation) == null ? void 0 : r.start();
  });
}
function GS(e) {
  var n;
  return ((n = e.animationValues) == null ? void 0 : n.opacityExit) !== void 0;
}
const KS = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
};
function Zg(e, n, r) {
  e.max = Zt(r) + (e.min = n.min);
}
function _0(e, n, r) {
  return e === "position" || e === "preserve-aspect" && !cS(Bg(n), Bg(r), 0.2);
}
function YS(e) {
  var n;
  return e !== e.root && ((n = e.scroll) == null ? void 0 : n.wasRoot);
}
function hr(e, n, r, a = { passive: !0 }) {
  return e.addEventListener(n, r, a), () => e.removeEventListener(n, r, a);
}
function S0(e, n, r) {
  const a = u0(e, r), { scroll: l } = n;
  return l && (Hn(a.x, l.offset.x), Hn(a.y, l.offset.y)), a;
}
const $0 = () => {
  var e, n;
  return {
    x: document.documentElement.scrollLeft || ((e = document.body) == null ? void 0 : e.scrollLeft) || 0,
    y: document.documentElement.scrollTop || ((n = document.body) == null ? void 0 : n.scrollTop) || 0
  };
}, QS = /* @__PURE__ */ x0({
  attachResizeListener: (e, n) => hr(e, "resize", n),
  measureScroll: () => {
    const e = $0(), { body: n } = document, r = n && getComputedStyle(n);
    if ((r == null ? void 0 : r.position) === "fixed") {
      const { left: a, top: l } = n.getBoundingClientRect();
      e.x || (e.x = Math.max(0, parseFloat(r.marginLeft) - a)), e.y || (e.y = Math.max(0, parseFloat(r.marginTop) - l));
    }
    return e;
  },
  checkIsScrollRoot: () => !0
}), Wo = {
  current: void 0
}, XS = /* @__PURE__ */ x0({
  measureScroll: (e) => ({
    x: e.scrollLeft,
    y: e.scrollTop
  }),
  defaultParent: () => {
    if (!Wo.current) {
      const e = new QS({});
      e.mount(window), e.setOptions({ layoutScroll: !0 }), Wo.current = e;
    }
    return Wo.current;
  },
  resetTransform: (e, n) => {
    e.style.transform = n !== void 0 ? n : "none";
  },
  checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), Lu = { current: null }, C0 = { current: !1 }, ZS = typeof window < "u";
function JS() {
  if (C0.current = !0, !!ZS)
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"), n = () => Lu.current = e.matches;
      e.addEventListener("change", n), n();
    } else
      Lu.current = !1;
}
const Ji = {
  updateScroll: () => {
    Ji.scroll || (Ji.scroll = { offset: $0() });
  }
};
function e5(e, n, r) {
  const a = {
    measure: new Jr(),
    didUpdate: new Jr()
  };
  let l, o = [];
  const d = {
    instance: n,
    root: Ji,
    path: [Ji],
    options: {},
    isMeasureOnly: !0,
    setOptions: (m) => {
      d.options = { ...d.options, ...m }, l == null || l.setOptions(m);
    },
    /**
     * Truthy like the full node's method, which HTMLVisualElement reads
     * (rather than calls) to default transform values.
     */
    isProjecting: Xt,
    applyProjectionStyles: Xt,
    prepareFlush: Xt,
    removeElementScroll: (m) => m,
    mount: (m) => {
      d.instance = m;
    },
    updateLayout: () => {
      const { instance: m } = d;
      if (!m)
        return;
      const { style: p } = m, { transform: v } = p, { transformTemplate: b } = e.getProps();
      p.transform = b ? b({}, "") : "none";
      const g = S0(m, Ji, e.getTransformPagePoint());
      p.transform = v, v0(g), d.layout = { layoutBox: g }, a.measure.notify();
    },
    addEventListener: (m, p) => {
      var v;
      return l ? l.addEventListener(m, p) : ((v = a[m]) == null ? void 0 : v.add(p)) || Xt;
    },
    /**
     * Hand over to a full node, and forward its events to listeners
     * added to this one. `release` is for a node drag() then owns, and
     * runs when this node is released.
     */
    upgrade: ([m, p]) => {
      l = m, m.setOptions(d.options), d.isAnimationBlocked && (m.isAnimationBlocked = !0), o = ["measure", "didUpdate"].map((v) => m.addEventListener(v, (...b) => a[v].notify(...b))), p && o.push(p);
    },
    /**
     * Keep the VisualElement's reference, so a remount (e.g. in
     * StrictMode) mounts this node again.
     */
    unmount: () => {
      d.instance = void 0;
    }
  }, f = () => {
    o.forEach((m) => m()), d.unmount(), e.projection === d && (e.projection = void 0);
  };
  return e.projection = d, [d, f];
}
const ri = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1;
function yp(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY
    }
  };
}
const t5 = (e) => (n) => ri(n) && e(n, yp(n));
function ea(e, n, r, a) {
  return hr(e, n, t5(r), a);
}
const Jg = /* @__PURE__ */ new Set(["auto", "scroll"]);
class E0 {
  constructor(n, r, { transformPagePoint: a, contextWindow: l, dragSnapToOrigin: o = !1, distanceThreshold: d = 3, element: f, immediate: m } = {}) {
    if (this.handlers = {}, this.scrollPositions = /* @__PURE__ */ new Map(), this.isOtherPointer = ({ pointerId: M }) => this.pointerId != null && M != null && M !== this.pointerId, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = To(this.lastRawMoveEventInfo, this.transformPagePoint));
      const M = Ud(this.lastMoveEventInfo, this.history), N = !!this.startEvent, { point: x, offset: S } = M;
      if (!N && !(Math.sqrt(S.x ** 2 + S.y ** 2) >= this.distanceThreshold))
        return;
      this.history.push({ ...x, timestamp: mt.now() });
      const { onStart: T, onMove: E } = this.handlers;
      N || (T == null || T(this.lastMoveEvent, M), this.startEvent = this.lastMoveEvent), E == null || E(this.lastMoveEvent, M);
    }, this.handlePointerMove = (M, N, x) => {
      this.isOtherPointer(M) || (x && M.preventDefault(), this.handleScroll(window), this.lastMoveEvent = M, this.lastRawMoveEventInfo = N, this.lastMoveEventInfo = To(N, this.transformPagePoint), this.hasPendingMove = !0, et.update(this.updatePoint, !0));
    }, this.handlePointerUp = (M, N) => {
      if (this.isOtherPointer(M))
        return;
      this.hasPendingMove && this.updatePoint(), this.end();
      const { onEnd: x, onSessionEnd: S, resumeAnimation: T } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && (T == null || T()), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const E = Ud(M.type === "pointercancel" ? this.lastMoveEventInfo : To(N, this.transformPagePoint), this.history);
      this.startEvent && (x == null || x(M, E)), S == null || S(M, E);
    }, !ri(n))
      return;
    this.pointerId = n.pointerId, this.dragSnapToOrigin = o, this.handlers = r, this.transformPagePoint = a, this.distanceThreshold = m ? 0 : d;
    const p = l || window, v = yp(n), b = To(v, this.transformPagePoint), { point: g } = b;
    this.history = [{ ...g, timestamp: mt.now() }];
    const { onSessionStart: y } = r;
    if (y && y(n, Ud(b, this.history)), f) {
      let M = f.parentElement;
      for (; M; ) {
        const N = getComputedStyle(M);
        (Jg.has(N.overflowX) || Jg.has(N.overflowY)) && this.scrollPositions.set(M, Hd(M)), M = M.parentElement;
      }
      this.scrollPositions.set(window, Hd(window)), this.removeScrollListeners = na(
        // Capture listener catches element scroll events as they bubble
        hr(window, "scroll", (N) => this.handleScroll(N.target), {
          capture: !0
        }),
        // Direct window scroll listener (window scroll doesn't bubble)
        hr(window, "scroll", () => this.handleScroll(window), {})
      );
    }
    const C = n.pointerType === "mouse" && this.scrollPositions.size > 1, L = { passive: !C, capture: !0 };
    this.removeListeners = na(ea(p, "pointermove", (M, N) => this.handlePointerMove(M, N, C), L), ea(p, "pointerup", this.handlePointerUp, L), ea(p, "pointercancel", this.handlePointerUp, L)), m && (this.handlePointerMove(n, v), this.updatePoint());
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(n) {
    const r = this.scrollPositions.get(n);
    if (!r)
      return;
    const a = n === window, l = Hd(n), o = { x: l.x - r.x, y: l.y - r.y };
    o.x === 0 && o.y === 0 || (a ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += o.x, this.lastMoveEventInfo.point.y += o.y) : (this.history[0].x -= o.x, this.history[0].y -= o.y), this.scrollPositions.set(n, l), et.update(this.updatePoint, !0));
  }
  updateHandlers(n) {
    this.handlers = n;
  }
  end() {
    var n, r;
    (n = this.removeListeners) == null || n.call(this), (r = this.removeScrollListeners) == null || r.call(this), this.scrollPositions.clear(), An(this.updatePoint);
  }
}
const Hd = (e) => e === window ? { x: window.scrollX, y: window.scrollY } : {
  x: e.scrollLeft,
  y: e.scrollTop
};
function To(e, n) {
  return n ? { point: n(e.point) } : e;
}
function ev(e, n) {
  return { x: e.x - n.x, y: e.y - n.y };
}
function Ud({ point: e }, n) {
  return {
    point: e,
    delta: ev(e, M0(n)),
    offset: ev(e, n5(n)),
    velocity: s5(n, 0.1)
  };
}
function n5(e) {
  return e[0];
}
function M0(e) {
  return e[e.length - 1];
}
function s5(e, n) {
  if (e.length < 2)
    return { x: 0, y: 0 };
  let r = e.length - 1, a;
  const l = M0(e);
  for (; r >= 0 && (a = e[r], !(l.timestamp - a.timestamp > /* @__PURE__ */ rn(n))); )
    r--;
  a === e[0] && e.length > 2 && l.timestamp - a.timestamp > /* @__PURE__ */ rn(n) * 2 && (a = e[1]);
  const o = /* @__PURE__ */ sa(l.timestamp - a.timestamp);
  if (o === 0)
    return { x: 0, y: 0 };
  const d = {
    x: (l.x - a.x) / o,
    y: (l.y - a.y) / o
  };
  return d.x === 1 / 0 && (d.x = 0), d.y === 1 / 0 && (d.y = 0), d;
}
const r5 = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function i5(e) {
  return r5.has(e.tagName) || e.isContentEditable === !0;
}
const a5 = /* @__PURE__ */ new WeakMap(), zn = {
  x: !1,
  y: !1
};
function ml() {
  return zn.x || zn.y;
}
function o5(e) {
  return e === "x" || e === "y" ? zn[e] ? null : (zn[e] = !0, () => {
    zn[e] = !1;
  }) : zn.x || zn.y ? null : (zn.x = zn.y = !0, () => {
    zn.x = zn.y = !1;
  });
}
function l5(e, { min: n, max: r }, a) {
  return n !== void 0 && e < n ? e = a ? vt(n, e, a.min) : Math.max(e, n) : r !== void 0 && e > r && (e = a ? vt(r, e, a.max) : Math.min(e, r)), e;
}
function tv(e, n) {
  const r = {};
  return e !== void 0 && (r.min = e), n !== void 0 && (r.max = n), r;
}
function nv(e, n) {
  let r = n.min - e.min, a = n.max - e.max;
  return n.max - n.min < e.max - e.min && ([r, a] = [a, r]), { min: r, max: a };
}
function c5(e, n) {
  return {
    x: nv(e.x, n.x),
    y: nv(e.y, n.y)
  };
}
function d5(e, n) {
  let r = 0.5;
  const a = Zt(e), l = Zt(n);
  return l > a ? r = /* @__PURE__ */ Xo(n.min, n.max - a, e.min) : a > l && (r = /* @__PURE__ */ Xo(e.min, e.max - l, n.min)), ks(0, 1, r);
}
const Tu = 0.35;
function u5(e = Tu) {
  return e === !1 ? e = 0 : e === !0 && (e = Tu), {
    x: sv(e, "left", "right"),
    y: sv(e, "top", "bottom")
  };
}
function sv(e, n, r) {
  return {
    min: rv(e, n),
    max: rv(e, r)
  };
}
function rv(e, n) {
  return typeof e == "number" ? e : e[n] || 0;
}
function Wd(e) {
  let n = "";
  for (const r of e.path) {
    r.scroll = void 0, r.updateScroll();
    const { scroll: a } = r;
    r !== e.root && a && (n += a.offset.x + "," + a.offset.y + ",");
  }
  return n;
}
class p5 {
  constructor(n, r, a = () => n.getProps()) {
    this.releaseAxis = r, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.elastic = Tt(), this.press = (l) => {
      const o = this.visualElement.current, { drag: d, dragListener: f = !0 } = this.getProps(), m = l.target, p = m !== o && i5(m);
      d && f && !p && this.start(l);
    }, this.visualElement = n, this.readProps = a;
  }
  start(n, r = {}) {
    var p, v;
    if (((p = this.visualElement.presenceContext) == null ? void 0 : p.isPresent) === !1)
      return;
    const a = (b) => {
      r.snapToCursor && this.snapToCursor(b), this.stopAnimation();
    }, l = (b, g) => {
      var x, S;
      const { drag: y, dragConstraints: C, dragPropagation: L, onDragStart: M } = this.getProps();
      if (y && !L && ((x = this.openDragLock) == null || x.call(this), this.openDragLock = o5(y), !this.openDragLock))
        return;
      this.latestPointerEvent = b, this.latestPanInfo = g, this.isDragging = !0, this.currentDirection = null;
      const { projection: N } = this.visualElement;
      N != null && N.isMeasureOnly && (Wd(N), N.updateLayout()), this.resolveConstraints(), N && (N.isAnimationBlocked = !0, N.target = void 0), ns((T) => {
        var R;
        let E = this.getAxisMotionValue(T).get() || 0;
        if (Cl(E) && (E = pp(E, this.visualElement.current) || 0), Ce.test(E))
          E = parseFloat(E);
        else if (ss.test(E)) {
          const $ = (R = N == null ? void 0 : N.layout) == null ? void 0 : R.layoutBox[T];
          $ && (E = Zt($) * (parseFloat(E) / 100));
        }
        this.originPoint[T] = E;
      }), this.point = typeof C == "function" && C(this), M && et.update(() => M(b, g), !1, !0), wu(this.visualElement, "transform"), (S = this.visualElement.animationState) == null || S.setActive("whileDrag", !0);
    }, o = (b, g) => {
      this.latestPointerEvent = b, this.latestPanInfo = g;
      const { dragPropagation: y, dragDirectionLock: C, onDirectionLock: L, onDrag: M } = this.getProps();
      if (!y && !this.openDragLock)
        return;
      const { offset: N } = g;
      if (C && this.currentDirection === null) {
        if (this.currentDirection = m5(N), this.currentDirection === null)
          return;
        L && L(this.currentDirection);
      }
      this.updateAxis("x", N), this.updateAxis("y", N), this.point && this.point.move(), this.visualElement.render(), M && et.update(() => M(b, g), !1, !0);
    }, d = (b, g) => {
      this.stop(b, g), this.latestPointerEvent = this.latestPanInfo = null;
    }, f = () => {
      const { dragSnapToOrigin: b } = this.getProps();
      (b || this.constraints || this.point) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: m } = this.getProps();
    this.panSession && this.stop(), this.panSession = new E0(n, {
      onSessionStart: a,
      onStart: l,
      onMove: o,
      onSessionEnd: d,
      resumeAnimation: f
    }, {
      ...r,
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: m,
      contextWindow: (v = this.visualElement.current) == null ? void 0 : v.ownerDocument.defaultView,
      element: this.visualElement.current
    });
  }
  /**
   * @param dragAxes - The axes to animate on release, if not the `drag`
   * prop's, e.g. when drag was disabled mid-gesture.
   */
  stop(n, r, a) {
    const l = n || this.latestPointerEvent, o = r || this.latestPanInfo, d = this.isDragging;
    if (this.cancel(), !d || !o || !l)
      return;
    const { velocity: f } = o;
    this.startAnimation(f, a);
    const { onDragEnd: m } = this.getProps();
    m && et.postRender(() => m(l, o));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: n, animationState: r } = this.visualElement;
    n && (n.isAnimationBlocked = !1), this.endPanSession(), !this.getProps().dragPropagation && this.openDragLock && (this.openDragLock(), this.openDragLock = null), r == null || r.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   */
  endPanSession() {
    var n;
    (n = this.panSession) == null || n.end(), this.panSession = void 0;
  }
  updateAxis(n, r) {
    const { drag: a } = this.readProps();
    if (!r || !zr(n, a, this.currentDirection))
      return;
    const l = this.getAxisMotionValue(n);
    let o = this.originPoint[n] + r[n];
    const d = this.constraints && this.constraints[n];
    d && (o = l5(o, d, this.elastic[n])), this.point ? this.point[n] = o : l.set(o);
  }
  resolveConstraints() {
    const { dragConstraints: n, dragElastic: r } = this.getProps();
    if (Ao(n))
      (!this.constraints || this.scroll !== Wd(this.visualElement.projection)) && (this.constraints = this.resolveRefConstraints());
    else if (n && typeof n == "object") {
      const { top: a, left: l, bottom: o, right: d } = n;
      this.constraints = {
        x: tv(l, d),
        y: tv(a, o)
      };
    } else
      this.constraints = !1;
    this.elastic = u5(r);
  }
  resolveRefConstraints() {
    const { dragConstraints: n, onMeasureDragConstraints: r } = this.getProps();
    if (!Ao(n))
      return !1;
    const a = iv(n), { projection: l } = this.visualElement;
    if (!l || !l.layout)
      return !1;
    this.scroll = Wd(l);
    const o = S0(a, l.root, this.visualElement.getTransformPagePoint());
    let d = c5(l.layout.layoutBox, l.removeElementScroll(o));
    if (r) {
      const f = r(W_(d));
      f && (d = d0(f));
    }
    return d;
  }
  startAnimation(n, r) {
    const { drag: a, dragMomentum: l, dragElastic: o, dragTransition: d, dragSnapToOrigin: f, onDragTransitionEnd: m } = this.getProps(), p = {
      bounceStiffness: o ? 200 : 1e6,
      bounceDamping: o ? 40 : 1e7,
      timeConstant: 750,
      restDelta: 1,
      restSpeed: 10,
      ...d
    }, v = (y) => l && !(this.point && f) && zr(y, r || a, this.currentDirection) ? n[y] : 0;
    if (this.point && !f)
      return this.point.release({ x: v("x"), y: v("y") }, p).then(m);
    const b = this.constraints || {}, g = ns((y) => {
      if (!zr(y, r || a, this.currentDirection))
        return;
      let C = b[y] || {};
      (f === !0 || f === y) && (C = { min: 0, max: 0 });
      const L = {
        type: "inertia",
        velocity: v(y),
        ...p,
        ...C
      }, M = this.getAxisMotionValue(y);
      return wu(this.visualElement, y), this.releaseAxis(y, M, L, this.visualElement);
    });
    return Promise.all(g).then(m);
  }
  stopAnimation() {
    ns((n) => this.getAxisMotionValue(n).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(n) {
    const r = `_drag${n.toUpperCase()}`, l = this.readProps()[r];
    return l || this.visualElement.getValue(n, this.visualElement.latestValues[n] ?? 0);
  }
  /**
   * Measure the live box - projection.layout may or may not include the
   * drag transform, depending on when it was measured.
   */
  snapToCursor({ clientX: n, clientY: r }) {
    var f;
    const { drag: a } = this.getProps(), l = { x: n, y: r }, o = ((f = this.visualElement.getTransformPagePoint()) == null ? void 0 : f(l)) || l, d = this.visualElement.measureViewportBox();
    ns((m) => {
      if (!zr(m, a, this.currentDirection))
        return;
      const p = this.getAxisMotionValue(m), { min: v, max: b } = d[m];
      p.set((p.get() || 0) + o[m] - vt(v, b, 0.5));
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    var f;
    if (!this.visualElement.current)
      return;
    const { drag: n, dragConstraints: r } = this.getProps(), { projection: a } = this.visualElement;
    if (!Ao(r) || !a || !this.constraints)
      return;
    this.stopAnimation();
    const l = this.constraints, o = { x: 0, y: 0 };
    ns((m) => {
      const p = this.getAxisMotionValue(m).get();
      o[m] = d5({ min: p, max: p }, l[m]);
    });
    const { transformTemplate: d } = this.visualElement.getProps();
    this.visualElement.current.style.transform = d ? d({}, "") : "none", (f = a.root) == null || f.updateScroll(), a.updateLayout(), this.constraints = !1, this.resolveConstraints(), ns((m) => {
      const p = this.getAxisMotionValue(m);
      if (!zr(m, n, null) || !p.get())
        return;
      const { min: v, max: b } = this.constraints[m];
      p.set(vt(v, b, o[m]));
    }), this.visualElement.render();
  }
  addListeners() {
    var p;
    if (!this.visualElement.current)
      return;
    a5.set(this.visualElement, this);
    const n = this.visualElement.current, r = ea(n, "pointerdown", this.press);
    let a;
    const l = () => {
      const { dragConstraints: v } = this.getProps(), b = Ao(v) && iv(v);
      b && (this.constraints = this.resolveRefConstraints(), a || (a = f5(n, b, () => this.scalePositionWithinConstraints())));
    }, { projection: o } = this.visualElement, d = o.addEventListener("measure", l);
    o.layout || ((p = o.root) == null || p.updateScroll(), o.updateLayout()), et.read(l);
    const f = hr(window, "resize", () => this.scalePositionWithinConstraints()), m = o.addEventListener("didUpdate", (({ delta: v, hasLayoutChanged: b }) => {
      this.isDragging && b && (ns((g) => {
        if (!zr(g, this.getProps().drag, this.currentDirection))
          return;
        const y = this.getAxisMotionValue(g);
        this.originPoint[g] += v[g].translate, y.set(y.get() + v[g].translate);
      }), this.visualElement.render());
    }));
    return () => {
      f(), r(), d(), m(), a == null || a();
    };
  }
  getProps() {
    const n = this.readProps(), { dragElastic: r = Tu, dragMomentum: a = !0 } = n;
    return { ...n, dragElastic: r, dragMomentum: a };
  }
}
function Ao(e) {
  return !!e && typeof e == "object" && ("current" in e || "nodeType" in e);
}
const iv = (e) => "current" in e ? e.current : e;
function f5(e, n, r) {
  if (typeof ResizeObserver > "u")
    return Xt;
  const a = /* @__PURE__ */ new Set([e, n]), l = new ResizeObserver((o) => o.forEach(({ target: d }) => a.delete(d) || r()));
  return a.forEach((o) => l.observe(o)), fp(() => l.disconnect());
}
function zr(e, n, r) {
  return (n === !0 || n === e) && (r === null || r === e);
}
const m5 = (e, n = 10) => Math.abs(e.y) > n ? "y" : Math.abs(e.x) > n ? "x" : null, h5 = (e, n, r, a) => n.start(v_(e, n, 0, r, a, !1));
class g5 extends p5 {
  constructor(n, r) {
    super(n, h5, r);
  }
}
function P0(e, n) {
  const r = R_(e), a = new AbortController(), l = {
    passive: !0,
    ...n,
    signal: a.signal
  }, o = fp(() => a.abort());
  return [r, l, o];
}
function v5(e) {
  return !(e.pointerType === "touch" || ml());
}
function y5(e, n, r = {}) {
  n = mp(n);
  const [a, l, o] = P0(e, r);
  return a.forEach((d) => {
    let f = !1, m = !1, p;
    const v = () => {
      d.removeEventListener("pointerleave", C);
    }, b = (M) => {
      p && (p(M), p = void 0), v();
    }, g = (M) => {
      f = !1, window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", g), m && (m = !1, b(M));
    }, y = () => {
      f = !0, window.addEventListener("pointerup", g, l), window.addEventListener("pointercancel", g, l);
    }, C = (M) => {
      if (M.pointerType !== "touch") {
        if (f) {
          m = !0;
          return;
        }
        b(M);
      }
    }, L = (M) => {
      if (!v5(M))
        return;
      m = !1;
      const N = n(d, M);
      typeof N == "function" && (p = N, d.addEventListener("pointerleave", C, l));
    };
    d.addEventListener("pointerenter", L, l), d.addEventListener("pointerdown", y, l);
  }), o;
}
const L0 = (e, n) => n ? e === n ? !0 : L0(e, n.parentElement) : !1, b5 = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function k5(e) {
  return b5.has(e.tagName) || e.isContentEditable === !0;
}
const Au = /* @__PURE__ */ new WeakSet();
function av(e) {
  return (n) => {
    n.key === "Enter" && e(n);
  };
}
function Gd(e, n) {
  e.dispatchEvent(new PointerEvent("pointer" + n, { isPrimary: !0, bubbles: !0 }));
}
const x5 = (e, n) => {
  let r = !1;
  const a = av(() => {
    r || Au.has(e) || (r = !0, Gd(e, "down"));
  }), l = av(() => {
    r && (r = !1, Gd(e, "up"));
  });
  e.addEventListener("keydown", a, n), e.addEventListener("keyup", l, n), e.addEventListener("blur", () => {
    e.removeEventListener("keydown", a), e.removeEventListener("keyup", l), r && Gd(e, "cancel");
  }, { ...n, once: !0 });
};
function w5(e) {
  return ri(e) && !ml();
}
const ov = /* @__PURE__ */ new WeakSet(), _5 = 100, S5 = 8, lv = (e, n, r) => Math.hypot(e.clientX - n.clientX, e.clientY - n.clientY) > r, cv = (e) => e.preventDefault();
function $5(e, n, r = {}) {
  n = mp(n);
  const [a, l, o] = P0(e, r), d = /* @__PURE__ */ new WeakMap(), f = (m) => {
    var X;
    const p = m.currentTarget;
    if (!w5(m) || ov.has(m))
      return;
    r.stopPropagation && ov.add(m);
    const { count: v = 1, countTimeout: b = 0.3, hold: g = 0, repeat: y } = r, C = mt.now(), L = /* @__PURE__ */ rn(g), M = /* @__PURE__ */ rn(b);
    let N = d.get(p);
    N != null && N.expire(lv(N.event, m, _5)) ? N = void 0 : N && (An(N.expire), d.delete(p));
    const x = N ? N.count + 1 : 1, S = x >= v, T = S && (g || y);
    let E = !g, R = 0, $;
    if (Au.add(p), N)
      $ = N.handlers;
    else {
      const se = n(p, m);
      $ = typeof se == "function" ? { onComplete: se } : se || {};
    }
    S && E && ((X = $.onActive) == null || X.call($));
    const A = /* @__PURE__ */ rn(y);
    let F = L || A, j = C + F, U = !0;
    const Q = () => {
      var te, V, z;
      if (l.signal.aborted)
        return An(Q);
      let se = Math.min(1 - (j - mt.now()) / F, 1);
      U && se < 1 && (se = 0), U = !1, (te = $.onHold) == null || te.call($, se), !(se < 1) && (E ? (V = $.onRepeat) == null || V.call($, ++R) : (E = !0, (z = $.onActive) == null || z.call($)), y ? (U = !0, j += F = A) : An(Q));
    }, P = { ...l, capture: !0 }, G = (se, te) => {
      var V;
      if (ri(se))
        if (window.removeEventListener("pointerup", de, P), window.removeEventListener("pointercancel", Z, P), window.removeEventListener("pointermove", re, P), p.removeEventListener("contextmenu", cv), An(Q), Au.delete(p), ml() && (te = !1), te && !S) {
          const z = mt.now(), be = (oe) => {
            var I;
            const ae = l.signal.aborted;
            if (ae || oe === !0 || mt.now() - z > M)
              return An(be), d.delete(p), ae || ((I = $.onComplete) == null || I.call($, se, { success: !1 })), !0;
          };
          d.set(p, {
            count: x,
            event: m,
            handlers: $,
            expire: be
          }), et.update(be, !0);
        } else
          (V = $.onComplete) == null || V.call($, se, {
            success: te && E
          });
    }, de = (se) => {
      G(se, p === window || p === document || r.useGlobalTarget || L0(p, se.target));
    }, Z = (se) => {
      G(se, !1);
    }, re = (se) => {
      ri(se) && ((y || !E) && lv(m, se, S5) || v > 1 && ml()) && Z(se);
    };
    window.addEventListener("pointerup", de, P), window.addEventListener("pointercancel", Z, P), (T || v > 1) && window.addEventListener("pointermove", re, P), T && (et.update(Q, !0), p.addEventListener("contextmenu", cv, {
      ...l,
      passive: !1
    }));
  };
  return a.forEach((m) => {
    (r.useGlobalTarget ? window : m).addEventListener("pointerdown", f, l), Oo(m) && (m.addEventListener("focus", () => x5(m, l), l), !k5(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0));
  }), o;
}
let hl = {};
function C5(e) {
  hl = e;
}
function T0() {
  return hl;
}
function Al(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function ua(e) {
  return typeof e == "string" || Array.isArray(e);
}
const Rl = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "whilePinch",
  "exit"
], dv = /* @__PURE__ */ ["initial"].concat(Rl);
function jl(e) {
  if (Al(e.animate))
    return !0;
  for (let n = 0; n < dv.length; n++)
    if (ua(e[dv[n]]))
      return !0;
  return !1;
}
function A0(e) {
  return !!(jl(e) || e.variants);
}
function E5(e, n, r) {
  for (const a in n) {
    const l = n[a], o = r[a];
    if (Ht(l))
      e.addValue(a, l);
    else if (Ht(o))
      e.addValue(a, la(l, { owner: e }));
    else if (o !== l)
      if (e.hasValue(a)) {
        const d = e.getValue(a);
        d.liveStyle === !0 ? d.jump(l) : d.hasAnimated || d.set(l);
      } else {
        const d = e.getStaticValue(a);
        e.addValue(a, la(d !== void 0 ? d : l, { owner: e }));
      }
  }
  for (const a in r)
    n[a] === void 0 && e.removeValue(a);
  return n;
}
const uv = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
class M5 extends I_ {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(n, r, a) {
    return {};
  }
  constructor({ parent: n, props: r, presenceContext: a, reducedMotionConfig: l, skipAnimations: o, blockInitialAnimation: d, visualState: f }, m = {}) {
    super(), this.children = /* @__PURE__ */ new Set(), this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.features = {}, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.scheduleRender = () => {
      this.current && (this.requestFlush(), this.isAllPending = !0);
    }, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.renderNow = () => this.render();
    const { latestValues: p, motionValues: v } = f;
    this.latestValues = p, this.baseTarget = { ...p }, this.initialValues = r.initial ? { ...p } : {}, this.parent = n, this.props = r, this.presenceContext = a, this.depth = n ? n.depth + 1 : 0, this.reducedMotionConfig = l, this.skipAnimationsConfig = o, this.options = m, this.blockInitialAnimation = !!d, this.isControllingVariants = jl(r), this.isVariantNode = A0(r), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(n && n.current);
    const b = this.scrapeMotionValuesFromProps(r, {}, this);
    for (const g in b) {
      const y = b[g];
      g !== "willChange" && p[g] !== void 0 && Ht(y) && (v && y.get() !== v[g] ? p[g] = y.get() : y.set(p[g]));
    }
  }
  mount(n) {
    var l, o, d, f;
    const r = this.presenceContext;
    if (this.hasBeenMounted && (r == null ? void 0 : r.isPresent) !== !1 && !(r != null && r.keepValuesOnRemount))
      for (const m in this.initialValues)
        (l = this.values.get(m)) == null || l.jump(this.initialValues[m]), this.latestValues[m] = this.initialValues[m];
    if (this.current = n, A_.set(n, this), (o = this.projection) != null && o.instance || ((d = this.projection) == null || d.mount(n)), this.isVariantNode && !this.isControllingVariants) {
      let m = this;
      do
        m = m.props.inherit !== !1 && m.parent;
      while (m && !m.isVariantNode);
      if (m) {
        const { variantChildren: p } = m;
        p.add(this), this.removeFromVariantTree = () => p.delete(this);
      }
    }
    this.values.forEach((m, p) => this.bindValue(p, m)), this.hasBeenMounted && this.scheduleRender();
    const { reducedMotionConfig: a } = this;
    this.shouldReduceMotion = a !== "never" && (a === "always" || (C0.current || JS(), Lu.current)), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (f = this.parent) == null || f.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var n, r, a;
    (n = this.projection) == null || n.unmount(), An(this.notifyUpdate);
    for (const l in this.bindings) {
      const o = this.bindings[l];
      o && this.stop(o);
    }
    this.bindings = {}, this.shared = void 0, this.numPending = 0, this.isAllPending = !1, (r = this.removeFromVariantTree) == null || r.call(this), (a = this.parent) == null || a.removeChild(this);
    for (const l in this.events)
      this.events[l].clear();
    for (const l in this.features) {
      const o = this.features[l];
      o && (o.unmount(), o.isMounted = !1);
    }
    this.current = null;
  }
  addChild(n) {
    this.children.add(n), (this.enteringChildren || (this.enteringChildren = /* @__PURE__ */ new Set())).add(n);
  }
  removeChild(n) {
    var r;
    this.children.delete(n), (r = this.enteringChildren) == null || r.delete(n);
  }
  bindValue(n, r) {
    const a = r == null ? void 0 : r.accelerate;
    if (a != null && a.bind && Ll.has(n) && this.current instanceof HTMLElement) {
      this.unbind(n), this.values.set(n, r);
      const l = r.get();
      l !== void 0 && (this.latestValues[n] = l), this.bindings[n] = {
        stop: a.bind(this.current, n, a)
      };
      return;
    }
    if (this.isSilent = !0, super.bindValue(n, r), this.isSilent = !1, r && typeof window < "u" && window.MotionCheckAppearSync) {
      const l = this.bindings[n];
      if (l) {
        const { stop: o } = l, d = window.MotionCheckAppearSync(this, n, r);
        l.stop = () => {
          o == null || o(), d == null || d();
        };
      }
    }
  }
  hasValue(n) {
    return this.values.has(n);
  }
  getStaticValue(n) {
    return this.latestValues[n];
  }
  /**
   * Set the latest value of a key without a motion value. It's written
   * by the next render.
   */
  setStaticValue(n, r) {
    this.latestValues[n] = r;
  }
  /**
   * Keys that have a latest value but no motion value are bound when
   * they're first rendered.
   */
  queueAll(n) {
    if (!n)
      for (const r in this.latestValues)
        this.bindings[r] || this.bindValue(r);
    super.queueAll(n);
  }
  onChange(n) {
    this.props.onUpdate && et.preRender(this.notifyUpdate), this.projection && hn.has(n) && (this.projection.isTransformDirty = !0);
  }
  sortNodePosition(n) {
    return !this.current || !n.current || !this.sortInstanceNodePosition || this.type !== n.type ? 0 : this.sortInstanceNodePosition(this.current, n.current);
  }
  updateFeatures() {
    let n = "animation";
    for (n in hl) {
      const r = hl[n];
      if (!r)
        continue;
      const { isEnabled: a, Feature: l } = r;
      if (!this.features[n] && l && a(this.props) && (this.features[n] = new l(this)), this.features[n]) {
        const o = this.features[n];
        o.isMounted ? o.update() : (o.mount(), o.isMounted = !0);
      }
    }
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Tt();
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(n, r) {
    var o, d, f, m;
    const { transformTemplate: a, onUpdate: l } = this.props;
    (n.transformTemplate || a) && this.current && (this.requestFlush(), this.queueAll()), (n.transformTemplate && !a || n.onUpdate && !l) && ((o = ni.get(this.current)) == null || o.demote()), this.prevProps = this.props, this.props = n, this.prevPresenceContext = this.presenceContext, this.presenceContext = r;
    for (let p = 0; p < uv.length; p++) {
      const v = uv[p], b = n["on" + v];
      (f = (d = this.propEventSubscriptions)[v]) == null || f.call(d), this.propEventSubscriptions[v] = b ? this.on(v, b) : void 0;
    }
    this.prevMotionValues = E5(this, this.scrapeMotionValuesFromProps(n, this.prevProps || {}, this), this.prevMotionValues), (m = this.handleChildMotionValue) == null || m.call(this);
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(n) {
    var r;
    return (r = this.props.variants) == null ? void 0 : r[n];
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getValue(n, r) {
    var a;
    return ((a = this.props.values) == null ? void 0 : a[n]) || super.getValue(n, r);
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(n, r) {
    let a = this.latestValues[n] !== void 0 || !this.current ? this.latestValues[n] : this.getBaseTargetFromProps(this.props, n) ?? this.readValueFromInstance(this.current, n, this.options);
    return a != null && (typeof a == "string" && (Hu(a) || Uu(a)) ? a = parseFloat(a) : (
      /**
       * If the value as read isn't animatable (e.g. "none") but
       * the target is, derive an animatable none from the target.
       * A value is animatable if it's a number or contains a
       * number or color, which is cheaper to check than trying
       * every value type in turn.
       */
      typeof a != "number" && !rs.test(a) && rs.test(r) && (a = lp(n, r))
    ), this.setBaseTarget(n, Ht(a) ? a.get() : a)), Ht(a) ? a.get() : a;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(n, r) {
    this.baseTarget[n] = r;
  }
  on(n, r) {
    return (this.events[n] || (this.events[n] = new Jr())).add(r);
  }
  notify(n, ...r) {
    var a;
    (a = this.events[n]) == null || a.notify(...r);
  }
  scheduleRenderMicrotask() {
    ca.render(this.renderNow);
  }
}
class R0 extends M5 {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(n, r) {
    super(n, r), this.KeyframeResolver = T_;
  }
  sortInstanceNodePosition(n, r) {
    return n.compareDocumentPosition(r) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(n, r) {
    const a = n.style;
    return a ? a[r] : void 0;
  }
  /**
   * A transformTemplate is called even when no transform is set.
   */
  queueAll(n) {
    super.queueAll(n), this.props.transformTemplate && this.queue(gp(this.current, this));
  }
  /**
   * Projection styles are written over the values, after any of them
   * is written.
   */
  flush() {
    var n, r;
    (n = this.projection) == null || n.prepareFlush(this), super.flush(), this.current && ((r = this.projection) == null || r.applyProjectionStyles(this.current.style, this.props.style));
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: n } = this.props;
    Ht(n) && (this.childSubscription = n.on("change", (r) => {
      this.current && (this.current.textContent = `${r}`);
    }));
  }
}
class Us {
  constructor(n) {
    this.isMounted = !1, this.node = n;
  }
  update() {
  }
}
function j0(e, { layout: n, layoutId: r }) {
  return hn.has(e) || e.startsWith("origin") || (n || r !== void 0) && (!!dr[e] || e === "opacity");
}
function bp(e, n, r) {
  var d;
  const a = e.style, l = n == null ? void 0 : n.style, o = {};
  if (!a)
    return o;
  for (const f in a)
    (Ht(a[f]) || l && Ht(l[f]) || j0(f, e) || ((d = r == null ? void 0 : r.getValue(f)) == null ? void 0 : d.liveStyle) !== void 0) && (o[f] = a[f]);
  return o;
}
function P5(e) {
  return window.getComputedStyle(e);
}
class L5 extends R0 {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(n, r) {
    super(n, r), this.type = "html", this.bind = B_;
  }
  mount(n) {
    super.mount(n);
  }
  readValueFromInstance(n, r) {
    var a;
    if (hn.has(r))
      return (a = this.projection) != null && a.isProjecting ? si(r) : Iy(n, r);
    {
      const l = P5(n), o = (fw(r) ? l.getPropertyValue(r) : l[r]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(n, { transformPagePoint: r }) {
    return u0(n, r);
  }
  scrapeMotionValuesFromProps(n, r, a) {
    return bp(n, r, a);
  }
}
function N0(e, n, r) {
  const a = bp(e, n, r);
  for (const l in e)
    if (l !== "children" && (Ht(e[l]) || Ht(n[l]))) {
      const o = bs.indexOf(l) !== -1 ? "attr" + l.charAt(0).toUpperCase() + l.substring(1) : l;
      a[o] = e[l];
    }
  return a;
}
class T5 extends R0 {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(n, r) {
    super(n, r), this.type = "svg", this.measureInstanceViewportBox = Tt, this.bind = H_;
  }
  getBaseTargetFromProps(n, r) {
    return hn.has(r) ? super.getBaseTargetFromProps(n, r) ?? si(r) : n[r];
  }
  /**
   * An independent transform's origin is never read from the DOM, so it
   * starts from its latest or default value and renders on mount.
   */
  getDefaultValue(n) {
    return hn.has(n) ? this.latestValues[n] ?? si(n) : void 0;
  }
  readValueFromInstance(n, r) {
    return U_(n, r);
  }
  scrapeMotionValuesFromProps(n, r, a) {
    return N0(n, r, a);
  }
}
function I0(e, n) {
  if (!Array.isArray(n))
    return !1;
  const r = n.length;
  if (r !== e.length)
    return !1;
  for (let a = 0; a < r; a++)
    if (n[a] !== e[a])
      return !1;
  return !0;
}
const A5 = [...Rl].reverse(), Ru = {}, pv = (e) => (e == null ? void 0 : e.out) === !0 ? e : e == null ? void 0 : e.out;
function R5(e) {
  let n = (f) => Promise.all(f.map(({ animation: m, options: p }) => fg(e, m, p))), r = fv(), a = !0, l = !1;
  function o(f) {
    var E;
    const { props: m, parent: p, manuallyAnimateOnMount: v } = e, { initial: b } = m, g = a || l, y = [], C = (R = b) => {
      var $;
      return typeof R != "boolean" && mr(e, Array.isArray(R) ? R[0] : R, ($ = e.presenceContext) == null ? void 0 : $.custom) || void 0;
    };
    let L, M = {}, N = 1 / 0, x = e;
    do
      x = x.props.inherit !== !1 && x.parent;
    while (x && !x.isControllingVariants);
    const S = g && pv((E = C(b ?? (x && x.props.initial))) == null ? void 0 : E.transition);
    if (A5.forEach((R, $) => {
      var z, be;
      const A = r[R], F = m[R], j = x && x.props[R], U = F !== void 0 ? F : ua(j) || j === !1 ? j : void 0, Q = ua(U), P = R === f ? A.isActive : null, G = Q && F === void 0 && !(g && v);
      if (A.protectedKeys = M, !A.isActive && P === null || !U && !A.prevProp || Al(U) || typeof U == "boolean")
        return;
      if (P === !1 && (N = $), R === "exit" && A.isActive && P !== !0) {
        M = {
          ...M,
          ...A.prevResolvedValues
        };
        return;
      }
      const de = j5(A.prevProp, U);
      let Z = de || Q && (P && !G || $ > N), re = !1;
      const X = Array.isArray(U) ? U : [U], se = {};
      let te;
      if (P !== !1)
        for (const oe of X) {
          const { transition: ae, transitionEnd: I, ...B } = mr(e, oe, t0(e, R)) || {};
          Object.assign(se, B, I), te = pv(ae) || te;
        }
      const { prevResolvedValues: V } = A;
      A.protectedKeys = { ...M };
      for (const oe in { ...V, ...se }) {
        if (oe in M)
          continue;
        const ae = se[oe], I = V[oe], B = Array.isArray(ae) && Array.isArray(I) ? !I0(ae, I) || de : ae !== I;
        let D;
        if (B && ae == null)
          L || (L = /* @__PURE__ */ new Map()), L.has(oe) || L.set(oe, A.prevOut);
        else if (B || ae !== void 0 && (L != null && L.has(oe))) {
          Z = !0, D = (L == null ? void 0 : L.get(oe)) || S, L != null && L.delete(oe) && (re = !0), A.needsAnimating[oe] = !0;
          const W = e.getValue(oe);
          W && (W.liveStyle = !1);
        } else
          A.protectedKeys[oe] = !0;
        A.out[oe] = D;
      }
      if (A.prevProp = U, A.prevResolvedValues = se, A.prevOut = te, A.isActive && (M = { ...M, ...se }), Z && (!(G && de) || re))
        for (const oe of X) {
          const ae = { type: R };
          if (typeof oe == "string" && g && v && (p != null && p.enteringChildren)) {
            const I = (be = (z = mr(p, oe)) == null ? void 0 : z.transition) == null ? void 0 : be.delayChildren;
            ae.delay = Qy(p.enteringChildren, e, I);
          }
          y.push({ animation: oe, options: ae });
        }
    }), L != null && L.size) {
      const R = {}, $ = C();
      let A = $ == null ? void 0 : $.transition;
      L.forEach((F, j) => {
        F && (A = {
          ...A || e.getDefaultTransition(),
          [j]: F
        });
        const U = e.getValue(j);
        U && (U.liveStyle = !0);
        const Q = $ && !Array.isArray(b) ? $[j] : void 0, P = e.getBaseTargetFromProps(m, j);
        R[j] = (Q !== void 0 ? Q : P !== void 0 && !Ht(P) ? P : e.initialValues[j] === void 0 ? e.baseTarget[j] : void 0) ?? null;
      }), A && (R.transition = A), y.push({ animation: R });
    }
    const T = g && e.blockInitialAnimation || a && !v && (m.initial === !1 || m.initial === m.animate);
    return a = l = !1, !T && y.length ? n(y) : Promise.resolve();
  }
  function d(f, m) {
    var v;
    if (r[f].isActive === m)
      return Promise.resolve();
    (v = e.variantChildren) == null || v.forEach((b) => {
      var g;
      return (g = b.animationState) == null ? void 0 : g.setActive(f, m);
    }), r[f].isActive = m;
    const p = o(f);
    for (const b in r)
      r[b].protectedKeys = Ru;
    return p;
  }
  return {
    animateVisualElement: fg,
    setTarget: n0,
    animateChanges: o,
    setActive: d,
    /**
     * Allows tests to inject a mocked animate function.
     * @internal
     */
    setAnimateFunction: (f) => {
      n = f(e);
    },
    getState: () => r,
    reset: () => {
      r = fv(), l = !0;
    }
  };
}
function j5(e, n) {
  return typeof n == "string" ? n !== e : Array.isArray(n) ? !I0(n, e) : !1;
}
function fv() {
  const e = {};
  for (const n of Rl)
    e[n] = {
      isActive: n === "animate",
      protectedKeys: Ru,
      needsAnimating: {},
      prevResolvedValues: Ru,
      out: {}
    };
  return e;
}
const N5 = {
  setProperty(e, n) {
    this[e] = n;
  }
};
function D0(e, n, r, a) {
  const l = {}, o = {
    style: Object.create(N5),
    attrs: l,
    tagName: a,
    ownerSVGElement: a && null,
    /**
     * A framework takes the dash attributes by their camel case
     * names.
     */
    setAttribute: (f, m) => l[f.replace(/^stroke-d/, "strokeD")] = m,
    removeAttribute: (f) => delete l[f]
  }, d = { latestValues: n, getProps: () => r };
  for (const f in n) {
    const m = e(o, d, f);
    m.shared || m();
  }
  r.transformTemplate && gp(o, d);
  for (const f in d.shared)
    d.shared[f]();
  return o;
}
const I5 = (e, n, r) => (e.tagName === "svg" ? r !== "viewBox" : o0.includes(r)) ? Tl(e, n, r) : l0(e, n, r);
let mv = !1;
function D5(e) {
  return !!this[e];
}
function ha() {
  if (mv)
    return T0();
  const e = {
    animation: ["variants", ...Rl],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
  }, n = {};
  for (const r in e) {
    const a = e[r];
    n[r] = {
      isEnabled: (l) => a.some(D5, l)
    };
  }
  return C5(n), mv = !0, n;
}
function kp(e) {
  const n = ha();
  for (const r in e)
    n[r] = {
      ...n[r],
      ...e[r]
    };
}
let O5 = 0;
class V5 extends Us {
  constructor() {
    super(...arguments), this.id = O5++;
  }
  update() {
    var d, f;
    const { presenceContext: n, animationState: r } = this.node;
    if (!n || !r)
      return;
    this.stop || (this.stop = (d = n.register) == null ? void 0 : d.call(n, this.id, this.node));
    const { isPresent: a, onExitComplete: l } = n;
    if (a === !this.exit)
      return;
    if (a) {
      if (this.exit === !0) {
        const { initial: m } = this.node.getProps();
        if (m && !Array.isArray(m)) {
          const { transition: p, transitionEnd: v, ...b } = mr(this.node, m) || {};
          for (const g in b)
            (f = this.node.getValue(g)) == null || f.jump(b[g]);
        }
        this.node.blockInitialAnimation = !1, r.reset(), r.animateChanges();
      } else
        r.setActive("exit", !1);
      this.exit = void 0;
      return;
    }
    const o = this.exit = r.setActive("exit", !0);
    l && o.then(() => {
      this.exit === o && (this.exit = !0, l(this.id));
    });
  }
  mount() {
    this.update();
  }
  unmount() {
    var n;
    (n = this.stop) == null || n.call(this), this.stop = void 0;
  }
}
let hv = !1;
const B5 = () => {
  hv || (hv = !0, kp({ exit: { Feature: V5 } }));
}, xp = /* @__PURE__ */ ee.createContext({
  transformPagePoint: (e) => e,
  isStatic: !1,
  reducedMotion: "never"
});
function gv(e, n) {
  if (typeof e == "function")
    return e(n);
  e != null && (e.current = n);
}
function F5(...e) {
  return (n) => {
    let r = !1;
    const a = e.map((l) => {
      const o = gv(l, n);
      return !r && typeof o == "function" && (r = !0), o;
    });
    if (r)
      return () => {
        for (let l = 0; l < a.length; l++) {
          const o = a[l];
          typeof o == "function" ? o() : gv(e[l], null);
        }
      };
  };
}
function q5(...e) {
  return ee.useCallback(F5(...e), e);
}
const vv = (e) => {
  const { width: n, height: r } = (e == null ? void 0 : e.getBoundingClientRect()) || {};
  return [
    n / (e == null ? void 0 : e.offsetWidth) || 1,
    r / (e == null ? void 0 : e.offsetHeight) || 1
  ];
}, O0 = (e) => {
  var d;
  let { left: n, top: r } = e.getBoundingClientRect(), a = e;
  for (; a = a.parentElement || ((d = a.parentNode) == null ? void 0 : d.host); ) {
    const { scrollLeft: f, scrollTop: m } = a;
    if (f || m) {
      const [p, v] = vv(a);
      n += f * p, r += m * v;
    }
    if (getComputedStyle(a).position === "fixed")
      break;
  }
  const [l, o] = vv(e.offsetParent);
  return [n / l, r / o];
};
class z5 extends ee.Component {
  getSnapshotBeforeUpdate(n) {
    const r = this.props.getElement();
    if (Oo(r) && n.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const a = r.offsetParent, l = Oo(a) && a.offsetWidth || 0, o = Oo(a) && a.offsetHeight || 0, d = getComputedStyle(r), f = this.props.sizeRef.current;
      f.height = parseFloat(d.height), f.width = parseFloat(d.width), f.top = r.offsetTop, f.left = r.offsetLeft, f.right = l - f.width - f.left, f.bottom = o - f.height - f.top, f.direction = d.direction, f.point = O0(r);
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function H5({ children: e, isPresent: n, anchorX: r, anchorY: a, root: l, pop: o, popNode: d }) {
  var L;
  const f = ee.useId(), m = ee.useRef(null), p = ee.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: v } = ee.useContext(xp), b = o !== !1 ? ((L = e.props) == null ? void 0 : L.ref) ?? (e == null ? void 0 : e.ref) : void 0, g = q5(m, b), y = () => {
    var M;
    return m.current || ((M = d == null ? void 0 : d.current) == null ? void 0 : M.current);
  }, C = (M) => {
    const { width: N, height: x, top: S, left: T, right: E, bottom: R, direction: $ } = p.current, A = $ === "rtl", F = r === "left" ? A ? `right:${E}` : `left:${T}` : A ? `left:${T}` : `right:${E}`, j = a === "bottom" ? `bottom:${R}` : `top:${S}`;
    M == null || M.insertRule(`[data-motion-pop-id="${f}"]{position:absolute!important;width:${N}px!important;height:${x}px!important;${F}px!important;${j}px!important}`);
  };
  return ee.useInsertionEffect(() => {
    const { width: M, height: N } = p.current, x = y();
    if (n || !x)
      return;
    const S = x.hasAttribute("inert"), T = () => {
      S || x.removeAttribute("inert");
    };
    if (x.setAttribute("inert", ""), o === !1 || !M || !N)
      return T;
    x.dataset.motionPopId = f;
    const E = x.ownerDocument, R = E.createElement("style");
    v && (R.nonce = v);
    const $ = l ?? E.head;
    $.appendChild(R), C(R.sheet);
    let A = 0, F = 0;
    return ca.setup(() => {
      const [j, U] = O0(x);
      A = p.current.point[0] - j, F = p.current.point[1] - U;
    }), ca.read(() => {
      const { sheet: j } = R;
      if (!j || !A && !F)
        return;
      const U = p.current;
      U.left += A, U.right -= A, U.top += F, U.bottom -= F, j.deleteRule(0), C(j);
    }), () => {
      T(), x.removeAttribute("data-motion-pop-id"), $.contains(R) && $.removeChild(R);
    };
  }, [n]), w.jsx(z5, { isPresent: n, getElement: y, sizeRef: p, pop: o, children: o === !1 ? e : ee.cloneElement(e, { ref: g }) });
}
const U5 = ({ children: e, initial: n, isPresent: r, onExitComplete: a, custom: l, presenceAffectsLayout: o, mode: d, anchorX: f, anchorY: m, root: p }) => {
  B5();
  const v = pa(W5), b = ee.useId(), g = ee.useRef(), y = ee.useRef(r), C = ee.useRef(a);
  Zr(() => {
    y.current = r, C.current = a;
  });
  let L = !0, M = ee.useMemo(() => (L = !1, {
    id: b,
    initial: n,
    isPresent: r,
    custom: l,
    onExitComplete: (N) => {
      v.set(N, !0);
      for (const x of v.values())
        if (!x)
          return;
      a && a();
    },
    register: (N, x) => {
      var S, T;
      return v.set(N, !1), x && ((T = (S = x.parent) == null ? void 0 : S.presenceContext) == null ? void 0 : T.id) !== b && (g.current = x), () => {
        var E;
        v.delete(N), !y.current && !v.size && ((E = C.current) == null || E.call(C));
      };
    }
  }), [r, v, a]);
  return o && L && (M = { ...M }), ee.useMemo(() => {
    v.forEach((N, x) => v.set(x, !1));
  }, [r]), ee.useEffect(() => {
    !r && !v.size && a && a();
  }, [r]), e = w.jsx(H5, { pop: d === "popLayout", isPresent: r, anchorX: f, anchorY: m, root: p, popNode: g, children: e }), w.jsx(xl.Provider, { value: M, children: e });
};
function W5() {
  return /* @__PURE__ */ new Map();
}
function V0(e = !0) {
  const n = ee.useContext(xl);
  if (n === null)
    return [!0, null];
  const { isPresent: r, onExitComplete: a, register: l } = n, o = ee.useId();
  ee.useEffect(() => {
    if (e)
      return l(o);
  }, [e]);
  const d = ee.useCallback(() => e && a && a(o), [o, a, e]);
  return !r && a ? [!1, d] : [!0];
}
const Wi = (e) => e.key || "";
function yv(e) {
  const n = [];
  return ee.Children.forEach(e, (r) => {
    ee.isValidElement(r) && n.push(r);
  }), n;
}
const G5 = ({ children: e, custom: n, initial: r = !0, onExitComplete: a, presenceAffectsLayout: l = !0, mode: o = "sync", propagate: d = !1, anchorX: f = "left", anchorY: m = "top", root: p }) => {
  const [v, b] = V0(d), g = ee.useMemo(() => yv(e), [e]), y = d && !v ? [] : g.map(Wi), C = ee.useRef(!0), L = pa(() => /* @__PURE__ */ new Map()), M = ee.useRef(/* @__PURE__ */ new Set()), [N, x] = ee.useState(g), [S, T] = ee.useState(g);
  Zr(() => {
    d && !v && !S.length && (b == null || b());
  }, [v, d, S.length, b]);
  const E = ee.useRef();
  ee.useEffect(() => () => {
    const A = E.current;
    E.current = void 0, A == null || A();
  }, [S]), Zr(() => {
    C.current = !1;
    for (let A = 0; A < S.length; A++) {
      const F = Wi(S[A]);
      y.includes(F) ? (L.delete(F), M.current.delete(F)) : L.get(F) !== !0 && L.set(F, !1);
    }
  }, [S, y.length, y.join("-")]);
  const R = [];
  if (g !== N) {
    let A = [...g], F = 0;
    for (const j of S) {
      const U = y.indexOf(Wi(j));
      U === -1 ? (A.splice(F++, 0, j), R.push(j)) : F = U + R.length + 1;
    }
    return R.every((j) => L.get(Wi(j))) ? A = g : o === "wait" && (A = R), T(yv(A)), x(g), null;
  }
  const { forceRender: $ } = ee.useContext(zu);
  return w.jsx(w.Fragment, { children: S.map((A) => {
    const F = Wi(A), j = d && !v ? !1 : g === S || y.includes(F), U = () => {
      if (M.current.has(F))
        return;
      if (L.has(F))
        M.current.add(F), L.set(F, !0);
      else
        return;
      let Q = !0;
      L.forEach((P) => {
        P || (Q = !1);
      }), Q && ($ == null || $(), x([]), d && (b == null || b()), E.current = a);
    };
    return w.jsx(U5, { isPresent: j, initial: !C.current || r ? void 0 : !1, custom: n, presenceAffectsLayout: l, mode: o, root: p, onExitComplete: j ? void 0 : U, anchorX: f, anchorY: m, children: A }, F);
  }) });
}, K5 = /* @__PURE__ */ ee.createContext({
  strict: !1
}), ga = /* @__PURE__ */ ee.createContext({});
function Y5(e, n) {
  if (jl(e)) {
    const { initial: r, animate: a } = e;
    return {
      initial: r === !1 || ua(r) ? r : void 0,
      animate: ua(a) ? a : void 0
    };
  }
  return e.inherit !== !1 ? n : {};
}
function Q5(e) {
  const { initial: n, animate: r } = Y5(e, ee.useContext(ga));
  return ee.useMemo(() => ({ initial: n, animate: r }), [bv(n), bv(r)]);
}
function bv(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
function B0(e, n, r) {
  for (const a in n)
    !Ht(n[a]) && !j0(a, r) && (e[a] = n[a]);
}
function X5(e, n) {
  return ee.useMemo(() => ({ ...D0(Tl, n, e).style }), [n]);
}
function Z5(e, n) {
  const r = e.style || {}, a = {};
  return B0(a, r, e), Object.assign(a, X5(e, n)), a;
}
function J5(e, n) {
  const r = {}, a = Z5(e, n);
  return e.drag && e.dragListener !== !1 && (r.draggable = !1, a.userSelect = a.WebkitUserSelect = a.WebkitTouchCallout = "none", a.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (r.tabIndex = 0), r.style = a, r;
}
function e$(e, n, r, a) {
  const l = ee.useMemo(() => {
    const { attrs: o, style: d } = D0(I5, n, e, a);
    return { ...o, style: { ...d } };
  }, [n]);
  if (e.style) {
    const o = {};
    return B0(o, e.style, e), { ...l, style: { ...o, ...l.style } };
  }
  return l;
}
const t$ = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "tap",
  "propagate",
  "ignoreStrict",
  "viewport",
  "pinch"
]);
function gl(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || t$.has(e);
}
function n$(e, n) {
  return e.startsWith("on") ? !gl(e) : (n == null ? void 0 : n(e)) ?? !gl(e);
}
function s$(e, n, r, a) {
  const l = {};
  for (const o in e)
    if (!(o === "values" && typeof e.values == "object") && !Ht(e[o])) {
      if (o === "fx") {
        e.fx && (l.fx = "");
        continue;
      }
      (n$(o, a) || r === !0 && gl(o) || !n && !gl(o) || // If trying to use native HTML drag events, forward drag listeners
      e.draggable && o.startsWith("onDrag")) && (l[o] = e[o]);
    }
  return l;
}
const r$ = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function wp(e) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof e != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    e.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(r$.indexOf(e) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(e))
    )
  );
}
function i$(e, n, r, { latestValues: a }, l, o = !1, d, f) {
  const p = (d ?? wp(e) ? e$ : J5)(n, a, l, e), v = s$(n, typeof e == "string", o, f), { children: b } = n, g = ee.useMemo(() => Ht(b) ? b.get() : b, [b]);
  return ee.createElement(e, e !== ee.Fragment ? {
    ...v,
    ...p,
    ref: r,
    children: g
  } : { children: g });
}
function a$({ scrapeMotionValuesFromProps: e }, n, r, a) {
  const l = {};
  return {
    latestValues: o$(n, r, a, e, l),
    motionValues: l
  };
}
function o$(e, n, r, a, l) {
  const o = {}, d = a(e, {});
  for (const y in d)
    o[y] = l[y] = Bo(d[y]);
  let { initial: f, animate: m } = e;
  const p = jl(e), v = A0(e);
  n && v && !p && e.inherit !== !1 && (f === void 0 && (f = n.initial), m === void 0 && (m = n.animate));
  let b = r ? r.initial === !1 : !1;
  b = b || f === !1;
  const g = b ? m : f;
  if (g && typeof g != "boolean" && !Al(g)) {
    const y = Array.isArray(g) ? g : [g];
    for (let C = 0; C < y.length; C++) {
      const L = e0(e, y[C]);
      if (L) {
        const { transitionEnd: M, transition: N, ...x } = L;
        for (const S in x) {
          let T = x[S];
          if (Array.isArray(T)) {
            const E = b ? T.length - 1 : 0;
            T = T[E];
          }
          T !== null && (o[S] = S === "opacity" && T === 0 && !b && !d.opacity ? 1e-3 : T);
        }
        for (const S in M)
          o[S] = M[S];
      }
    }
  }
  return o;
}
const F0 = (e) => (n, r) => {
  const a = ee.useContext(ga), l = ee.useContext(xl), o = () => a$(e, n, a, l);
  return r ? o() : pa(o);
}, l$ = /* @__PURE__ */ F0({
  scrapeMotionValuesFromProps: bp
}), c$ = /* @__PURE__ */ F0({
  scrapeMotionValuesFromProps: N0
});
function kv(e, n, r = (a, l) => a === l) {
  if (e === n)
    return !0;
  const a = e == null ? void 0 : e.constructor;
  if (!n || a !== n.constructor || a !== Object && a !== Array)
    return !1;
  let l = 0;
  for (const o in n)
    if (l++, !r(e[o], n[o]))
      return !1;
  for (const o in e)
    l--;
  return !l;
}
const d$ = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function u$(e, n, r) {
  const a = ee.useRef(r);
  ee.useInsertionEffect(() => {
    a.current = r;
  });
  const l = ee.useRef(null);
  return ee.useCallback((o) => {
    var f;
    o && ((f = e.onMount) == null || f.call(e, o)), n && (o ? n.mount(o) : n.unmount());
    const d = a.current;
    if (typeof d == "function")
      if (o) {
        const m = d(o);
        typeof m == "function" && (l.current = m);
      } else l.current ? (l.current(), l.current = null) : d(o);
    else d && (d.current = o);
  }, [n]);
}
const _p = /* @__PURE__ */ ee.createContext({});
function p$(e, n, r, a, l, o) {
  var S, T;
  const { visualElement: d, project: f } = ee.useContext(ga), m = ee.useContext(K5), p = ee.useContext(xl), v = ee.useContext(xp), b = v.reducedMotion, g = v.skipAnimations, y = ee.useRef(null), C = ee.useRef(!1);
  a = a || m.renderer, !y.current && a && (y.current = a(e, {
    visualState: n,
    parent: d,
    props: r,
    presenceContext: p,
    blockInitialAnimation: p ? p.initial === !1 : !1,
    reducedMotionConfig: b,
    skipAnimations: g,
    isSVG: o
  }), C.current && y.current && (y.current.manuallyAnimateOnMount = !0));
  const L = y.current, M = ee.useContext(_p);
  L && l && (L.type === "html" || L.type === "svg") && (f == null || f(), l.create(L, r, M)), ee.useInsertionEffect(() => {
    L && L.props !== r && L.update(r, p);
  });
  const N = r[s0], x = ee.useRef(!!N && typeof window < "u" && !((S = window.MotionHandoffIsComplete) != null && S.call(window, N)) && ((T = window.MotionHasOptimisedAnimation) == null ? void 0 : T.call(window, N)));
  return Zr(() => {
    var E;
    !C.current || !L || ((E = L.animationState) == null || E.animateChanges(), L.enteringChildren = void 0);
  }, []), Zr(() => {
    var E;
    C.current = !0, L && (window.MotionIsMounted = !0, L.updateFeatures(), L.scheduleRenderMicrotask(), x.current && ((E = L.animationState) == null || E.animateChanges()));
  }), ee.useEffect(() => {
    var E;
    L && (x.current || ((E = L.animationState) == null || E.animateChanges()), x.current && (queueMicrotask(() => {
      var R;
      (R = window.MotionHandoffMarkAsComplete) == null || R.call(window, N);
    }), x.current = !1), L.enteringChildren = void 0);
  }), L;
}
function xv(e, { forwardMotionProps: n = !1, type: r } = {}, a, l, o) {
  a && kp(a);
  const d = r ? r === "svg" : wp(e), f = d ? c$ : l$;
  function m(b, g) {
    var T, E;
    let y;
    const C = h$(b);
    pa(() => {
      var R, $;
      return !!(($ = (R = Wo.current) == null ? void 0 : R.sharedNodes.get(C)) != null && $.lead) && b.initial;
    }) && (b = { ...b, initial: !1 });
    const L = {
      ...ee.useContext(xp),
      ...b,
      layoutId: C
    }, { isStatic: M, isValidProp: N } = L, x = Q5(b), S = f(b, M);
    if (M && f$(b), !M && typeof window < "u") {
      const R = o == null ? void 0 : o(L, x), $ = ee.useRef(void 0), A = g$(L);
      x.visualElement = p$(e, S, L, l, A.ProjectionNode, d), (A.isEnabled || (E = (T = x.visualElement) == null ? void 0 : T.projection) != null && E.options.layoutId) && (y = $.current || ($.current = R || A.MeasureLayout));
    }
    return w.jsxs(ga.Provider, { value: x, children: [y && x.visualElement ? w.jsx(y, { visualElement: x.visualElement, ...L }) : null, i$(e, b, u$(S, x.visualElement, g), S, M, n, d, N)] });
  }
  m.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const p = ee.forwardRef(m), v = typeof e == "string" ? ee.memo(p, m$) : p;
  return v[d$] = e, v;
}
function f$(e) {
  const [, n] = ee.useReducer((r) => r + 1, 0);
  ee.useEffect(() => {
    const r = [], a = () => queueMicrotask(n), l = (o = {}) => {
      for (const d in o) {
        const f = o[d];
        Ht(f) && r.push(f.on("change", a));
      }
    };
    return l(e), l(e.style), () => r.forEach((o) => o());
  });
}
const m$ = (e, n) => !n.layout && n.layoutId === void 0 && !n.drag && kv(e, n, kv);
function h$({ layoutId: e }) {
  const n = ee.useContext(zu).id;
  return n && e !== void 0 ? n + "-" + e : e;
}
function g$(e) {
  const { drag: n, layout: r } = ha();
  return {
    ...n,
    ...r,
    isEnabled: (n == null ? void 0 : n.isEnabled(e)) || (r == null ? void 0 : r.isEnabled(e))
  };
}
function v$(e, n, r) {
  if (typeof Proxy > "u")
    return xv;
  const a = /* @__PURE__ */ new Map(), l = (d, f) => xv(d, f, e, n, r), o = l;
  return new Proxy(o, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (d, f) => f === "create" ? l : (a.has(f) || a.set(f, l(f)), a.get(f))
  });
}
const y$ = (e, n) => n.isSVG ?? wp(e) ? new T5(n) : new L5(n, {
  allowProjection: e !== ee.Fragment
});
class b$ extends Us {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(n) {
    super(n), n.animationState || (n.animationState = R5(n));
  }
  updateAnimationControlsSubscription() {
    const { animate: n } = this.node.getProps();
    Al(n) && (this.unmountControls = n.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    var n;
    this.node.getProps().animate !== ((n = this.node.prevProps) == null ? void 0 : n.animate) && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var n;
    this.node.animationState.reset(), (n = this.unmountControls) == null || n.call(this);
  }
}
let ta;
const k$ = (e) => {
  ta = ri(e) ? e : void 0;
}, vl = () => {
  ta = void 0;
}, wv = {
  pointerdown: k$,
  pointerup: vl,
  pointercancel: vl
}, _v = (e) => {
  for (const n in wv)
    window[e](n, wv[n], !0);
};
function x$() {
  return typeof window > "u" ? vl : (_v("addEventListener"), () => {
    _v("removeEventListener"), vl();
  });
}
class q0 extends Us {
  constructor(n) {
    super(n), this.removeGroupControls = Xt, this.removeListeners = Xt, this.controls = new g5(n);
  }
  mount() {
    const { dragControls: n } = this.node.getProps();
    n && (this.removeGroupControls = n.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Xt;
    const { current: r } = this.node;
    ta && (r != null && r.contains(ta.target)) && this.controls.press(ta);
  }
  update() {
    const { dragControls: n, drag: r } = this.node.getProps(), { dragControls: a, drag: l } = this.node.prevProps || {};
    n !== a && (this.removeGroupControls(), n && (this.removeGroupControls = n.subscribe(this.controls))), l && !r && this.controls.stop(void 0, void 0, l);
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Kd = (e) => (n, r) => {
  e && et.update(() => e(n, r), !1, !0);
};
class w$ extends Us {
  onPointerDown(n) {
    var r;
    this.session = new E0(n, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      // Fixes https://github.com/motiondivision/motion/issues/2270
      contextWindow: (r = this.node.current) == null ? void 0 : r.ownerDocument.defaultView
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: n, onPanStart: r, onPan: a, onPanEnd: l } = this.node.getProps();
    return {
      onSessionStart: Kd(n),
      onStart: Kd(r),
      onMove: Kd(a),
      onEnd: (o, d) => {
        delete this.session, l && et.postRender(() => l(o, d));
      }
    };
  }
  mount() {
    this.removePointerDownListener = ea(this.node.current, "pointerdown", (n) => this.onPointerDown(n));
  }
  update() {
    var n;
    (n = this.session) == null || n.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    var n;
    this.removePointerDownListener(), (n = this.session) == null || n.end();
  }
}
const _$ = {
  pan: {
    Feature: w$
  },
  drag: {
    Feature: q0
  }
};
function ju(e, n, r, a, l) {
  const { props: o } = e, d = "while" + r;
  !l && e.animationState && o[d] && e.animationState.setActive(d, a === "Start");
  const f = o["on" + r + a];
  f && et.postRender(() => f(n, yp(n)));
}
class S$ extends Us {
  mount() {
    const { current: n } = this.node;
    n && (this.unmount = y5(n, (r, a) => (ju(this.node, a, "Hover", "Start"), (l) => ju(this.node, l, "Hover", "End"))));
  }
  unmount() {
  }
}
class $$ extends Us {
  onFocus() {
    let n = !1;
    try {
      n = this.node.current.matches(":focus-visible");
    } catch {
      n = !0;
    }
    !n || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = na(hr(this.node.current, "focus", () => this.onFocus()), hr(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Yd(e, n, r, a) {
  e.current instanceof HTMLButtonElement && e.current.disabled || ju(e, n, "Tap", r, a);
}
class C$ extends Us {
  constructor() {
    super(...arguments), this.options = {};
  }
  mount() {
    const { current: n } = this.node;
    n && (this.update(), this.unmount = $5(n, (r, a) => (Yd(this.node, a, "Start"), {
      onComplete: (l, { success: o }) => Yd(this.node, l, o ? "" : "Cancel"),
      onRepeat: () => Yd(this.node, a, "", !0)
    }), this.options));
  }
  update() {
    const { options: n, node: r } = this, { globalTapTarget: a, propagate: l, tap: o } = r.props;
    for (const d in n)
      delete n[d];
    Object.assign(n, o, {
      useGlobalTarget: a,
      stopPropagation: (l == null ? void 0 : l.tap) === !1
    });
  }
  unmount() {
  }
}
const Sv = /* @__PURE__ */ new WeakMap();
function E$({ root: e, ...n }) {
  const r = e || document;
  let a = Sv.get(r);
  a || Sv.set(r, a = {});
  const l = JSON.stringify(n);
  if (!a[l]) {
    const o = /* @__PURE__ */ new WeakMap();
    a[l] = {
      handlers: o,
      observer: new IntersectionObserver((d) => {
        for (let f = 0; f < d.length; f++) {
          const m = d[f], p = o.get(m.target);
          typeof p == "function" ? p(m) : p == null || p.forEach((v) => v(m));
        }
      }, { root: e, ...n })
    };
  }
  return a[l];
}
function M$({ observer: e, handlers: n }, r, a) {
  const l = n.get(r);
  l ? (e.unobserve(r), typeof l == "function" ? n.set(r, /* @__PURE__ */ new Set([l, a])) : l.add(a)) : n.set(r, a), e.observe(r);
}
function P$({ observer: e, handlers: n }, r, a) {
  const l = n.get(r);
  if (l) {
    if (typeof l == "function") {
      if (l !== a)
        return;
    } else if (!l.delete(a) || l.size)
      return;
    n.delete(r), e.unobserve(r);
  }
}
function L$(e, n, r) {
  const a = E$(n);
  return M$(a, e, r), () => P$(a, e, r);
}
const T$ = {
  some: 0,
  all: 1
};
class A$ extends Us {
  startObserver() {
    var m;
    (m = this.stopObserver) == null || m.call(this);
    const { viewport: n = {} } = this.node.getProps(), { root: r, margin: a, amount: l = "some", once: o } = n;
    if (o && this.hasEnteredView)
      return;
    const d = {
      root: r ? r.current : void 0,
      rootMargin: a,
      threshold: typeof l == "number" ? l : T$[l]
    }, f = (p) => {
      var C, L;
      const { isIntersecting: v } = p;
      if (!this.isInView == !v || (this.isInView = v, o && !v && this.hasEnteredView))
        return;
      v && (this.hasEnteredView = !0, o && ((C = this.stopObserver) == null || C.call(this))), (L = this.node.animationState) == null || L.setActive("whileInView", v);
      const { onViewportEnter: b, onViewportLeave: g } = this.node.getProps(), y = v ? b : g;
      y == null || y(p);
    };
    this.stopObserver = L$(this.node.current, d, f);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: n, prevProps: r } = this.node;
    ["amount", "margin", "root"].some(R$(n, r)) && this.startObserver();
  }
  unmount() {
    var n;
    (n = this.stopObserver) == null || n.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function R$({ viewport: e = {} }, { viewport: n = {} } = {}) {
  return (r) => e[r] !== n[r];
}
const j$ = {
  inView: {
    Feature: A$
  },
  tap: {
    Feature: C$
  },
  focus: {
    Feature: $$
  },
  hover: {
    Feature: S$
  }
};
let Qd = !1;
const $v = ({ layout: e, layoutDependency: n, layoutAnchor: r }) => ({
  layout: e,
  layoutDependency: n,
  layoutAnchor: r,
  animationType: typeof e == "string" ? e : "both"
}), Cv = (e, n) => {
  const { snapshot: r } = e, a = e.getStack();
  a == null || a.remove(e);
  const l = a == null ? void 0 : a.lead;
  if ((a == null ? void 0 : a.prevLead) === e && l.resumeFrom === e && (l.resumeFrom = l.currentAnimation = e.resumingFrom = void 0), e.options.layoutId = n, !n) {
    e.needsShow = !0;
    return;
  }
  return e.root.registerSharedNode(n, e), () => {
    const { resumeFrom: o } = e;
    (o == null ? void 0 : o.isPresent) !== !1 && e.getStack().members.includes(o) && (o.hide(), e.resumeFrom = void 0, e.snapshot = r);
  };
}, N$ = ({ projection: e }) => e != null && e.isMeasureOnly ? void 0 : e;
class I$ extends ee.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    this.attach();
  }
  /**
   * Set a projection node up, when this mounts or when the node is made
   * later.
   */
  attach() {
    var d, f, m;
    const { visualElement: n, layoutGroup: r, switchLayoutGroup: a, layoutId: l } = this.props, o = N$(n);
    zo.hasEverUpdated = !0, o && o !== this.node && (this.node = o, (d = r.group) == null || d.add(o), l && ((f = a == null ? void 0 : a.register) == null || f.call(a, o)), Qd && o.root.didUpdate(), o.options.layoutId !== l && ((m = Cv(o, l)) == null || m()), o.addEventListener("animationComplete", () => this.safeToRemove()), o.setOptions({
      ...$v(this.props),
      onExitComplete: () => this.safeToRemove()
    }));
  }
  getSnapshotBeforeUpdate(n) {
    const { layoutDependency: r, layoutId: a, drag: l, isPresent: o } = this.props;
    this.attach();
    const d = this.node;
    return d && (d.isPresent = o, this.takeOver = n.layoutId !== a ? (d.willUpdate(), Cv(d, a)) : void 0, d.setOptions($v(this.props)), Qd = !0, l || n.layoutDependency !== r || r === void 0 || n.isPresent !== o ? d.willUpdate() : this.safeToRemove(), n.isPresent !== o && (o ? d.promote() : d.relegate() || et.postRender(() => {
      var f;
      (f = d.getStack()) != null && f.members.length || this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    var r;
    const n = this.node;
    n && ((r = this.takeOver) == null || r.call(this), n.root.didUpdate(), ca.postRender(() => {
      !n.currentAnimation && n.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    var l, o;
    const { layoutGroup: n, switchLayoutGroup: r } = this.props, a = this.node;
    Qd = !0, a && (a.scheduleCheckAfterUnmount(), (l = n.group) == null || l.remove(a), (o = r == null ? void 0 : r.deregister) == null || o.call(r, a), this.node = void 0);
  }
  safeToRemove() {
    var n, r;
    (r = (n = this.props).safeToRemove) == null || r.call(n);
  }
  render() {
    return null;
  }
}
const D$ = {
  create(e, n) {
    !e.projection && (n.drag || n.dragControls) && e5(e, e.current || void 0);
  }
}, O$ = /* @__PURE__ */ Object.assign({}, _$, {
  drag: {
    Feature: q0,
    ProjectionNode: D$
  }
}), V$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  dragMeasure: O$
}, Symbol.toStringTag, { value: "Module" })), Nu = /* @__PURE__ */ new WeakMap(), Ro = () => {
  var e, n;
  return (n = (e = T0().layout) == null ? void 0 : e.Lifecycle) == null ? void 0 : n.prototype;
};
class B$ extends ee.Component {
  componentDidMount() {
    Nu.set(this.props.visualElement, this), this.attach(), this.release();
  }
  attach() {
    var n;
    (n = Ro()) == null || n.attach.call(this);
  }
  getSnapshotBeforeUpdate(n) {
    var r;
    return ((r = Ro()) == null ? void 0 : r.getSnapshotBeforeUpdate.call(this, n)) || null;
  }
  componentDidUpdate() {
    var n;
    (n = Ro()) == null || n.componentDidUpdate.call(this), this.release();
  }
  /**
   * Without a node there's no layout animation to hold an exit for. That's
   * so before the feature arrives, and for a component with only `drag`.
   * AnimatePresence notes which children are exiting after this commit,
   * so tell it once the commit is over.
   */
  release() {
    this.node || this.props.isPresent || queueMicrotask(() => this.safeToRemove());
  }
  /**
   * Forgotten, so a node made later isn't set up from the props of a
   * component that no longer has a layout to measure.
   */
  componentWillUnmount() {
    var n;
    Nu.delete(this.props.visualElement), (n = Ro()) == null || n.componentWillUnmount.call(this);
  }
  safeToRemove() {
    var n, r;
    (r = (n = this.props).safeToRemove) == null || r.call(n);
  }
  render() {
    return null;
  }
}
function z0(e) {
  const [n, r] = V0(), a = ee.useContext(zu);
  return w.jsx(B$, { ...e, layoutGroup: a, switchLayoutGroup: ee.useContext(_p), isPresent: n, safeToRemove: r });
}
const H0 = /* @__PURE__ */ new WeakMap(), yl = /* @__PURE__ */ new Set();
function Sp(e, n, r) {
  var o;
  const { projection: a } = e || {};
  if (!e || a && !a.isMeasureOnly)
    return;
  Sp(e.parent, n, r);
  const { current: l } = e;
  e.current = r ? null : l, n.create(e, e.props, (o = H0.get(e)) == null ? void 0 : o.promotion), e.current = l, e.projection !== a && (r ? r.push(e) : U0(e));
}
const U0 = (e) => {
  var n;
  e.current && e.projection.mount(e.current), (n = Nu.get(e)) == null || n.attach();
}, bl = (e, n) => {
  const { visualElement: r } = e.context, { layout: a, drag: l } = ha(), o = (a == null ? void 0 : a.ProjectionNode) || (l == null ? void 0 : l.ProjectionNode);
  r && H0.set(r, e), o && Sp(r, o, n);
}, W0 = (e) => {
  const n = ha(), r = [];
  for (const a of yl)
    bl(a, r);
  r.forEach(U0);
  for (const { context: a } of yl) {
    const l = a.visualElement;
    l.current && e.some((o) => {
      var d;
      return (d = n[o]) == null ? void 0 : d.isEnabled(l.props);
    }) && l.updateFeatures();
  }
}, F$ = () => {
  const e = {
    mount: () => (yl.add(e), bl(e), () => yl.delete(e))
  };
  return e;
}, q$ = 5e3, z$ = (e, n) => {
  var l;
  const r = e[n];
  if (r.promise)
    return r.promise;
  const a = (l = r.whileLoading) == null ? void 0 : l.call(r);
  return r.promise = r.load().then((o) => {
    kp(o), r.isLoaded = !0;
  }, (o) => {
    throw r.promise = void 0, r.failedAt = Date.now(), qx(!1, `${n} failed to load. A page reload may be needed: ${o}`), o;
  }), r.promise.then(() => W0(r.keys), Xt).finally(a), r.promise;
};
function H$(e, n, r) {
  var f, m, p;
  const a = pa(F$), l = ee.useContext(ga);
  a.promotion = ee.useContext(_p), n.visualElement || (n.visualElement = (f = a.context) == null ? void 0 : f.visualElement), a.context = n, n.project || (n.project = () => bl(a)), Zr(a.mount, []);
  const o = ha();
  for (const v in r) {
    const b = r[v], g = o[b.keys[0]];
    if (g.Feature || g.ProjectionNode) {
      b.isLoaded || (b.isLoaded = !0, queueMicrotask(() => W0(b.keys)));
      continue;
    }
    b.promise || b.failedAt > Date.now() - q$ || !b.keys.some((y) => {
      var C;
      return (C = o[y]) == null ? void 0 : C.isEnabled(e);
    }) || z$(r, v).catch(Xt);
  }
  const d = ((m = o.layout) == null ? void 0 : m.ProjectionNode) || ((p = o.drag) == null ? void 0 : p.ProjectionNode);
  return l.project ? l.project() : d && Sp(l.visualElement, d), bl(a), z0;
}
const U$ = {
  layout: {
    keys: ["layout"],
    load: () => Promise.resolve().then(() => rC).then((e) => e.layout)
  },
  drag: {
    keys: ["drag", "pan"],
    /**
     * A press made before the code arrives starts a drag once it does.
     */
    whileLoading: x$,
    load: () => Promise.resolve().then(() => V$).then((e) => e.dragMeasure)
  }
}, W$ = /* @__PURE__ */ v$(
  /* @__PURE__ */ Object.assign({ animation: { Feature: b$ }, layout: { MeasureLayout: z0 } }, j$),
  y$,
  (e, n) => H$(e, n, U$)
), G$ = [
  "Hi, is this motorcycle still available for inspection?",
  "Could you share the latest service history and RC document status?",
  "Can we schedule a Pre-Purchase Inspection (PPI) this week?",
  "Thank you for the update! Let me review the details and get back to you.",
  "What is your best price considering the current odometer and condition?",
  "Please confirm the part OEM number and estimated delivery timeline."
];
function K$(e) {
  if (!e || !e.trim()) return "";
  const n = e.toLowerCase(), r = G$.find(
    (a) => a.toLowerCase().startsWith(n) && a.length > e.length
  );
  return r ? r.slice(e.length) : "";
}
function Y$({
  recipientName: e = "Participant",
  contextLabel: n = "",
  placeholder: r = "Type a message...",
  disabled: a = !1,
  onSend: l
}) {
  const [o, d] = ee.useState(""), [f, m] = ee.useState(null), [p, v] = ee.useState([]), [b, g] = ee.useState(null), [y, C] = ee.useState(!1), [L, M] = ee.useState(""), N = ee.useRef(null), x = ee.useRef(null), S = ee.useMemo(() => a || y || f === o ? "" : K$(o), [o, f, a, y]), T = () => {
    var j;
    S && (v((U) => [...U, o]), d(o + S), m(null), (j = N.current) == null || j.focus());
  }, E = () => {
    var Q;
    if (!S) return;
    const j = S.match(/^\s*\S+/), U = j ? j[0] : S;
    v((P) => [...P, o]), d(o + U), m(null), (Q = N.current) == null || Q.focus();
  }, R = () => {
    S && m(o);
  }, $ = () => {
    var U;
    if (!p.length) return;
    const j = p[p.length - 1];
    v((Q) => Q.slice(0, -1)), d(j), m(null), (U = N.current) == null || U.focus();
  }, A = async () => {
    const j = o.trim();
    if (!(!j || y || a || !l)) {
      C(!0), M("");
      try {
        await l(j, b), d(""), v([]), m(null), g(null), x.current && (x.current.value = "");
      } catch (U) {
        M((U == null ? void 0 : U.message) || "Failed to send message. Please try again.");
      } finally {
        C(!1);
      }
    }
  }, F = (j) => {
    if ((j.metaKey || j.ctrlKey) && j.key === "Enter") {
      j.preventDefault(), A();
      return;
    }
    if (j.key === "Tab" && S) {
      j.preventDefault(), T();
      return;
    }
    if ((j.metaKey || j.ctrlKey) && j.key === "ArrowRight" && S) {
      j.preventDefault(), E();
      return;
    }
    j.key === "Escape" && S && (j.preventDefault(), R());
  };
  return /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete", role: "region", "aria-label": "Message composer", children: [
    /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__bar", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__recipient", children: [
        /* @__PURE__ */ w.jsx("span", { children: "To:" }),
        /* @__PURE__ */ w.jsx("strong", { children: e })
      ] }),
      n && /* @__PURE__ */ w.jsx("span", { className: "ghost-complete__ctx", children: n })
    ] }),
    /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__stage", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__mirror", "aria-hidden": "true", children: [
        /* @__PURE__ */ w.jsx("span", { className: "ghost-complete__typed", children: o }),
        S && /* @__PURE__ */ w.jsx("span", { className: "ghost-complete__ghost", children: S })
      ] }),
      /* @__PURE__ */ w.jsx(
        "textarea",
        {
          ref: N,
          className: "ghost-complete__textarea",
          value: o,
          onChange: (j) => {
            d(j.target.value), L && M(""), f !== null && j.target.value !== f && m(null);
          },
          onKeyDown: F,
          placeholder: r,
          disabled: a || y,
          rows: 3,
          "aria-label": "Message text"
        }
      )
    ] }),
    /* @__PURE__ */ w.jsx(G5, { children: (S || p.length > 0) && /* @__PURE__ */ w.jsxs(
      W$.div,
      {
        className: "ghost-complete__suggestion-bar",
        initial: { opacity: 0, height: 0 },
        animate: { opacity: 1, height: "auto" },
        exit: { opacity: 0, height: 0 },
        transition: { duration: 0.16 },
        children: [
          /* @__PURE__ */ w.jsxs("span", { className: "ghost-complete__hint", children: [
            /* @__PURE__ */ w.jsx(jt, { icon: Fv, size: 13, strokeWidth: 1.8 }),
            S ? /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
              /* @__PURE__ */ w.jsx("span", { children: "Suggestion:" }),
              /* @__PURE__ */ w.jsx("kbd", { children: "Tab" }),
              /* @__PURE__ */ w.jsx("span", { children: "to accept" })
            ] }) : /* @__PURE__ */ w.jsx("span", { children: "Completion applied" })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__chip-actions", children: [
            S && /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
              /* @__PURE__ */ w.jsxs(
                "button",
                {
                  type: "button",
                  className: "ghost-complete__chip",
                  onClick: T,
                  disabled: y || a,
                  children: [
                    /* @__PURE__ */ w.jsx(jt, { icon: qv, size: 12, strokeWidth: 2.2 }),
                    /* @__PURE__ */ w.jsx("span", { children: "Accept" })
                  ]
                }
              ),
              /* @__PURE__ */ w.jsx(
                "button",
                {
                  type: "button",
                  className: "ghost-complete__chip",
                  onClick: E,
                  disabled: y || a,
                  children: /* @__PURE__ */ w.jsx("span", { children: "+1 Word" })
                }
              ),
              /* @__PURE__ */ w.jsxs(
                "button",
                {
                  type: "button",
                  className: "ghost-complete__chip",
                  onClick: R,
                  disabled: y || a,
                  "aria-label": "Dismiss suggestion",
                  children: [
                    /* @__PURE__ */ w.jsx(jt, { icon: bh, size: 12, strokeWidth: 2 }),
                    /* @__PURE__ */ w.jsx("span", { children: "Dismiss" })
                  ]
                }
              )
            ] }),
            p.length > 0 && /* @__PURE__ */ w.jsxs(
              "button",
              {
                type: "button",
                className: "ghost-complete__chip",
                onClick: $,
                disabled: y || a,
                children: [
                  /* @__PURE__ */ w.jsx(jt, { icon: Ek, size: 12, strokeWidth: 2 }),
                  /* @__PURE__ */ w.jsx("span", { children: "Undo" })
                ]
              }
            )
          ] })
        ]
      }
    ) }),
    L && /* @__PURE__ */ w.jsx("div", { className: "ghost-complete__error", role: "alert", children: L }),
    /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__footer", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__attach", children: [
        /* @__PURE__ */ w.jsx(
          "input",
          {
            ref: x,
            id: "ghost-complete-file",
            type: "file",
            accept: ".jpg,.jpeg,.png,.webp,.pdf",
            style: { display: "none" },
            disabled: a || y,
            onChange: (j) => {
              var U;
              return g(((U = j.target.files) == null ? void 0 : U[0]) || null);
            }
          }
        ),
        /* @__PURE__ */ w.jsxs(
          "button",
          {
            type: "button",
            className: "ghost-complete__file-btn",
            disabled: a || y,
            onClick: () => {
              var j;
              return (j = x.current) == null ? void 0 : j.click();
            },
            children: [
              /* @__PURE__ */ w.jsx(jt, { icon: Mk, size: 14, strokeWidth: 1.8 }),
              /* @__PURE__ */ w.jsx("span", { children: b ? "Change file" : "Attach" })
            ]
          }
        ),
        b && /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
          /* @__PURE__ */ w.jsx("span", { className: "ghost-complete__file-name", title: b.name, children: b.name }),
          /* @__PURE__ */ w.jsx(
            "button",
            {
              type: "button",
              className: "ghost-complete__chip",
              onClick: () => {
                g(null), x.current && (x.current.value = "");
              },
              "aria-label": "Remove attachment",
              children: /* @__PURE__ */ w.jsx(jt, { icon: bh, size: 12, strokeWidth: 2 })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__send-group", children: [
        /* @__PURE__ */ w.jsx("span", { className: "ghost-complete__shortcut", children: "Ctrl/⌘ + Enter" }),
        /* @__PURE__ */ w.jsxs(
          "button",
          {
            type: "button",
            className: "btn btn-primary btn-sm",
            disabled: a || y || !o.trim(),
            onClick: A,
            children: [
              /* @__PURE__ */ w.jsx(jt, { icon: Ok, size: 14, strokeWidth: 2 }),
              /* @__PURE__ */ w.jsx("span", { children: y ? "Sending..." : "Send" })
            ]
          }
        )
      ] })
    ] })
  ] });
}
async function Q$(e) {
  if (!ke.user) {
    e.innerHTML = sn(
      "Sign in to access Messages",
      "Chat safely with sellers, inspectors, and parts suppliers, attach files, or launch a simulated masked call without revealing phone numbers.",
      `<a href="${k(wn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const n = new URLSearchParams(window.location.search);
  let r = n.get("conv") ? Number(n.get("conv")) : null;
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Context-Linked Communication</span>
        <h1 class="h1" style="margin-top:10px;">Messages &amp; Simulated Masked Calling</h1>
        <p class="muted">Context-linked messaging for listings, inspections, and spare-part requests without exposing personal phone numbers.</p>
      </div>
    </div>
    <div class="chat-shell">
      <div class="card">
        <h2 class="h3">Conversations</h2>
        <div id="conv-list" class="stack"><div class="spinner"></div></div>
      </div>
      <div id="conv-thread" class="card">
        <p class="muted">Select a conversation to view messages.</p>
      </div>
    </div>
  `;
  const a = async () => {
    const o = document.getElementById("conv-list");
    try {
      const d = await ce("/api/conversations");
      if (!d.conversations.length) {
        o.innerHTML = '<p class="small-text muted">No conversations yet. Start one from any vehicle listing.</p>';
        return;
      }
      r || (r = d.conversations[0].id), o.innerHTML = d.conversations.map((f) => {
        const m = f.participant_a_id === ke.user.id ? f.participant_b_name : f.participant_a_name;
        return `
            <button type="button" class="card conv-btn" data-id="${f.id}" style="text-align:left;padding:10px;cursor:pointer;border-color:${f.id === r ? "var(--primary)" : "var(--border)"};">
              <div class="flex-between">
                <strong>${k(m)}</strong>
                ${bt(f.status)}
              </div>
              <div class="small-text muted">${k(f.context_type)} ${f.context_id ? `#${f.context_id}` : ""}</div>
              <div class="small-text muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${k(f.last_message || "")}</div>
            </button>`;
      }).join(""), o.querySelectorAll(".conv-btn").forEach((f) => {
        f.addEventListener("click", () => {
          r = Number(f.dataset.id), l(r);
        });
      }), await l(r);
    } catch (d) {
      o.innerHTML = `<div class="alert alert-danger">${k(d.message)}</div>`;
    }
  }, l = async (o) => {
    const d = document.getElementById("conv-thread");
    d.innerHTML = '<div class="spinner"></div>';
    try {
      const f = await ce(`/api/conversations/${o}`), m = f.conversation, p = m.participant_a_id === ke.user.id ? m.participant_b : m.participant_a, v = m.status === "blocked";
      d.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">${k(p ? p.full_name : "Participant")}</h2>
            <span class="small-text muted">Context: ${k(m.context_type)} ${m.context_id ? `#${m.context_id}` : ""}</span>
          </div>
          <div class="flex-row">
            <button type="button" id="btn-sim-call" class="btn btn-secondary btn-sm" ${v ? "disabled" : ""}>📞 Simulated Masked Call</button>
            <button type="button" id="btn-block-conv" class="btn btn-ghost btn-sm">${v ? "Unblock" : "Block"}</button>
            <button type="button" id="btn-report-conv" class="btn btn-ghost btn-sm">⚑ Report</button>
          </div>
        </div>

        <div class="chat-messages">
          ${f.messages.map((g) => `
              <div class="msg-bubble ${g.is_simulated_call_event ? "call-event" : g.sender_id === ke.user.id ? "mine" : ""}">
                <div class="small-text muted"><strong>${k(g.sender_name)}</strong> • ${Tn(g.created_at)}</div>
                <div>${k(g.body)}</div>
                ${g.attachment_url ? `<div class="small-text" style="margin-top:4px;"><a href="${k(g.attachment_url)}" target="_blank">📎 ${k(g.attachment_name || "Attachment")}</a></div>` : ""}
              </div>`).join("") || '<p class="small-text muted">No messages yet.</p>'}
        </div>

        ${v ? '<div class="alert alert-danger small-text" style="margin-top:10px;">This conversation is blocked. Messaging is disabled.</div>' : `
          <div id="msg-composer-mount" style="margin-top:12px;"></div>`}
      `;
      const b = d.querySelector("#msg-composer-mount");
      if (b) {
        const g = `${m.context_type}${m.context_id ? ` #${m.context_id}` : ""}`;
        qu(
          b,
          Du.createElement(Y$, {
            recipientName: p ? p.full_name : "Participant",
            contextLabel: g,
            placeholder: "Type a message... (try 'Hi, is this motorcycle...')",
            disabled: v,
            onSend: async (y, C) => {
              let L = null;
              C && (L = (await vs(C, "chat_attachment", "conversation", o)).file.id), await ce(`/api/conversations/${o}/messages`, {
                method: "POST",
                body: { body: y, attachment_file_id: L }
              }), await l(o);
            }
          })
        );
      }
      d.querySelector("#btn-sim-call").addEventListener("click", async () => {
        try {
          const y = (await ce(`/api/conversations/${o}/simulate-call`, { method: "POST" })).simulated_call;
          wt("Simulated Masked Call (Academic Demo)", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED CALL ONLY:</strong> ${k(y.disclaimer)}
            </div>
            <p><strong>Session Reference:</strong> <code>${k(y.session_ref)}</code></p>
            <p><strong>Simulated Masked Bridge:</strong> <code>${k(y.masked_bridge_number)}</code></p>
            <p><strong>Status:</strong> ${k(y.status)}</p>
          `), l(o);
        } catch (g) {
          ne(g.message, "error");
        }
      }), d.querySelector("#btn-block-conv").addEventListener("click", async () => {
        try {
          await ce(`/api/conversations/${o}/block?block=${!v}`, { method: "POST" }), ne(v ? "Conversation unblocked." : "Conversation blocked.", "info"), a();
        } catch (g) {
          ne(g.message, "error");
        }
      }), d.querySelector("#btn-report-conv").addEventListener("click", () => {
        wt("Report Conversation", `
          <form id="rep-conv-form" class="form-grid">
            <div class="field full"><label>Reason</label><input name="reason" required placeholder="e.g. Spam or abusive message"/></div>
            <div class="field full"><label>Details</label><textarea name="details" required></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
          </form>
        `, (g) => {
          g.querySelector("#rep-conv-form").addEventListener("submit", async (y) => {
            y.preventDefault();
            const C = new FormData(y.target);
            try {
              await ce("/api/complaints", {
                method: "POST",
                body: { target_type: "conversation", target_id: o, reason: C.get("reason"), details: C.get("details") }
              }), ft(), ne("Report submitted for admin review.", "success");
            } catch (L) {
              ne(L.message, "error");
            }
          });
        });
      });
    } catch (f) {
      d.innerHTML = `<div class="alert alert-danger">${k(f.message)}</div>`;
    }
  };
  await a();
}
const X$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderMessages: Q$
}, Symbol.toStringTag, { value: "Module" }));
function Ev() {
  const e = new URLSearchParams(window.location.search).get("next") || "";
  return e.startsWith("/") && !e.startsWith("//") && e !== "/account" ? e : "/account";
}
function Mv(e) {
  try {
    const n = JSON.parse(e || "[]");
    return Array.isArray(n) ? n : [];
  } catch {
    return [];
  }
}
async function Go(e, n) {
  if (!ke.user) {
    e.innerHTML = `
      <div class="page-header-editorial">
        <div>
          <span class="eyebrow-label"><span class="status-dot"></span> Identity &amp; Role Access</span>
          <h1 class="h1" style="margin-top:10px;">Account Sign In or Registration</h1>
          <p class="muted">Access your garage, inspection bookings, reverse auctions, messages, and role dashboards.</p>
        </div>
      </div>
      <div class="grid grid-2">
        <form id="login-form" class="card form-grid">
          <h2 class="h2 full">Sign In</h2>
          <div class="field full"><label for="login-email">Username or Email</label><input id="login-email" name="email" type="text" placeholder="admin or email@example.com" required /></div>
          <div class="field full"><label for="login-pass">Password</label><input id="login-pass" name="password" type="password" required /></div>
          <div class="field full"><button type="submit" class="btn btn-primary">Sign In</button></div>
          ${ke.publicSettings.enable_demo_role_hint ? `
            <div class="field full">
              <div class="small-text muted" style="margin-bottom:6px;">Quick-fill seeded account username (enter local password):</div>
              <div class="flex-row">
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="aarav.mehta@autosphere.in">Customer</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="rohan.deshmukh@autosphere.in">Seller</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="apex.moto@autosphere.in">Dealer</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="kaveri.spares@autosphere.in">Parts Seller</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="vikram.joshi@autosphere.in">Inspector</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="precision.pitstop@autosphere.in">Garage Partner</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="admin">Admin</button>
              </div>
            </div>` : ""}
        </form>

        <form id="register-form" class="card form-grid">
          <h2 class="h2 full">Create Account</h2>
          <div class="field"><label>Full Name</label><input name="full_name" required /></div>
          <div class="field"><label>Email</label><input name="email" type="email" required /></div>
          <div class="field"><label>Password (min 8 chars)</label><input name="password" type="password" minlength="8" required /></div>
          <div class="field">
            <label>Account Role</label>
            <select name="role">
              <option value="customer">Customer (Buyer / Owner)</option>
              <option value="individual_seller">Individual Vehicle Seller</option>
              <option value="dealer">Registered Vehicle Dealer</option>
              <option value="parts_seller">Spare Parts Seller</option>
              <option value="garage_partner">Garage / Mechanic Partner</option>
            </select>
          </div>
          <div class="field"><label>City</label><input name="city" placeholder="e.g. Pune" /></div>
          <div class="field"><label>State</label><input name="state" placeholder="e.g. Maharashtra" /></div>
          <div class="field full"><label>Phone (stored masked only)</label><input name="phone" placeholder="Optional" /></div>
          <div class="field full"><button type="submit" class="btn btn-primary">Register Account</button></div>
        </form>
      </div>
    `, e.querySelectorAll(".fill-user-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const g = document.getElementById("login-email"), y = document.getElementById("login-pass");
        g && (g.value = b.dataset.u), y == null || y.focus();
      });
    });
    const p = document.getElementById("login-form");
    p.addEventListener("submit", (b) => {
      b.preventDefault(), ot(p, async () => {
        const g = new FormData(p);
        try {
          await ce("/api/auth/login", {
            method: "POST",
            body: { email: g.get("email"), password: g.get("password") }
          }), await Fs(), n(), ne("Signed in successfully!", "success"), window.appNavigate(Ev());
        } catch (y) {
          ne(y.message, "error");
        }
      });
    });
    const v = document.getElementById("register-form");
    v.addEventListener("submit", (b) => {
      b.preventDefault(), ot(v, async () => {
        const g = new FormData(v);
        try {
          await ce("/api/auth/register", {
            method: "POST",
            body: {
              full_name: g.get("full_name"),
              email: g.get("email"),
              password: g.get("password"),
              role: g.get("role"),
              city: g.get("city") || null,
              state: g.get("state") || null,
              phone: g.get("phone") || null
            }
          }), await Fs(), n(), ne("Account created and signed in!", "success"), window.appNavigate(Ev());
        } catch (y) {
          ne(y.message, "error");
        }
      });
    });
    return;
  }
  const r = ke.user, a = ke.profiles.garage_partner, l = ke.profiles.dealer;
  let o = [], d = [];
  try {
    const [p, v] = await Promise.all([
      ce("/api/orders"),
      ce("/api/auth/notifications")
    ]);
    o = p.orders || [], d = v.notifications || [];
  } catch {
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Member Profile &amp; Trust</span>
        <h1 class="h1" style="margin-top:10px;">${k(r.full_name)}</h1>
        <p class="muted">${k(r.email)} • Roles: ${r.roles.map((p) => nt(p, "info", "•")).join(" ")}</p>
        <div class="flex-row" style="margin-top:10px;">${Rv(r.verified_badges)}</div>
      </div>
      <button type="button" id="btn-logout" class="btn btn-secondary">Sign Out</button>
    </div>

    <div class="grid grid-2 section-block">
      <form id="profile-form" class="card form-grid">
        <h2 class="h2 full">Profile &amp; Partner Capabilities</h2>
        <div class="field"><label>Full Name</label><input name="full_name" value="${k(r.full_name)}" required /></div>
        <div class="field"><label>City</label><input name="city" value="${k(r.city || "")}" /></div>
        <div class="field"><label>State</label><input name="state" value="${k(r.state || "")}" /></div>
        <div class="field"><label>Update Phone (masked)</label><input name="phone" placeholder="Leave blank to keep ${k(r.phone_masked || "unset")}" /></div>
        ${l ? `
          <div class="field"><label>Business Name</label><input name="business_name" value="${k(l.business_name)}" /></div>
          <div class="field"><label>GSTIN Reference</label><input name="gstin_ref" value="${k(l.gstin_ref || "")}" /></div>
        ` : ""}
        ${a ? `
          <div class="field"><label>Workshop Name</label><input name="workshop_name" value="${k(a.workshop_name)}" /></div>
          <div class="field">
            <label>Availability</label>
            <select name="availability_status">
              <option value="available" ${a.availability_status === "available" ? "selected" : ""}>Available</option>
              <option value="busy" ${a.availability_status === "busy" ? "selected" : ""}>Busy</option>
              <option value="unavailable" ${a.availability_status === "unavailable" ? "selected" : ""}>Unavailable</option>
            </select>
          </div>
          <div class="field"><label>Capabilities (comma-separated)</label><input name="capabilities" value="${k(Mv(a.capabilities_json).join(", "))}" /></div>
          <div class="field"><label>Service Areas (comma-separated)</label><input name="service_areas" value="${k(Mv(a.service_areas_json).join(", "))}" /></div>
        ` : ""}
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Update Profile</button></div>
      </form>

      <form id="verif-form" class="card form-grid">
        <h2 class="h2 full">Submit Verification Request</h2>
        <p class="small-text muted full">Badges reflect specific checked criteria — never vague "100% verified".</p>
        <div class="field full">
          <label>Verification Badge Type</label>
          <select name="badge_type">
            <option value="identity_verified">Identity verified</option>
            <option value="vehicle_documents_reviewed">Vehicle documents reviewed</option>
            <option value="ownership_evidence_reviewed">Ownership evidence reviewed</option>
            <option value="business_verified">Business verified</option>
            <option value="address_reviewed">Address reviewed</option>
            <option value="authorized_dealer">Authorized dealer</option>
          </select>
        </div>
        <div class="field full"><label>Evidence Summary</label><textarea name="evidence_note" required placeholder="Describe submitted ID, GSTIN, or authorization reference"></textarea></div>
        <div class="field full"><label>Private Evidence File (optional, admin-only access)</label><input id="verif-file" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" /></div>
        <div class="field full"><button type="submit" class="btn btn-secondary btn-sm">Submit for Admin Review</button></div>
        <div class="field full">
          <h3 class="h3">Your Verification Submissions</h3>
          ${ke.verifications.map((p) => `<div class="small-text">${k(p.badge_type)} — ${bt(p.status)} ${p.review_notes ? `(${k(p.review_notes)})` : ""}</div>`).join("") || '<p class="small-text muted">None submitted yet.</p>'}
        </div>
      </form>
    </div>

    <div class="grid grid-2 section-block">
      <div class="card" id="simulated-orders-container">
        <h2 class="h3">Simulated Orders</h2>
        <p class="small-text muted">All orders below are academic prototype simulations.</p>
        <div id="simulated-orders-body"></div>
      </div>

      <div class="card" id="hybrid-payment-records-container">
        <h2 class="h3">Hybrid Payment Records</h2>
        <p class="small-text muted">Linked simulated payment and refund/follow-up status for your orders.</p>
        <div id="hybrid-payment-records-body"></div>
      </div>
    </div>

    <div class="card">
      <h2 class="h3">Notifications (${ke.unreadNotifications} unread)</h2>
      ${d.length ? `
        <div class="stack">
          ${d.slice(0, 10).map(
    (p) => `
            <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
              <div>
                <strong>${k(p.title)}</strong>
                <div class="small-text muted">${k(p.body)} • ${Tn(p.created_at)}</div>
              </div>
              ${p.is_read ? '<span class="small-text muted">Read</span>' : `<button type="button" class="btn btn-ghost btn-sm mark-read-btn" data-id="${p.id}">Mark Read</button>`}
            </div>`
  ).join("")}
        </div>` : '<p class="small-text muted">No notifications.</p>'}
    </div>
  `;
  const f = (p) => ["created_simulated", "confirmed_simulated"].includes(p.order_status) && (p.buyer_id === r.id || Nt("admin")), m = () => {
    const p = document.getElementById("simulated-orders-body"), v = document.getElementById("hybrid-payment-records-body");
    if (!p || !v) return;
    if (!o.length) {
      p.innerHTML = '<p class="small-text muted">No orders recorded yet.</p>', v.innerHTML = '<p class="small-text muted">No hybrid payment records yet.</p>';
      return;
    }
    p.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Order</th><th>Type</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${o.map(
      (g) => `
              <tr>
                <td>#${g.id} • ${k(g.item_summary)}</td>
                <td>${k(g.order_type)}</td>
                <td class="tabular">${xe(g.total_amount)}</td>
                <td>${bt(g.order_status)}</td>
                <td>${f(g) ? `<button type="button" class="btn btn-danger btn-sm cancel-order-btn" data-order-id="${g.id}">Cancel Order</button>` : '<span class="small-text muted">—</span>'}</td>
              </tr>`
    ).join("")}
          </tbody>
        </table>
      </div>`;
    const b = o.filter((g) => g.payment_record);
    b.length ? v.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Simulated Ref</th><th>Order</th><th>Payment</th><th>Order Status</th><th>Action</th></tr></thead>
            <tbody>
              ${b.map((g) => {
      const y = g.payment_record, C = g.order_status === "cancelled" ? y.status === "simulated_paid" ? '<div class="small-text muted" style="margin-top:4px;">Manual refund follow-up required (auto-refund unsupported)</div>' : '<div class="small-text muted" style="margin-top:4px;">No charge settled</div>' : "";
      return `
                  <tr>
                    <td class="mono-tag">${k(y.simulated_ref)}<div class="small-text muted">${k(y.method)}</div></td>
                    <td>#${g.id}<div class="tabular small-text">${xe(y.amount)}</div></td>
                    <td>${bt(y.status)}${C}</td>
                    <td>${bt(g.order_status)}</td>
                    <td>${f(g) ? `<button type="button" class="btn btn-danger btn-sm cancel-order-btn" data-order-id="${g.id}">Cancel Order</button>` : '<span class="small-text muted">—</span>'}</td>
                  </tr>`;
    }).join("")}
            </tbody>
          </table>
        </div>` : v.innerHTML = '<p class="small-text muted">No hybrid payment records yet.</p>', document.querySelectorAll(".cancel-order-btn").forEach((g) => {
      g.addEventListener("click", () => {
        const y = Number(g.dataset.orderId), C = o.find((M) => M.id === y);
        if (!C || !f(C)) return;
        const L = C.payment_record ? C.payment_record.status : "none";
        wt(
          `Cancel Order #${C.id}`,
          `
            <div class="stack">
              <div class="alert alert-danger small-text">
                <strong>Warning:</strong> Cancelling this order is permanent and cannot be undone.
                ${L === "simulated_paid" ? " Automatic refund is not supported; the payment will remain marked 'simulated_paid' for manual follow-up." : ""}
              </div>
              <div class="small-text">
                <div><strong>Order:</strong> #${C.id} • ${k(C.item_summary)}</div>
                <div><strong>Total:</strong> ${xe(C.total_amount)}</div>
                <div><strong>Order Status:</strong> ${k(C.order_status)}</div>
                <div><strong>Payment Status:</strong> ${k(L)}</div>
              </div>
              <form id="cancel-order-form" class="form-grid">
                <div class="field full">
                  <label for="cancel-reason">Cancellation Reason (optional)</label>
                  <input id="cancel-reason" name="reason" maxlength="400" placeholder="e.g. Changed mind / ordered by mistake" />
                </div>
                <div id="cancel-order-err" class="alert alert-danger small-text full hidden" role="alert"></div>
                <div class="field full flex-row" style="justify-content:flex-end;">
                  <button type="button" id="cancel-modal-dismiss" class="btn btn-secondary btn-sm">Keep Order</button>
                  <button type="submit" class="btn btn-danger btn-sm">Confirm Cancel Order</button>
                </div>
              </form>
            </div>
          `,
          (M) => {
            var S;
            (S = M.querySelector("#cancel-modal-dismiss")) == null || S.addEventListener("click", ft);
            const N = M.querySelector("#cancel-order-form"), x = M.querySelector("#cancel-order-err");
            N.addEventListener("submit", (T) => {
              T.preventDefault(), x.classList.add("hidden"), ot(N, async () => {
                const E = new FormData(N);
                try {
                  const R = await ce(`/api/orders/${C.id}/cancel`, {
                    method: "POST",
                    body: { reason: E.get("reason") || null }
                  });
                  o = (await ce("/api/orders")).orders || [], m(), ft(), ne(R.refund_notice || `Order #${C.id} cancelled.`, "info");
                } catch (R) {
                  x.textContent = R.message, x.classList.remove("hidden"), ne(R.message, "error");
                }
              });
            });
          }
        );
      });
    });
  };
  m(), document.getElementById("btn-logout").addEventListener("click", async () => {
    try {
      await ce("/api/auth/logout", { method: "POST" }), await Fs(), n(), ne("Signed out.", "info"), window.appNavigate("/");
    } catch (p) {
      ne(p.message, "error");
    }
  }), document.getElementById("profile-form").addEventListener("submit", async (p) => {
    p.preventDefault();
    const v = new FormData(p.target), b = {
      full_name: v.get("full_name"),
      city: v.get("city") || null,
      state: v.get("state") || null,
      phone: v.get("phone") || null,
      business_name: v.get("business_name") || null,
      gstin_ref: v.get("gstin_ref") || null,
      workshop_name: v.get("workshop_name") || null,
      availability_status: v.get("availability_status") || null,
      capabilities: v.get("capabilities") ? String(v.get("capabilities")).split(",").map((g) => g.trim()).filter(Boolean) : null,
      service_areas: v.get("service_areas") ? String(v.get("service_areas")).split(",").map((g) => g.trim()).filter(Boolean) : null
    };
    try {
      await ce("/api/auth/profile", { method: "PUT", body: b }), await Fs(), n(), ne("Profile updated!", "success"), Go(e, n);
    } catch (g) {
      ne(g.message, "error");
    }
  }), document.getElementById("verif-form").addEventListener("submit", async (p) => {
    p.preventDefault();
    const v = new FormData(p.target), b = document.getElementById("verif-file");
    try {
      let g = null;
      b.files && b.files[0] && (g = (await vs(b.files[0], "private_doc", "verification")).file.id), await ce("/api/auth/verifications", {
        method: "POST",
        body: { badge_type: v.get("badge_type"), evidence_note: v.get("evidence_note"), evidence_file_id: g }
      }), await Fs(), ne("Verification submitted for admin review!", "success"), Go(e, n);
    } catch (g) {
      ne(g.message, "error");
    }
  }), e.querySelectorAll(".mark-read-btn").forEach((p) => {
    p.addEventListener("click", async () => {
      try {
        await ce(`/api/auth/notifications/${p.dataset.id}/read`, { method: "POST" }), await Fs(), n(), Go(e, n);
      } catch (v) {
        ne(v.message, "error");
      }
    });
  });
}
const Z$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderAccount: Go
}, Symbol.toStringTag, { value: "Module" }));
async function J$(e) {
  if (!Nt("individual_seller", "dealer", "admin")) {
    e.innerHTML = kl("individual_seller, dealer, or admin");
    return;
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Vehicle Listing Operations</span>
        <h1 class="h1" style="margin-top:10px;">Seller / Dealer Workspace</h1>
        <p class="muted">Submit motorcycle listings for admin review, attach private ownership docs safely, and manage active listings.</p>
      </div>
      <button type="button" id="btn-new-listing" class="btn btn-primary">+ Submit Vehicle Listing</button>
    </div>
    <div id="seller-listings-root"><div class="spinner"></div></div>
  `;
  const n = async () => {
    const r = document.getElementById("seller-listings-root");
    try {
      const a = await ce("/api/listings/mine");
      if (!a.items.length) {
        r.innerHTML = '<div class="state-box"><p>No listings submitted yet. Click "+ Submit Vehicle Listing" above.</p></div>';
        return;
      }
      r.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID &amp; Vehicle</th><th>Price</th><th>Listing State</th><th>Doc Review</th><th>Actions</th></tr></thead>
            <tbody>
              ${a.items.map(
        (l) => `
                <tr>
                  <td><a href="/listings/${l.id}" data-link><strong>#${l.id} ${k(l.vehicle.year)} ${k(l.vehicle.make)} ${k(l.vehicle.model)}</strong></a></td>
                  <td class="tabular">${xe(l.asking_price)}</td>
                  <td>${bt(l.listing_state)}</td>
                  <td>${bt(l.document_review_state)}</td>
                  <td class="flex-row">
                    ${l.listing_state === "approved" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${l.id}" data-state="paused">Pause</button>` : ""}
                    ${l.listing_state === "paused" || l.listing_state === "rejected" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${l.id}" data-state="pending_review">Resubmit</button>` : ""}
                    ${l.listing_state !== "sold" && l.listing_state !== "rejected" ? `<button type="button" class="btn btn-ghost btn-sm mod-own-btn" data-id="${l.id}" data-state="sold">Mark Sold</button>` : ""}
                  </td>
                </tr>`
      ).join("")}
            </tbody>
          </table>
        </div>`, r.querySelectorAll(".mod-own-btn").forEach((l) => {
        l.addEventListener("click", async () => {
          try {
            await ce(`/api/listings/${l.dataset.id}/moderate`, {
              method: "PATCH",
              body: { listing_state: l.dataset.state }
            }), ne(`Listing updated to ${l.dataset.state}.`, "success"), n();
          } catch (o) {
            ne(o.message, "error");
          }
        });
      });
    } catch (a) {
      r.innerHTML = `<div class="alert alert-danger">${k(a.message)}</div>`;
    }
  };
  document.getElementById("btn-new-listing").addEventListener("click", () => {
    wt("Submit Motorcycle Listing (Requires Admin Review)", `
      <form id="create-listing-form" class="form-grid">
        <input type="hidden" name="category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label>Year</label><input name="year" type="number" min="1980" max="2027" value="2022" required/></div>
        <div class="field"><label>Make</label><input name="make" required placeholder="e.g. KTM"/></div>
        <div class="field"><label>Model</label><input name="model" required placeholder="e.g. 390 Duke"/></div>
        <div class="field"><label>Variant</label><input name="variant" placeholder="e.g. BS6 Quickshifter+"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" min="0" value="8400" required/></div>
        <div class="field"><label>Fuel</label><input name="fuel_type" value="Petrol" required/></div>
        <div class="field"><label>Transmission</label><input name="transmission" value="Manual" required/></div>
        <div class="field"><label>Asking Price (₹)</label><input name="asking_price" type="number" min="1000" value="245000" required/></div>
        <div class="field"><label>City</label><input name="city" value="${k(ke.user.city || "Pune")}" required/></div>
        <div class="field"><label>State</label><input name="state" value="${k(ke.user.state || "Maharashtra")}" required/></div>
        <div class="field"><label>Masked Reg Prefix</label><input name="reg_prefix_masked" placeholder="e.g. MH-12-XX"/></div>
        <div class="field full"><label>Description</label><textarea name="description" required minlength="10" placeholder="Service history, ownership count, tyre condition..."></textarea></div>
        <div class="field"><label>Public Photo (JPG/PNG/WEBP)</label><input id="lst-photo" type="file" accept="image/jpeg,image/png,image/webp"/></div>
        <div class="field"><label>Private RC/Ownership Doc (Never Public)</label><input id="lst-priv" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Submit Listing</button></div>
      </form>
    `, (r) => {
      r.querySelector("#create-listing-form").addEventListener("submit", async (a) => {
        a.preventDefault(), await ot(a.target, async () => {
          const l = new FormData(a.target);
          try {
            const o = [], d = [], f = r.querySelector("#lst-photo").files[0], m = r.querySelector("#lst-priv").files[0];
            f && o.push((await vs(f, "public_listing", "listing")).file.id), m && d.push((await vs(m, "private_doc", "listing")).file.id);
            const p = await ce("/api/listings", {
              method: "POST",
              body: {
                category: l.get("category"),
                year: Number(l.get("year")),
                make: l.get("make"),
                model: l.get("model"),
                variant: l.get("variant") || null,
                odometer_km: Number(l.get("odometer_km")),
                fuel_type: l.get("fuel_type"),
                transmission: l.get("transmission"),
                asking_price: Number(l.get("asking_price")),
                city: l.get("city"),
                state: l.get("state"),
                reg_prefix_masked: l.get("reg_prefix_masked") || null,
                description: l.get("description"),
                gallery_file_ids: o,
                private_doc_file_ids: d
              }
            });
            ft(), ne(`Listing #${p.listing.id} submitted (${p.listing.listing_state})!`, "success"), n();
          } catch (o) {
            ne(o.message, "error");
          }
        });
      });
    });
  }), await n();
}
async function eC(e) {
  if (!Nt("parts_seller", "admin")) {
    e.innerHTML = kl("parts_seller or admin");
    return;
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Spare Parts Inventory</span>
        <h1 class="h1" style="margin-top:10px;">Parts Seller Workspace</h1>
        <p class="muted">Publish spare-part inventory with fitment metadata and quote open Reverse Auction buyer requests.</p>
      </div>
      <a href="/reverse-auction" data-link class="btn btn-primary">Open Reverse Auction Quotes</a>
    </div>

    <form id="add-part-listing-form" class="card form-grid section-block">
      <h2 class="h2 full">Create New Spare Part Listing</h2>
      <div class="field"><label>Part Name</label><input name="name" required placeholder="e.g. Ceramic Front Brake Pad Set"/></div>
      <div class="field"><label>Category</label><input name="category" required value="Brakes"/></div>
      <div class="field"><label>System Zone</label><select name="system_zone"><option value="brakes">Brakes</option><option value="engine">Engine</option><option value="filters_fluids">Filters &amp; Fluids</option><option value="suspension">Suspension</option><option value="electrical">Electrical</option><option value="transmission">Transmission</option><option value="body">Body</option></select></div>
      <div class="field"><label>Brand</label><input name="brand" required placeholder="e.g. Bosch, TVS Girling"/></div>
      <div class="field"><label>OEM Part Number</label><input name="oem_number" placeholder="e.g. 55810M75J00"/></div>
      <div class="field"><label>Condition</label><select name="condition"><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
      <input type="hidden" name="vehicle_category" value="bike"/>
      <div class="field"><label>Vehicle Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
      <div class="field"><label>Compatible Make</label><input name="fitment_make" required placeholder="e.g. KTM, Royal Enfield"/></div>
      <div class="field"><label>Compatible Model</label><input name="fitment_model" required placeholder="e.g. 390 Duke, Classic 350"/></div>
      <div class="field"><label>Fitment Confidence</label><select name="fitment_confidence"><option value="confirmed_fit">Confirmed fit</option><option value="possible_match">Possible match</option></select></div>
      <div class="field"><label>Year From</label><input name="year_from" type="number" value="2018" required/></div>
      <div class="field"><label>Year To</label><input name="year_to" type="number" value="2025" required/></div>
      <div class="field"><label>Price (₹)</label><input name="price" type="number" min="1" required value="1850"/></div>
      <div class="field"><label>Stock Qty</label><input name="stock_qty" type="number" min="0" required value="8"/></div>
      <div class="field"><label>Warranty Terms</label><input name="warranty_terms" required value="6 months manufacturer warranty"/></div>
      <div class="field"><label>Return Terms</label><input name="return_terms" required value="7-day unused box return"/></div>
      <div class="field"><label>Seller Location</label><input name="location" required value="${k(ke.user.city || "Pune")}"/></div>
      <div class="field" style="justify-content:center;"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_safety_critical" style="width:auto;"/> Safety-Critical Part</label></div>
      <div class="field full"><button type="submit" class="btn btn-primary">Publish Spare Part Listing</button></div>
    </form>
  `, document.getElementById("add-part-listing-form").addEventListener("submit", async (n) => {
    n.preventDefault(), await ot(n.target, async () => {
      const r = new FormData(n.target);
      try {
        await ce("/api/parts/listings", {
          method: "POST",
          body: {
            name: r.get("name"),
            category: r.get("category"),
            system_zone: r.get("system_zone"),
            brand: r.get("brand"),
            oem_number: r.get("oem_number") || null,
            condition: r.get("condition"),
            vehicle_category: r.get("vehicle_category"),
            fitment_make: r.get("fitment_make"),
            fitment_model: r.get("fitment_model"),
            fitment_confidence: r.get("fitment_confidence"),
            year_from: Number(r.get("year_from")),
            year_to: Number(r.get("year_to")),
            price: Number(r.get("price")),
            stock_qty: Number(r.get("stock_qty")),
            warranty_terms: r.get("warranty_terms"),
            return_terms: r.get("return_terms"),
            location: r.get("location"),
            is_safety_critical: r.get("is_safety_critical") === "on"
          }
        }), ne("Part listing published!", "success"), n.target.reset();
      } catch (a) {
        ne(a.message, "error");
      }
    });
  });
}
async function tC(e) {
  if (!Nt("inspector", "garage_partner", "admin")) {
    e.innerHTML = kl("inspector, garage_partner, or admin");
    return;
  }
  let n;
  try {
    n = await ce("/api/inspections/bookings?scope=assigned");
  } catch (a) {
    e.innerHTML = `<div class="alert alert-danger">${k(a.message)}</div>`;
    return;
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Inspection &amp; Workshop Queue</span>
        <h1 class="h1" style="margin-top:10px;">Inspector &amp; Garage Partner Queue</h1>
        <p class="muted">Accept/reject assigned PPI slots, record 12-section checklist findings &amp; photo evidence, or log provider-verified garage service records.</p>
      </div>
      <a href="/inspections" data-link class="btn btn-primary">Open Inspection Workbench</a>
    </div>
    <div class="table-wrap section-block">
      <table>
        <thead><tr><th>Booking</th><th>Vehicle</th><th>Location</th><th>Acceptance</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${n.bookings.map(
    (a) => `
            <tr>
              <td>#${a.id}</td>
              <td>${k(a.year)} ${k(a.make)} ${k(a.model)}</td>
              <td>${k(a.location)}</td>
              <td>${bt(a.acceptance_state || "assigned")}</td>
              <td>${bt(a.status)}</td>
              <td><a href="/inspections?booking=${a.id}" data-link class="btn btn-secondary btn-sm">Open Checklist</a></td>
            </tr>`
  ).join("") || '<tr><td colspan="6" class="muted">No assignments currently queued for your account.</td></tr>'}
        </tbody>
      </table>
    </div>
    ${Nt("garage_partner", "admin") ? `
      <form id="pv-service-form" class="card form-grid">
        <h2 class="h2 full">Log Provider-Verified Service Record (For Customer Garage Vehicle)</h2>
        <div class="field"><label>Garage Vehicle ID</label><input name="garage_vehicle_id" type="number" min="1" required/></div>
        <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="30000"/></div>
        <div class="field"><label>Workshop Name</label><input name="workshop_name" required value="${k(ke.profiles.garage_partner ? ke.profiles.garage_partner.workshop_name : ke.user.full_name)}"/></div>
        <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" min="0" required value="3200"/></div>
        <div class="field full"><label>Verified Work Performed</label><textarea name="work_performed" required></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Record Provider-Verified Service</button></div>
      </form>` : ""}
  `;
  const r = document.getElementById("pv-service-form");
  r && r.addEventListener("submit", async (a) => {
    a.preventDefault(), await ot(r, async () => {
      const l = new FormData(a.target);
      try {
        await ce(`/api/garage/vehicles/${l.get("garage_vehicle_id")}/services/provider-verified`, {
          method: "POST",
          body: {
            service_date: l.get("service_date"),
            odometer_km: Number(l.get("odometer_km")),
            workshop_name: l.get("workshop_name"),
            work_performed: l.get("work_performed"),
            total_cost: Number(l.get("total_cost"))
          }
        }), ne("Provider-verified service record saved!", "success"), a.target.reset();
      } catch (o) {
        ne(o.message, "error");
      }
    });
  });
}
async function nC(e) {
  if (!Nt("admin")) {
    e.innerHTML = kl("admin");
    return;
  }
  let n = "listings";
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Platform Governance</span>
        <h1 class="h1" style="margin-top:10px;">Admin Operations Dashboard</h1>
        <p class="muted">User/role management, verification approvals, listing moderation, PPI assignment &amp; report review, complaints, configurable commissions, and audit logs.</p>
      </div>
    </div>
    <div id="admin-kpis" class="kpi-grid section-block"><div class="spinner"></div></div>
    <div class="tabs" role="tablist">
      <button type="button" class="tab-btn active" data-tab="listings">Listings</button>
      <button type="button" class="tab-btn" data-tab="inspections">Inspections</button>
      <button type="button" class="tab-btn" data-tab="verifications">Verifications</button>
      <button type="button" class="tab-btn" data-tab="users">Users &amp; Roles</button>
      <button type="button" class="tab-btn" data-tab="complaints">Complaints</button>
      <button type="button" class="tab-btn" data-tab="settings">Fees &amp; Commissions</button>
      <button type="button" class="tab-btn" data-tab="audit">Audit Logs</button>
    </div>
    <div id="admin-tab-body"><div class="spinner"></div></div>
  `;
  const r = async () => {
    try {
      const l = (await ce("/api/admin/overview")).overview;
      document.getElementById("admin-kpis").innerHTML = `
        <div class="kpi-card"><div class="kpi-label">Total Users</div><div class="kpi-value">${l.total_users}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Listings</div><div class="kpi-value">${l.listings_by_state.pending_review || 0}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Verifications</div><div class="kpi-value">${l.pending_verifications}</div></div>
        <div class="kpi-card"><div class="kpi-label">Simulated Orders</div><div class="kpi-value">${l.simulated_orders_count} (${xe(l.simulated_gross_volume)})</div></div>
        <div class="kpi-card"><div class="kpi-label">Open Complaints</div><div class="kpi-value">${l.open_complaints}</div></div>
      `;
    } catch (l) {
      document.getElementById("admin-kpis").innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${k(l.message)}</div>`;
    }
  }, a = async () => {
    const l = document.getElementById("admin-tab-body");
    l.innerHTML = '<div class="spinner"></div>';
    try {
      if (n === "listings") {
        const o = await ce("/api/admin/listings");
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Listing</th><th>Seller</th><th>Price</th><th>State</th><th>Docs</th><th>Actions</th></tr></thead>
              <tbody>
                ${o.items.map(
          (d) => `
                  <tr>
                    <td><a href="/listings/${d.id}" data-link>#${d.id} ${k(d.vehicle.year)} ${k(d.vehicle.make)} ${k(d.vehicle.model)}</a></td>
                    <td>${k(d.seller.display_name)}</td>
                    <td class="tabular">${xe(d.asking_price)}</td>
                    <td>${bt(d.listing_state)}</td>
                    <td>${bt(d.document_review_state)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-lst-btn" data-id="${d.id}" data-state="approved" data-doc="reviewed">Approve + Docs Reviewed</button>
                      <button type="button" class="btn btn-danger btn-sm adm-lst-btn" data-id="${d.id}" data-state="rejected" data-doc="flagged">Reject</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-lst-btn" data-id="${d.id}" data-state="paused">Pause</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, l.querySelectorAll(".adm-lst-btn").forEach((d) => {
          d.addEventListener("click", async () => {
            try {
              await ce(`/api/listings/${d.dataset.id}/moderate`, {
                method: "PATCH",
                body: {
                  listing_state: d.dataset.state,
                  document_review_state: d.dataset.doc || null,
                  review_notes: `Admin set state=${d.dataset.state}`
                }
              }), ne(`Listing #${d.dataset.id} -> ${d.dataset.state}`, "success"), await r(), a();
            } catch (f) {
              ne(f.message, "error");
            }
          });
        });
      } else if (n === "inspections") {
        const [o, d] = await Promise.all([
          ce("/api/inspections/bookings?scope=all"),
          ce("/api/inspections/workforce")
        ]), f = [
          ...d.inspectors.map((m) => ({ id: m.id, type: "inspector", label: `[Inspector] ${m.full_name} (${m.city || "Any"})` })),
          ...d.garage_partners.map((m) => ({ id: m.id, type: "garage_partner", label: `[Garage] ${m.workshop_name} (${m.city || "Any"})` }))
        ];
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Booking</th><th>Vehicle &amp; Customer</th><th>Status</th><th>Assign Inspector / Partner</th><th>Report Review</th></tr></thead>
              <tbody>
                ${o.bookings.map(
          (m) => `
                  <tr>
                    <td><a href="/inspections?booking=${m.id}" data-link>#${m.id}</a></td>
                    <td>${k(m.year)} ${k(m.make)} ${k(m.model)}<div class="small-text muted">${k(m.customer_name)} • ${k(m.location)}</div></td>
                    <td>${bt(m.status)}</td>
                    <td>
                      <div class="flex-row">
                        <select class="wf-select" data-bid="${m.id}" aria-label="Select assignee for booking #${m.id}">
                          ${f.map((p) => {
            const v = Number(m.assignee_user_id) === Number(p.id) && m.assignee_type === p.type;
            return `<option value="${p.id}:${p.type}" ${v ? "selected" : ""}>${k(p.label)}</option>`;
          }).join("")}
                        </select>
                        <button type="button" class="btn btn-secondary btn-sm adm-assign-btn" data-bid="${m.id}">Assign</button>
                      </div>
                    </td>
                    <td class="flex-row">
                      ${m.status === "submitted" ? `
                        <button type="button" class="btn btn-success btn-sm adm-rev-btn" data-bid="${m.id}" data-status="approved">Approve Report</button>
                        <button type="button" class="btn btn-danger btn-sm adm-rev-btn" data-bid="${m.id}" data-status="revision_required">Request Revision</button>
                      ` : `<a href="/inspections?booking=${m.id}" data-link class="btn btn-ghost btn-sm">View</a>`}
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, l.querySelectorAll(".adm-assign-btn").forEach((m) => {
          m.addEventListener("click", async () => {
            await ot(m, async () => {
              const p = l.querySelector(`.wf-select[data-bid="${m.dataset.bid}"]`);
              if (!p || !p.value) {
                ne("No inspector or garage partner available to assign.", "error");
                return;
              }
              const [v, b] = p.value.split(":");
              try {
                await ce(`/api/inspections/bookings/${m.dataset.bid}/assign`, {
                  method: "POST",
                  body: { assignee_user_id: Number(v), assignee_type: b }
                }), ne(`Booking #${m.dataset.bid} assigned!`, "success"), a();
              } catch (g) {
                ne(g.message, "error");
              }
            });
          });
        }), l.querySelectorAll(".adm-rev-btn").forEach((m) => {
          m.addEventListener("click", async () => {
            try {
              await ce(`/api/inspections/bookings/${m.dataset.bid}/review`, {
                method: "POST",
                body: { review_status: m.dataset.status, review_notes: `Admin review decision: ${m.dataset.status}` }
              }), ne(`Report #${m.dataset.bid} marked ${m.dataset.status}!`, "success"), a();
            } catch (p) {
              ne(p.message, "error");
            }
          });
        });
      } else if (n === "verifications") {
        const o = await ce("/api/admin/verifications");
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Badge Type</th><th>Evidence</th><th>Status</th><th>Decision</th></tr></thead>
              <tbody>
                ${o.verifications.map(
          (d) => `
                  <tr>
                    <td><strong>${k(d.user_name)}</strong><div class="small-text muted">${k(d.user_email)}</div></td>
                    <td>${nt(d.badge_type.replaceAll("_", " "), "info", "•")}</td>
                    <td class="small-text">${k(d.evidence_note || "")} ${d.evidence_url ? `<a href="${k(d.evidence_url)}" target="_blank">[File]</a>` : ""}</td>
                    <td>${bt(d.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-ver-btn" data-id="${d.id}" data-status="approved">Approve</button>
                      <button type="button" class="btn btn-danger btn-sm adm-ver-btn" data-id="${d.id}" data-status="rejected">Reject</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, l.querySelectorAll(".adm-ver-btn").forEach((d) => {
          d.addEventListener("click", async () => {
            try {
              await ce(`/api/admin/verifications/${d.dataset.id}`, {
                method: "PATCH",
                body: { status: d.dataset.status, review_notes: `Reviewed by admin (${d.dataset.status})` }
              }), ne("Verification decision saved!", "success"), await r(), a();
            } catch (f) {
              ne(f.message, "error");
            }
          });
        });
      } else if (n === "users") {
        const o = await ce("/api/admin/users");
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Roles</th><th>Verified Badges</th><th>Manage Roles</th></tr></thead>
              <tbody>
                ${o.users.map(
          (d) => `
                  <tr>
                    <td><strong>${k(d.full_name)}</strong><div class="small-text muted">${k(d.email)}</div></td>
                    <td>${d.roles.map((f) => nt(f, "info", "•")).join(" ")}</td>
                    <td>${d.verified_badges.map((f) => nt(f, "success", "✓")).join(" ") || "—"}</td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm adm-role-btn" data-uid="${d.id}" data-roles="${k(d.roles.join(","))}" data-active="${d.is_active}">Edit Roles</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, l.querySelectorAll(".adm-role-btn").forEach((d) => {
          d.addEventListener("click", () => {
            const f = d.dataset.roles.split(","), m = ["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"];
            wt(`Manage Roles for User #${d.dataset.uid}`, `
              <form id="adm-role-form" class="stack">
                ${m.map(
              (p) => `<label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="roles" value="${p}" ${f.includes(p) ? "checked" : ""} style="width:auto;"/> ${p}</label>`
            ).join("")}
                <label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_active" ${d.dataset.active === "true" ? "checked" : ""} style="width:auto;"/> Account Active</label>
                <button type="submit" class="btn btn-primary btn-sm">Save Roles</button>
              </form>
            `, (p) => {
              p.querySelector("#adm-role-form").addEventListener("submit", async (v) => {
                v.preventDefault(), await ot(v.target, async () => {
                  const b = Array.from(p.querySelectorAll('input[name="roles"]:checked')).map((y) => y.value), g = p.querySelector('input[name="is_active"]').checked;
                  try {
                    await ce(`/api/admin/users/${d.dataset.uid}/roles`, {
                      method: "PATCH",
                      body: { roles: b, is_active: g }
                    }), ft(), ne("User roles updated!", "success"), a();
                  } catch (y) {
                    ne(y.message, "error");
                  }
                });
              });
            });
          });
        });
      } else if (n === "complaints") {
        const o = await ce("/api/admin/complaints");
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID &amp; Target</th><th>Reporter</th><th>Reason &amp; Details</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${o.complaints.map(
          (d) => `
                  <tr>
                    <td>#${d.id} (${k(d.target_type)} #${d.target_id})</td>
                    <td>${k(d.reporter_name)}</td>
                    <td><strong>${k(d.reason)}</strong><div class="small-text muted">${k(d.details)}</div></td>
                    <td>${bt(d.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-comp-btn" data-id="${d.id}" data-status="resolved">Resolve</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-comp-btn" data-id="${d.id}" data-status="dismissed">Dismiss</button>
                    </td>
                  </tr>`
        ).join("") || '<tr><td colspan="5" class="muted">No complaints filed.</td></tr>'}
              </tbody>
            </table>
          </div>`, l.querySelectorAll(".adm-comp-btn").forEach((d) => {
          d.addEventListener("click", async () => {
            try {
              await ce(`/api/admin/complaints/${d.dataset.id}`, {
                method: "PATCH",
                body: { status: d.dataset.status, resolution_notes: `Admin marked ${d.dataset.status}` }
              }), ne("Complaint updated!", "success"), await r(), a();
            } catch (f) {
              ne(f.message, "error");
            }
          });
        });
      } else if (n === "settings") {
        const [o, d] = await Promise.all([ce("/api/admin/settings"), ce("/api/orders?scope=all")]), f = Object.fromEntries(o.settings.map((m) => [m.key, m.value]));
        l.innerHTML = `
          <form id="adm-settings-form" class="card form-grid section-block">
            <h2 class="h3 full">Configurable Prototype Pricing &amp; Commission Rates</h2>
            <div class="field"><label>Platform Title</label><input name="platform_title" value="${k(f.platform_title || "")}" /></div>
            <div class="field"><label>Bike PPI Fee (₹)</label><input name="inspection_fee_bike" type="number" value="${k(f.inspection_fee_bike || 699)}" /></div>
            <div class="field"><label>Parts Commission Rate (0-0.5)</label><input name="parts_commission_rate" type="number" step="0.01" value="${k(f.parts_commission_rate || 0.05)}" /></div>
            <div class="field"><label>Inspection Commission Rate (0-0.5)</label><input name="inspection_commission_rate" type="number" step="0.01" value="${k(f.inspection_commission_rate || 0.15)}" /></div>
            <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Save Configuration</button></div>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Simulated Order</th><th>Gross</th><th>Commission</th><th>Settlement</th><th>Action</th></tr></thead>
              <tbody>
                ${d.orders.map(
          (m) => `
                  <tr>
                    <td>#${m.id} • ${k(m.item_summary)}</td>
                    <td class="tabular">${xe(m.total_amount)}</td>
                    <td class="tabular">${xe(m.commission_amount)} (${Math.round(m.commission_rate * 100)}%)</td>
                    <td>${m.commission_record ? bt(m.commission_record.settlement_status) : "—"}</td>
                    <td>${m.commission_record && m.commission_record.settlement_status === "simulated_pending" ? `<button type="button" class="btn btn-secondary btn-sm adm-settle-btn" data-cid="${m.commission_record.id}">Mark Simulated Settled</button>` : "—"}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, l.querySelector("#adm-settings-form").addEventListener("submit", async (m) => {
          m.preventDefault(), await ot(m.target, async () => {
            const p = new FormData(m.target);
            try {
              await ce("/api/admin/settings", {
                method: "PUT",
                body: {
                  platform_title: p.get("platform_title"),
                  inspection_fee_bike: Number(p.get("inspection_fee_bike")),
                  parts_commission_rate: Number(p.get("parts_commission_rate")),
                  inspection_commission_rate: Number(p.get("inspection_commission_rate"))
                }
              }), await Fs(), ne("Platform settings updated!", "success");
            } catch (v) {
              ne(v.message, "error");
            }
          });
        }), l.querySelectorAll(".adm-settle-btn").forEach((m) => {
          m.addEventListener("click", async () => {
            try {
              await ce(`/api/admin/commissions/${m.dataset.cid}/settle`, { method: "POST" }), ne("Simulated settlement recorded!", "success"), a();
            } catch (p) {
              ne(p.message, "error");
            }
          });
        });
      } else if (n === "audit") {
        const o = await ce("/api/admin/audit-logs");
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>Metadata</th></tr></thead>
              <tbody>
                ${o.audit_logs.map(
          (d) => `
                  <tr>
                    <td class="small-text">${Tn(d.created_at)}</td>
                    <td>${k(d.actor_name || "System")} (${k(d.actor_role || "")})</td>
                    <td><code>${k(d.action)}</code></td>
                    <td>${k(d.target_type)} ${d.target_id ? `#${d.target_id}` : ""}</td>
                    <td class="small-text muted">${k(JSON.stringify(d.metadata))}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`;
      }
    } catch (o) {
      l.innerHTML = `<div class="alert alert-danger">${k(o.message)}</div>`;
    }
  };
  e.querySelectorAll(".tab-btn").forEach((l) => {
    l.addEventListener("click", () => {
      e.querySelectorAll(".tab-btn").forEach((o) => o.classList.remove("active")), l.classList.add("active"), n = l.dataset.tab, a();
    });
  }), await r(), await a();
}
const jo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderAdminDashboard: nC,
  renderInspectorDashboard: tC,
  renderPartsSellerDashboard: eC,
  renderSellerDashboard: J$
}, Symbol.toStringTag, { value: "Module" })), sC = {
  layout: {
    ProjectionNode: XS,
    Lifecycle: I$
  }
}, rC = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  layout: sC
}, Symbol.toStringTag, { value: "Module" }));
