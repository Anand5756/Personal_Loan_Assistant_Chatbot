function gm(o, s) {
  for (var a = 0; a < s.length; a++) {
    const c = s[a];
    if (typeof c != "string" && !Array.isArray(c)) {
      for (const d in c)
        if (d !== "default" && !(d in o)) {
          const f = Object.getOwnPropertyDescriptor(c, d);
          f &&
            Object.defineProperty(
              o,
              d,
              f.get ? f : { enumerable: !0, get: () => c[d] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(o, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const s = document.createElement("link").relList;
  if (s && s.supports && s.supports("modulepreload")) return;
  for (const d of document.querySelectorAll('link[rel="modulepreload"]')) c(d);
  new MutationObserver((d) => {
    for (const f of d)
      if (f.type === "childList")
        for (const x of f.addedNodes)
          x.tagName === "LINK" && x.rel === "modulepreload" && c(x);
  }).observe(document, { childList: !0, subtree: !0 });
  function a(d) {
    const f = {};
    return (
      d.integrity && (f.integrity = d.integrity),
      d.referrerPolicy && (f.referrerPolicy = d.referrerPolicy),
      d.crossOrigin === "use-credentials"
        ? (f.credentials = "include")
        : d.crossOrigin === "anonymous"
        ? (f.credentials = "omit")
        : (f.credentials = "same-origin"),
      f
    );
  }
  function c(d) {
    if (d.ep) return;
    d.ep = !0;
    const f = a(d);
    fetch(d.href, f);
  }
})();
function wd(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default")
    ? o.default
    : o;
}
var xa = { exports: {} },
  eo = {},
  Sa = { exports: {} },
  me = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Bc;
function vm() {
  if (Bc) return me;
  Bc = 1;
  var o = Symbol.for("react.element"),
    s = Symbol.for("react.portal"),
    a = Symbol.for("react.fragment"),
    c = Symbol.for("react.strict_mode"),
    d = Symbol.for("react.profiler"),
    f = Symbol.for("react.provider"),
    x = Symbol.for("react.context"),
    v = Symbol.for("react.forward_ref"),
    C = Symbol.for("react.suspense"),
    P = Symbol.for("react.memo"),
    N = Symbol.for("react.lazy"),
    M = Symbol.iterator;
  function A(y) {
    return y === null || typeof y != "object"
      ? null
      : ((y = (M && y[M]) || y["@@iterator"]),
        typeof y == "function" ? y : null);
  }
  var V = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    q = Object.assign,
    j = {};
  function O(y, T, X) {
    (this.props = y),
      (this.context = T),
      (this.refs = j),
      (this.updater = X || V);
  }
  (O.prototype.isReactComponent = {}),
    (O.prototype.setState = function (y, T) {
      if (typeof y != "object" && typeof y != "function" && y != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, y, T, "setState");
    }),
    (O.prototype.forceUpdate = function (y) {
      this.updater.enqueueForceUpdate(this, y, "forceUpdate");
    });
  function re() {}
  re.prototype = O.prototype;
  function ce(y, T, X) {
    (this.props = y),
      (this.context = T),
      (this.refs = j),
      (this.updater = X || V);
  }
  var ue = (ce.prototype = new re());
  (ue.constructor = ce), q(ue, O.prototype), (ue.isPureReactComponent = !0);
  var le = Array.isArray,
    de = Object.prototype.hasOwnProperty,
    ge = { current: null },
    ne = { key: !0, ref: !0, __self: !0, __source: !0 };
  function U(y, T, X) {
    var J,
      fe = {},
      he = null,
      ie = null;
    if (T != null)
      for (J in (T.ref !== void 0 && (ie = T.ref),
      T.key !== void 0 && (he = "" + T.key),
      T))
        de.call(T, J) && !ne.hasOwnProperty(J) && (fe[J] = T[J]);
    var ve = arguments.length - 2;
    if (ve === 1) fe.children = X;
    else if (1 < ve) {
      for (var xe = Array(ve), ze = 0; ze < ve; ze++)
        xe[ze] = arguments[ze + 2];
      fe.children = xe;
    }
    if (y && y.defaultProps)
      for (J in ((ve = y.defaultProps), ve))
        fe[J] === void 0 && (fe[J] = ve[J]);
    return {
      $$typeof: o,
      type: y,
      key: he,
      ref: ie,
      props: fe,
      _owner: ge.current,
    };
  }
  function ke(y, T) {
    return {
      $$typeof: o,
      type: y.type,
      key: T,
      ref: y.ref,
      props: y.props,
      _owner: y._owner,
    };
  }
  function Be(y) {
    return typeof y == "object" && y !== null && y.$$typeof === o;
  }
  function ht(y) {
    var T = { "=": "=0", ":": "=2" };
    return (
      "$" +
      y.replace(/[=:]/g, function (X) {
        return T[X];
      })
    );
  }
  var We = /\/+/g;
  function Me(y, T) {
    return typeof y == "object" && y !== null && y.key != null
      ? ht("" + y.key)
      : T.toString(36);
  }
  function Ge(y, T, X, J, fe) {
    var he = typeof y;
    (he === "undefined" || he === "boolean") && (y = null);
    var ie = !1;
    if (y === null) ie = !0;
    else
      switch (he) {
        case "string":
        case "number":
          ie = !0;
          break;
        case "object":
          switch (y.$$typeof) {
            case o:
            case s:
              ie = !0;
          }
      }
    if (ie)
      return (
        (ie = y),
        (fe = fe(ie)),
        (y = J === "" ? "." + Me(ie, 0) : J),
        le(fe)
          ? ((X = ""),
            y != null && (X = y.replace(We, "$&/") + "/"),
            Ge(fe, T, X, "", function (ze) {
              return ze;
            }))
          : fe != null &&
            (Be(fe) &&
              (fe = ke(
                fe,
                X +
                  (!fe.key || (ie && ie.key === fe.key)
                    ? ""
                    : ("" + fe.key).replace(We, "$&/") + "/") +
                  y
              )),
            T.push(fe)),
        1
      );
    if (((ie = 0), (J = J === "" ? "." : J + ":"), le(y)))
      for (var ve = 0; ve < y.length; ve++) {
        he = y[ve];
        var xe = J + Me(he, ve);
        ie += Ge(he, T, X, xe, fe);
      }
    else if (((xe = A(y)), typeof xe == "function"))
      for (y = xe.call(y), ve = 0; !(he = y.next()).done; )
        (he = he.value), (xe = J + Me(he, ve++)), (ie += Ge(he, T, X, xe, fe));
    else if (he === "object")
      throw (
        ((T = String(y)),
        Error(
          "Objects are not valid as a React child (found: " +
            (T === "[object Object]"
              ? "object with keys {" + Object.keys(y).join(", ") + "}"
              : T) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    return ie;
  }
  function De(y, T, X) {
    if (y == null) return y;
    var J = [],
      fe = 0;
    return (
      Ge(y, J, "", "", function (he) {
        return T.call(X, he, fe++);
      }),
      J
    );
  }
  function Ee(y) {
    if (y._status === -1) {
      var T = y._result;
      (T = T()),
        T.then(
          function (X) {
            (y._status === 0 || y._status === -1) &&
              ((y._status = 1), (y._result = X));
          },
          function (X) {
            (y._status === 0 || y._status === -1) &&
              ((y._status = 2), (y._result = X));
          }
        ),
        y._status === -1 && ((y._status = 0), (y._result = T));
    }
    if (y._status === 1) return y._result.default;
    throw y._result;
  }
  var B = { current: null },
    _ = { transition: null },
    Z = {
      ReactCurrentDispatcher: B,
      ReactCurrentBatchConfig: _,
      ReactCurrentOwner: ge,
    };
  function D() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (me.Children = {
      map: De,
      forEach: function (y, T, X) {
        De(
          y,
          function () {
            T.apply(this, arguments);
          },
          X
        );
      },
      count: function (y) {
        var T = 0;
        return (
          De(y, function () {
            T++;
          }),
          T
        );
      },
      toArray: function (y) {
        return (
          De(y, function (T) {
            return T;
          }) || []
        );
      },
      only: function (y) {
        if (!Be(y))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return y;
      },
    }),
    (me.Component = O),
    (me.Fragment = a),
    (me.Profiler = d),
    (me.PureComponent = ce),
    (me.StrictMode = c),
    (me.Suspense = C),
    (me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Z),
    (me.act = D),
    (me.cloneElement = function (y, T, X) {
      if (y == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            y +
            "."
        );
      var J = q({}, y.props),
        fe = y.key,
        he = y.ref,
        ie = y._owner;
      if (T != null) {
        if (
          (T.ref !== void 0 && ((he = T.ref), (ie = ge.current)),
          T.key !== void 0 && (fe = "" + T.key),
          y.type && y.type.defaultProps)
        )
          var ve = y.type.defaultProps;
        for (xe in T)
          de.call(T, xe) &&
            !ne.hasOwnProperty(xe) &&
            (J[xe] = T[xe] === void 0 && ve !== void 0 ? ve[xe] : T[xe]);
      }
      var xe = arguments.length - 2;
      if (xe === 1) J.children = X;
      else if (1 < xe) {
        ve = Array(xe);
        for (var ze = 0; ze < xe; ze++) ve[ze] = arguments[ze + 2];
        J.children = ve;
      }
      return {
        $$typeof: o,
        type: y.type,
        key: fe,
        ref: he,
        props: J,
        _owner: ie,
      };
    }),
    (me.createContext = function (y) {
      return (
        (y = {
          $$typeof: x,
          _currentValue: y,
          _currentValue2: y,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (y.Provider = { $$typeof: f, _context: y }),
        (y.Consumer = y)
      );
    }),
    (me.createElement = U),
    (me.createFactory = function (y) {
      var T = U.bind(null, y);
      return (T.type = y), T;
    }),
    (me.createRef = function () {
      return { current: null };
    }),
    (me.forwardRef = function (y) {
      return { $$typeof: v, render: y };
    }),
    (me.isValidElement = Be),
    (me.lazy = function (y) {
      return { $$typeof: N, _payload: { _status: -1, _result: y }, _init: Ee };
    }),
    (me.memo = function (y, T) {
      return { $$typeof: P, type: y, compare: T === void 0 ? null : T };
    }),
    (me.startTransition = function (y) {
      var T = _.transition;
      _.transition = {};
      try {
        y();
      } finally {
        _.transition = T;
      }
    }),
    (me.unstable_act = D),
    (me.useCallback = function (y, T) {
      return B.current.useCallback(y, T);
    }),
    (me.useContext = function (y) {
      return B.current.useContext(y);
    }),
    (me.useDebugValue = function () {}),
    (me.useDeferredValue = function (y) {
      return B.current.useDeferredValue(y);
    }),
    (me.useEffect = function (y, T) {
      return B.current.useEffect(y, T);
    }),
    (me.useId = function () {
      return B.current.useId();
    }),
    (me.useImperativeHandle = function (y, T, X) {
      return B.current.useImperativeHandle(y, T, X);
    }),
    (me.useInsertionEffect = function (y, T) {
      return B.current.useInsertionEffect(y, T);
    }),
    (me.useLayoutEffect = function (y, T) {
      return B.current.useLayoutEffect(y, T);
    }),
    (me.useMemo = function (y, T) {
      return B.current.useMemo(y, T);
    }),
    (me.useReducer = function (y, T, X) {
      return B.current.useReducer(y, T, X);
    }),
    (me.useRef = function (y) {
      return B.current.useRef(y);
    }),
    (me.useState = function (y) {
      return B.current.useState(y);
    }),
    (me.useSyncExternalStore = function (y, T, X) {
      return B.current.useSyncExternalStore(y, T, X);
    }),
    (me.useTransition = function () {
      return B.current.useTransition();
    }),
    (me.version = "18.3.1"),
    me
  );
}
var Wc;
function Ua() {
  return Wc || ((Wc = 1), (Sa.exports = vm())), Sa.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Vc;
function ym() {
  if (Vc) return eo;
  Vc = 1;
  var o = Ua(),
    s = Symbol.for("react.element"),
    a = Symbol.for("react.fragment"),
    c = Object.prototype.hasOwnProperty,
    d = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function x(v, C, P) {
    var N,
      M = {},
      A = null,
      V = null;
    P !== void 0 && (A = "" + P),
      C.key !== void 0 && (A = "" + C.key),
      C.ref !== void 0 && (V = C.ref);
    for (N in C) c.call(C, N) && !f.hasOwnProperty(N) && (M[N] = C[N]);
    if (v && v.defaultProps)
      for (N in ((C = v.defaultProps), C)) M[N] === void 0 && (M[N] = C[N]);
    return {
      $$typeof: s,
      type: v,
      key: A,
      ref: V,
      props: M,
      _owner: d.current,
    };
  }
  return (eo.Fragment = a), (eo.jsx = x), (eo.jsxs = x), eo;
}
var Hc;
function wm() {
  return Hc || ((Hc = 1), (xa.exports = ym())), xa.exports;
}
var h = wm(),
  hl = {},
  ka = { exports: {} },
  ut = {},
  Ea = { exports: {} },
  Ca = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Qc;
function xm() {
  return (
    Qc ||
      ((Qc = 1),
      (function (o) {
        function s(_, Z) {
          var D = _.length;
          _.push(Z);
          e: for (; 0 < D; ) {
            var y = (D - 1) >>> 1,
              T = _[y];
            if (0 < d(T, Z)) (_[y] = Z), (_[D] = T), (D = y);
            else break e;
          }
        }
        function a(_) {
          return _.length === 0 ? null : _[0];
        }
        function c(_) {
          if (_.length === 0) return null;
          var Z = _[0],
            D = _.pop();
          if (D !== Z) {
            _[0] = D;
            e: for (var y = 0, T = _.length, X = T >>> 1; y < X; ) {
              var J = 2 * (y + 1) - 1,
                fe = _[J],
                he = J + 1,
                ie = _[he];
              if (0 > d(fe, D))
                he < T && 0 > d(ie, fe)
                  ? ((_[y] = ie), (_[he] = D), (y = he))
                  : ((_[y] = fe), (_[J] = D), (y = J));
              else if (he < T && 0 > d(ie, D))
                (_[y] = ie), (_[he] = D), (y = he);
              else break e;
            }
          }
          return Z;
        }
        function d(_, Z) {
          var D = _.sortIndex - Z.sortIndex;
          return D !== 0 ? D : _.id - Z.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var f = performance;
          o.unstable_now = function () {
            return f.now();
          };
        } else {
          var x = Date,
            v = x.now();
          o.unstable_now = function () {
            return x.now() - v;
          };
        }
        var C = [],
          P = [],
          N = 1,
          M = null,
          A = 3,
          V = !1,
          q = !1,
          j = !1,
          O = typeof setTimeout == "function" ? setTimeout : null,
          re = typeof clearTimeout == "function" ? clearTimeout : null,
          ce = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function ue(_) {
          for (var Z = a(P); Z !== null; ) {
            if (Z.callback === null) c(P);
            else if (Z.startTime <= _)
              c(P), (Z.sortIndex = Z.expirationTime), s(C, Z);
            else break;
            Z = a(P);
          }
        }
        function le(_) {
          if (((j = !1), ue(_), !q))
            if (a(C) !== null) (q = !0), Ee(de);
            else {
              var Z = a(P);
              Z !== null && B(le, Z.startTime - _);
            }
        }
        function de(_, Z) {
          (q = !1), j && ((j = !1), re(U), (U = -1)), (V = !0);
          var D = A;
          try {
            for (
              ue(Z), M = a(C);
              M !== null && (!(M.expirationTime > Z) || (_ && !ht()));

            ) {
              var y = M.callback;
              if (typeof y == "function") {
                (M.callback = null), (A = M.priorityLevel);
                var T = y(M.expirationTime <= Z);
                (Z = o.unstable_now()),
                  typeof T == "function"
                    ? (M.callback = T)
                    : M === a(C) && c(C),
                  ue(Z);
              } else c(C);
              M = a(C);
            }
            if (M !== null) var X = !0;
            else {
              var J = a(P);
              J !== null && B(le, J.startTime - Z), (X = !1);
            }
            return X;
          } finally {
            (M = null), (A = D), (V = !1);
          }
        }
        var ge = !1,
          ne = null,
          U = -1,
          ke = 5,
          Be = -1;
        function ht() {
          return !(o.unstable_now() - Be < ke);
        }
        function We() {
          if (ne !== null) {
            var _ = o.unstable_now();
            Be = _;
            var Z = !0;
            try {
              Z = ne(!0, _);
            } finally {
              Z ? Me() : ((ge = !1), (ne = null));
            }
          } else ge = !1;
        }
        var Me;
        if (typeof ce == "function")
          Me = function () {
            ce(We);
          };
        else if (typeof MessageChannel < "u") {
          var Ge = new MessageChannel(),
            De = Ge.port2;
          (Ge.port1.onmessage = We),
            (Me = function () {
              De.postMessage(null);
            });
        } else
          Me = function () {
            O(We, 0);
          };
        function Ee(_) {
          (ne = _), ge || ((ge = !0), Me());
        }
        function B(_, Z) {
          U = O(function () {
            _(o.unstable_now());
          }, Z);
        }
        (o.unstable_IdlePriority = 5),
          (o.unstable_ImmediatePriority = 1),
          (o.unstable_LowPriority = 4),
          (o.unstable_NormalPriority = 3),
          (o.unstable_Profiling = null),
          (o.unstable_UserBlockingPriority = 2),
          (o.unstable_cancelCallback = function (_) {
            _.callback = null;
          }),
          (o.unstable_continueExecution = function () {
            q || V || ((q = !0), Ee(de));
          }),
          (o.unstable_forceFrameRate = function (_) {
            0 > _ || 125 < _
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (ke = 0 < _ ? Math.floor(1e3 / _) : 5);
          }),
          (o.unstable_getCurrentPriorityLevel = function () {
            return A;
          }),
          (o.unstable_getFirstCallbackNode = function () {
            return a(C);
          }),
          (o.unstable_next = function (_) {
            switch (A) {
              case 1:
              case 2:
              case 3:
                var Z = 3;
                break;
              default:
                Z = A;
            }
            var D = A;
            A = Z;
            try {
              return _();
            } finally {
              A = D;
            }
          }),
          (o.unstable_pauseExecution = function () {}),
          (o.unstable_requestPaint = function () {}),
          (o.unstable_runWithPriority = function (_, Z) {
            switch (_) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                _ = 3;
            }
            var D = A;
            A = _;
            try {
              return Z();
            } finally {
              A = D;
            }
          }),
          (o.unstable_scheduleCallback = function (_, Z, D) {
            var y = o.unstable_now();
            switch (
              (typeof D == "object" && D !== null
                ? ((D = D.delay),
                  (D = typeof D == "number" && 0 < D ? y + D : y))
                : (D = y),
              _)
            ) {
              case 1:
                var T = -1;
                break;
              case 2:
                T = 250;
                break;
              case 5:
                T = 1073741823;
                break;
              case 4:
                T = 1e4;
                break;
              default:
                T = 5e3;
            }
            return (
              (T = D + T),
              (_ = {
                id: N++,
                callback: Z,
                priorityLevel: _,
                startTime: D,
                expirationTime: T,
                sortIndex: -1,
              }),
              D > y
                ? ((_.sortIndex = D),
                  s(P, _),
                  a(C) === null &&
                    _ === a(P) &&
                    (j ? (re(U), (U = -1)) : (j = !0), B(le, D - y)))
                : ((_.sortIndex = T), s(C, _), q || V || ((q = !0), Ee(de))),
              _
            );
          }),
          (o.unstable_shouldYield = ht),
          (o.unstable_wrapCallback = function (_) {
            var Z = A;
            return function () {
              var D = A;
              A = Z;
              try {
                return _.apply(this, arguments);
              } finally {
                A = D;
              }
            };
          });
      })(Ca)),
    Ca
  );
}
var Gc;
function Sm() {
  return Gc || ((Gc = 1), (Ea.exports = xm())), Ea.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Kc;
function km() {
  if (Kc) return ut;
  Kc = 1;
  var o = Ua(),
    s = Sm();
  function a(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        n = 1;
      n < arguments.length;
      n++
    )
      t += "&args[]=" + encodeURIComponent(arguments[n]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var c = new Set(),
    d = {};
  function f(e, t) {
    x(e, t), x(e + "Capture", t);
  }
  function x(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) c.add(t[e]);
  }
  var v = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    C = Object.prototype.hasOwnProperty,
    P =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    N = {},
    M = {};
  function A(e) {
    return C.call(M, e)
      ? !0
      : C.call(N, e)
      ? !1
      : P.test(e)
      ? (M[e] = !0)
      : ((N[e] = !0), !1);
  }
  function V(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r
          ? !1
          : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function q(e, t, n, r) {
    if (t === null || typeof t > "u" || V(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null)
      switch (n.type) {
        case 3:
          return !t;
        case 4:
          return t === !1;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t;
      }
    return !1;
  }
  function j(e, t, n, r, l, i, u) {
    (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = r),
      (this.attributeNamespace = l),
      (this.mustUseProperty = n),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = i),
      (this.removeEmptyString = u);
  }
  var O = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      O[e] = new j(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      O[t] = new j(t, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (
      e
    ) {
      O[e] = new j(e, 2, !1, e.toLowerCase(), null, !1, !1);
    }),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      O[e] = new j(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        O[e] = new j(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      O[e] = new j(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      O[e] = new j(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      O[e] = new j(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      O[e] = new j(e, 5, !1, e.toLowerCase(), null, !1, !1);
    });
  var re = /[\-:]([a-z])/g;
  function ce(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(re, ce);
      O[t] = new j(t, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(re, ce);
        O[t] = new j(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(re, ce);
      O[t] = new j(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      O[e] = new j(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (O.xlinkHref = new j(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      O[e] = new j(e, 1, !1, e.toLowerCase(), null, !0, !0);
    });
  function ue(e, t, n, r) {
    var l = O.hasOwnProperty(t) ? O[t] : null;
    (l !== null
      ? l.type !== 0
      : r ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (q(t, n, l, r) && (n = null),
      r || l === null
        ? A(t) &&
          (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
        : l.mustUseProperty
        ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
        : ((t = l.attributeName),
          (r = l.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((l = l.type),
              (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var le = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    de = Symbol.for("react.element"),
    ge = Symbol.for("react.portal"),
    ne = Symbol.for("react.fragment"),
    U = Symbol.for("react.strict_mode"),
    ke = Symbol.for("react.profiler"),
    Be = Symbol.for("react.provider"),
    ht = Symbol.for("react.context"),
    We = Symbol.for("react.forward_ref"),
    Me = Symbol.for("react.suspense"),
    Ge = Symbol.for("react.suspense_list"),
    De = Symbol.for("react.memo"),
    Ee = Symbol.for("react.lazy"),
    B = Symbol.for("react.offscreen"),
    _ = Symbol.iterator;
  function Z(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (_ && e[_]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var D = Object.assign,
    y;
  function T(e) {
    if (y === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        y = (t && t[1]) || "";
      }
    return (
      `
` +
      y +
      e
    );
  }
  var X = !1;
  function J(e, t) {
    if (!e || X) return "";
    X = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t)
        if (
          ((t = function () {
            throw Error();
          }),
          Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(t, []);
          } catch (E) {
            var r = E;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (E) {
            r = E;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (E) {
          r = E;
        }
        e();
      }
    } catch (E) {
      if (E && r && typeof E.stack == "string") {
        for (
          var l = E.stack.split(`
`),
            i = r.stack.split(`
`),
            u = l.length - 1,
            p = i.length - 1;
          1 <= u && 0 <= p && l[u] !== i[p];

        )
          p--;
        for (; 1 <= u && 0 <= p; u--, p--)
          if (l[u] !== i[p]) {
            if (u !== 1 || p !== 1)
              do
                if ((u--, p--, 0 > p || l[u] !== i[p])) {
                  var m =
                    `
` + l[u].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      m.includes("<anonymous>") &&
                      (m = m.replace("<anonymous>", e.displayName)),
                    m
                  );
                }
              while (1 <= u && 0 <= p);
            break;
          }
      }
    } finally {
      (X = !1), (Error.prepareStackTrace = n);
    }
    return (e = e ? e.displayName || e.name : "") ? T(e) : "";
  }
  function fe(e) {
    switch (e.tag) {
      case 5:
        return T(e.type);
      case 16:
        return T("Lazy");
      case 13:
        return T("Suspense");
      case 19:
        return T("SuspenseList");
      case 0:
      case 2:
      case 15:
        return (e = J(e.type, !1)), e;
      case 11:
        return (e = J(e.type.render, !1)), e;
      case 1:
        return (e = J(e.type, !0)), e;
      default:
        return "";
    }
  }
  function he(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ne:
        return "Fragment";
      case ge:
        return "Portal";
      case ke:
        return "Profiler";
      case U:
        return "StrictMode";
      case Me:
        return "Suspense";
      case Ge:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ht:
          return (e.displayName || "Context") + ".Consumer";
        case Be:
          return (e._context.displayName || "Context") + ".Provider";
        case We:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case De:
          return (
            (t = e.displayName || null), t !== null ? t : he(e.type) || "Memo"
          );
        case Ee:
          (t = e._payload), (e = e._init);
          try {
            return he(e(t));
          } catch {}
      }
    return null;
  }
  function ie(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = t.render),
          (e = e.displayName || e.name || ""),
          t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return he(t);
      case 8:
        return t === U ? "StrictMode" : "Mode";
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
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function ve(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function xe(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function ze(e) {
    var t = xe(e) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      r = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var l = n.get,
        i = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return l.call(this);
          },
          set: function (u) {
            (r = "" + u), i.call(this, u);
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return r;
          },
          setValue: function (u) {
            r = "" + u;
          },
          stopTracking: function () {
            (e._valueTracker = null), delete e[t];
          },
        }
      );
    }
  }
  function It(e) {
    e._valueTracker || (e._valueTracker = ze(e));
  }
  function Ut(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      r = "";
    return (
      e && (r = xe(e) ? (e.checked ? "true" : "false") : e.value),
      (e = r),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function Dn(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function b(e, t) {
    var n = t.checked;
    return D({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? e._wrapperState.initialChecked,
    });
  }
  function F(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
      r = t.checked != null ? t.checked : t.defaultChecked;
    (n = ve(t.value != null ? t.value : n)),
      (e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      });
  }
  function se(e, t) {
    (t = t.checked), t != null && ue(e, "checked", t, !1);
  }
  function oe(e, t) {
    se(e, t);
    var n = ve(t.value),
      r = t.type;
    if (n != null)
      r === "number"
        ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
        : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value")
      ? kt(e, t.type, n)
      : t.hasOwnProperty("defaultValue") && kt(e, t.type, ve(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked);
  }
  function Ne(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (
        !(
          (r !== "submit" && r !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        )
      )
        return;
      (t = "" + e._wrapperState.initialValue),
        n || t === e.value || (e.value = t),
        (e.defaultValue = t);
    }
    (n = e.name),
      n !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      n !== "" && (e.name = n);
  }
  function kt(e, t, n) {
    (t !== "number" || Dn(e.ownerDocument) !== e) &&
      (n == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Et = Array.isArray;
  function bn(e, t, n, r) {
    if (((e = e.options), t)) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
        (l = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== l && (e[n].selected = l),
          l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ve(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          (e[l].selected = !0), r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Rl(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(a(91));
    return D({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function Za(e, t) {
    var n = t.value;
    if (n == null) {
      if (((n = t.children), (t = t.defaultValue), n != null)) {
        if (t != null) throw Error(a(92));
        if (Et(n)) {
          if (1 < n.length) throw Error(a(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), (n = t);
    }
    e._wrapperState = { initialValue: ve(n) };
  }
  function Ja(e, t) {
    var n = ve(t.value),
      r = ve(t.defaultValue);
    n != null &&
      ((n = "" + n),
      n !== e.value && (e.value = n),
      t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
      r != null && (e.defaultValue = "" + r);
  }
  function es(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function ts(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ll(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? ts(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
  }
  var io,
    ns = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, n, r, l) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, n, r, l);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          io = io || document.createElement("div"),
            io.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = io.firstChild;
          e.firstChild;

        )
          e.removeChild(e.firstChild);
        for (; t.firstChild; ) e.appendChild(t.firstChild);
      }
    });
  function gr(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var vr = {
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
      strokeWidth: !0,
    },
    xf = ["Webkit", "ms", "Moz", "O"];
  Object.keys(vr).forEach(function (e) {
    xf.forEach(function (t) {
      (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (vr[t] = vr[e]);
    });
  });
  function rs(e, t, n) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : n || typeof t != "number" || t === 0 || (vr.hasOwnProperty(e) && vr[e])
      ? ("" + t).trim()
      : t + "px";
  }
  function os(e, t) {
    e = e.style;
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        var r = n.indexOf("--") === 0,
          l = rs(n, t[n], r);
        n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : (e[n] = l);
      }
  }
  var Sf = D(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    }
  );
  function Ml(e, t) {
    if (t) {
      if (Sf[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(a(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(a(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(a(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(a(62));
    }
  }
  function Il(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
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
  var Al = null;
  function zl(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Ol = null,
    Fn = null,
    $n = null;
  function ls(e) {
    if ((e = Fr(e))) {
      if (typeof Ol != "function") throw Error(a(280));
      var t = e.stateNode;
      t && ((t = Ro(t)), Ol(e.stateNode, e.type, t));
    }
  }
  function is(e) {
    Fn ? ($n ? $n.push(e) : ($n = [e])) : (Fn = e);
  }
  function as() {
    if (Fn) {
      var e = Fn,
        t = $n;
      if ((($n = Fn = null), ls(e), t)) for (e = 0; e < t.length; e++) ls(t[e]);
    }
  }
  function ss(e, t) {
    return e(t);
  }
  function us() {}
  var Dl = !1;
  function cs(e, t, n) {
    if (Dl) return e(t, n);
    Dl = !0;
    try {
      return ss(e, t, n);
    } finally {
      (Dl = !1), (Fn !== null || $n !== null) && (us(), as());
    }
  }
  function yr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Ro(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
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
        (r = !r.disabled) ||
          ((e = e.type),
          (r = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !r);
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(a(231, t, typeof n));
    return n;
  }
  var bl = !1;
  if (v)
    try {
      var wr = {};
      Object.defineProperty(wr, "passive", {
        get: function () {
          bl = !0;
        },
      }),
        window.addEventListener("test", wr, wr),
        window.removeEventListener("test", wr, wr);
    } catch {
      bl = !1;
    }
  function kf(e, t, n, r, l, i, u, p, m) {
    var E = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, E);
    } catch (L) {
      this.onError(L);
    }
  }
  var xr = !1,
    ao = null,
    so = !1,
    Fl = null,
    Ef = {
      onError: function (e) {
        (xr = !0), (ao = e);
      },
    };
  function Cf(e, t, n, r, l, i, u, p, m) {
    (xr = !1), (ao = null), kf.apply(Ef, arguments);
  }
  function Nf(e, t, n, r, l, i, u, p, m) {
    if ((Cf.apply(this, arguments), xr)) {
      if (xr) {
        var E = ao;
        (xr = !1), (ao = null);
      } else throw Error(a(198));
      so || ((so = !0), (Fl = E));
    }
  }
  function Sn(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do (t = e), (t.flags & 4098) !== 0 && (n = t.return), (e = t.return);
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function ds(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function fs(e) {
    if (Sn(e) !== e) throw Error(a(188));
  }
  function Pf(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = Sn(e)), t === null)) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (((r = l.return), r !== null)) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i; ) {
          if (i === n) return fs(l), e;
          if (i === r) return fs(l), t;
          i = i.sibling;
        }
        throw Error(a(188));
      }
      if (n.return !== r.return) (n = l), (r = i);
      else {
        for (var u = !1, p = l.child; p; ) {
          if (p === n) {
            (u = !0), (n = l), (r = i);
            break;
          }
          if (p === r) {
            (u = !0), (r = l), (n = i);
            break;
          }
          p = p.sibling;
        }
        if (!u) {
          for (p = i.child; p; ) {
            if (p === n) {
              (u = !0), (n = i), (r = l);
              break;
            }
            if (p === r) {
              (u = !0), (r = i), (n = l);
              break;
            }
            p = p.sibling;
          }
          if (!u) throw Error(a(189));
        }
      }
      if (n.alternate !== r) throw Error(a(190));
    }
    if (n.tag !== 3) throw Error(a(188));
    return n.stateNode.current === n ? e : t;
  }
  function ps(e) {
    return (e = Pf(e)), e !== null ? ms(e) : null;
  }
  function ms(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ms(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var hs = s.unstable_scheduleCallback,
    gs = s.unstable_cancelCallback,
    _f = s.unstable_shouldYield,
    jf = s.unstable_requestPaint,
    Ie = s.unstable_now,
    Tf = s.unstable_getCurrentPriorityLevel,
    $l = s.unstable_ImmediatePriority,
    vs = s.unstable_UserBlockingPriority,
    uo = s.unstable_NormalPriority,
    Rf = s.unstable_LowPriority,
    ys = s.unstable_IdlePriority,
    co = null,
    At = null;
  function Lf(e) {
    if (At && typeof At.onCommitFiberRoot == "function")
      try {
        At.onCommitFiberRoot(co, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var Ct = Math.clz32 ? Math.clz32 : Af,
    Mf = Math.log,
    If = Math.LN2;
  function Af(e) {
    return (e >>>= 0), e === 0 ? 32 : (31 - ((Mf(e) / If) | 0)) | 0;
  }
  var fo = 64,
    po = 4194304;
  function Sr(e) {
    switch (e & -e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function mo(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
      l = e.suspendedLanes,
      i = e.pingedLanes,
      u = n & 268435455;
    if (u !== 0) {
      var p = u & ~l;
      p !== 0 ? (r = Sr(p)) : ((i &= u), i !== 0 && (r = Sr(i)));
    } else (u = n & ~l), u !== 0 ? (r = Sr(u)) : i !== 0 && (r = Sr(i));
    if (r === 0) return 0;
    if (
      t !== 0 &&
      t !== r &&
      (t & l) === 0 &&
      ((l = r & -r), (i = t & -t), l >= i || (l === 16 && (i & 4194240) !== 0))
    )
      return t;
    if (((r & 4) !== 0 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= r; 0 < t; )
        (n = 31 - Ct(t)), (l = 1 << n), (r |= e[n]), (t &= ~l);
    return r;
  }
  function zf(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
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
        return t + 5e3;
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
  function Of(e, t) {
    for (
      var n = e.suspendedLanes,
        r = e.pingedLanes,
        l = e.expirationTimes,
        i = e.pendingLanes;
      0 < i;

    ) {
      var u = 31 - Ct(i),
        p = 1 << u,
        m = l[u];
      m === -1
        ? ((p & n) === 0 || (p & r) !== 0) && (l[u] = zf(p, t))
        : m <= t && (e.expiredLanes |= p),
        (i &= ~p);
    }
  }
  function Ul(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function ws() {
    var e = fo;
    return (fo <<= 1), (fo & 4194240) === 0 && (fo = 64), e;
  }
  function Bl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function kr(e, t, n) {
    (e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - Ct(t)),
      (e[t] = n);
  }
  function Df(e, t) {
    var n = e.pendingLanes & ~t;
    (e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements);
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - Ct(n),
        i = 1 << l;
      (t[l] = 0), (r[l] = -1), (e[l] = -1), (n &= ~i);
    }
  }
  function Wl(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n; ) {
      var r = 31 - Ct(n),
        l = 1 << r;
      (l & t) | (e[r] & t) && (e[r] |= t), (n &= ~l);
    }
  }
  var Se = 0;
  function xs(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var Ss,
    Vl,
    ks,
    Es,
    Cs,
    Hl = !1,
    ho = [],
    Zt = null,
    Jt = null,
    en = null,
    Er = new Map(),
    Cr = new Map(),
    tn = [],
    bf =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " "
      );
  function Ns(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Zt = null;
        break;
      case "dragenter":
      case "dragleave":
        Jt = null;
        break;
      case "mouseover":
      case "mouseout":
        en = null;
        break;
      case "pointerover":
      case "pointerout":
        Er.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Cr.delete(t.pointerId);
    }
  }
  function Nr(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: r,
          nativeEvent: i,
          targetContainers: [l],
        }),
        t !== null && ((t = Fr(t)), t !== null && Vl(t)),
        e)
      : ((e.eventSystemFlags |= r),
        (t = e.targetContainers),
        l !== null && t.indexOf(l) === -1 && t.push(l),
        e);
  }
  function Ff(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return (Zt = Nr(Zt, e, t, n, r, l)), !0;
      case "dragenter":
        return (Jt = Nr(Jt, e, t, n, r, l)), !0;
      case "mouseover":
        return (en = Nr(en, e, t, n, r, l)), !0;
      case "pointerover":
        var i = l.pointerId;
        return Er.set(i, Nr(Er.get(i) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return (
          (i = l.pointerId), Cr.set(i, Nr(Cr.get(i) || null, e, t, n, r, l)), !0
        );
    }
    return !1;
  }
  function Ps(e) {
    var t = kn(e.target);
    if (t !== null) {
      var n = Sn(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = ds(n)), t !== null)) {
            (e.blockedOn = t),
              Cs(e.priority, function () {
                ks(n);
              });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function go(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Gl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        (Al = r), n.target.dispatchEvent(r), (Al = null);
      } else return (t = Fr(n)), t !== null && Vl(t), (e.blockedOn = n), !1;
      t.shift();
    }
    return !0;
  }
  function _s(e, t, n) {
    go(e) && n.delete(t);
  }
  function $f() {
    (Hl = !1),
      Zt !== null && go(Zt) && (Zt = null),
      Jt !== null && go(Jt) && (Jt = null),
      en !== null && go(en) && (en = null),
      Er.forEach(_s),
      Cr.forEach(_s);
  }
  function Pr(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      Hl ||
        ((Hl = !0),
        s.unstable_scheduleCallback(s.unstable_NormalPriority, $f)));
  }
  function _r(e) {
    function t(l) {
      return Pr(l, e);
    }
    if (0 < ho.length) {
      Pr(ho[0], e);
      for (var n = 1; n < ho.length; n++) {
        var r = ho[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (
      Zt !== null && Pr(Zt, e),
        Jt !== null && Pr(Jt, e),
        en !== null && Pr(en, e),
        Er.forEach(t),
        Cr.forEach(t),
        n = 0;
      n < tn.length;
      n++
    )
      (r = tn[n]), r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < tn.length && ((n = tn[0]), n.blockedOn === null); )
      Ps(n), n.blockedOn === null && tn.shift();
  }
  var Un = le.ReactCurrentBatchConfig,
    vo = !0;
  function Uf(e, t, n, r) {
    var l = Se,
      i = Un.transition;
    Un.transition = null;
    try {
      (Se = 1), Ql(e, t, n, r);
    } finally {
      (Se = l), (Un.transition = i);
    }
  }
  function Bf(e, t, n, r) {
    var l = Se,
      i = Un.transition;
    Un.transition = null;
    try {
      (Se = 4), Ql(e, t, n, r);
    } finally {
      (Se = l), (Un.transition = i);
    }
  }
  function Ql(e, t, n, r) {
    if (vo) {
      var l = Gl(e, t, n, r);
      if (l === null) ci(e, t, r, yo, n), Ns(e, r);
      else if (Ff(l, e, t, n, r)) r.stopPropagation();
      else if ((Ns(e, r), t & 4 && -1 < bf.indexOf(e))) {
        for (; l !== null; ) {
          var i = Fr(l);
          if (
            (i !== null && Ss(i),
            (i = Gl(e, t, n, r)),
            i === null && ci(e, t, r, yo, n),
            i === l)
          )
            break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else ci(e, t, r, null, n);
    }
  }
  var yo = null;
  function Gl(e, t, n, r) {
    if (((yo = null), (e = zl(r)), (e = kn(e)), e !== null))
      if (((t = Sn(e)), t === null)) e = null;
      else if (((n = t.tag), n === 13)) {
        if (((e = ds(t)), e !== null)) return e;
        e = null;
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return (yo = e), null;
  }
  function js(e) {
    switch (e) {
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
        switch (Tf()) {
          case $l:
            return 1;
          case vs:
            return 4;
          case uo:
          case Rf:
            return 16;
          case ys:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var nn = null,
    Kl = null,
    wo = null;
  function Ts() {
    if (wo) return wo;
    var e,
      t = Kl,
      n = t.length,
      r,
      l = "value" in nn ? nn.value : nn.textContent,
      i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++);
    var u = n - e;
    for (r = 1; r <= u && t[n - r] === l[i - r]; r++);
    return (wo = l.slice(e, 1 < r ? 1 - r : void 0));
  }
  function xo(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function So() {
    return !0;
  }
  function Rs() {
    return !1;
  }
  function ct(e) {
    function t(n, r, l, i, u) {
      (this._reactName = n),
        (this._targetInst = l),
        (this.type = r),
        (this.nativeEvent = i),
        (this.target = u),
        (this.currentTarget = null);
      for (var p in e)
        e.hasOwnProperty(p) && ((n = e[p]), (this[p] = n ? n(i) : i[p]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? So
          : Rs),
        (this.isPropagationStopped = Rs),
        this
      );
    }
    return (
      D(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = So));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = So));
        },
        persist: function () {},
        isPersistent: So,
      }),
      t
    );
  }
  var Bn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Yl = ct(Bn),
    jr = D({}, Bn, { view: 0, detail: 0 }),
    Wf = ct(jr),
    Xl,
    ql,
    Tr,
    ko = D({}, jr, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Jl,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Tr &&
              (Tr && e.type === "mousemove"
                ? ((Xl = e.screenX - Tr.screenX), (ql = e.screenY - Tr.screenY))
                : (ql = Xl = 0),
              (Tr = e)),
            Xl);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : ql;
      },
    }),
    Ls = ct(ko),
    Vf = D({}, ko, { dataTransfer: 0 }),
    Hf = ct(Vf),
    Qf = D({}, jr, { relatedTarget: 0 }),
    Zl = ct(Qf),
    Gf = D({}, Bn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Kf = ct(Gf),
    Yf = D({}, Bn, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Xf = ct(Yf),
    qf = D({}, Bn, { data: 0 }),
    Ms = ct(qf),
    Zf = {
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
      MozPrintableKey: "Unidentified",
    },
    Jf = {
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
      224: "Meta",
    },
    ep = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function tp(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = ep[e])
      ? !!t[e]
      : !1;
  }
  function Jl() {
    return tp;
  }
  var np = D({}, jr, {
      key: function (e) {
        if (e.key) {
          var t = Zf[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = xo(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
          ? Jf[e.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Jl,
      charCode: function (e) {
        return e.type === "keypress" ? xo(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? xo(e)
          : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
      },
    }),
    rp = ct(np),
    op = D({}, ko, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Is = ct(op),
    lp = D({}, jr, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Jl,
    }),
    ip = ct(lp),
    ap = D({}, Bn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    sp = ct(ap),
    up = D({}, ko, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
          ? -e.wheelDeltaX
          : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
          ? -e.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    cp = ct(up),
    dp = [9, 13, 27, 32],
    ei = v && "CompositionEvent" in window,
    Rr = null;
  v && "documentMode" in document && (Rr = document.documentMode);
  var fp = v && "TextEvent" in window && !Rr,
    As = v && (!ei || (Rr && 8 < Rr && 11 >= Rr)),
    zs = " ",
    Os = !1;
  function Ds(e, t) {
    switch (e) {
      case "keyup":
        return dp.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function bs(e) {
    return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
  }
  var Wn = !1;
  function pp(e, t) {
    switch (e) {
      case "compositionend":
        return bs(t);
      case "keypress":
        return t.which !== 32 ? null : ((Os = !0), zs);
      case "textInput":
        return (e = t.data), e === zs && Os ? null : e;
      default:
        return null;
    }
  }
  function mp(e, t) {
    if (Wn)
      return e === "compositionend" || (!ei && Ds(e, t))
        ? ((e = Ts()), (wo = Kl = nn = null), (Wn = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return As && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var hp = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Fs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!hp[e.type] : t === "textarea";
  }
  function $s(e, t, n, r) {
    is(r),
      (t = _o(t, "onChange")),
      0 < t.length &&
        ((n = new Yl("onChange", "change", null, n, r)),
        e.push({ event: n, listeners: t }));
  }
  var Lr = null,
    Mr = null;
  function gp(e) {
    ou(e, 0);
  }
  function Eo(e) {
    var t = Kn(e);
    if (Ut(t)) return e;
  }
  function vp(e, t) {
    if (e === "change") return t;
  }
  var Us = !1;
  if (v) {
    var ti;
    if (v) {
      var ni = "oninput" in document;
      if (!ni) {
        var Bs = document.createElement("div");
        Bs.setAttribute("oninput", "return;"),
          (ni = typeof Bs.oninput == "function");
      }
      ti = ni;
    } else ti = !1;
    Us = ti && (!document.documentMode || 9 < document.documentMode);
  }
  function Ws() {
    Lr && (Lr.detachEvent("onpropertychange", Vs), (Mr = Lr = null));
  }
  function Vs(e) {
    if (e.propertyName === "value" && Eo(Mr)) {
      var t = [];
      $s(t, Mr, e, zl(e)), cs(gp, t);
    }
  }
  function yp(e, t, n) {
    e === "focusin"
      ? (Ws(), (Lr = t), (Mr = n), Lr.attachEvent("onpropertychange", Vs))
      : e === "focusout" && Ws();
  }
  function wp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Eo(Mr);
  }
  function xp(e, t) {
    if (e === "click") return Eo(t);
  }
  function Sp(e, t) {
    if (e === "input" || e === "change") return Eo(t);
  }
  function kp(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var Nt = typeof Object.is == "function" ? Object.is : kp;
  function Ir(e, t) {
    if (Nt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!C.call(t, l) || !Nt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Hs(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Qs(e, t) {
    var n = Hs(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (((r = e + n.textContent.length), e <= t && r >= t))
          return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Hs(n);
    }
  }
  function Gs(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
        ? Gs(e, t.parentNode)
        : "contains" in e
        ? e.contains(t)
        : e.compareDocumentPosition
        ? !!(e.compareDocumentPosition(t) & 16)
        : !1
      : !1;
  }
  function Ks() {
    for (var e = window, t = Dn(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Dn(e.document);
    }
    return t;
  }
  function ri(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function Ep(e) {
    var t = Ks(),
      n = e.focusedElem,
      r = e.selectionRange;
    if (
      t !== n &&
      n &&
      n.ownerDocument &&
      Gs(n.ownerDocument.documentElement, n)
    ) {
      if (r !== null && ri(n)) {
        if (
          ((t = r.start),
          (e = r.end),
          e === void 0 && (e = t),
          "selectionStart" in n)
        )
          (n.selectionStart = t),
            (n.selectionEnd = Math.min(e, n.value.length));
        else if (
          ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var l = n.textContent.length,
            i = Math.min(r.start, l);
          (r = r.end === void 0 ? i : Math.min(r.end, l)),
            !e.extend && i > r && ((l = r), (r = i), (i = l)),
            (l = Qs(n, i));
          var u = Qs(n, r);
          l &&
            u &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== l.node ||
              e.anchorOffset !== l.offset ||
              e.focusNode !== u.node ||
              e.focusOffset !== u.offset) &&
            ((t = t.createRange()),
            t.setStart(l.node, l.offset),
            e.removeAllRanges(),
            i > r
              ? (e.addRange(t), e.extend(u.node, u.offset))
              : (t.setEnd(u.node, u.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; (e = e.parentNode); )
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
        (e = t[n]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top);
    }
  }
  var Cp = v && "documentMode" in document && 11 >= document.documentMode,
    Vn = null,
    oi = null,
    Ar = null,
    li = !1;
  function Ys(e, t, n) {
    var r =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    li ||
      Vn == null ||
      Vn !== Dn(r) ||
      ((r = Vn),
      "selectionStart" in r && ri(r)
        ? (r = { start: r.selectionStart, end: r.selectionEnd })
        : ((r = (
            (r.ownerDocument && r.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset,
          })),
      (Ar && Ir(Ar, r)) ||
        ((Ar = r),
        (r = _o(oi, "onSelect")),
        0 < r.length &&
          ((t = new Yl("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: r }),
          (t.target = Vn))));
  }
  function Co(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var Hn = {
      animationend: Co("Animation", "AnimationEnd"),
      animationiteration: Co("Animation", "AnimationIteration"),
      animationstart: Co("Animation", "AnimationStart"),
      transitionend: Co("Transition", "TransitionEnd"),
    },
    ii = {},
    Xs = {};
  v &&
    ((Xs = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Hn.animationend.animation,
      delete Hn.animationiteration.animation,
      delete Hn.animationstart.animation),
    "TransitionEvent" in window || delete Hn.transitionend.transition);
  function No(e) {
    if (ii[e]) return ii[e];
    if (!Hn[e]) return e;
    var t = Hn[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in Xs) return (ii[e] = t[n]);
    return e;
  }
  var qs = No("animationend"),
    Zs = No("animationiteration"),
    Js = No("animationstart"),
    eu = No("transitionend"),
    tu = new Map(),
    nu =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  function rn(e, t) {
    tu.set(e, t), f(t, [e]);
  }
  for (var ai = 0; ai < nu.length; ai++) {
    var si = nu[ai],
      Np = si.toLowerCase(),
      Pp = si[0].toUpperCase() + si.slice(1);
    rn(Np, "on" + Pp);
  }
  rn(qs, "onAnimationEnd"),
    rn(Zs, "onAnimationIteration"),
    rn(Js, "onAnimationStart"),
    rn("dblclick", "onDoubleClick"),
    rn("focusin", "onFocus"),
    rn("focusout", "onBlur"),
    rn(eu, "onTransitionEnd"),
    x("onMouseEnter", ["mouseout", "mouseover"]),
    x("onMouseLeave", ["mouseout", "mouseover"]),
    x("onPointerEnter", ["pointerout", "pointerover"]),
    x("onPointerLeave", ["pointerout", "pointerover"]),
    f(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    f(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    f(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    f(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    f(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var zr =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    _p = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(zr)
    );
  function ru(e, t, n) {
    var r = e.type || "unknown-event";
    (e.currentTarget = n), Nf(r, t, void 0, e), (e.currentTarget = null);
  }
  function ou(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n],
        l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var u = r.length - 1; 0 <= u; u--) {
            var p = r[u],
              m = p.instance,
              E = p.currentTarget;
            if (((p = p.listener), m !== i && l.isPropagationStopped()))
              break e;
            ru(l, p, E), (i = m);
          }
        else
          for (u = 0; u < r.length; u++) {
            if (
              ((p = r[u]),
              (m = p.instance),
              (E = p.currentTarget),
              (p = p.listener),
              m !== i && l.isPropagationStopped())
            )
              break e;
            ru(l, p, E), (i = m);
          }
      }
    }
    if (so) throw ((e = Fl), (so = !1), (Fl = null), e);
  }
  function Pe(e, t) {
    var n = t[gi];
    n === void 0 && (n = t[gi] = new Set());
    var r = e + "__bubble";
    n.has(r) || (lu(t, e, 2, !1), n.add(r));
  }
  function ui(e, t, n) {
    var r = 0;
    t && (r |= 4), lu(n, e, r, t);
  }
  var Po = "_reactListening" + Math.random().toString(36).slice(2);
  function Or(e) {
    if (!e[Po]) {
      (e[Po] = !0),
        c.forEach(function (n) {
          n !== "selectionchange" && (_p.has(n) || ui(n, !1, e), ui(n, !0, e));
        });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Po] || ((t[Po] = !0), ui("selectionchange", !1, t));
    }
  }
  function lu(e, t, n, r) {
    switch (js(t)) {
      case 1:
        var l = Uf;
        break;
      case 4:
        l = Bf;
        break;
      default:
        l = Ql;
    }
    (n = l.bind(null, t, n, e)),
      (l = void 0),
      !bl ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (l = !0),
      r
        ? l !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: l })
          : e.addEventListener(t, n, !0)
        : l !== void 0
        ? e.addEventListener(t, n, { passive: l })
        : e.addEventListener(t, n, !1);
  }
  function ci(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (;;) {
        if (r === null) return;
        var u = r.tag;
        if (u === 3 || u === 4) {
          var p = r.stateNode.containerInfo;
          if (p === l || (p.nodeType === 8 && p.parentNode === l)) break;
          if (u === 4)
            for (u = r.return; u !== null; ) {
              var m = u.tag;
              if (
                (m === 3 || m === 4) &&
                ((m = u.stateNode.containerInfo),
                m === l || (m.nodeType === 8 && m.parentNode === l))
              )
                return;
              u = u.return;
            }
          for (; p !== null; ) {
            if (((u = kn(p)), u === null)) return;
            if (((m = u.tag), m === 5 || m === 6)) {
              r = i = u;
              continue e;
            }
            p = p.parentNode;
          }
        }
        r = r.return;
      }
    cs(function () {
      var E = i,
        L = zl(n),
        I = [];
      e: {
        var R = tu.get(e);
        if (R !== void 0) {
          var $ = Yl,
            H = e;
          switch (e) {
            case "keypress":
              if (xo(n) === 0) break e;
            case "keydown":
            case "keyup":
              $ = rp;
              break;
            case "focusin":
              (H = "focus"), ($ = Zl);
              break;
            case "focusout":
              (H = "blur"), ($ = Zl);
              break;
            case "beforeblur":
            case "afterblur":
              $ = Zl;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              $ = Ls;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              $ = Hf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              $ = ip;
              break;
            case qs:
            case Zs:
            case Js:
              $ = Kf;
              break;
            case eu:
              $ = sp;
              break;
            case "scroll":
              $ = Wf;
              break;
            case "wheel":
              $ = cp;
              break;
            case "copy":
            case "cut":
            case "paste":
              $ = Xf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              $ = Is;
          }
          var K = (t & 4) !== 0,
            Ae = !K && e === "scroll",
            S = K ? (R !== null ? R + "Capture" : null) : R;
          K = [];
          for (var g = E, k; g !== null; ) {
            k = g;
            var z = k.stateNode;
            if (
              (k.tag === 5 &&
                z !== null &&
                ((k = z),
                S !== null &&
                  ((z = yr(g, S)), z != null && K.push(Dr(g, z, k)))),
              Ae)
            )
              break;
            g = g.return;
          }
          0 < K.length &&
            ((R = new $(R, H, null, n, L)), I.push({ event: R, listeners: K }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((R = e === "mouseover" || e === "pointerover"),
            ($ = e === "mouseout" || e === "pointerout"),
            R &&
              n !== Al &&
              (H = n.relatedTarget || n.fromElement) &&
              (kn(H) || H[Bt]))
          )
            break e;
          if (
            ($ || R) &&
            ((R =
              L.window === L
                ? L
                : (R = L.ownerDocument)
                ? R.defaultView || R.parentWindow
                : window),
            $
              ? ((H = n.relatedTarget || n.toElement),
                ($ = E),
                (H = H ? kn(H) : null),
                H !== null &&
                  ((Ae = Sn(H)), H !== Ae || (H.tag !== 5 && H.tag !== 6)) &&
                  (H = null))
              : (($ = null), (H = E)),
            $ !== H)
          ) {
            if (
              ((K = Ls),
              (z = "onMouseLeave"),
              (S = "onMouseEnter"),
              (g = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((K = Is),
                (z = "onPointerLeave"),
                (S = "onPointerEnter"),
                (g = "pointer")),
              (Ae = $ == null ? R : Kn($)),
              (k = H == null ? R : Kn(H)),
              (R = new K(z, g + "leave", $, n, L)),
              (R.target = Ae),
              (R.relatedTarget = k),
              (z = null),
              kn(L) === E &&
                ((K = new K(S, g + "enter", H, n, L)),
                (K.target = k),
                (K.relatedTarget = Ae),
                (z = K)),
              (Ae = z),
              $ && H)
            )
              t: {
                for (K = $, S = H, g = 0, k = K; k; k = Qn(k)) g++;
                for (k = 0, z = S; z; z = Qn(z)) k++;
                for (; 0 < g - k; ) (K = Qn(K)), g--;
                for (; 0 < k - g; ) (S = Qn(S)), k--;
                for (; g--; ) {
                  if (K === S || (S !== null && K === S.alternate)) break t;
                  (K = Qn(K)), (S = Qn(S));
                }
                K = null;
              }
            else K = null;
            $ !== null && iu(I, R, $, K, !1),
              H !== null && Ae !== null && iu(I, Ae, H, K, !0);
          }
        }
        e: {
          if (
            ((R = E ? Kn(E) : window),
            ($ = R.nodeName && R.nodeName.toLowerCase()),
            $ === "select" || ($ === "input" && R.type === "file"))
          )
            var Y = vp;
          else if (Fs(R))
            if (Us) Y = Sp;
            else {
              Y = wp;
              var ee = yp;
            }
          else
            ($ = R.nodeName) &&
              $.toLowerCase() === "input" &&
              (R.type === "checkbox" || R.type === "radio") &&
              (Y = xp);
          if (Y && (Y = Y(e, E))) {
            $s(I, Y, n, L);
            break e;
          }
          ee && ee(e, R, E),
            e === "focusout" &&
              (ee = R._wrapperState) &&
              ee.controlled &&
              R.type === "number" &&
              kt(R, "number", R.value);
        }
        switch (((ee = E ? Kn(E) : window), e)) {
          case "focusin":
            (Fs(ee) || ee.contentEditable === "true") &&
              ((Vn = ee), (oi = E), (Ar = null));
            break;
          case "focusout":
            Ar = oi = Vn = null;
            break;
          case "mousedown":
            li = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (li = !1), Ys(I, n, L);
            break;
          case "selectionchange":
            if (Cp) break;
          case "keydown":
          case "keyup":
            Ys(I, n, L);
        }
        var te;
        if (ei)
          e: {
            switch (e) {
              case "compositionstart":
                var ae = "onCompositionStart";
                break e;
              case "compositionend":
                ae = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ae = "onCompositionUpdate";
                break e;
            }
            ae = void 0;
          }
        else
          Wn
            ? Ds(e, n) && (ae = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (ae = "onCompositionStart");
        ae &&
          (As &&
            n.locale !== "ko" &&
            (Wn || ae !== "onCompositionStart"
              ? ae === "onCompositionEnd" && Wn && (te = Ts())
              : ((nn = L),
                (Kl = "value" in nn ? nn.value : nn.textContent),
                (Wn = !0))),
          (ee = _o(E, ae)),
          0 < ee.length &&
            ((ae = new Ms(ae, e, null, n, L)),
            I.push({ event: ae, listeners: ee }),
            te
              ? (ae.data = te)
              : ((te = bs(n)), te !== null && (ae.data = te)))),
          (te = fp ? pp(e, n) : mp(e, n)) &&
            ((E = _o(E, "onBeforeInput")),
            0 < E.length &&
              ((L = new Ms("onBeforeInput", "beforeinput", null, n, L)),
              I.push({ event: L, listeners: E }),
              (L.data = te)));
      }
      ou(I, t);
    });
  }
  function Dr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function _o(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e,
        i = l.stateNode;
      l.tag === 5 &&
        i !== null &&
        ((l = i),
        (i = yr(e, n)),
        i != null && r.unshift(Dr(e, i, l)),
        (i = yr(e, t)),
        i != null && r.push(Dr(e, i, l))),
        (e = e.return);
    }
    return r;
  }
  function Qn(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function iu(e, t, n, r, l) {
    for (var i = t._reactName, u = []; n !== null && n !== r; ) {
      var p = n,
        m = p.alternate,
        E = p.stateNode;
      if (m !== null && m === r) break;
      p.tag === 5 &&
        E !== null &&
        ((p = E),
        l
          ? ((m = yr(n, i)), m != null && u.unshift(Dr(n, m, p)))
          : l || ((m = yr(n, i)), m != null && u.push(Dr(n, m, p)))),
        (n = n.return);
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var jp = /\r\n?/g,
    Tp = /\u0000|\uFFFD/g;
  function au(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        jp,
        `
`
      )
      .replace(Tp, "");
  }
  function jo(e, t, n) {
    if (((t = au(t)), au(e) !== t && n)) throw Error(a(425));
  }
  function To() {}
  var di = null,
    fi = null;
  function pi(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var mi = typeof setTimeout == "function" ? setTimeout : void 0,
    Rp = typeof clearTimeout == "function" ? clearTimeout : void 0,
    su = typeof Promise == "function" ? Promise : void 0,
    Lp =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof su < "u"
        ? function (e) {
            return su.resolve(null).then(e).catch(Mp);
          }
        : mi;
  function Mp(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function hi(e, t) {
    var n = t,
      r = 0;
    do {
      var l = n.nextSibling;
      if ((e.removeChild(n), l && l.nodeType === 8))
        if (((n = l.data), n === "/$")) {
          if (r === 0) {
            e.removeChild(l), _r(t);
            return;
          }
          r--;
        } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
      n = l;
    } while (n);
    _r(t);
  }
  function on(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function uu(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Gn = Math.random().toString(36).slice(2),
    zt = "__reactFiber$" + Gn,
    br = "__reactProps$" + Gn,
    Bt = "__reactContainer$" + Gn,
    gi = "__reactEvents$" + Gn,
    Ip = "__reactListeners$" + Gn,
    Ap = "__reactHandles$" + Gn;
  function kn(e) {
    var t = e[zt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if ((t = n[Bt] || n[zt])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = uu(e); e !== null; ) {
            if ((n = e[zt])) return n;
            e = uu(e);
          }
        return t;
      }
      (e = n), (n = e.parentNode);
    }
    return null;
  }
  function Fr(e) {
    return (
      (e = e[zt] || e[Bt]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function Kn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(a(33));
  }
  function Ro(e) {
    return e[br] || null;
  }
  var vi = [],
    Yn = -1;
  function ln(e) {
    return { current: e };
  }
  function _e(e) {
    0 > Yn || ((e.current = vi[Yn]), (vi[Yn] = null), Yn--);
  }
  function Ce(e, t) {
    Yn++, (vi[Yn] = e.current), (e.current = t);
  }
  var an = {},
    Xe = ln(an),
    ot = ln(!1),
    En = an;
  function Xn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return an;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
      return r.__reactInternalMemoizedMaskedChildContext;
    var l = {},
      i;
    for (i in n) l[i] = t[i];
    return (
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = l)),
      l
    );
  }
  function lt(e) {
    return (e = e.childContextTypes), e != null;
  }
  function Lo() {
    _e(ot), _e(Xe);
  }
  function cu(e, t, n) {
    if (Xe.current !== an) throw Error(a(168));
    Ce(Xe, t), Ce(ot, n);
  }
  function du(e, t, n) {
    var r = e.stateNode;
    if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
      return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(a(108, ie(e) || "Unknown", l));
    return D({}, n, r);
  }
  function Mo(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        an),
      (En = Xe.current),
      Ce(Xe, e),
      Ce(ot, ot.current),
      !0
    );
  }
  function fu(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(a(169));
    n
      ? ((e = du(e, t, En)),
        (r.__reactInternalMemoizedMergedChildContext = e),
        _e(ot),
        _e(Xe),
        Ce(Xe, e))
      : _e(ot),
      Ce(ot, n);
  }
  var Wt = null,
    Io = !1,
    yi = !1;
  function pu(e) {
    Wt === null ? (Wt = [e]) : Wt.push(e);
  }
  function zp(e) {
    (Io = !0), pu(e);
  }
  function sn() {
    if (!yi && Wt !== null) {
      yi = !0;
      var e = 0,
        t = Se;
      try {
        var n = Wt;
        for (Se = 1; e < n.length; e++) {
          var r = n[e];
          do r = r(!0);
          while (r !== null);
        }
        (Wt = null), (Io = !1);
      } catch (l) {
        throw (Wt !== null && (Wt = Wt.slice(e + 1)), hs($l, sn), l);
      } finally {
        (Se = t), (yi = !1);
      }
    }
    return null;
  }
  var qn = [],
    Zn = 0,
    Ao = null,
    zo = 0,
    gt = [],
    vt = 0,
    Cn = null,
    Vt = 1,
    Ht = "";
  function Nn(e, t) {
    (qn[Zn++] = zo), (qn[Zn++] = Ao), (Ao = e), (zo = t);
  }
  function mu(e, t, n) {
    (gt[vt++] = Vt), (gt[vt++] = Ht), (gt[vt++] = Cn), (Cn = e);
    var r = Vt;
    e = Ht;
    var l = 32 - Ct(r) - 1;
    (r &= ~(1 << l)), (n += 1);
    var i = 32 - Ct(t) + l;
    if (30 < i) {
      var u = l - (l % 5);
      (i = (r & ((1 << u) - 1)).toString(32)),
        (r >>= u),
        (l -= u),
        (Vt = (1 << (32 - Ct(t) + l)) | (n << l) | r),
        (Ht = i + e);
    } else (Vt = (1 << i) | (n << l) | r), (Ht = e);
  }
  function wi(e) {
    e.return !== null && (Nn(e, 1), mu(e, 1, 0));
  }
  function xi(e) {
    for (; e === Ao; )
      (Ao = qn[--Zn]), (qn[Zn] = null), (zo = qn[--Zn]), (qn[Zn] = null);
    for (; e === Cn; )
      (Cn = gt[--vt]),
        (gt[vt] = null),
        (Ht = gt[--vt]),
        (gt[vt] = null),
        (Vt = gt[--vt]),
        (gt[vt] = null);
  }
  var dt = null,
    ft = null,
    je = !1,
    Pt = null;
  function hu(e, t) {
    var n = St(5, null, null, 0);
    (n.elementType = "DELETED"),
      (n.stateNode = t),
      (n.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
  }
  function gu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return (
          (t =
            t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (dt = e), (ft = on(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (dt = e), (ft = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((n = Cn !== null ? { id: Vt, overflow: Ht } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824,
              }),
              (n = St(18, null, null, 0)),
              (n.stateNode = t),
              (n.return = e),
              (e.child = n),
              (dt = e),
              (ft = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function Si(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function ki(e) {
    if (je) {
      var t = ft;
      if (t) {
        var n = t;
        if (!gu(e, t)) {
          if (Si(e)) throw Error(a(418));
          t = on(n.nextSibling);
          var r = dt;
          t && gu(e, t)
            ? hu(r, n)
            : ((e.flags = (e.flags & -4097) | 2), (je = !1), (dt = e));
        }
      } else {
        if (Si(e)) throw Error(a(418));
        (e.flags = (e.flags & -4097) | 2), (je = !1), (dt = e);
      }
    }
  }
  function vu(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;

    )
      e = e.return;
    dt = e;
  }
  function Oo(e) {
    if (e !== dt) return !1;
    if (!je) return vu(e), (je = !0), !1;
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !pi(e.type, e.memoizedProps))),
      t && (t = ft))
    ) {
      if (Si(e)) throw (yu(), Error(a(418)));
      for (; t; ) hu(e, t), (t = on(t.nextSibling));
    }
    if ((vu(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(a(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                ft = on(e.nextSibling);
                break e;
              }
              t--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        ft = null;
      }
    } else ft = dt ? on(e.stateNode.nextSibling) : null;
    return !0;
  }
  function yu() {
    for (var e = ft; e; ) e = on(e.nextSibling);
  }
  function Jn() {
    (ft = dt = null), (je = !1);
  }
  function Ei(e) {
    Pt === null ? (Pt = [e]) : Pt.push(e);
  }
  var Op = le.ReactCurrentBatchConfig;
  function $r(e, t, n) {
    if (
      ((e = n.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (n._owner) {
        if (((n = n._owner), n)) {
          if (n.tag !== 1) throw Error(a(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(a(147, e));
        var l = r,
          i = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === i
          ? t.ref
          : ((t = function (u) {
              var p = l.refs;
              u === null ? delete p[i] : (p[i] = u);
            }),
            (t._stringRef = i),
            t);
      }
      if (typeof e != "string") throw Error(a(284));
      if (!n._owner) throw Error(a(290, e));
    }
    return e;
  }
  function Do(e, t) {
    throw (
      ((e = Object.prototype.toString.call(t)),
      Error(
        a(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e
        )
      ))
    );
  }
  function wu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function xu(e) {
    function t(S, g) {
      if (e) {
        var k = S.deletions;
        k === null ? ((S.deletions = [g]), (S.flags |= 16)) : k.push(g);
      }
    }
    function n(S, g) {
      if (!e) return null;
      for (; g !== null; ) t(S, g), (g = g.sibling);
      return null;
    }
    function r(S, g) {
      for (S = new Map(); g !== null; )
        g.key !== null ? S.set(g.key, g) : S.set(g.index, g), (g = g.sibling);
      return S;
    }
    function l(S, g) {
      return (S = gn(S, g)), (S.index = 0), (S.sibling = null), S;
    }
    function i(S, g, k) {
      return (
        (S.index = k),
        e
          ? ((k = S.alternate),
            k !== null
              ? ((k = k.index), k < g ? ((S.flags |= 2), g) : k)
              : ((S.flags |= 2), g))
          : ((S.flags |= 1048576), g)
      );
    }
    function u(S) {
      return e && S.alternate === null && (S.flags |= 2), S;
    }
    function p(S, g, k, z) {
      return g === null || g.tag !== 6
        ? ((g = ma(k, S.mode, z)), (g.return = S), g)
        : ((g = l(g, k)), (g.return = S), g);
    }
    function m(S, g, k, z) {
      var Y = k.type;
      return Y === ne
        ? L(S, g, k.props.children, z, k.key)
        : g !== null &&
          (g.elementType === Y ||
            (typeof Y == "object" &&
              Y !== null &&
              Y.$$typeof === Ee &&
              wu(Y) === g.type))
        ? ((z = l(g, k.props)), (z.ref = $r(S, g, k)), (z.return = S), z)
        : ((z = al(k.type, k.key, k.props, null, S.mode, z)),
          (z.ref = $r(S, g, k)),
          (z.return = S),
          z);
    }
    function E(S, g, k, z) {
      return g === null ||
        g.tag !== 4 ||
        g.stateNode.containerInfo !== k.containerInfo ||
        g.stateNode.implementation !== k.implementation
        ? ((g = ha(k, S.mode, z)), (g.return = S), g)
        : ((g = l(g, k.children || [])), (g.return = S), g);
    }
    function L(S, g, k, z, Y) {
      return g === null || g.tag !== 7
        ? ((g = In(k, S.mode, z, Y)), (g.return = S), g)
        : ((g = l(g, k)), (g.return = S), g);
    }
    function I(S, g, k) {
      if ((typeof g == "string" && g !== "") || typeof g == "number")
        return (g = ma("" + g, S.mode, k)), (g.return = S), g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case de:
            return (
              (k = al(g.type, g.key, g.props, null, S.mode, k)),
              (k.ref = $r(S, null, g)),
              (k.return = S),
              k
            );
          case ge:
            return (g = ha(g, S.mode, k)), (g.return = S), g;
          case Ee:
            var z = g._init;
            return I(S, z(g._payload), k);
        }
        if (Et(g) || Z(g))
          return (g = In(g, S.mode, k, null)), (g.return = S), g;
        Do(S, g);
      }
      return null;
    }
    function R(S, g, k, z) {
      var Y = g !== null ? g.key : null;
      if ((typeof k == "string" && k !== "") || typeof k == "number")
        return Y !== null ? null : p(S, g, "" + k, z);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case de:
            return k.key === Y ? m(S, g, k, z) : null;
          case ge:
            return k.key === Y ? E(S, g, k, z) : null;
          case Ee:
            return (Y = k._init), R(S, g, Y(k._payload), z);
        }
        if (Et(k) || Z(k)) return Y !== null ? null : L(S, g, k, z, null);
        Do(S, k);
      }
      return null;
    }
    function $(S, g, k, z, Y) {
      if ((typeof z == "string" && z !== "") || typeof z == "number")
        return (S = S.get(k) || null), p(g, S, "" + z, Y);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case de:
            return (
              (S = S.get(z.key === null ? k : z.key) || null), m(g, S, z, Y)
            );
          case ge:
            return (
              (S = S.get(z.key === null ? k : z.key) || null), E(g, S, z, Y)
            );
          case Ee:
            var ee = z._init;
            return $(S, g, k, ee(z._payload), Y);
        }
        if (Et(z) || Z(z)) return (S = S.get(k) || null), L(g, S, z, Y, null);
        Do(g, z);
      }
      return null;
    }
    function H(S, g, k, z) {
      for (
        var Y = null, ee = null, te = g, ae = (g = 0), Qe = null;
        te !== null && ae < k.length;
        ae++
      ) {
        te.index > ae ? ((Qe = te), (te = null)) : (Qe = te.sibling);
        var we = R(S, te, k[ae], z);
        if (we === null) {
          te === null && (te = Qe);
          break;
        }
        e && te && we.alternate === null && t(S, te),
          (g = i(we, g, ae)),
          ee === null ? (Y = we) : (ee.sibling = we),
          (ee = we),
          (te = Qe);
      }
      if (ae === k.length) return n(S, te), je && Nn(S, ae), Y;
      if (te === null) {
        for (; ae < k.length; ae++)
          (te = I(S, k[ae], z)),
            te !== null &&
              ((g = i(te, g, ae)),
              ee === null ? (Y = te) : (ee.sibling = te),
              (ee = te));
        return je && Nn(S, ae), Y;
      }
      for (te = r(S, te); ae < k.length; ae++)
        (Qe = $(te, S, ae, k[ae], z)),
          Qe !== null &&
            (e &&
              Qe.alternate !== null &&
              te.delete(Qe.key === null ? ae : Qe.key),
            (g = i(Qe, g, ae)),
            ee === null ? (Y = Qe) : (ee.sibling = Qe),
            (ee = Qe));
      return (
        e &&
          te.forEach(function (vn) {
            return t(S, vn);
          }),
        je && Nn(S, ae),
        Y
      );
    }
    function K(S, g, k, z) {
      var Y = Z(k);
      if (typeof Y != "function") throw Error(a(150));
      if (((k = Y.call(k)), k == null)) throw Error(a(151));
      for (
        var ee = (Y = null), te = g, ae = (g = 0), Qe = null, we = k.next();
        te !== null && !we.done;
        ae++, we = k.next()
      ) {
        te.index > ae ? ((Qe = te), (te = null)) : (Qe = te.sibling);
        var vn = R(S, te, we.value, z);
        if (vn === null) {
          te === null && (te = Qe);
          break;
        }
        e && te && vn.alternate === null && t(S, te),
          (g = i(vn, g, ae)),
          ee === null ? (Y = vn) : (ee.sibling = vn),
          (ee = vn),
          (te = Qe);
      }
      if (we.done) return n(S, te), je && Nn(S, ae), Y;
      if (te === null) {
        for (; !we.done; ae++, we = k.next())
          (we = I(S, we.value, z)),
            we !== null &&
              ((g = i(we, g, ae)),
              ee === null ? (Y = we) : (ee.sibling = we),
              (ee = we));
        return je && Nn(S, ae), Y;
      }
      for (te = r(S, te); !we.done; ae++, we = k.next())
        (we = $(te, S, ae, we.value, z)),
          we !== null &&
            (e &&
              we.alternate !== null &&
              te.delete(we.key === null ? ae : we.key),
            (g = i(we, g, ae)),
            ee === null ? (Y = we) : (ee.sibling = we),
            (ee = we));
      return (
        e &&
          te.forEach(function (hm) {
            return t(S, hm);
          }),
        je && Nn(S, ae),
        Y
      );
    }
    function Ae(S, g, k, z) {
      if (
        (typeof k == "object" &&
          k !== null &&
          k.type === ne &&
          k.key === null &&
          (k = k.props.children),
        typeof k == "object" && k !== null)
      ) {
        switch (k.$$typeof) {
          case de:
            e: {
              for (var Y = k.key, ee = g; ee !== null; ) {
                if (ee.key === Y) {
                  if (((Y = k.type), Y === ne)) {
                    if (ee.tag === 7) {
                      n(S, ee.sibling),
                        (g = l(ee, k.props.children)),
                        (g.return = S),
                        (S = g);
                      break e;
                    }
                  } else if (
                    ee.elementType === Y ||
                    (typeof Y == "object" &&
                      Y !== null &&
                      Y.$$typeof === Ee &&
                      wu(Y) === ee.type)
                  ) {
                    n(S, ee.sibling),
                      (g = l(ee, k.props)),
                      (g.ref = $r(S, ee, k)),
                      (g.return = S),
                      (S = g);
                    break e;
                  }
                  n(S, ee);
                  break;
                } else t(S, ee);
                ee = ee.sibling;
              }
              k.type === ne
                ? ((g = In(k.props.children, S.mode, z, k.key)),
                  (g.return = S),
                  (S = g))
                : ((z = al(k.type, k.key, k.props, null, S.mode, z)),
                  (z.ref = $r(S, g, k)),
                  (z.return = S),
                  (S = z));
            }
            return u(S);
          case ge:
            e: {
              for (ee = k.key; g !== null; ) {
                if (g.key === ee)
                  if (
                    g.tag === 4 &&
                    g.stateNode.containerInfo === k.containerInfo &&
                    g.stateNode.implementation === k.implementation
                  ) {
                    n(S, g.sibling),
                      (g = l(g, k.children || [])),
                      (g.return = S),
                      (S = g);
                    break e;
                  } else {
                    n(S, g);
                    break;
                  }
                else t(S, g);
                g = g.sibling;
              }
              (g = ha(k, S.mode, z)), (g.return = S), (S = g);
            }
            return u(S);
          case Ee:
            return (ee = k._init), Ae(S, g, ee(k._payload), z);
        }
        if (Et(k)) return H(S, g, k, z);
        if (Z(k)) return K(S, g, k, z);
        Do(S, k);
      }
      return (typeof k == "string" && k !== "") || typeof k == "number"
        ? ((k = "" + k),
          g !== null && g.tag === 6
            ? (n(S, g.sibling), (g = l(g, k)), (g.return = S), (S = g))
            : (n(S, g), (g = ma(k, S.mode, z)), (g.return = S), (S = g)),
          u(S))
        : n(S, g);
    }
    return Ae;
  }
  var er = xu(!0),
    Su = xu(!1),
    bo = ln(null),
    Fo = null,
    tr = null,
    Ci = null;
  function Ni() {
    Ci = tr = Fo = null;
  }
  function Pi(e) {
    var t = bo.current;
    _e(bo), (e._currentValue = t);
  }
  function _i(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
          : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function nr(e, t) {
    (Fo = e),
      (Ci = tr = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        ((e.lanes & t) !== 0 && (it = !0), (e.firstContext = null));
  }
  function yt(e) {
    var t = e._currentValue;
    if (Ci !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), tr === null)) {
        if (Fo === null) throw Error(a(308));
        (tr = e), (Fo.dependencies = { lanes: 0, firstContext: e });
      } else tr = tr.next = e;
    return t;
  }
  var Pn = null;
  function ji(e) {
    Pn === null ? (Pn = [e]) : Pn.push(e);
  }
  function ku(e, t, n, r) {
    var l = t.interleaved;
    return (
      l === null ? ((n.next = n), ji(t)) : ((n.next = l.next), (l.next = n)),
      (t.interleaved = n),
      Qt(e, r)
    );
  }
  function Qt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
      (e.childLanes |= t),
        (n = e.alternate),
        n !== null && (n.childLanes |= t),
        (n = e),
        (e = e.return);
    return n.tag === 3 ? n.stateNode : null;
  }
  var un = !1;
  function Ti(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function Eu(e, t) {
    (e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        });
  }
  function Gt(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function cn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), (ye & 2) !== 0)) {
      var l = r.pending;
      return (
        l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
        (r.pending = t),
        Qt(e, n)
      );
    }
    return (
      (l = r.interleaved),
      l === null ? ((t.next = t), ji(r)) : ((t.next = l.next), (l.next = t)),
      (r.interleaved = t),
      Qt(e, n)
    );
  }
  function $o(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
    ) {
      var r = t.lanes;
      (r &= e.pendingLanes), (n |= r), (t.lanes = n), Wl(e, n);
    }
  }
  function Cu(e, t) {
    var n = e.updateQueue,
      r = e.alternate;
    if (r !== null && ((r = r.updateQueue), n === r)) {
      var l = null,
        i = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var u = {
            eventTime: n.eventTime,
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: n.callback,
            next: null,
          };
          i === null ? (l = i = u) : (i = i.next = u), (n = n.next);
        } while (n !== null);
        i === null ? (l = i = t) : (i = i.next = t);
      } else l = i = t;
      (n = {
        baseState: r.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: i,
        shared: r.shared,
        effects: r.effects,
      }),
        (e.updateQueue = n);
      return;
    }
    (e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t);
  }
  function Uo(e, t, n, r) {
    var l = e.updateQueue;
    un = !1;
    var i = l.firstBaseUpdate,
      u = l.lastBaseUpdate,
      p = l.shared.pending;
    if (p !== null) {
      l.shared.pending = null;
      var m = p,
        E = m.next;
      (m.next = null), u === null ? (i = E) : (u.next = E), (u = m);
      var L = e.alternate;
      L !== null &&
        ((L = L.updateQueue),
        (p = L.lastBaseUpdate),
        p !== u &&
          (p === null ? (L.firstBaseUpdate = E) : (p.next = E),
          (L.lastBaseUpdate = m)));
    }
    if (i !== null) {
      var I = l.baseState;
      (u = 0), (L = E = m = null), (p = i);
      do {
        var R = p.lane,
          $ = p.eventTime;
        if ((r & R) === R) {
          L !== null &&
            (L = L.next =
              {
                eventTime: $,
                lane: 0,
                tag: p.tag,
                payload: p.payload,
                callback: p.callback,
                next: null,
              });
          e: {
            var H = e,
              K = p;
            switch (((R = t), ($ = n), K.tag)) {
              case 1:
                if (((H = K.payload), typeof H == "function")) {
                  I = H.call($, I, R);
                  break e;
                }
                I = H;
                break e;
              case 3:
                H.flags = (H.flags & -65537) | 128;
              case 0:
                if (
                  ((H = K.payload),
                  (R = typeof H == "function" ? H.call($, I, R) : H),
                  R == null)
                )
                  break e;
                I = D({}, I, R);
                break e;
              case 2:
                un = !0;
            }
          }
          p.callback !== null &&
            p.lane !== 0 &&
            ((e.flags |= 64),
            (R = l.effects),
            R === null ? (l.effects = [p]) : R.push(p));
        } else
          ($ = {
            eventTime: $,
            lane: R,
            tag: p.tag,
            payload: p.payload,
            callback: p.callback,
            next: null,
          }),
            L === null ? ((E = L = $), (m = I)) : (L = L.next = $),
            (u |= R);
        if (((p = p.next), p === null)) {
          if (((p = l.shared.pending), p === null)) break;
          (R = p),
            (p = R.next),
            (R.next = null),
            (l.lastBaseUpdate = R),
            (l.shared.pending = null);
        }
      } while (!0);
      if (
        (L === null && (m = I),
        (l.baseState = m),
        (l.firstBaseUpdate = E),
        (l.lastBaseUpdate = L),
        (t = l.shared.interleaved),
        t !== null)
      ) {
        l = t;
        do (u |= l.lane), (l = l.next);
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      (Tn |= u), (e.lanes = u), (e.memoizedState = I);
    }
  }
  function Nu(e, t, n) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var r = e[t],
          l = r.callback;
        if (l !== null) {
          if (((r.callback = null), (r = n), typeof l != "function"))
            throw Error(a(191, l));
          l.call(r);
        }
      }
  }
  var Ur = {},
    Ot = ln(Ur),
    Br = ln(Ur),
    Wr = ln(Ur);
  function _n(e) {
    if (e === Ur) throw Error(a(174));
    return e;
  }
  function Ri(e, t) {
    switch ((Ce(Wr, t), Ce(Br, e), Ce(Ot, Ur), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ll(null, "");
        break;
      default:
        (e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = Ll(t, e));
    }
    _e(Ot), Ce(Ot, t);
  }
  function rr() {
    _e(Ot), _e(Br), _e(Wr);
  }
  function Pu(e) {
    _n(Wr.current);
    var t = _n(Ot.current),
      n = Ll(t, e.type);
    t !== n && (Ce(Br, e), Ce(Ot, n));
  }
  function Li(e) {
    Br.current === e && (_e(Ot), _e(Br));
  }
  var Te = ln(0);
  function Bo(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        (t.child.return = t), (t = t.child);
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
    return null;
  }
  var Mi = [];
  function Ii() {
    for (var e = 0; e < Mi.length; e++)
      Mi[e]._workInProgressVersionPrimary = null;
    Mi.length = 0;
  }
  var Wo = le.ReactCurrentDispatcher,
    Ai = le.ReactCurrentBatchConfig,
    jn = 0,
    Re = null,
    be = null,
    Ve = null,
    Vo = !1,
    Vr = !1,
    Hr = 0,
    Dp = 0;
  function qe() {
    throw Error(a(321));
  }
  function zi(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Nt(e[n], t[n])) return !1;
    return !0;
  }
  function Oi(e, t, n, r, l, i) {
    if (
      ((jn = i),
      (Re = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (Wo.current = e === null || e.memoizedState === null ? Up : Bp),
      (e = n(r, l)),
      Vr)
    ) {
      i = 0;
      do {
        if (((Vr = !1), (Hr = 0), 25 <= i)) throw Error(a(301));
        (i += 1),
          (Ve = be = null),
          (t.updateQueue = null),
          (Wo.current = Wp),
          (e = n(r, l));
      } while (Vr);
    }
    if (
      ((Wo.current = Go),
      (t = be !== null && be.next !== null),
      (jn = 0),
      (Ve = be = Re = null),
      (Vo = !1),
      t)
    )
      throw Error(a(300));
    return e;
  }
  function Di() {
    var e = Hr !== 0;
    return (Hr = 0), e;
  }
  function Dt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Ve === null ? (Re.memoizedState = Ve = e) : (Ve = Ve.next = e), Ve;
  }
  function wt() {
    if (be === null) {
      var e = Re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = be.next;
    var t = Ve === null ? Re.memoizedState : Ve.next;
    if (t !== null) (Ve = t), (be = e);
    else {
      if (e === null) throw Error(a(310));
      (be = e),
        (e = {
          memoizedState: be.memoizedState,
          baseState: be.baseState,
          baseQueue: be.baseQueue,
          queue: be.queue,
          next: null,
        }),
        Ve === null ? (Re.memoizedState = Ve = e) : (Ve = Ve.next = e);
    }
    return Ve;
  }
  function Qr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function bi(e) {
    var t = wt(),
      n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = e;
    var r = be,
      l = r.baseQueue,
      i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var u = l.next;
        (l.next = i.next), (i.next = u);
      }
      (r.baseQueue = l = i), (n.pending = null);
    }
    if (l !== null) {
      (i = l.next), (r = r.baseState);
      var p = (u = null),
        m = null,
        E = i;
      do {
        var L = E.lane;
        if ((jn & L) === L)
          m !== null &&
            (m = m.next =
              {
                lane: 0,
                action: E.action,
                hasEagerState: E.hasEagerState,
                eagerState: E.eagerState,
                next: null,
              }),
            (r = E.hasEagerState ? E.eagerState : e(r, E.action));
        else {
          var I = {
            lane: L,
            action: E.action,
            hasEagerState: E.hasEagerState,
            eagerState: E.eagerState,
            next: null,
          };
          m === null ? ((p = m = I), (u = r)) : (m = m.next = I),
            (Re.lanes |= L),
            (Tn |= L);
        }
        E = E.next;
      } while (E !== null && E !== i);
      m === null ? (u = r) : (m.next = p),
        Nt(r, t.memoizedState) || (it = !0),
        (t.memoizedState = r),
        (t.baseState = u),
        (t.baseQueue = m),
        (n.lastRenderedState = r);
    }
    if (((e = n.interleaved), e !== null)) {
      l = e;
      do (i = l.lane), (Re.lanes |= i), (Tn |= i), (l = l.next);
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Fi(e) {
    var t = wt(),
      n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
      l = n.pending,
      i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var u = (l = l.next);
      do (i = e(i, u.action)), (u = u.next);
      while (u !== l);
      Nt(i, t.memoizedState) || (it = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (n.lastRenderedState = i);
    }
    return [i, r];
  }
  function _u() {}
  function ju(e, t) {
    var n = Re,
      r = wt(),
      l = t(),
      i = !Nt(r.memoizedState, l);
    if (
      (i && ((r.memoizedState = l), (it = !0)),
      (r = r.queue),
      $i(Lu.bind(null, n, r, e), [e]),
      r.getSnapshot !== t || i || (Ve !== null && Ve.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        Gr(9, Ru.bind(null, n, r, l, t), void 0, null),
        He === null)
      )
        throw Error(a(349));
      (jn & 30) !== 0 || Tu(n, t, l);
    }
    return l;
  }
  function Tu(e, t, n) {
    (e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = Re.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Re.updateQueue = t),
          (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
  }
  function Ru(e, t, n, r) {
    (t.value = n), (t.getSnapshot = r), Mu(t) && Iu(e);
  }
  function Lu(e, t, n) {
    return n(function () {
      Mu(t) && Iu(e);
    });
  }
  function Mu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Nt(e, n);
    } catch {
      return !0;
    }
  }
  function Iu(e) {
    var t = Qt(e, 1);
    t !== null && Rt(t, e, 1, -1);
  }
  function Au(e) {
    var t = Dt();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Qr,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = $p.bind(null, Re, e)),
      [t.memoizedState, e]
    );
  }
  function Gr(e, t, n, r) {
    return (
      (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
      (t = Re.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Re.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((n = t.lastEffect),
          n === null
            ? (t.lastEffect = e.next = e)
            : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
      e
    );
  }
  function zu() {
    return wt().memoizedState;
  }
  function Ho(e, t, n, r) {
    var l = Dt();
    (Re.flags |= e),
      (l.memoizedState = Gr(1 | t, n, void 0, r === void 0 ? null : r));
  }
  function Qo(e, t, n, r) {
    var l = wt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (be !== null) {
      var u = be.memoizedState;
      if (((i = u.destroy), r !== null && zi(r, u.deps))) {
        l.memoizedState = Gr(t, n, i, r);
        return;
      }
    }
    (Re.flags |= e), (l.memoizedState = Gr(1 | t, n, i, r));
  }
  function Ou(e, t) {
    return Ho(8390656, 8, e, t);
  }
  function $i(e, t) {
    return Qo(2048, 8, e, t);
  }
  function Du(e, t) {
    return Qo(4, 2, e, t);
  }
  function bu(e, t) {
    return Qo(4, 4, e, t);
  }
  function Fu(e, t) {
    if (typeof t == "function")
      return (
        (e = e()),
        t(e),
        function () {
          t(null);
        }
      );
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function $u(e, t, n) {
    return (
      (n = n != null ? n.concat([e]) : null), Qo(4, 4, Fu.bind(null, t, e), n)
    );
  }
  function Ui() {}
  function Uu(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && zi(t, r[1])
      ? r[0]
      : ((n.memoizedState = [e, t]), e);
  }
  function Bu(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && zi(t, r[1])
      ? r[0]
      : ((e = e()), (n.memoizedState = [e, t]), e);
  }
  function Wu(e, t, n) {
    return (jn & 21) === 0
      ? (e.baseState && ((e.baseState = !1), (it = !0)), (e.memoizedState = n))
      : (Nt(n, t) ||
          ((n = ws()), (Re.lanes |= n), (Tn |= n), (e.baseState = !0)),
        t);
  }
  function bp(e, t) {
    var n = Se;
    (Se = n !== 0 && 4 > n ? n : 4), e(!0);
    var r = Ai.transition;
    Ai.transition = {};
    try {
      e(!1), t();
    } finally {
      (Se = n), (Ai.transition = r);
    }
  }
  function Vu() {
    return wt().memoizedState;
  }
  function Fp(e, t, n) {
    var r = mn(e);
    if (
      ((n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Hu(e))
    )
      Qu(t, n);
    else if (((n = ku(e, t, n, r)), n !== null)) {
      var l = tt();
      Rt(n, e, r, l), Gu(n, t, r);
    }
  }
  function $p(e, t, n) {
    var r = mn(e),
      l = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (Hu(e)) Qu(t, l);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var u = t.lastRenderedState,
            p = i(u, n);
          if (((l.hasEagerState = !0), (l.eagerState = p), Nt(p, u))) {
            var m = t.interleaved;
            m === null
              ? ((l.next = l), ji(t))
              : ((l.next = m.next), (m.next = l)),
              (t.interleaved = l);
            return;
          }
        } catch {
        } finally {
        }
      (n = ku(e, t, l, r)),
        n !== null && ((l = tt()), Rt(n, e, r, l), Gu(n, t, r));
    }
  }
  function Hu(e) {
    var t = e.alternate;
    return e === Re || (t !== null && t === Re);
  }
  function Qu(e, t) {
    Vr = Vo = !0;
    var n = e.pending;
    n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t);
  }
  function Gu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      (r &= e.pendingLanes), (n |= r), (t.lanes = n), Wl(e, n);
    }
  }
  var Go = {
      readContext: yt,
      useCallback: qe,
      useContext: qe,
      useEffect: qe,
      useImperativeHandle: qe,
      useInsertionEffect: qe,
      useLayoutEffect: qe,
      useMemo: qe,
      useReducer: qe,
      useRef: qe,
      useState: qe,
      useDebugValue: qe,
      useDeferredValue: qe,
      useTransition: qe,
      useMutableSource: qe,
      useSyncExternalStore: qe,
      useId: qe,
      unstable_isNewReconciler: !1,
    },
    Up = {
      readContext: yt,
      useCallback: function (e, t) {
        return (Dt().memoizedState = [e, t === void 0 ? null : t]), e;
      },
      useContext: yt,
      useEffect: Ou,
      useImperativeHandle: function (e, t, n) {
        return (
          (n = n != null ? n.concat([e]) : null),
          Ho(4194308, 4, Fu.bind(null, t, e), n)
        );
      },
      useLayoutEffect: function (e, t) {
        return Ho(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return Ho(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = Dt();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (n.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, n) {
        var r = Dt();
        return (
          (t = n !== void 0 ? n(t) : t),
          (r.memoizedState = r.baseState = t),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t,
          }),
          (r.queue = e),
          (e = e.dispatch = Fp.bind(null, Re, e)),
          [r.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = Dt();
        return (e = { current: e }), (t.memoizedState = e);
      },
      useState: Au,
      useDebugValue: Ui,
      useDeferredValue: function (e) {
        return (Dt().memoizedState = e);
      },
      useTransition: function () {
        var e = Au(!1),
          t = e[0];
        return (e = bp.bind(null, e[1])), (Dt().memoizedState = e), [t, e];
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, n) {
        var r = Re,
          l = Dt();
        if (je) {
          if (n === void 0) throw Error(a(407));
          n = n();
        } else {
          if (((n = t()), He === null)) throw Error(a(349));
          (jn & 30) !== 0 || Tu(r, t, n);
        }
        l.memoizedState = n;
        var i = { value: n, getSnapshot: t };
        return (
          (l.queue = i),
          Ou(Lu.bind(null, r, i, e), [e]),
          (r.flags |= 2048),
          Gr(9, Ru.bind(null, r, i, n, t), void 0, null),
          n
        );
      },
      useId: function () {
        var e = Dt(),
          t = He.identifierPrefix;
        if (je) {
          var n = Ht,
            r = Vt;
          (n = (r & ~(1 << (32 - Ct(r) - 1))).toString(32) + n),
            (t = ":" + t + "R" + n),
            (n = Hr++),
            0 < n && (t += "H" + n.toString(32)),
            (t += ":");
        } else (n = Dp++), (t = ":" + t + "r" + n.toString(32) + ":");
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    Bp = {
      readContext: yt,
      useCallback: Uu,
      useContext: yt,
      useEffect: $i,
      useImperativeHandle: $u,
      useInsertionEffect: Du,
      useLayoutEffect: bu,
      useMemo: Bu,
      useReducer: bi,
      useRef: zu,
      useState: function () {
        return bi(Qr);
      },
      useDebugValue: Ui,
      useDeferredValue: function (e) {
        var t = wt();
        return Wu(t, be.memoizedState, e);
      },
      useTransition: function () {
        var e = bi(Qr)[0],
          t = wt().memoizedState;
        return [e, t];
      },
      useMutableSource: _u,
      useSyncExternalStore: ju,
      useId: Vu,
      unstable_isNewReconciler: !1,
    },
    Wp = {
      readContext: yt,
      useCallback: Uu,
      useContext: yt,
      useEffect: $i,
      useImperativeHandle: $u,
      useInsertionEffect: Du,
      useLayoutEffect: bu,
      useMemo: Bu,
      useReducer: Fi,
      useRef: zu,
      useState: function () {
        return Fi(Qr);
      },
      useDebugValue: Ui,
      useDeferredValue: function (e) {
        var t = wt();
        return be === null ? (t.memoizedState = e) : Wu(t, be.memoizedState, e);
      },
      useTransition: function () {
        var e = Fi(Qr)[0],
          t = wt().memoizedState;
        return [e, t];
      },
      useMutableSource: _u,
      useSyncExternalStore: ju,
      useId: Vu,
      unstable_isNewReconciler: !1,
    };
  function _t(e, t) {
    if (e && e.defaultProps) {
      (t = D({}, t)), (e = e.defaultProps);
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Bi(e, t, n, r) {
    (t = e.memoizedState),
      (n = n(r, t)),
      (n = n == null ? t : D({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Ko = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? Sn(e) === e : !1;
    },
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var r = tt(),
        l = mn(e),
        i = Gt(r, l);
      (i.payload = t),
        n != null && (i.callback = n),
        (t = cn(e, i, l)),
        t !== null && (Rt(t, e, l, r), $o(t, e, l));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var r = tt(),
        l = mn(e),
        i = Gt(r, l);
      (i.tag = 1),
        (i.payload = t),
        n != null && (i.callback = n),
        (t = cn(e, i, l)),
        t !== null && (Rt(t, e, l, r), $o(t, e, l));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = tt(),
        r = mn(e),
        l = Gt(n, r);
      (l.tag = 2),
        t != null && (l.callback = t),
        (t = cn(e, l, r)),
        t !== null && (Rt(t, e, r, n), $o(t, e, r));
    },
  };
  function Ku(e, t, n, r, l, i, u) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(r, i, u)
        : t.prototype && t.prototype.isPureReactComponent
        ? !Ir(n, r) || !Ir(l, i)
        : !0
    );
  }
  function Yu(e, t, n) {
    var r = !1,
      l = an,
      i = t.contextType;
    return (
      typeof i == "object" && i !== null
        ? (i = yt(i))
        : ((l = lt(t) ? En : Xe.current),
          (r = t.contextTypes),
          (i = (r = r != null) ? Xn(e, l) : an)),
      (t = new t(n, i)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = Ko),
      (e.stateNode = t),
      (t._reactInternals = e),
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = l),
        (e.__reactInternalMemoizedMaskedChildContext = i)),
      t
    );
  }
  function Xu(e, t, n, r) {
    (e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, r),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, r),
      t.state !== e && Ko.enqueueReplaceState(t, t.state, null);
  }
  function Wi(e, t, n, r) {
    var l = e.stateNode;
    (l.props = n), (l.state = e.memoizedState), (l.refs = {}), Ti(e);
    var i = t.contextType;
    typeof i == "object" && i !== null
      ? (l.context = yt(i))
      : ((i = lt(t) ? En : Xe.current), (l.context = Xn(e, i))),
      (l.state = e.memoizedState),
      (i = t.getDerivedStateFromProps),
      typeof i == "function" && (Bi(e, t, i, n), (l.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof l.getSnapshotBeforeUpdate == "function" ||
        (typeof l.UNSAFE_componentWillMount != "function" &&
          typeof l.componentWillMount != "function") ||
        ((t = l.state),
        typeof l.componentWillMount == "function" && l.componentWillMount(),
        typeof l.UNSAFE_componentWillMount == "function" &&
          l.UNSAFE_componentWillMount(),
        t !== l.state && Ko.enqueueReplaceState(l, l.state, null),
        Uo(e, n, l, r),
        (l.state = e.memoizedState)),
      typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function or(e, t) {
    try {
      var n = "",
        r = t;
      do (n += fe(r)), (r = r.return);
      while (r);
      var l = n;
    } catch (i) {
      l =
        `
Error generating stack: ` +
        i.message +
        `
` +
        i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Vi(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Hi(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  var Vp = typeof WeakMap == "function" ? WeakMap : Map;
  function qu(e, t, n) {
    (n = Gt(-1, n)), (n.tag = 3), (n.payload = { element: null });
    var r = t.value;
    return (
      (n.callback = function () {
        tl || ((tl = !0), (ia = r)), Hi(e, t);
      }),
      n
    );
  }
  function Zu(e, t, n) {
    (n = Gt(-1, n)), (n.tag = 3);
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      (n.payload = function () {
        return r(l);
      }),
        (n.callback = function () {
          Hi(e, t);
        });
    }
    var i = e.stateNode;
    return (
      i !== null &&
        typeof i.componentDidCatch == "function" &&
        (n.callback = function () {
          Hi(e, t),
            typeof r != "function" &&
              (fn === null ? (fn = new Set([this])) : fn.add(this));
          var u = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: u !== null ? u : "",
          });
        }),
      n
    );
  }
  function Ju(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Vp();
      var l = new Set();
      r.set(t, l);
    } else (l = r.get(t)), l === void 0 && ((l = new Set()), r.set(t, l));
    l.has(n) || (l.add(n), (e = om.bind(null, e, t, n)), t.then(e, e));
  }
  function ec(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function tc(e, t, n, r, l) {
    return (e.mode & 1) === 0
      ? (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (n.flags |= 131072),
            (n.flags &= -52805),
            n.tag === 1 &&
              (n.alternate === null
                ? (n.tag = 17)
                : ((t = Gt(-1, 1)), (t.tag = 2), cn(n, t, 1))),
            (n.lanes |= 1)),
        e)
      : ((e.flags |= 65536), (e.lanes = l), e);
  }
  var Hp = le.ReactCurrentOwner,
    it = !1;
  function et(e, t, n, r) {
    t.child = e === null ? Su(t, null, n, r) : er(t, e.child, n, r);
  }
  function nc(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return (
      nr(t, l),
      (r = Oi(e, t, n, r, i, l)),
      (n = Di()),
      e !== null && !it
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          Kt(e, t, l))
        : (je && n && wi(t), (t.flags |= 1), et(e, t, r, l), t.child)
    );
  }
  function rc(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" &&
        !pa(i) &&
        i.defaultProps === void 0 &&
        n.compare === null &&
        n.defaultProps === void 0
        ? ((t.tag = 15), (t.type = i), oc(e, t, i, r, l))
        : ((e = al(n.type, null, r, t, t.mode, l)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), (e.lanes & l) === 0)) {
      var u = i.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : Ir), n(u, r) && e.ref === t.ref)
      )
        return Kt(e, t, l);
    }
    return (
      (t.flags |= 1),
      (e = gn(i, r)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function oc(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Ir(i, r) && e.ref === t.ref)
        if (((it = !1), (t.pendingProps = r = i), (e.lanes & l) !== 0))
          (e.flags & 131072) !== 0 && (it = !0);
        else return (t.lanes = e.lanes), Kt(e, t, l);
    }
    return Qi(e, t, n, r, l);
  }
  function lc(e, t, n) {
    var r = t.pendingProps,
      l = r.children,
      i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
      if ((t.mode & 1) === 0)
        (t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          Ce(ir, pt),
          (pt |= n);
      else {
        if ((n & 1073741824) === 0)
          return (
            (e = i !== null ? i.baseLanes | n : n),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            Ce(ir, pt),
            (pt |= e),
            null
          );
        (t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (r = i !== null ? i.baseLanes : n),
          Ce(ir, pt),
          (pt |= r);
      }
    else
      i !== null ? ((r = i.baseLanes | n), (t.memoizedState = null)) : (r = n),
        Ce(ir, pt),
        (pt |= r);
    return et(e, t, l, n), t.child;
  }
  function ic(e, t) {
    var n = t.ref;
    ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function Qi(e, t, n, r, l) {
    var i = lt(n) ? En : Xe.current;
    return (
      (i = Xn(t, i)),
      nr(t, l),
      (n = Oi(e, t, n, r, i, l)),
      (r = Di()),
      e !== null && !it
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          Kt(e, t, l))
        : (je && r && wi(t), (t.flags |= 1), et(e, t, n, l), t.child)
    );
  }
  function ac(e, t, n, r, l) {
    if (lt(n)) {
      var i = !0;
      Mo(t);
    } else i = !1;
    if ((nr(t, l), t.stateNode === null))
      Xo(e, t), Yu(t, n, r), Wi(t, n, r, l), (r = !0);
    else if (e === null) {
      var u = t.stateNode,
        p = t.memoizedProps;
      u.props = p;
      var m = u.context,
        E = n.contextType;
      typeof E == "object" && E !== null
        ? (E = yt(E))
        : ((E = lt(n) ? En : Xe.current), (E = Xn(t, E)));
      var L = n.getDerivedStateFromProps,
        I =
          typeof L == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function";
      I ||
        (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
          typeof u.componentWillReceiveProps != "function") ||
        ((p !== r || m !== E) && Xu(t, u, r, E)),
        (un = !1);
      var R = t.memoizedState;
      (u.state = R),
        Uo(t, r, u, l),
        (m = t.memoizedState),
        p !== r || R !== m || ot.current || un
          ? (typeof L == "function" && (Bi(t, n, L, r), (m = t.memoizedState)),
            (p = un || Ku(t, n, p, r, R, m, E))
              ? (I ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = r),
                (t.memoizedState = m)),
            (u.props = r),
            (u.state = m),
            (u.context = E),
            (r = p))
          : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
            (r = !1));
    } else {
      (u = t.stateNode),
        Eu(e, t),
        (p = t.memoizedProps),
        (E = t.type === t.elementType ? p : _t(t.type, p)),
        (u.props = E),
        (I = t.pendingProps),
        (R = u.context),
        (m = n.contextType),
        typeof m == "object" && m !== null
          ? (m = yt(m))
          : ((m = lt(n) ? En : Xe.current), (m = Xn(t, m)));
      var $ = n.getDerivedStateFromProps;
      (L =
        typeof $ == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function") ||
        (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
          typeof u.componentWillReceiveProps != "function") ||
        ((p !== I || R !== m) && Xu(t, u, r, m)),
        (un = !1),
        (R = t.memoizedState),
        (u.state = R),
        Uo(t, r, u, l);
      var H = t.memoizedState;
      p !== I || R !== H || ot.current || un
        ? (typeof $ == "function" && (Bi(t, n, $, r), (H = t.memoizedState)),
          (E = un || Ku(t, n, E, r, R, H, m) || !1)
            ? (L ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(r, H, m),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(r, H, m)),
              typeof u.componentDidUpdate == "function" && (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (p === e.memoizedProps && R === e.memoizedState) ||
                (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (p === e.memoizedProps && R === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = r),
              (t.memoizedState = H)),
          (u.props = r),
          (u.state = H),
          (u.context = m),
          (r = E))
        : (typeof u.componentDidUpdate != "function" ||
            (p === e.memoizedProps && R === e.memoizedState) ||
            (t.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (p === e.memoizedProps && R === e.memoizedState) ||
            (t.flags |= 1024),
          (r = !1));
    }
    return Gi(e, t, n, r, i, l);
  }
  function Gi(e, t, n, r, l, i) {
    ic(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return l && fu(t, n, !1), Kt(e, t, i);
    (r = t.stateNode), (Hp.current = t);
    var p =
      u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return (
      (t.flags |= 1),
      e !== null && u
        ? ((t.child = er(t, e.child, null, i)), (t.child = er(t, null, p, i)))
        : et(e, t, p, i),
      (t.memoizedState = r.state),
      l && fu(t, n, !0),
      t.child
    );
  }
  function sc(e) {
    var t = e.stateNode;
    t.pendingContext
      ? cu(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && cu(e, t.context, !1),
      Ri(e, t.containerInfo);
  }
  function uc(e, t, n, r, l) {
    return Jn(), Ei(l), (t.flags |= 256), et(e, t, n, r), t.child;
  }
  var Ki = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Yi(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function cc(e, t, n) {
    var r = t.pendingProps,
      l = Te.current,
      i = !1,
      u = (t.flags & 128) !== 0,
      p;
    if (
      ((p = u) ||
        (p = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
      p
        ? ((i = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (l |= 1),
      Ce(Te, l & 1),
      e === null)
    )
      return (
        ki(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? ((t.mode & 1) === 0
              ? (t.lanes = 1)
              : e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824),
            null)
          : ((u = r.children),
            (e = r.fallback),
            i
              ? ((r = t.mode),
                (i = t.child),
                (u = { mode: "hidden", children: u }),
                (r & 1) === 0 && i !== null
                  ? ((i.childLanes = 0), (i.pendingProps = u))
                  : (i = sl(u, r, 0, null)),
                (e = In(e, r, n, null)),
                (i.return = t),
                (e.return = t),
                (i.sibling = e),
                (t.child = i),
                (t.child.memoizedState = Yi(n)),
                (t.memoizedState = Ki),
                e)
              : Xi(t, u))
      );
    if (((l = e.memoizedState), l !== null && ((p = l.dehydrated), p !== null)))
      return Qp(e, t, u, r, p, l, n);
    if (i) {
      (i = r.fallback), (u = t.mode), (l = e.child), (p = l.sibling);
      var m = { mode: "hidden", children: r.children };
      return (
        (u & 1) === 0 && t.child !== l
          ? ((r = t.child),
            (r.childLanes = 0),
            (r.pendingProps = m),
            (t.deletions = null))
          : ((r = gn(l, m)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
        p !== null ? (i = gn(p, i)) : ((i = In(i, u, n, null)), (i.flags |= 2)),
        (i.return = t),
        (r.return = t),
        (r.sibling = i),
        (t.child = r),
        (r = i),
        (i = t.child),
        (u = e.child.memoizedState),
        (u =
          u === null
            ? Yi(n)
            : {
                baseLanes: u.baseLanes | n,
                cachePool: null,
                transitions: u.transitions,
              }),
        (i.memoizedState = u),
        (i.childLanes = e.childLanes & ~n),
        (t.memoizedState = Ki),
        r
      );
    }
    return (
      (i = e.child),
      (e = i.sibling),
      (r = gn(i, { mode: "visible", children: r.children })),
      (t.mode & 1) === 0 && (r.lanes = n),
      (r.return = t),
      (r.sibling = null),
      e !== null &&
        ((n = t.deletions),
        n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
      (t.child = r),
      (t.memoizedState = null),
      r
    );
  }
  function Xi(e, t) {
    return (
      (t = sl({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Yo(e, t, n, r) {
    return (
      r !== null && Ei(r),
      er(t, e.child, null, n),
      (e = Xi(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function Qp(e, t, n, r, l, i, u) {
    if (n)
      return t.flags & 256
        ? ((t.flags &= -257), (r = Vi(Error(a(422)))), Yo(e, t, u, r))
        : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((i = r.fallback),
          (l = t.mode),
          (r = sl({ mode: "visible", children: r.children }, l, 0, null)),
          (i = In(i, l, u, null)),
          (i.flags |= 2),
          (r.return = t),
          (i.return = t),
          (r.sibling = i),
          (t.child = r),
          (t.mode & 1) !== 0 && er(t, e.child, null, u),
          (t.child.memoizedState = Yi(u)),
          (t.memoizedState = Ki),
          i);
    if ((t.mode & 1) === 0) return Yo(e, t, u, null);
    if (l.data === "$!") {
      if (((r = l.nextSibling && l.nextSibling.dataset), r)) var p = r.dgst;
      return (
        (r = p), (i = Error(a(419))), (r = Vi(i, r, void 0)), Yo(e, t, u, r)
      );
    }
    if (((p = (u & e.childLanes) !== 0), it || p)) {
      if (((r = He), r !== null)) {
        switch (u & -u) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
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
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        (l = (l & (r.suspendedLanes | u)) !== 0 ? 0 : l),
          l !== 0 &&
            l !== i.retryLane &&
            ((i.retryLane = l), Qt(e, l), Rt(r, e, l, -1));
      }
      return fa(), (r = Vi(Error(a(421)))), Yo(e, t, u, r);
    }
    return l.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = lm.bind(null, e)),
        (l._reactRetry = t),
        null)
      : ((e = i.treeContext),
        (ft = on(l.nextSibling)),
        (dt = t),
        (je = !0),
        (Pt = null),
        e !== null &&
          ((gt[vt++] = Vt),
          (gt[vt++] = Ht),
          (gt[vt++] = Cn),
          (Vt = e.id),
          (Ht = e.overflow),
          (Cn = t)),
        (t = Xi(t, r.children)),
        (t.flags |= 4096),
        t);
  }
  function dc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), _i(e.return, t, n);
  }
  function qi(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: n,
          tailMode: l,
        })
      : ((i.isBackwards = t),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = r),
        (i.tail = n),
        (i.tailMode = l));
  }
  function fc(e, t, n) {
    var r = t.pendingProps,
      l = r.revealOrder,
      i = r.tail;
    if ((et(e, t, r.children, n), (r = Te.current), (r & 2) !== 0))
      (r = (r & 1) | 2), (t.flags |= 128);
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && dc(e, n, t);
          else if (e.tag === 19) dc(e, n, t);
          else if (e.child !== null) {
            (e.child.return = e), (e = e.child);
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      r &= 1;
    }
    if ((Ce(Te, r), (t.mode & 1) === 0)) t.memoizedState = null;
    else
      switch (l) {
        case "forwards":
          for (n = t.child, l = null; n !== null; )
            (e = n.alternate),
              e !== null && Bo(e) === null && (l = n),
              (n = n.sibling);
          (n = l),
            n === null
              ? ((l = t.child), (t.child = null))
              : ((l = n.sibling), (n.sibling = null)),
            qi(t, !1, l, n, i);
          break;
        case "backwards":
          for (n = null, l = t.child, t.child = null; l !== null; ) {
            if (((e = l.alternate), e !== null && Bo(e) === null)) {
              t.child = l;
              break;
            }
            (e = l.sibling), (l.sibling = n), (n = l), (l = e);
          }
          qi(t, !0, n, null, i);
          break;
        case "together":
          qi(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function Xo(e, t) {
    (t.mode & 1) === 0 &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function Kt(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (Tn |= t.lanes),
      (n & t.childLanes) === 0)
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(a(153));
    if (t.child !== null) {
      for (
        e = t.child, n = gn(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;

      )
        (e = e.sibling),
          (n = n.sibling = gn(e, e.pendingProps)),
          (n.return = t);
      n.sibling = null;
    }
    return t.child;
  }
  function Gp(e, t, n) {
    switch (t.tag) {
      case 3:
        sc(t), Jn();
        break;
      case 5:
        Pu(t);
        break;
      case 1:
        lt(t.type) && Mo(t);
        break;
      case 4:
        Ri(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context,
          l = t.memoizedProps.value;
        Ce(bo, r._currentValue), (r._currentValue = l);
        break;
      case 13:
        if (((r = t.memoizedState), r !== null))
          return r.dehydrated !== null
            ? (Ce(Te, Te.current & 1), (t.flags |= 128), null)
            : (n & t.child.childLanes) !== 0
            ? cc(e, t, n)
            : (Ce(Te, Te.current & 1),
              (e = Kt(e, t, n)),
              e !== null ? e.sibling : null);
        Ce(Te, Te.current & 1);
        break;
      case 19:
        if (((r = (n & t.childLanes) !== 0), (e.flags & 128) !== 0)) {
          if (r) return fc(e, t, n);
          t.flags |= 128;
        }
        if (
          ((l = t.memoizedState),
          l !== null &&
            ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
          Ce(Te, Te.current),
          r)
        )
          break;
        return null;
      case 22:
      case 23:
        return (t.lanes = 0), lc(e, t, n);
    }
    return Kt(e, t, n);
  }
  var pc, Zi, mc, hc;
  (pc = function (e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        (n.child.return = n), (n = n.child);
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      (n.sibling.return = n.return), (n = n.sibling);
    }
  }),
    (Zi = function () {}),
    (mc = function (e, t, n, r) {
      var l = e.memoizedProps;
      if (l !== r) {
        (e = t.stateNode), _n(Ot.current);
        var i = null;
        switch (n) {
          case "input":
            (l = b(e, l)), (r = b(e, r)), (i = []);
            break;
          case "select":
            (l = D({}, l, { value: void 0 })),
              (r = D({}, r, { value: void 0 })),
              (i = []);
            break;
          case "textarea":
            (l = Rl(e, l)), (r = Rl(e, r)), (i = []);
            break;
          default:
            typeof l.onClick != "function" &&
              typeof r.onClick == "function" &&
              (e.onclick = To);
        }
        Ml(n, r);
        var u;
        n = null;
        for (E in l)
          if (!r.hasOwnProperty(E) && l.hasOwnProperty(E) && l[E] != null)
            if (E === "style") {
              var p = l[E];
              for (u in p) p.hasOwnProperty(u) && (n || (n = {}), (n[u] = ""));
            } else
              E !== "dangerouslySetInnerHTML" &&
                E !== "children" &&
                E !== "suppressContentEditableWarning" &&
                E !== "suppressHydrationWarning" &&
                E !== "autoFocus" &&
                (d.hasOwnProperty(E)
                  ? i || (i = [])
                  : (i = i || []).push(E, null));
        for (E in r) {
          var m = r[E];
          if (
            ((p = l?.[E]),
            r.hasOwnProperty(E) && m !== p && (m != null || p != null))
          )
            if (E === "style")
              if (p) {
                for (u in p)
                  !p.hasOwnProperty(u) ||
                    (m && m.hasOwnProperty(u)) ||
                    (n || (n = {}), (n[u] = ""));
                for (u in m)
                  m.hasOwnProperty(u) &&
                    p[u] !== m[u] &&
                    (n || (n = {}), (n[u] = m[u]));
              } else n || (i || (i = []), i.push(E, n)), (n = m);
            else
              E === "dangerouslySetInnerHTML"
                ? ((m = m ? m.__html : void 0),
                  (p = p ? p.__html : void 0),
                  m != null && p !== m && (i = i || []).push(E, m))
                : E === "children"
                ? (typeof m != "string" && typeof m != "number") ||
                  (i = i || []).push(E, "" + m)
                : E !== "suppressContentEditableWarning" &&
                  E !== "suppressHydrationWarning" &&
                  (d.hasOwnProperty(E)
                    ? (m != null && E === "onScroll" && Pe("scroll", e),
                      i || p === m || (i = []))
                    : (i = i || []).push(E, m));
        }
        n && (i = i || []).push("style", n);
        var E = i;
        (t.updateQueue = E) && (t.flags |= 4);
      }
    }),
    (hc = function (e, t, n, r) {
      n !== r && (t.flags |= 4);
    });
  function Kr(e, t) {
    if (!je)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            t.alternate !== null && (n = t), (t = t.sibling);
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var r = null; n !== null; )
            n.alternate !== null && (r = n), (n = n.sibling);
          r === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function Ze(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      r = 0;
    if (t)
      for (var l = e.child; l !== null; )
        (n |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags & 14680064),
          (r |= l.flags & 14680064),
          (l.return = e),
          (l = l.sibling);
    else
      for (l = e.child; l !== null; )
        (n |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags),
          (r |= l.flags),
          (l.return = e),
          (l = l.sibling);
    return (e.subtreeFlags |= r), (e.childLanes = n), t;
  }
  function Kp(e, t, n) {
    var r = t.pendingProps;
    switch ((xi(t), t.tag)) {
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
        return Ze(t), null;
      case 1:
        return lt(t.type) && Lo(), Ze(t), null;
      case 3:
        return (
          (r = t.stateNode),
          rr(),
          _e(ot),
          _e(Xe),
          Ii(),
          r.pendingContext &&
            ((r.context = r.pendingContext), (r.pendingContext = null)),
          (e === null || e.child === null) &&
            (Oo(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), Pt !== null && (ua(Pt), (Pt = null)))),
          Zi(e, t),
          Ze(t),
          null
        );
      case 5:
        Li(t);
        var l = _n(Wr.current);
        if (((n = t.type), e !== null && t.stateNode != null))
          mc(e, t, n, r, l),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(a(166));
            return Ze(t), null;
          }
          if (((e = _n(Ot.current)), Oo(t))) {
            (r = t.stateNode), (n = t.type);
            var i = t.memoizedProps;
            switch (((r[zt] = t), (r[br] = i), (e = (t.mode & 1) !== 0), n)) {
              case "dialog":
                Pe("cancel", r), Pe("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Pe("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < zr.length; l++) Pe(zr[l], r);
                break;
              case "source":
                Pe("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Pe("error", r), Pe("load", r);
                break;
              case "details":
                Pe("toggle", r);
                break;
              case "input":
                F(r, i), Pe("invalid", r);
                break;
              case "select":
                (r._wrapperState = { wasMultiple: !!i.multiple }),
                  Pe("invalid", r);
                break;
              case "textarea":
                Za(r, i), Pe("invalid", r);
            }
            Ml(n, i), (l = null);
            for (var u in i)
              if (i.hasOwnProperty(u)) {
                var p = i[u];
                u === "children"
                  ? typeof p == "string"
                    ? r.textContent !== p &&
                      (i.suppressHydrationWarning !== !0 &&
                        jo(r.textContent, p, e),
                      (l = ["children", p]))
                    : typeof p == "number" &&
                      r.textContent !== "" + p &&
                      (i.suppressHydrationWarning !== !0 &&
                        jo(r.textContent, p, e),
                      (l = ["children", "" + p]))
                  : d.hasOwnProperty(u) &&
                    p != null &&
                    u === "onScroll" &&
                    Pe("scroll", r);
              }
            switch (n) {
              case "input":
                It(r), Ne(r, i, !0);
                break;
              case "textarea":
                It(r), es(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = To);
            }
            (r = l), (t.updateQueue = r), r !== null && (t.flags |= 4);
          } else {
            (u = l.nodeType === 9 ? l : l.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = ts(n)),
              e === "http://www.w3.org/1999/xhtml"
                ? n === "script"
                  ? ((e = u.createElement("div")),
                    (e.innerHTML = "<script></script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof r.is == "string"
                  ? (e = u.createElement(n, { is: r.is }))
                  : ((e = u.createElement(n)),
                    n === "select" &&
                      ((u = e),
                      r.multiple
                        ? (u.multiple = !0)
                        : r.size && (u.size = r.size)))
                : (e = u.createElementNS(e, n)),
              (e[zt] = t),
              (e[br] = r),
              pc(e, t, !1, !1),
              (t.stateNode = e);
            e: {
              switch (((u = Il(n, r)), n)) {
                case "dialog":
                  Pe("cancel", e), Pe("close", e), (l = r);
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Pe("load", e), (l = r);
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < zr.length; l++) Pe(zr[l], e);
                  l = r;
                  break;
                case "source":
                  Pe("error", e), (l = r);
                  break;
                case "img":
                case "image":
                case "link":
                  Pe("error", e), Pe("load", e), (l = r);
                  break;
                case "details":
                  Pe("toggle", e), (l = r);
                  break;
                case "input":
                  F(e, r), (l = b(e, r)), Pe("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  (e._wrapperState = { wasMultiple: !!r.multiple }),
                    (l = D({}, r, { value: void 0 })),
                    Pe("invalid", e);
                  break;
                case "textarea":
                  Za(e, r), (l = Rl(e, r)), Pe("invalid", e);
                  break;
                default:
                  l = r;
              }
              Ml(n, l), (p = l);
              for (i in p)
                if (p.hasOwnProperty(i)) {
                  var m = p[i];
                  i === "style"
                    ? os(e, m)
                    : i === "dangerouslySetInnerHTML"
                    ? ((m = m ? m.__html : void 0), m != null && ns(e, m))
                    : i === "children"
                    ? typeof m == "string"
                      ? (n !== "textarea" || m !== "") && gr(e, m)
                      : typeof m == "number" && gr(e, "" + m)
                    : i !== "suppressContentEditableWarning" &&
                      i !== "suppressHydrationWarning" &&
                      i !== "autoFocus" &&
                      (d.hasOwnProperty(i)
                        ? m != null && i === "onScroll" && Pe("scroll", e)
                        : m != null && ue(e, i, m, u));
                }
              switch (n) {
                case "input":
                  It(e), Ne(e, r, !1);
                  break;
                case "textarea":
                  It(e), es(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ve(r.value));
                  break;
                case "select":
                  (e.multiple = !!r.multiple),
                    (i = r.value),
                    i != null
                      ? bn(e, !!r.multiple, i, !1)
                      : r.defaultValue != null &&
                        bn(e, !!r.multiple, r.defaultValue, !0);
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = To);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
        }
        return Ze(t), null;
      case 6:
        if (e && t.stateNode != null) hc(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(a(166));
          if (((n = _n(Wr.current)), _n(Ot.current), Oo(t))) {
            if (
              ((r = t.stateNode),
              (n = t.memoizedProps),
              (r[zt] = t),
              (i = r.nodeValue !== n) && ((e = dt), e !== null))
            )
              switch (e.tag) {
                case 3:
                  jo(r.nodeValue, n, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    jo(r.nodeValue, n, (e.mode & 1) !== 0);
              }
            i && (t.flags |= 4);
          } else
            (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
              (r[zt] = t),
              (t.stateNode = r);
        }
        return Ze(t), null;
      case 13:
        if (
          (_e(Te),
          (r = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (je && ft !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
            yu(), Jn(), (t.flags |= 98560), (i = !1);
          else if (((i = Oo(t)), r !== null && r.dehydrated !== null)) {
            if (e === null) {
              if (!i) throw Error(a(318));
              if (
                ((i = t.memoizedState),
                (i = i !== null ? i.dehydrated : null),
                !i)
              )
                throw Error(a(317));
              i[zt] = t;
            } else
              Jn(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4);
            Ze(t), (i = !1);
          } else Pt !== null && (ua(Pt), (Pt = null)), (i = !0);
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0
          ? ((t.lanes = n), t)
          : ((r = r !== null),
            r !== (e !== null && e.memoizedState !== null) &&
              r &&
              ((t.child.flags |= 8192),
              (t.mode & 1) !== 0 &&
                (e === null || (Te.current & 1) !== 0
                  ? Fe === 0 && (Fe = 3)
                  : fa())),
            t.updateQueue !== null && (t.flags |= 4),
            Ze(t),
            null);
      case 4:
        return (
          rr(),
          Zi(e, t),
          e === null && Or(t.stateNode.containerInfo),
          Ze(t),
          null
        );
      case 10:
        return Pi(t.type._context), Ze(t), null;
      case 17:
        return lt(t.type) && Lo(), Ze(t), null;
      case 19:
        if ((_e(Te), (i = t.memoizedState), i === null)) return Ze(t), null;
        if (((r = (t.flags & 128) !== 0), (u = i.rendering), u === null))
          if (r) Kr(i, !1);
          else {
            if (Fe !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((u = Bo(e)), u !== null)) {
                  for (
                    t.flags |= 128,
                      Kr(i, !1),
                      r = u.updateQueue,
                      r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      r = n,
                      n = t.child;
                    n !== null;

                  )
                    (i = n),
                      (e = r),
                      (i.flags &= 14680066),
                      (u = i.alternate),
                      u === null
                        ? ((i.childLanes = 0),
                          (i.lanes = e),
                          (i.child = null),
                          (i.subtreeFlags = 0),
                          (i.memoizedProps = null),
                          (i.memoizedState = null),
                          (i.updateQueue = null),
                          (i.dependencies = null),
                          (i.stateNode = null))
                        : ((i.childLanes = u.childLanes),
                          (i.lanes = u.lanes),
                          (i.child = u.child),
                          (i.subtreeFlags = 0),
                          (i.deletions = null),
                          (i.memoizedProps = u.memoizedProps),
                          (i.memoizedState = u.memoizedState),
                          (i.updateQueue = u.updateQueue),
                          (i.type = u.type),
                          (e = u.dependencies),
                          (i.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (n = n.sibling);
                  return Ce(Te, (Te.current & 1) | 2), t.child;
                }
                e = e.sibling;
              }
            i.tail !== null &&
              Ie() > ar &&
              ((t.flags |= 128), (r = !0), Kr(i, !1), (t.lanes = 4194304));
          }
        else {
          if (!r)
            if (((e = Bo(u)), e !== null)) {
              if (
                ((t.flags |= 128),
                (r = !0),
                (n = e.updateQueue),
                n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                Kr(i, !0),
                i.tail === null &&
                  i.tailMode === "hidden" &&
                  !u.alternate &&
                  !je)
              )
                return Ze(t), null;
            } else
              2 * Ie() - i.renderingStartTime > ar &&
                n !== 1073741824 &&
                ((t.flags |= 128), (r = !0), Kr(i, !1), (t.lanes = 4194304));
          i.isBackwards
            ? ((u.sibling = t.child), (t.child = u))
            : ((n = i.last),
              n !== null ? (n.sibling = u) : (t.child = u),
              (i.last = u));
        }
        return i.tail !== null
          ? ((t = i.tail),
            (i.rendering = t),
            (i.tail = t.sibling),
            (i.renderingStartTime = Ie()),
            (t.sibling = null),
            (n = Te.current),
            Ce(Te, r ? (n & 1) | 2 : n & 1),
            t)
          : (Ze(t), null);
      case 22:
      case 23:
        return (
          da(),
          (r = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
          r && (t.mode & 1) !== 0
            ? (pt & 1073741824) !== 0 &&
              (Ze(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Ze(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(a(156, t.tag));
  }
  function Yp(e, t) {
    switch ((xi(t), t.tag)) {
      case 1:
        return (
          lt(t.type) && Lo(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          rr(),
          _e(ot),
          _e(Xe),
          Ii(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 5:
        return Li(t), null;
      case 13:
        if (
          (_e(Te), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(a(340));
          Jn();
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return _e(Te), null;
      case 4:
        return rr(), null;
      case 10:
        return Pi(t.type._context), null;
      case 22:
      case 23:
        return da(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var qo = !1,
    Je = !1,
    Xp = typeof WeakSet == "function" ? WeakSet : Set,
    W = null;
  function lr(e, t) {
    var n = e.ref;
    if (n !== null)
      if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Le(e, t, r);
        }
      else n.current = null;
  }
  function Ji(e, t, n) {
    try {
      n();
    } catch (r) {
      Le(e, t, r);
    }
  }
  var gc = !1;
  function qp(e, t) {
    if (((di = vo), (e = Ks()), ri(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var l = r.anchorOffset,
              i = r.focusNode;
            r = r.focusOffset;
            try {
              n.nodeType, i.nodeType;
            } catch {
              n = null;
              break e;
            }
            var u = 0,
              p = -1,
              m = -1,
              E = 0,
              L = 0,
              I = e,
              R = null;
            t: for (;;) {
              for (
                var $;
                I !== n || (l !== 0 && I.nodeType !== 3) || (p = u + l),
                  I !== i || (r !== 0 && I.nodeType !== 3) || (m = u + r),
                  I.nodeType === 3 && (u += I.nodeValue.length),
                  ($ = I.firstChild) !== null;

              )
                (R = I), (I = $);
              for (;;) {
                if (I === e) break t;
                if (
                  (R === n && ++E === l && (p = u),
                  R === i && ++L === r && (m = u),
                  ($ = I.nextSibling) !== null)
                )
                  break;
                (I = R), (R = I.parentNode);
              }
              I = $;
            }
            n = p === -1 || m === -1 ? null : { start: p, end: m };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      fi = { focusedElem: e, selectionRange: n }, vo = !1, W = t;
      W !== null;

    )
      if (((t = W), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
        (e.return = t), (W = e);
      else
        for (; W !== null; ) {
          t = W;
          try {
            var H = t.alternate;
            if ((t.flags & 1024) !== 0)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (H !== null) {
                    var K = H.memoizedProps,
                      Ae = H.memoizedState,
                      S = t.stateNode,
                      g = S.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? K : _t(t.type, K),
                        Ae
                      );
                    S.__reactInternalSnapshotBeforeUpdate = g;
                  }
                  break;
                case 3:
                  var k = t.stateNode.containerInfo;
                  k.nodeType === 1
                    ? (k.textContent = "")
                    : k.nodeType === 9 &&
                      k.documentElement &&
                      k.removeChild(k.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(a(163));
              }
          } catch (z) {
            Le(t, t.return, z);
          }
          if (((e = t.sibling), e !== null)) {
            (e.return = t.return), (W = e);
            break;
          }
          W = t.return;
        }
    return (H = gc), (gc = !1), H;
  }
  function Yr(e, t, n) {
    var r = t.updateQueue;
    if (((r = r !== null ? r.lastEffect : null), r !== null)) {
      var l = (r = r.next);
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          (l.destroy = void 0), i !== void 0 && Ji(t, n, i);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function Zo(e, t) {
    if (
      ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
    ) {
      var n = (t = t.next);
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function ea(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : (t.current = e);
    }
  }
  function vc(e) {
    var t = e.alternate;
    t !== null && ((e.alternate = null), vc(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[zt],
          delete t[br],
          delete t[gi],
          delete t[Ip],
          delete t[Ap])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null);
  }
  function yc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function wc(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || yc(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        (e.child.return = e), (e = e.child);
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ta(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      (e = e.stateNode),
        t
          ? n.nodeType === 8
            ? n.parentNode.insertBefore(e, t)
            : n.insertBefore(e, t)
          : (n.nodeType === 8
              ? ((t = n.parentNode), t.insertBefore(e, n))
              : ((t = n), t.appendChild(e)),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = To));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (ta(e, t, n), e = e.sibling; e !== null; )
        ta(e, t, n), (e = e.sibling);
  }
  function na(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && ((e = e.child), e !== null))
      for (na(e, t, n), e = e.sibling; e !== null; )
        na(e, t, n), (e = e.sibling);
  }
  var Ke = null,
    jt = !1;
  function dn(e, t, n) {
    for (n = n.child; n !== null; ) xc(e, t, n), (n = n.sibling);
  }
  function xc(e, t, n) {
    if (At && typeof At.onCommitFiberUnmount == "function")
      try {
        At.onCommitFiberUnmount(co, n);
      } catch {}
    switch (n.tag) {
      case 5:
        Je || lr(n, t);
      case 6:
        var r = Ke,
          l = jt;
        (Ke = null),
          dn(e, t, n),
          (Ke = r),
          (jt = l),
          Ke !== null &&
            (jt
              ? ((e = Ke),
                (n = n.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(n)
                  : e.removeChild(n))
              : Ke.removeChild(n.stateNode));
        break;
      case 18:
        Ke !== null &&
          (jt
            ? ((e = Ke),
              (n = n.stateNode),
              e.nodeType === 8
                ? hi(e.parentNode, n)
                : e.nodeType === 1 && hi(e, n),
              _r(e))
            : hi(Ke, n.stateNode));
        break;
      case 4:
        (r = Ke),
          (l = jt),
          (Ke = n.stateNode.containerInfo),
          (jt = !0),
          dn(e, t, n),
          (Ke = r),
          (jt = l);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !Je &&
          ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
        ) {
          l = r = r.next;
          do {
            var i = l,
              u = i.destroy;
            (i = i.tag),
              u !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && Ji(n, t, u),
              (l = l.next);
          } while (l !== r);
        }
        dn(e, t, n);
        break;
      case 1:
        if (
          !Je &&
          (lr(n, t),
          (r = n.stateNode),
          typeof r.componentWillUnmount == "function")
        )
          try {
            (r.props = n.memoizedProps),
              (r.state = n.memoizedState),
              r.componentWillUnmount();
          } catch (p) {
            Le(n, t, p);
          }
        dn(e, t, n);
        break;
      case 21:
        dn(e, t, n);
        break;
      case 22:
        n.mode & 1
          ? ((Je = (r = Je) || n.memoizedState !== null), dn(e, t, n), (Je = r))
          : dn(e, t, n);
        break;
      default:
        dn(e, t, n);
    }
  }
  function Sc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Xp()),
        t.forEach(function (r) {
          var l = im.bind(null, e, r);
          n.has(r) || (n.add(r), r.then(l, l));
        });
    }
  }
  function Tt(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var l = n[r];
        try {
          var i = e,
            u = t,
            p = u;
          e: for (; p !== null; ) {
            switch (p.tag) {
              case 5:
                (Ke = p.stateNode), (jt = !1);
                break e;
              case 3:
                (Ke = p.stateNode.containerInfo), (jt = !0);
                break e;
              case 4:
                (Ke = p.stateNode.containerInfo), (jt = !0);
                break e;
            }
            p = p.return;
          }
          if (Ke === null) throw Error(a(160));
          xc(i, u, l), (Ke = null), (jt = !1);
          var m = l.alternate;
          m !== null && (m.return = null), (l.return = null);
        } catch (E) {
          Le(l, t, E);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null; ) kc(t, e), (t = t.sibling);
  }
  function kc(e, t) {
    var n = e.alternate,
      r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((Tt(t, e), bt(e), r & 4)) {
          try {
            Yr(3, e, e.return), Zo(3, e);
          } catch (K) {
            Le(e, e.return, K);
          }
          try {
            Yr(5, e, e.return);
          } catch (K) {
            Le(e, e.return, K);
          }
        }
        break;
      case 1:
        Tt(t, e), bt(e), r & 512 && n !== null && lr(n, n.return);
        break;
      case 5:
        if (
          (Tt(t, e),
          bt(e),
          r & 512 && n !== null && lr(n, n.return),
          e.flags & 32)
        ) {
          var l = e.stateNode;
          try {
            gr(l, "");
          } catch (K) {
            Le(e, e.return, K);
          }
        }
        if (r & 4 && ((l = e.stateNode), l != null)) {
          var i = e.memoizedProps,
            u = n !== null ? n.memoizedProps : i,
            p = e.type,
            m = e.updateQueue;
          if (((e.updateQueue = null), m !== null))
            try {
              p === "input" && i.type === "radio" && i.name != null && se(l, i),
                Il(p, u);
              var E = Il(p, i);
              for (u = 0; u < m.length; u += 2) {
                var L = m[u],
                  I = m[u + 1];
                L === "style"
                  ? os(l, I)
                  : L === "dangerouslySetInnerHTML"
                  ? ns(l, I)
                  : L === "children"
                  ? gr(l, I)
                  : ue(l, L, I, E);
              }
              switch (p) {
                case "input":
                  oe(l, i);
                  break;
                case "textarea":
                  Ja(l, i);
                  break;
                case "select":
                  var R = l._wrapperState.wasMultiple;
                  l._wrapperState.wasMultiple = !!i.multiple;
                  var $ = i.value;
                  $ != null
                    ? bn(l, !!i.multiple, $, !1)
                    : R !== !!i.multiple &&
                      (i.defaultValue != null
                        ? bn(l, !!i.multiple, i.defaultValue, !0)
                        : bn(l, !!i.multiple, i.multiple ? [] : "", !1));
              }
              l[br] = i;
            } catch (K) {
              Le(e, e.return, K);
            }
        }
        break;
      case 6:
        if ((Tt(t, e), bt(e), r & 4)) {
          if (e.stateNode === null) throw Error(a(162));
          (l = e.stateNode), (i = e.memoizedProps);
          try {
            l.nodeValue = i;
          } catch (K) {
            Le(e, e.return, K);
          }
        }
        break;
      case 3:
        if (
          (Tt(t, e), bt(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            _r(t.containerInfo);
          } catch (K) {
            Le(e, e.return, K);
          }
        break;
      case 4:
        Tt(t, e), bt(e);
        break;
      case 13:
        Tt(t, e),
          bt(e),
          (l = e.child),
          l.flags & 8192 &&
            ((i = l.memoizedState !== null),
            (l.stateNode.isHidden = i),
            !i ||
              (l.alternate !== null && l.alternate.memoizedState !== null) ||
              (la = Ie())),
          r & 4 && Sc(e);
        break;
      case 22:
        if (
          ((L = n !== null && n.memoizedState !== null),
          e.mode & 1 ? ((Je = (E = Je) || L), Tt(t, e), (Je = E)) : Tt(t, e),
          bt(e),
          r & 8192)
        ) {
          if (
            ((E = e.memoizedState !== null),
            (e.stateNode.isHidden = E) && !L && (e.mode & 1) !== 0)
          )
            for (W = e, L = e.child; L !== null; ) {
              for (I = W = L; W !== null; ) {
                switch (((R = W), ($ = R.child), R.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Yr(4, R, R.return);
                    break;
                  case 1:
                    lr(R, R.return);
                    var H = R.stateNode;
                    if (typeof H.componentWillUnmount == "function") {
                      (r = R), (n = R.return);
                      try {
                        (t = r),
                          (H.props = t.memoizedProps),
                          (H.state = t.memoizedState),
                          H.componentWillUnmount();
                      } catch (K) {
                        Le(r, n, K);
                      }
                    }
                    break;
                  case 5:
                    lr(R, R.return);
                    break;
                  case 22:
                    if (R.memoizedState !== null) {
                      Nc(I);
                      continue;
                    }
                }
                $ !== null ? (($.return = R), (W = $)) : Nc(I);
              }
              L = L.sibling;
            }
          e: for (L = null, I = e; ; ) {
            if (I.tag === 5) {
              if (L === null) {
                L = I;
                try {
                  (l = I.stateNode),
                    E
                      ? ((i = l.style),
                        typeof i.setProperty == "function"
                          ? i.setProperty("display", "none", "important")
                          : (i.display = "none"))
                      : ((p = I.stateNode),
                        (m = I.memoizedProps.style),
                        (u =
                          m != null && m.hasOwnProperty("display")
                            ? m.display
                            : null),
                        (p.style.display = rs("display", u)));
                } catch (K) {
                  Le(e, e.return, K);
                }
              }
            } else if (I.tag === 6) {
              if (L === null)
                try {
                  I.stateNode.nodeValue = E ? "" : I.memoizedProps;
                } catch (K) {
                  Le(e, e.return, K);
                }
            } else if (
              ((I.tag !== 22 && I.tag !== 23) ||
                I.memoizedState === null ||
                I === e) &&
              I.child !== null
            ) {
              (I.child.return = I), (I = I.child);
              continue;
            }
            if (I === e) break e;
            for (; I.sibling === null; ) {
              if (I.return === null || I.return === e) break e;
              L === I && (L = null), (I = I.return);
            }
            L === I && (L = null),
              (I.sibling.return = I.return),
              (I = I.sibling);
          }
        }
        break;
      case 19:
        Tt(t, e), bt(e), r & 4 && Sc(e);
        break;
      case 21:
        break;
      default:
        Tt(t, e), bt(e);
    }
  }
  function bt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (yc(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(a(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (gr(l, ""), (r.flags &= -33));
            var i = wc(e);
            na(e, i, l);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo,
              p = wc(e);
            ta(e, p, u);
            break;
          default:
            throw Error(a(161));
        }
      } catch (m) {
        Le(e, e.return, m);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Zp(e, t, n) {
    (W = e), Ec(e);
  }
  function Ec(e, t, n) {
    for (var r = (e.mode & 1) !== 0; W !== null; ) {
      var l = W,
        i = l.child;
      if (l.tag === 22 && r) {
        var u = l.memoizedState !== null || qo;
        if (!u) {
          var p = l.alternate,
            m = (p !== null && p.memoizedState !== null) || Je;
          p = qo;
          var E = Je;
          if (((qo = u), (Je = m) && !E))
            for (W = l; W !== null; )
              (u = W),
                (m = u.child),
                u.tag === 22 && u.memoizedState !== null
                  ? Pc(l)
                  : m !== null
                  ? ((m.return = u), (W = m))
                  : Pc(l);
          for (; i !== null; ) (W = i), Ec(i), (i = i.sibling);
          (W = l), (qo = p), (Je = E);
        }
        Cc(e);
      } else
        (l.subtreeFlags & 8772) !== 0 && i !== null
          ? ((i.return = l), (W = i))
          : Cc(e);
    }
  }
  function Cc(e) {
    for (; W !== null; ) {
      var t = W;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                Je || Zo(5, t);
                break;
              case 1:
                var r = t.stateNode;
                if (t.flags & 4 && !Je)
                  if (n === null) r.componentDidMount();
                  else {
                    var l =
                      t.elementType === t.type
                        ? n.memoizedProps
                        : _t(t.type, n.memoizedProps);
                    r.componentDidUpdate(
                      l,
                      n.memoizedState,
                      r.__reactInternalSnapshotBeforeUpdate
                    );
                  }
                var i = t.updateQueue;
                i !== null && Nu(t, i, r);
                break;
              case 3:
                var u = t.updateQueue;
                if (u !== null) {
                  if (((n = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        n = t.child.stateNode;
                        break;
                      case 1:
                        n = t.child.stateNode;
                    }
                  Nu(t, u, n);
                }
                break;
              case 5:
                var p = t.stateNode;
                if (n === null && t.flags & 4) {
                  n = p;
                  var m = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      m.autoFocus && n.focus();
                      break;
                    case "img":
                      m.src && (n.src = m.src);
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
                if (t.memoizedState === null) {
                  var E = t.alternate;
                  if (E !== null) {
                    var L = E.memoizedState;
                    if (L !== null) {
                      var I = L.dehydrated;
                      I !== null && _r(I);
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
                throw Error(a(163));
            }
          Je || (t.flags & 512 && ea(t));
        } catch (R) {
          Le(t, t.return, R);
        }
      }
      if (t === e) {
        W = null;
        break;
      }
      if (((n = t.sibling), n !== null)) {
        (n.return = t.return), (W = n);
        break;
      }
      W = t.return;
    }
  }
  function Nc(e) {
    for (; W !== null; ) {
      var t = W;
      if (t === e) {
        W = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        (n.return = t.return), (W = n);
        break;
      }
      W = t.return;
    }
  }
  function Pc(e) {
    for (; W !== null; ) {
      var t = W;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Zo(4, t);
            } catch (m) {
              Le(t, n, m);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (m) {
                Le(t, l, m);
              }
            }
            var i = t.return;
            try {
              ea(t);
            } catch (m) {
              Le(t, i, m);
            }
            break;
          case 5:
            var u = t.return;
            try {
              ea(t);
            } catch (m) {
              Le(t, u, m);
            }
        }
      } catch (m) {
        Le(t, t.return, m);
      }
      if (t === e) {
        W = null;
        break;
      }
      var p = t.sibling;
      if (p !== null) {
        (p.return = t.return), (W = p);
        break;
      }
      W = t.return;
    }
  }
  var Jp = Math.ceil,
    Jo = le.ReactCurrentDispatcher,
    ra = le.ReactCurrentOwner,
    xt = le.ReactCurrentBatchConfig,
    ye = 0,
    He = null,
    Oe = null,
    Ye = 0,
    pt = 0,
    ir = ln(0),
    Fe = 0,
    Xr = null,
    Tn = 0,
    el = 0,
    oa = 0,
    qr = null,
    at = null,
    la = 0,
    ar = 1 / 0,
    Yt = null,
    tl = !1,
    ia = null,
    fn = null,
    nl = !1,
    pn = null,
    rl = 0,
    Zr = 0,
    aa = null,
    ol = -1,
    ll = 0;
  function tt() {
    return (ye & 6) !== 0 ? Ie() : ol !== -1 ? ol : (ol = Ie());
  }
  function mn(e) {
    return (e.mode & 1) === 0
      ? 1
      : (ye & 2) !== 0 && Ye !== 0
      ? Ye & -Ye
      : Op.transition !== null
      ? (ll === 0 && (ll = ws()), ll)
      : ((e = Se),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : js(e.type))),
        e);
  }
  function Rt(e, t, n, r) {
    if (50 < Zr) throw ((Zr = 0), (aa = null), Error(a(185)));
    kr(e, n, r),
      ((ye & 2) === 0 || e !== He) &&
        (e === He && ((ye & 2) === 0 && (el |= n), Fe === 4 && hn(e, Ye)),
        st(e, r),
        n === 1 &&
          ye === 0 &&
          (t.mode & 1) === 0 &&
          ((ar = Ie() + 500), Io && sn()));
  }
  function st(e, t) {
    var n = e.callbackNode;
    Of(e, t);
    var r = mo(e, e === He ? Ye : 0);
    if (r === 0)
      n !== null && gs(n), (e.callbackNode = null), (e.callbackPriority = 0);
    else if (((t = r & -r), e.callbackPriority !== t)) {
      if ((n != null && gs(n), t === 1))
        e.tag === 0 ? zp(jc.bind(null, e)) : pu(jc.bind(null, e)),
          Lp(function () {
            (ye & 6) === 0 && sn();
          }),
          (n = null);
      else {
        switch (xs(r)) {
          case 1:
            n = $l;
            break;
          case 4:
            n = vs;
            break;
          case 16:
            n = uo;
            break;
          case 536870912:
            n = ys;
            break;
          default:
            n = uo;
        }
        n = Oc(n, _c.bind(null, e));
      }
      (e.callbackPriority = t), (e.callbackNode = n);
    }
  }
  function _c(e, t) {
    if (((ol = -1), (ll = 0), (ye & 6) !== 0)) throw Error(a(327));
    var n = e.callbackNode;
    if (sr() && e.callbackNode !== n) return null;
    var r = mo(e, e === He ? Ye : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = il(e, r);
    else {
      t = r;
      var l = ye;
      ye |= 2;
      var i = Rc();
      (He !== e || Ye !== t) && ((Yt = null), (ar = Ie() + 500), Ln(e, t));
      do
        try {
          nm();
          break;
        } catch (p) {
          Tc(e, p);
        }
      while (!0);
      Ni(),
        (Jo.current = i),
        (ye = l),
        Oe !== null ? (t = 0) : ((He = null), (Ye = 0), (t = Fe));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((l = Ul(e)), l !== 0 && ((r = l), (t = sa(e, l)))),
        t === 1)
      )
        throw ((n = Xr), Ln(e, 0), hn(e, r), st(e, Ie()), n);
      if (t === 6) hn(e, r);
      else {
        if (
          ((l = e.current.alternate),
          (r & 30) === 0 &&
            !em(l) &&
            ((t = il(e, r)),
            t === 2 && ((i = Ul(e)), i !== 0 && ((r = i), (t = sa(e, i)))),
            t === 1))
        )
          throw ((n = Xr), Ln(e, 0), hn(e, r), st(e, Ie()), n);
        switch (((e.finishedWork = l), (e.finishedLanes = r), t)) {
          case 0:
          case 1:
            throw Error(a(345));
          case 2:
            Mn(e, at, Yt);
            break;
          case 3:
            if (
              (hn(e, r),
              (r & 130023424) === r && ((t = la + 500 - Ie()), 10 < t))
            ) {
              if (mo(e, 0) !== 0) break;
              if (((l = e.suspendedLanes), (l & r) !== r)) {
                tt(), (e.pingedLanes |= e.suspendedLanes & l);
                break;
              }
              e.timeoutHandle = mi(Mn.bind(null, e, at, Yt), t);
              break;
            }
            Mn(e, at, Yt);
            break;
          case 4:
            if ((hn(e, r), (r & 4194240) === r)) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var u = 31 - Ct(r);
              (i = 1 << u), (u = t[u]), u > l && (l = u), (r &= ~i);
            }
            if (
              ((r = l),
              (r = Ie() - r),
              (r =
                (120 > r
                  ? 120
                  : 480 > r
                  ? 480
                  : 1080 > r
                  ? 1080
                  : 1920 > r
                  ? 1920
                  : 3e3 > r
                  ? 3e3
                  : 4320 > r
                  ? 4320
                  : 1960 * Jp(r / 1960)) - r),
              10 < r)
            ) {
              e.timeoutHandle = mi(Mn.bind(null, e, at, Yt), r);
              break;
            }
            Mn(e, at, Yt);
            break;
          case 5:
            Mn(e, at, Yt);
            break;
          default:
            throw Error(a(329));
        }
      }
    }
    return st(e, Ie()), e.callbackNode === n ? _c.bind(null, e) : null;
  }
  function sa(e, t) {
    var n = qr;
    return (
      e.current.memoizedState.isDehydrated && (Ln(e, t).flags |= 256),
      (e = il(e, t)),
      e !== 2 && ((t = at), (at = n), t !== null && ua(t)),
      e
    );
  }
  function ua(e) {
    at === null ? (at = e) : at.push.apply(at, e);
  }
  function em(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && ((n = n.stores), n !== null))
          for (var r = 0; r < n.length; r++) {
            var l = n[r],
              i = l.getSnapshot;
            l = l.value;
            try {
              if (!Nt(i(), l)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        (n.return = t), (t = n);
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    }
    return !0;
  }
  function hn(e, t) {
    for (
      t &= ~oa,
        t &= ~el,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;

    ) {
      var n = 31 - Ct(t),
        r = 1 << n;
      (e[n] = -1), (t &= ~r);
    }
  }
  function jc(e) {
    if ((ye & 6) !== 0) throw Error(a(327));
    sr();
    var t = mo(e, 0);
    if ((t & 1) === 0) return st(e, Ie()), null;
    var n = il(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Ul(e);
      r !== 0 && ((t = r), (n = sa(e, r)));
    }
    if (n === 1) throw ((n = Xr), Ln(e, 0), hn(e, t), st(e, Ie()), n);
    if (n === 6) throw Error(a(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      Mn(e, at, Yt),
      st(e, Ie()),
      null
    );
  }
  function ca(e, t) {
    var n = ye;
    ye |= 1;
    try {
      return e(t);
    } finally {
      (ye = n), ye === 0 && ((ar = Ie() + 500), Io && sn());
    }
  }
  function Rn(e) {
    pn !== null && pn.tag === 0 && (ye & 6) === 0 && sr();
    var t = ye;
    ye |= 1;
    var n = xt.transition,
      r = Se;
    try {
      if (((xt.transition = null), (Se = 1), e)) return e();
    } finally {
      (Se = r), (xt.transition = n), (ye = t), (ye & 6) === 0 && sn();
    }
  }
  function da() {
    (pt = ir.current), _e(ir);
  }
  function Ln(e, t) {
    (e.finishedWork = null), (e.finishedLanes = 0);
    var n = e.timeoutHandle;
    if ((n !== -1 && ((e.timeoutHandle = -1), Rp(n)), Oe !== null))
      for (n = Oe.return; n !== null; ) {
        var r = n;
        switch ((xi(r), r.tag)) {
          case 1:
            (r = r.type.childContextTypes), r != null && Lo();
            break;
          case 3:
            rr(), _e(ot), _e(Xe), Ii();
            break;
          case 5:
            Li(r);
            break;
          case 4:
            rr();
            break;
          case 13:
            _e(Te);
            break;
          case 19:
            _e(Te);
            break;
          case 10:
            Pi(r.type._context);
            break;
          case 22:
          case 23:
            da();
        }
        n = n.return;
      }
    if (
      ((He = e),
      (Oe = e = gn(e.current, null)),
      (Ye = pt = t),
      (Fe = 0),
      (Xr = null),
      (oa = el = Tn = 0),
      (at = qr = null),
      Pn !== null)
    ) {
      for (t = 0; t < Pn.length; t++)
        if (((n = Pn[t]), (r = n.interleaved), r !== null)) {
          n.interleaved = null;
          var l = r.next,
            i = n.pending;
          if (i !== null) {
            var u = i.next;
            (i.next = l), (r.next = u);
          }
          n.pending = r;
        }
      Pn = null;
    }
    return e;
  }
  function Tc(e, t) {
    do {
      var n = Oe;
      try {
        if ((Ni(), (Wo.current = Go), Vo)) {
          for (var r = Re.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), (r = r.next);
          }
          Vo = !1;
        }
        if (
          ((jn = 0),
          (Ve = be = Re = null),
          (Vr = !1),
          (Hr = 0),
          (ra.current = null),
          n === null || n.return === null)
        ) {
          (Fe = 1), (Xr = t), (Oe = null);
          break;
        }
        e: {
          var i = e,
            u = n.return,
            p = n,
            m = t;
          if (
            ((t = Ye),
            (p.flags |= 32768),
            m !== null && typeof m == "object" && typeof m.then == "function")
          ) {
            var E = m,
              L = p,
              I = L.tag;
            if ((L.mode & 1) === 0 && (I === 0 || I === 11 || I === 15)) {
              var R = L.alternate;
              R
                ? ((L.updateQueue = R.updateQueue),
                  (L.memoizedState = R.memoizedState),
                  (L.lanes = R.lanes))
                : ((L.updateQueue = null), (L.memoizedState = null));
            }
            var $ = ec(u);
            if ($ !== null) {
              ($.flags &= -257),
                tc($, u, p, i, t),
                $.mode & 1 && Ju(i, E, t),
                (t = $),
                (m = E);
              var H = t.updateQueue;
              if (H === null) {
                var K = new Set();
                K.add(m), (t.updateQueue = K);
              } else H.add(m);
              break e;
            } else {
              if ((t & 1) === 0) {
                Ju(i, E, t), fa();
                break e;
              }
              m = Error(a(426));
            }
          } else if (je && p.mode & 1) {
            var Ae = ec(u);
            if (Ae !== null) {
              (Ae.flags & 65536) === 0 && (Ae.flags |= 256),
                tc(Ae, u, p, i, t),
                Ei(or(m, p));
              break e;
            }
          }
          (i = m = or(m, p)),
            Fe !== 4 && (Fe = 2),
            qr === null ? (qr = [i]) : qr.push(i),
            (i = u);
          do {
            switch (i.tag) {
              case 3:
                (i.flags |= 65536), (t &= -t), (i.lanes |= t);
                var S = qu(i, m, t);
                Cu(i, S);
                break e;
              case 1:
                p = m;
                var g = i.type,
                  k = i.stateNode;
                if (
                  (i.flags & 128) === 0 &&
                  (typeof g.getDerivedStateFromError == "function" ||
                    (k !== null &&
                      typeof k.componentDidCatch == "function" &&
                      (fn === null || !fn.has(k))))
                ) {
                  (i.flags |= 65536), (t &= -t), (i.lanes |= t);
                  var z = Zu(i, p, t);
                  Cu(i, z);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Mc(n);
      } catch (Y) {
        (t = Y), Oe === n && n !== null && (Oe = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Rc() {
    var e = Jo.current;
    return (Jo.current = Go), e === null ? Go : e;
  }
  function fa() {
    (Fe === 0 || Fe === 3 || Fe === 2) && (Fe = 4),
      He === null ||
        ((Tn & 268435455) === 0 && (el & 268435455) === 0) ||
        hn(He, Ye);
  }
  function il(e, t) {
    var n = ye;
    ye |= 2;
    var r = Rc();
    (He !== e || Ye !== t) && ((Yt = null), Ln(e, t));
    do
      try {
        tm();
        break;
      } catch (l) {
        Tc(e, l);
      }
    while (!0);
    if ((Ni(), (ye = n), (Jo.current = r), Oe !== null)) throw Error(a(261));
    return (He = null), (Ye = 0), Fe;
  }
  function tm() {
    for (; Oe !== null; ) Lc(Oe);
  }
  function nm() {
    for (; Oe !== null && !_f(); ) Lc(Oe);
  }
  function Lc(e) {
    var t = zc(e.alternate, e, pt);
    (e.memoizedProps = e.pendingProps),
      t === null ? Mc(e) : (Oe = t),
      (ra.current = null);
  }
  function Mc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (((e = t.return), (t.flags & 32768) === 0)) {
        if (((n = Kp(n, t, pt)), n !== null)) {
          Oe = n;
          return;
        }
      } else {
        if (((n = Yp(n, t)), n !== null)) {
          (n.flags &= 32767), (Oe = n);
          return;
        }
        if (e !== null)
          (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
        else {
          (Fe = 6), (Oe = null);
          return;
        }
      }
      if (((t = t.sibling), t !== null)) {
        Oe = t;
        return;
      }
      Oe = t = e;
    } while (t !== null);
    Fe === 0 && (Fe = 5);
  }
  function Mn(e, t, n) {
    var r = Se,
      l = xt.transition;
    try {
      (xt.transition = null), (Se = 1), rm(e, t, n, r);
    } finally {
      (xt.transition = l), (Se = r);
    }
    return null;
  }
  function rm(e, t, n, r) {
    do sr();
    while (pn !== null);
    if ((ye & 6) !== 0) throw Error(a(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
      throw Error(a(177));
    (e.callbackNode = null), (e.callbackPriority = 0);
    var i = n.lanes | n.childLanes;
    if (
      (Df(e, i),
      e === He && ((Oe = He = null), (Ye = 0)),
      ((n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0) ||
        nl ||
        ((nl = !0),
        Oc(uo, function () {
          return sr(), null;
        })),
      (i = (n.flags & 15990) !== 0),
      (n.subtreeFlags & 15990) !== 0 || i)
    ) {
      (i = xt.transition), (xt.transition = null);
      var u = Se;
      Se = 1;
      var p = ye;
      (ye |= 4),
        (ra.current = null),
        qp(e, n),
        kc(n, e),
        Ep(fi),
        (vo = !!di),
        (fi = di = null),
        (e.current = n),
        Zp(n),
        jf(),
        (ye = p),
        (Se = u),
        (xt.transition = i);
    } else e.current = n;
    if (
      (nl && ((nl = !1), (pn = e), (rl = l)),
      (i = e.pendingLanes),
      i === 0 && (fn = null),
      Lf(n.stateNode),
      st(e, Ie()),
      t !== null)
    )
      for (r = e.onRecoverableError, n = 0; n < t.length; n++)
        (l = t[n]), r(l.value, { componentStack: l.stack, digest: l.digest });
    if (tl) throw ((tl = !1), (e = ia), (ia = null), e);
    return (
      (rl & 1) !== 0 && e.tag !== 0 && sr(),
      (i = e.pendingLanes),
      (i & 1) !== 0 ? (e === aa ? Zr++ : ((Zr = 0), (aa = e))) : (Zr = 0),
      sn(),
      null
    );
  }
  function sr() {
    if (pn !== null) {
      var e = xs(rl),
        t = xt.transition,
        n = Se;
      try {
        if (((xt.transition = null), (Se = 16 > e ? 16 : e), pn === null))
          var r = !1;
        else {
          if (((e = pn), (pn = null), (rl = 0), (ye & 6) !== 0))
            throw Error(a(331));
          var l = ye;
          for (ye |= 4, W = e.current; W !== null; ) {
            var i = W,
              u = i.child;
            if ((W.flags & 16) !== 0) {
              var p = i.deletions;
              if (p !== null) {
                for (var m = 0; m < p.length; m++) {
                  var E = p[m];
                  for (W = E; W !== null; ) {
                    var L = W;
                    switch (L.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Yr(8, L, i);
                    }
                    var I = L.child;
                    if (I !== null) (I.return = L), (W = I);
                    else
                      for (; W !== null; ) {
                        L = W;
                        var R = L.sibling,
                          $ = L.return;
                        if ((vc(L), L === E)) {
                          W = null;
                          break;
                        }
                        if (R !== null) {
                          (R.return = $), (W = R);
                          break;
                        }
                        W = $;
                      }
                  }
                }
                var H = i.alternate;
                if (H !== null) {
                  var K = H.child;
                  if (K !== null) {
                    H.child = null;
                    do {
                      var Ae = K.sibling;
                      (K.sibling = null), (K = Ae);
                    } while (K !== null);
                  }
                }
                W = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && u !== null)
              (u.return = i), (W = u);
            else
              e: for (; W !== null; ) {
                if (((i = W), (i.flags & 2048) !== 0))
                  switch (i.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Yr(9, i, i.return);
                  }
                var S = i.sibling;
                if (S !== null) {
                  (S.return = i.return), (W = S);
                  break e;
                }
                W = i.return;
              }
          }
          var g = e.current;
          for (W = g; W !== null; ) {
            u = W;
            var k = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && k !== null)
              (k.return = u), (W = k);
            else
              e: for (u = g; W !== null; ) {
                if (((p = W), (p.flags & 2048) !== 0))
                  try {
                    switch (p.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Zo(9, p);
                    }
                  } catch (Y) {
                    Le(p, p.return, Y);
                  }
                if (p === u) {
                  W = null;
                  break e;
                }
                var z = p.sibling;
                if (z !== null) {
                  (z.return = p.return), (W = z);
                  break e;
                }
                W = p.return;
              }
          }
          if (
            ((ye = l),
            sn(),
            At && typeof At.onPostCommitFiberRoot == "function")
          )
            try {
              At.onPostCommitFiberRoot(co, e);
            } catch {}
          r = !0;
        }
        return r;
      } finally {
        (Se = n), (xt.transition = t);
      }
    }
    return !1;
  }
  function Ic(e, t, n) {
    (t = or(n, t)),
      (t = qu(e, t, 1)),
      (e = cn(e, t, 1)),
      (t = tt()),
      e !== null && (kr(e, 1, t), st(e, t));
  }
  function Le(e, t, n) {
    if (e.tag === 3) Ic(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Ic(t, e, n);
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (fn === null || !fn.has(r)))
          ) {
            (e = or(n, e)),
              (e = Zu(t, e, 1)),
              (t = cn(t, e, 1)),
              (e = tt()),
              t !== null && (kr(t, 1, e), st(t, e));
            break;
          }
        }
        t = t.return;
      }
  }
  function om(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
      (t = tt()),
      (e.pingedLanes |= e.suspendedLanes & n),
      He === e &&
        (Ye & n) === n &&
        (Fe === 4 || (Fe === 3 && (Ye & 130023424) === Ye && 500 > Ie() - la)
          ? Ln(e, 0)
          : (oa |= n)),
      st(e, t);
  }
  function Ac(e, t) {
    t === 0 &&
      ((e.mode & 1) === 0
        ? (t = 1)
        : ((t = po), (po <<= 1), (po & 130023424) === 0 && (po = 4194304)));
    var n = tt();
    (e = Qt(e, t)), e !== null && (kr(e, t, n), st(e, n));
  }
  function lm(e) {
    var t = e.memoizedState,
      n = 0;
    t !== null && (n = t.retryLane), Ac(e, n);
  }
  function im(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode,
          l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(a(314));
    }
    r !== null && r.delete(t), Ac(e, n);
  }
  var zc;
  zc = function (e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || ot.current) it = !0;
      else {
        if ((e.lanes & n) === 0 && (t.flags & 128) === 0)
          return (it = !1), Gp(e, t, n);
        it = (e.flags & 131072) !== 0;
      }
    else (it = !1), je && (t.flags & 1048576) !== 0 && mu(t, zo, t.index);
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var r = t.type;
        Xo(e, t), (e = t.pendingProps);
        var l = Xn(t, Xe.current);
        nr(t, n), (l = Oi(null, t, r, e, l, n));
        var i = Di();
        return (
          (t.flags |= 1),
          typeof l == "object" &&
          l !== null &&
          typeof l.render == "function" &&
          l.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              lt(r) ? ((i = !0), Mo(t)) : (i = !1),
              (t.memoizedState =
                l.state !== null && l.state !== void 0 ? l.state : null),
              Ti(t),
              (l.updater = Ko),
              (t.stateNode = l),
              (l._reactInternals = t),
              Wi(t, r, e, n),
              (t = Gi(null, t, r, !0, i, n)))
            : ((t.tag = 0), je && i && wi(t), et(null, t, l, n), (t = t.child)),
          t
        );
      case 16:
        r = t.elementType;
        e: {
          switch (
            (Xo(e, t),
            (e = t.pendingProps),
            (l = r._init),
            (r = l(r._payload)),
            (t.type = r),
            (l = t.tag = sm(r)),
            (e = _t(r, e)),
            l)
          ) {
            case 0:
              t = Qi(null, t, r, e, n);
              break e;
            case 1:
              t = ac(null, t, r, e, n);
              break e;
            case 11:
              t = nc(null, t, r, e, n);
              break e;
            case 14:
              t = rc(null, t, r, _t(r.type, e), n);
              break e;
          }
          throw Error(a(306, r, ""));
        }
        return t;
      case 0:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : _t(r, l)),
          Qi(e, t, r, l, n)
        );
      case 1:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : _t(r, l)),
          ac(e, t, r, l, n)
        );
      case 3:
        e: {
          if ((sc(t), e === null)) throw Error(a(387));
          (r = t.pendingProps),
            (i = t.memoizedState),
            (l = i.element),
            Eu(e, t),
            Uo(t, r, null, n);
          var u = t.memoizedState;
          if (((r = u.element), i.isDehydrated))
            if (
              ((i = {
                element: r,
                isDehydrated: !1,
                cache: u.cache,
                pendingSuspenseBoundaries: u.pendingSuspenseBoundaries,
                transitions: u.transitions,
              }),
              (t.updateQueue.baseState = i),
              (t.memoizedState = i),
              t.flags & 256)
            ) {
              (l = or(Error(a(423)), t)), (t = uc(e, t, r, n, l));
              break e;
            } else if (r !== l) {
              (l = or(Error(a(424)), t)), (t = uc(e, t, r, n, l));
              break e;
            } else
              for (
                ft = on(t.stateNode.containerInfo.firstChild),
                  dt = t,
                  je = !0,
                  Pt = null,
                  n = Su(t, null, r, n),
                  t.child = n;
                n;

              )
                (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
          else {
            if ((Jn(), r === l)) {
              t = Kt(e, t, n);
              break e;
            }
            et(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          Pu(t),
          e === null && ki(t),
          (r = t.type),
          (l = t.pendingProps),
          (i = e !== null ? e.memoizedProps : null),
          (u = l.children),
          pi(r, l) ? (u = null) : i !== null && pi(r, i) && (t.flags |= 32),
          ic(e, t),
          et(e, t, u, n),
          t.child
        );
      case 6:
        return e === null && ki(t), null;
      case 13:
        return cc(e, t, n);
      case 4:
        return (
          Ri(t, t.stateNode.containerInfo),
          (r = t.pendingProps),
          e === null ? (t.child = er(t, null, r, n)) : et(e, t, r, n),
          t.child
        );
      case 11:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : _t(r, l)),
          nc(e, t, r, l, n)
        );
      case 7:
        return et(e, t, t.pendingProps, n), t.child;
      case 8:
        return et(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return et(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (
            ((r = t.type._context),
            (l = t.pendingProps),
            (i = t.memoizedProps),
            (u = l.value),
            Ce(bo, r._currentValue),
            (r._currentValue = u),
            i !== null)
          )
            if (Nt(i.value, u)) {
              if (i.children === l.children && !ot.current) {
                t = Kt(e, t, n);
                break e;
              }
            } else
              for (i = t.child, i !== null && (i.return = t); i !== null; ) {
                var p = i.dependencies;
                if (p !== null) {
                  u = i.child;
                  for (var m = p.firstContext; m !== null; ) {
                    if (m.context === r) {
                      if (i.tag === 1) {
                        (m = Gt(-1, n & -n)), (m.tag = 2);
                        var E = i.updateQueue;
                        if (E !== null) {
                          E = E.shared;
                          var L = E.pending;
                          L === null
                            ? (m.next = m)
                            : ((m.next = L.next), (L.next = m)),
                            (E.pending = m);
                        }
                      }
                      (i.lanes |= n),
                        (m = i.alternate),
                        m !== null && (m.lanes |= n),
                        _i(i.return, n, t),
                        (p.lanes |= n);
                      break;
                    }
                    m = m.next;
                  }
                } else if (i.tag === 10) u = i.type === t.type ? null : i.child;
                else if (i.tag === 18) {
                  if (((u = i.return), u === null)) throw Error(a(341));
                  (u.lanes |= n),
                    (p = u.alternate),
                    p !== null && (p.lanes |= n),
                    _i(u, n, t),
                    (u = i.sibling);
                } else u = i.child;
                if (u !== null) u.return = i;
                else
                  for (u = i; u !== null; ) {
                    if (u === t) {
                      u = null;
                      break;
                    }
                    if (((i = u.sibling), i !== null)) {
                      (i.return = u.return), (u = i);
                      break;
                    }
                    u = u.return;
                  }
                i = u;
              }
          et(e, t, l.children, n), (t = t.child);
        }
        return t;
      case 9:
        return (
          (l = t.type),
          (r = t.pendingProps.children),
          nr(t, n),
          (l = yt(l)),
          (r = r(l)),
          (t.flags |= 1),
          et(e, t, r, n),
          t.child
        );
      case 14:
        return (
          (r = t.type),
          (l = _t(r, t.pendingProps)),
          (l = _t(r.type, l)),
          rc(e, t, r, l, n)
        );
      case 15:
        return oc(e, t, t.type, t.pendingProps, n);
      case 17:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : _t(r, l)),
          Xo(e, t),
          (t.tag = 1),
          lt(r) ? ((e = !0), Mo(t)) : (e = !1),
          nr(t, n),
          Yu(t, r, l),
          Wi(t, r, l, n),
          Gi(null, t, r, !0, e, n)
        );
      case 19:
        return fc(e, t, n);
      case 22:
        return lc(e, t, n);
    }
    throw Error(a(156, t.tag));
  };
  function Oc(e, t) {
    return hs(e, t);
  }
  function am(e, t, n, r) {
    (this.tag = e),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = r),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function St(e, t, n, r) {
    return new am(e, t, n, r);
  }
  function pa(e) {
    return (e = e.prototype), !(!e || !e.isReactComponent);
  }
  function sm(e) {
    if (typeof e == "function") return pa(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === We)) return 11;
      if (e === De) return 14;
    }
    return 2;
  }
  function gn(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = St(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 14680064),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      n
    );
  }
  function al(e, t, n, r, l, i) {
    var u = 2;
    if (((r = e), typeof e == "function")) pa(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else
      e: switch (e) {
        case ne:
          return In(n.children, l, i, t);
        case U:
          (u = 8), (l |= 8);
          break;
        case ke:
          return (
            (e = St(12, n, t, l | 2)), (e.elementType = ke), (e.lanes = i), e
          );
        case Me:
          return (e = St(13, n, t, l)), (e.elementType = Me), (e.lanes = i), e;
        case Ge:
          return (e = St(19, n, t, l)), (e.elementType = Ge), (e.lanes = i), e;
        case B:
          return sl(n, l, i, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Be:
                u = 10;
                break e;
              case ht:
                u = 9;
                break e;
              case We:
                u = 11;
                break e;
              case De:
                u = 14;
                break e;
              case Ee:
                (u = 16), (r = null);
                break e;
            }
          throw Error(a(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = St(u, n, t, l)), (t.elementType = e), (t.type = r), (t.lanes = i), t
    );
  }
  function In(e, t, n, r) {
    return (e = St(7, e, r, t)), (e.lanes = n), e;
  }
  function sl(e, t, n, r) {
    return (
      (e = St(22, e, r, t)),
      (e.elementType = B),
      (e.lanes = n),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function ma(e, t, n) {
    return (e = St(6, e, null, t)), (e.lanes = n), e;
  }
  function ha(e, t, n) {
    return (
      (t = St(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function um(e, t, n, r, l) {
    (this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = Bl(0)),
      (this.expirationTimes = Bl(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Bl(0)),
      (this.identifierPrefix = r),
      (this.onRecoverableError = l),
      (this.mutableSourceEagerHydrationData = null);
  }
  function ga(e, t, n, r, l, i, u, p, m) {
    return (
      (e = new um(e, t, n, p, m)),
      t === 1 ? ((t = 1), i === !0 && (t |= 8)) : (t = 0),
      (i = St(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      Ti(i),
      e
    );
  }
  function cm(e, t, n) {
    var r =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: ge,
      key: r == null ? null : "" + r,
      children: e,
      containerInfo: t,
      implementation: n,
    };
  }
  function Dc(e) {
    if (!e) return an;
    e = e._reactInternals;
    e: {
      if (Sn(e) !== e || e.tag !== 1) throw Error(a(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (lt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(a(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (lt(n)) return du(e, n, t);
    }
    return t;
  }
  function bc(e, t, n, r, l, i, u, p, m) {
    return (
      (e = ga(n, r, !0, e, l, i, u, p, m)),
      (e.context = Dc(null)),
      (n = e.current),
      (r = tt()),
      (l = mn(n)),
      (i = Gt(r, l)),
      (i.callback = t ?? null),
      cn(n, i, l),
      (e.current.lanes = l),
      kr(e, l, r),
      st(e, r),
      e
    );
  }
  function ul(e, t, n, r) {
    var l = t.current,
      i = tt(),
      u = mn(l);
    return (
      (n = Dc(n)),
      t.context === null ? (t.context = n) : (t.pendingContext = n),
      (t = Gt(i, u)),
      (t.payload = { element: e }),
      (r = r === void 0 ? null : r),
      r !== null && (t.callback = r),
      (e = cn(l, t, u)),
      e !== null && (Rt(e, l, u, i), $o(e, l, u)),
      u
    );
  }
  function cl(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Fc(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function va(e, t) {
    Fc(e, t), (e = e.alternate) && Fc(e, t);
  }
  function dm() {
    return null;
  }
  var $c =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function ya(e) {
    this._internalRoot = e;
  }
  (dl.prototype.render = ya.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(a(409));
      ul(e, t, null, null);
    }),
    (dl.prototype.unmount = ya.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          Rn(function () {
            ul(null, e, null, null);
          }),
            (t[Bt] = null);
        }
      });
  function dl(e) {
    this._internalRoot = e;
  }
  dl.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = Es();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < tn.length && t !== 0 && t < tn[n].priority; n++);
      tn.splice(n, 0, e), n === 0 && Ps(e);
    }
  };
  function wa(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function fl(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function Uc() {}
  function fm(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function () {
          var E = cl(u);
          i.call(E);
        };
      }
      var u = bc(t, r, e, 0, null, !1, !1, "", Uc);
      return (
        (e._reactRootContainer = u),
        (e[Bt] = u.current),
        Or(e.nodeType === 8 ? e.parentNode : e),
        Rn(),
        u
      );
    }
    for (; (l = e.lastChild); ) e.removeChild(l);
    if (typeof r == "function") {
      var p = r;
      r = function () {
        var E = cl(m);
        p.call(E);
      };
    }
    var m = ga(e, 0, !1, null, null, !1, !1, "", Uc);
    return (
      (e._reactRootContainer = m),
      (e[Bt] = m.current),
      Or(e.nodeType === 8 ? e.parentNode : e),
      Rn(function () {
        ul(t, m, n, r);
      }),
      m
    );
  }
  function pl(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var u = i;
      if (typeof l == "function") {
        var p = l;
        l = function () {
          var m = cl(u);
          p.call(m);
        };
      }
      ul(t, u, e, l);
    } else u = fm(n, t, e, l, r);
    return cl(u);
  }
  (Ss = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Sr(t.pendingLanes);
          n !== 0 &&
            (Wl(t, n | 1),
            st(t, Ie()),
            (ye & 6) === 0 && ((ar = Ie() + 500), sn()));
        }
        break;
      case 13:
        Rn(function () {
          var r = Qt(e, 1);
          if (r !== null) {
            var l = tt();
            Rt(r, e, 1, l);
          }
        }),
          va(e, 1);
    }
  }),
    (Vl = function (e) {
      if (e.tag === 13) {
        var t = Qt(e, 134217728);
        if (t !== null) {
          var n = tt();
          Rt(t, e, 134217728, n);
        }
        va(e, 134217728);
      }
    }),
    (ks = function (e) {
      if (e.tag === 13) {
        var t = mn(e),
          n = Qt(e, t);
        if (n !== null) {
          var r = tt();
          Rt(n, e, t, r);
        }
        va(e, t);
      }
    }),
    (Es = function () {
      return Se;
    }),
    (Cs = function (e, t) {
      var n = Se;
      try {
        return (Se = e), t();
      } finally {
        Se = n;
      }
    }),
    (Ol = function (e, t, n) {
      switch (t) {
        case "input":
          if ((oe(e, n), (t = n.name), n.type === "radio" && t != null)) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                var l = Ro(r);
                if (!l) throw Error(a(90));
                Ut(r), oe(r, l);
              }
            }
          }
          break;
        case "textarea":
          Ja(e, n);
          break;
        case "select":
          (t = n.value), t != null && bn(e, !!n.multiple, t, !1);
      }
    }),
    (ss = ca),
    (us = Rn);
  var pm = { usingClientEntryPoint: !1, Events: [Fr, Kn, Ro, is, as, ca] },
    Jr = {
      findFiberByHostInstance: kn,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    mm = {
      bundleType: Jr.bundleType,
      version: Jr.version,
      rendererPackageName: Jr.rendererPackageName,
      rendererConfig: Jr.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: le.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return (e = ps(e)), e === null ? null : e.stateNode;
      },
      findFiberByHostInstance: Jr.findFiberByHostInstance || dm,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ml = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ml.isDisabled && ml.supportsFiber)
      try {
        (co = ml.inject(mm)), (At = ml);
      } catch {}
  }
  return (
    (ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = pm),
    (ut.createPortal = function (e, t) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!wa(t)) throw Error(a(200));
      return cm(e, t, null, n);
    }),
    (ut.createRoot = function (e, t) {
      if (!wa(e)) throw Error(a(299));
      var n = !1,
        r = "",
        l = $c;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
        (t = ga(e, 1, !1, null, null, n, !1, r, l)),
        (e[Bt] = t.current),
        Or(e.nodeType === 8 ? e.parentNode : e),
        new ya(t)
      );
    }),
    (ut.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(a(188))
          : ((e = Object.keys(e).join(",")), Error(a(268, e)));
      return (e = ps(t)), (e = e === null ? null : e.stateNode), e;
    }),
    (ut.flushSync = function (e) {
      return Rn(e);
    }),
    (ut.hydrate = function (e, t, n) {
      if (!fl(t)) throw Error(a(200));
      return pl(null, e, t, !0, n);
    }),
    (ut.hydrateRoot = function (e, t, n) {
      if (!wa(e)) throw Error(a(405));
      var r = (n != null && n.hydratedSources) || null,
        l = !1,
        i = "",
        u = $c;
      if (
        (n != null &&
          (n.unstable_strictMode === !0 && (l = !0),
          n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (u = n.onRecoverableError)),
        (t = bc(t, null, e, 1, n ?? null, l, !1, i, u)),
        (e[Bt] = t.current),
        Or(e),
        r)
      )
        for (e = 0; e < r.length; e++)
          (n = r[e]),
            (l = n._getVersion),
            (l = l(n._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [n, l])
              : t.mutableSourceEagerHydrationData.push(n, l);
      return new dl(t);
    }),
    (ut.render = function (e, t, n) {
      if (!fl(t)) throw Error(a(200));
      return pl(null, e, t, !1, n);
    }),
    (ut.unmountComponentAtNode = function (e) {
      if (!fl(e)) throw Error(a(40));
      return e._reactRootContainer
        ? (Rn(function () {
            pl(null, null, e, !1, function () {
              (e._reactRootContainer = null), (e[Bt] = null);
            });
          }),
          !0)
        : !1;
    }),
    (ut.unstable_batchedUpdates = ca),
    (ut.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
      if (!fl(n)) throw Error(a(200));
      if (e == null || e._reactInternals === void 0) throw Error(a(38));
      return pl(e, t, n, !1, r);
    }),
    (ut.version = "18.3.1-next-f1338f8080-20240426"),
    ut
  );
}
var Yc;
function xd() {
  if (Yc) return ka.exports;
  Yc = 1;
  function o() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (s) {
        console.error(s);
      }
  }
  return o(), (ka.exports = km()), ka.exports;
}
var Xc;
function Em() {
  if (Xc) return hl;
  Xc = 1;
  var o = xd();
  return (hl.createRoot = o.createRoot), (hl.hydrateRoot = o.hydrateRoot), hl;
}
var Cm = Em(),
  w = Ua();
const Nm = wd(w),
  Sd = gm({ __proto__: null, default: Nm }, [w]);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Pm = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  _m = (o) =>
    o.replace(/^([A-Z])|[\s-_]+(\w)/g, (s, a, c) =>
      c ? c.toUpperCase() : a.toLowerCase()
    ),
  qc = (o) => {
    const s = _m(o);
    return s.charAt(0).toUpperCase() + s.slice(1);
  },
  kd = (...o) =>
    o
      .filter((s, a, c) => !!s && s.trim() !== "" && c.indexOf(s) === a)
      .join(" ")
      .trim();
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var jm = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Tm = w.forwardRef(
  (
    {
      color: o = "currentColor",
      size: s = 24,
      strokeWidth: a = 2,
      absoluteStrokeWidth: c,
      className: d = "",
      children: f,
      iconNode: x,
      ...v
    },
    C
  ) =>
    w.createElement(
      "svg",
      {
        ref: C,
        ...jm,
        width: s,
        height: s,
        stroke: o,
        strokeWidth: c ? (Number(a) * 24) / Number(s) : a,
        className: kd("lucide", d),
        ...v,
      },
      [
        ...x.map(([P, N]) => w.createElement(P, N)),
        ...(Array.isArray(f) ? f : [f]),
      ]
    )
);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ue = (o, s) => {
  const a = w.forwardRef(({ className: c, ...d }, f) =>
    w.createElement(Tm, {
      ref: f,
      iconNode: s,
      className: kd(`lucide-${Pm(qc(o))}`, `lucide-${o}`, c),
      ...d,
    })
  );
  return (a.displayName = qc(o)), a;
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Rm = [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
        key: "11g9vi",
      },
    ],
  ],
  Ed = Ue("bell", Rm);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Lm = [
    ["path", { d: "M12 8V4H8", key: "hb8ula" }],
    [
      "rect",
      { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" },
    ],
    ["path", { d: "M2 14h2", key: "vft8re" }],
    ["path", { d: "M20 14h2", key: "4cs60a" }],
    ["path", { d: "M15 13v2", key: "1xurst" }],
    ["path", { d: "M9 13v2", key: "rq6x2g" }],
  ],
  Mm = Ue("bot", Lm);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Im = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
  ],
  Am = Ue("circle-alert", Im);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const zm = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
  ],
  Pl = Ue("circle-check", zm);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Om = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }],
  ],
  Dm = Ue("circle-x", Om);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const bm = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }],
  ],
  Fm = Ue("clock", bm);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $m = [
    [
      "rect",
      { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" },
    ],
    ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
  ],
  Um = Ue("credit-card", $m);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Bm = [
    [
      "path",
      {
        d: "m18 5-2.414-2.414A2 2 0 0 0 14.172 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2",
        key: "142zxg",
      },
    ],
    [
      "path",
      {
        d: "M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
        key: "2t3380",
      },
    ],
    ["path", { d: "M8 18h1", key: "13wk12" }],
  ],
  Wm = Ue("file-pen-line", Bm);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Vm = [
    [
      "path",
      {
        d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
        key: "1rqfz7",
      },
    ],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }],
  ],
  Hm = Ue("file-text", Vm);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Qm = [
    [
      "path",
      { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
    ],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }],
  ],
  Gm = Ue("history", Qm);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Km = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  Cd = Ue("loader-circle", Km);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ym = [
    [
      "rect",
      { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" },
    ],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
  ],
  Xm = Ue("mail", Ym);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const qm = [
    [
      "path",
      {
        d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
        key: "1lielz",
      },
    ],
  ],
  za = Ue("message-square", qm);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Zm = [
    [
      "path",
      {
        d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
        key: "v9h5vc",
      },
    ],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    [
      "path",
      {
        d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
        key: "3uifl3",
      },
    ],
    ["path", { d: "M8 16H3v5", key: "1cv678" }],
  ],
  Jm = Ue("refresh-cw", Zm);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const eh = [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
  ],
  th = Ue("search", eh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const nh = [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3",
      },
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
  ],
  rh = Ue("send", nh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const oh = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
    ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }],
  ],
  Zc = Ue("user-plus", oh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const lh = [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }],
  ],
  ih = Ue("user", lh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ah = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  sh = Ue("x", ah),
  uh = (o) => {
    switch (o) {
      case "sales":
        return h.jsx(Um, { className: "w-4 h-4" });
      case "verification":
        return h.jsx(Pl, { className: "w-4 h-4" });
      case "underwriting":
        return h.jsx(th, { className: "w-4 h-4" });
      case "sanction":
        return h.jsx(Hm, { className: "w-4 h-4" });
      default:
        return h.jsx(Mm, { className: "w-4 h-4" });
    }
  },
  ch = (o) => {
    switch (o) {
      case "sales":
        return "Sales Agent";
      case "verification":
        return "Verification Agent";
      case "underwriting":
        return "Underwriting Agent";
      case "sanction":
        return "Sanction Agent";
      default:
        return "AI Assistant";
    }
  };
function dh({ message: o }) {
  const s = o.role === "user";
  return o.role === "system"
    ? h.jsx("div", {
        className: "flex justify-center my-4",
        children: h.jsxs("div", {
          className:
            "bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm flex items-center gap-2",
          children: [h.jsx(Am, { className: "w-4 h-4" }), o.content],
        }),
      })
    : h.jsxs("div", {
        className: `flex gap-3 mb-4 ${s ? "flex-row-reverse" : "flex-row"}`,
        children: [
          h.jsx("div", {
            className: `flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
              s ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"
            }`,
            children: s ? h.jsx(ih, { className: "w-4 h-4" }) : uh(o.agentType),
          }),
          h.jsxs("div", {
            className: `flex flex-col max-w-[70%] ${
              s ? "items-end" : "items-start"
            }`,
            children: [
              !s &&
                o.agentType &&
                h.jsx("span", {
                  className: "text-xs text-gray-500 mb-1",
                  children: ch(o.agentType),
                }),
              h.jsx("div", {
                className: `rounded-2xl px-4 py-2 ${
                  s
                    ? "bg-blue-600 text-white rounded-br-sm"
                    : "bg-gray-100 text-gray-900 rounded-bl-sm"
                }`,
                children: h.jsx("p", {
                  className: "whitespace-pre-wrap",
                  children: o.content,
                }),
              }),
              h.jsx("span", {
                className: "text-xs text-gray-400 mt-1",
                children: o.timestamp.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              }),
            ],
          }),
        ],
      });
}
function fh({ actions: o, onActionClick: s, disabled: a }) {
  return o.length === 0
    ? null
    : h.jsx("div", {
        className: "flex flex-wrap gap-2 mb-4",
        children: o.map((c, d) =>
          h.jsx(
            "button",
            {
              onClick: () => s(c),
              disabled: a,
              className:
                "px-4 py-2 bg-white border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
              children: c,
            },
            d
          )
        ),
      });
}
function xn(o, s, { checkForDefaultPrevented: a = !0 } = {}) {
  return function (d) {
    if ((o?.(d), a === !1 || !d.defaultPrevented)) return s?.(d);
  };
}
function Jc(o, s) {
  if (typeof o == "function") return o(s);
  o != null && (o.current = s);
}
function Nd(...o) {
  return (s) => {
    let a = !1;
    const c = o.map((d) => {
      const f = Jc(d, s);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let d = 0; d < c.length; d++) {
          const f = c[d];
          typeof f == "function" ? f() : Jc(o[d], null);
        }
      };
  };
}
function On(...o) {
  return w.useCallback(Nd(...o), o);
}
function ph(o, s) {
  const a = w.createContext(s),
    c = (f) => {
      const { children: x, ...v } = f,
        C = w.useMemo(() => v, Object.values(v));
      return h.jsx(a.Provider, { value: C, children: x });
    };
  c.displayName = o + "Provider";
  function d(f) {
    const x = w.useContext(a);
    if (x) return x;
    if (s !== void 0) return s;
    throw new Error(`\`${f}\` must be used within \`${o}\``);
  }
  return [c, d];
}
function mh(o, s = []) {
  let a = [];
  function c(f, x) {
    const v = w.createContext(x),
      C = a.length;
    a = [...a, x];
    const P = (M) => {
      const { scope: A, children: V, ...q } = M,
        j = A?.[o]?.[C] || v,
        O = w.useMemo(() => q, Object.values(q));
      return h.jsx(j.Provider, { value: O, children: V });
    };
    P.displayName = f + "Provider";
    function N(M, A) {
      const V = A?.[o]?.[C] || v,
        q = w.useContext(V);
      if (q) return q;
      if (x !== void 0) return x;
      throw new Error(`\`${M}\` must be used within \`${f}\``);
    }
    return [P, N];
  }
  const d = () => {
    const f = a.map((x) => w.createContext(x));
    return function (v) {
      const C = v?.[o] || f;
      return w.useMemo(() => ({ [`__scope${o}`]: { ...v, [o]: C } }), [v, C]);
    };
  };
  return (d.scopeName = o), [c, hh(d, ...s)];
}
function hh(...o) {
  const s = o[0];
  if (o.length === 1) return s;
  const a = () => {
    const c = o.map((d) => ({ useScope: d(), scopeName: d.scopeName }));
    return function (f) {
      const x = c.reduce((v, { useScope: C, scopeName: P }) => {
        const M = C(f)[`__scope${P}`];
        return { ...v, ...M };
      }, {});
      return w.useMemo(() => ({ [`__scope${s.scopeName}`]: x }), [x]);
    };
  };
  return (a.scopeName = s.scopeName), a;
}
var oo = globalThis?.document ? w.useLayoutEffect : () => {},
  gh = Sd[" useId ".trim().toString()] || (() => {}),
  vh = 0;
function Na(o) {
  const [s, a] = w.useState(gh());
  return (
    oo(() => {
      a((c) => c ?? String(vh++));
    }, [o]),
    o || (s ? `radix-${s}` : "")
  );
}
var yh = Sd[" useInsertionEffect ".trim().toString()] || oo;
function wh({ prop: o, defaultProp: s, onChange: a = () => {}, caller: c }) {
  const [d, f, x] = xh({ defaultProp: s, onChange: a }),
    v = o !== void 0,
    C = v ? o : d;
  {
    const N = w.useRef(o !== void 0);
    w.useEffect(() => {
      const M = N.current;
      M !== v &&
        console.warn(
          `${c} is changing from ${M ? "controlled" : "uncontrolled"} to ${
            v ? "controlled" : "uncontrolled"
          }. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
        ),
        (N.current = v);
    }, [v, c]);
  }
  const P = w.useCallback(
    (N) => {
      if (v) {
        const M = Sh(N) ? N(o) : N;
        M !== o && x.current?.(M);
      } else f(N);
    },
    [v, o, f, x]
  );
  return [C, P];
}
function xh({ defaultProp: o, onChange: s }) {
  const [a, c] = w.useState(o),
    d = w.useRef(a),
    f = w.useRef(s);
  return (
    yh(() => {
      f.current = s;
    }, [s]),
    w.useEffect(() => {
      d.current !== a && (f.current?.(a), (d.current = a));
    }, [a, d]),
    [a, c, f]
  );
}
function Sh(o) {
  return typeof o == "function";
}
var Pd = xd();
const kh = wd(Pd);
function Ba(o) {
  const s = Eh(o),
    a = w.forwardRef((c, d) => {
      const { children: f, ...x } = c,
        v = w.Children.toArray(f),
        C = v.find(Nh);
      if (C) {
        const P = C.props.children,
          N = v.map((M) =>
            M === C
              ? w.Children.count(P) > 1
                ? w.Children.only(null)
                : w.isValidElement(P)
                ? P.props.children
                : null
              : M
          );
        return h.jsx(s, {
          ...x,
          ref: d,
          children: w.isValidElement(P) ? w.cloneElement(P, void 0, N) : null,
        });
      }
      return h.jsx(s, { ...x, ref: d, children: f });
    });
  return (a.displayName = `${o}.Slot`), a;
}
var _d = Ba("Slot");
function Eh(o) {
  const s = w.forwardRef((a, c) => {
    const { children: d, ...f } = a;
    if (w.isValidElement(d)) {
      const x = _h(d),
        v = Ph(f, d.props);
      return (
        d.type !== w.Fragment && (v.ref = c ? Nd(c, x) : x),
        w.cloneElement(d, v)
      );
    }
    return w.Children.count(d) > 1 ? w.Children.only(null) : null;
  });
  return (s.displayName = `${o}.SlotClone`), s;
}
var Ch = Symbol("radix.slottable");
function Nh(o) {
  return (
    w.isValidElement(o) &&
    typeof o.type == "function" &&
    "__radixId" in o.type &&
    o.type.__radixId === Ch
  );
}
function Ph(o, s) {
  const a = { ...s };
  for (const c in s) {
    const d = o[c],
      f = s[c];
    /^on[A-Z]/.test(c)
      ? d && f
        ? (a[c] = (...v) => {
            const C = f(...v);
            return d(...v), C;
          })
        : d && (a[c] = d)
      : c === "style"
      ? (a[c] = { ...d, ...f })
      : c === "className" && (a[c] = [d, f].filter(Boolean).join(" "));
  }
  return { ...o, ...a };
}
function _h(o) {
  let s = Object.getOwnPropertyDescriptor(o.props, "ref")?.get,
    a = s && "isReactWarning" in s && s.isReactWarning;
  return a
    ? o.ref
    : ((s = Object.getOwnPropertyDescriptor(o, "ref")?.get),
      (a = s && "isReactWarning" in s && s.isReactWarning),
      a ? o.props.ref : o.props.ref || o.ref);
}
var jh = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ],
  $t = jh.reduce((o, s) => {
    const a = Ba(`Primitive.${s}`),
      c = w.forwardRef((d, f) => {
        const { asChild: x, ...v } = d,
          C = x ? a : s;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          h.jsx(C, { ...v, ref: f })
        );
      });
    return (c.displayName = `Primitive.${s}`), { ...o, [s]: c };
  }, {});
function Th(o, s) {
  o && Pd.flushSync(() => o.dispatchEvent(s));
}
function lo(o) {
  const s = w.useRef(o);
  return (
    w.useEffect(() => {
      s.current = o;
    }),
    w.useMemo(
      () =>
        (...a) =>
          s.current?.(...a),
      []
    )
  );
}
function Rh(o, s = globalThis?.document) {
  const a = lo(o);
  w.useEffect(() => {
    const c = (d) => {
      d.key === "Escape" && a(d);
    };
    return (
      s.addEventListener("keydown", c, { capture: !0 }),
      () => s.removeEventListener("keydown", c, { capture: !0 })
    );
  }, [a, s]);
}
var Lh = "DismissableLayer",
  Oa = "dismissableLayer.update",
  Mh = "dismissableLayer.pointerDownOutside",
  Ih = "dismissableLayer.focusOutside",
  ed,
  jd = w.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  Td = w.forwardRef((o, s) => {
    const {
        disableOutsidePointerEvents: a = !1,
        onEscapeKeyDown: c,
        onPointerDownOutside: d,
        onFocusOutside: f,
        onInteractOutside: x,
        onDismiss: v,
        ...C
      } = o,
      P = w.useContext(jd),
      [N, M] = w.useState(null),
      A = N?.ownerDocument ?? globalThis?.document,
      [, V] = w.useState({}),
      q = On(s, (ne) => M(ne)),
      j = Array.from(P.layers),
      [O] = [...P.layersWithOutsidePointerEventsDisabled].slice(-1),
      re = j.indexOf(O),
      ce = N ? j.indexOf(N) : -1,
      ue = P.layersWithOutsidePointerEventsDisabled.size > 0,
      le = ce >= re,
      de = Oh((ne) => {
        const U = ne.target,
          ke = [...P.branches].some((Be) => Be.contains(U));
        !le || ke || (d?.(ne), x?.(ne), ne.defaultPrevented || v?.());
      }, A),
      ge = Dh((ne) => {
        const U = ne.target;
        [...P.branches].some((Be) => Be.contains(U)) ||
          (f?.(ne), x?.(ne), ne.defaultPrevented || v?.());
      }, A);
    return (
      Rh((ne) => {
        ce === P.layers.size - 1 &&
          (c?.(ne), !ne.defaultPrevented && v && (ne.preventDefault(), v()));
      }, A),
      w.useEffect(() => {
        if (N)
          return (
            a &&
              (P.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((ed = A.body.style.pointerEvents),
                (A.body.style.pointerEvents = "none")),
              P.layersWithOutsidePointerEventsDisabled.add(N)),
            P.layers.add(N),
            td(),
            () => {
              a &&
                P.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (A.body.style.pointerEvents = ed);
            }
          );
      }, [N, A, a, P]),
      w.useEffect(
        () => () => {
          N &&
            (P.layers.delete(N),
            P.layersWithOutsidePointerEventsDisabled.delete(N),
            td());
        },
        [N, P]
      ),
      w.useEffect(() => {
        const ne = () => V({});
        return (
          document.addEventListener(Oa, ne),
          () => document.removeEventListener(Oa, ne)
        );
      }, []),
      h.jsx($t.div, {
        ...C,
        ref: q,
        style: {
          pointerEvents: ue ? (le ? "auto" : "none") : void 0,
          ...o.style,
        },
        onFocusCapture: xn(o.onFocusCapture, ge.onFocusCapture),
        onBlurCapture: xn(o.onBlurCapture, ge.onBlurCapture),
        onPointerDownCapture: xn(
          o.onPointerDownCapture,
          de.onPointerDownCapture
        ),
      })
    );
  });
Td.displayName = Lh;
var Ah = "DismissableLayerBranch",
  zh = w.forwardRef((o, s) => {
    const a = w.useContext(jd),
      c = w.useRef(null),
      d = On(s, c);
    return (
      w.useEffect(() => {
        const f = c.current;
        if (f)
          return (
            a.branches.add(f),
            () => {
              a.branches.delete(f);
            }
          );
      }, [a.branches]),
      h.jsx($t.div, { ...o, ref: d })
    );
  });
zh.displayName = Ah;
function Oh(o, s = globalThis?.document) {
  const a = lo(o),
    c = w.useRef(!1),
    d = w.useRef(() => {});
  return (
    w.useEffect(() => {
      const f = (v) => {
          if (v.target && !c.current) {
            let C = function () {
              Rd(Mh, a, P, { discrete: !0 });
            };
            const P = { originalEvent: v };
            v.pointerType === "touch"
              ? (s.removeEventListener("click", d.current),
                (d.current = C),
                s.addEventListener("click", d.current, { once: !0 }))
              : C();
          } else s.removeEventListener("click", d.current);
          c.current = !1;
        },
        x = window.setTimeout(() => {
          s.addEventListener("pointerdown", f);
        }, 0);
      return () => {
        window.clearTimeout(x),
          s.removeEventListener("pointerdown", f),
          s.removeEventListener("click", d.current);
      };
    }, [s, a]),
    { onPointerDownCapture: () => (c.current = !0) }
  );
}
function Dh(o, s = globalThis?.document) {
  const a = lo(o),
    c = w.useRef(!1);
  return (
    w.useEffect(() => {
      const d = (f) => {
        f.target &&
          !c.current &&
          Rd(Ih, a, { originalEvent: f }, { discrete: !1 });
      };
      return (
        s.addEventListener("focusin", d),
        () => s.removeEventListener("focusin", d)
      );
    }, [s, a]),
    {
      onFocusCapture: () => (c.current = !0),
      onBlurCapture: () => (c.current = !1),
    }
  );
}
function td() {
  const o = new CustomEvent(Oa);
  document.dispatchEvent(o);
}
function Rd(o, s, a, { discrete: c }) {
  const d = a.originalEvent.target,
    f = new CustomEvent(o, { bubbles: !1, cancelable: !0, detail: a });
  s && d.addEventListener(o, s, { once: !0 }),
    c ? Th(d, f) : d.dispatchEvent(f);
}
var Pa = "focusScope.autoFocusOnMount",
  _a = "focusScope.autoFocusOnUnmount",
  nd = { bubbles: !1, cancelable: !0 },
  bh = "FocusScope",
  Ld = w.forwardRef((o, s) => {
    const {
        loop: a = !1,
        trapped: c = !1,
        onMountAutoFocus: d,
        onUnmountAutoFocus: f,
        ...x
      } = o,
      [v, C] = w.useState(null),
      P = lo(d),
      N = lo(f),
      M = w.useRef(null),
      A = On(s, (j) => C(j)),
      V = w.useRef({
        paused: !1,
        pause() {
          this.paused = !0;
        },
        resume() {
          this.paused = !1;
        },
      }).current;
    w.useEffect(() => {
      if (c) {
        let j = function (ue) {
            if (V.paused || !v) return;
            const le = ue.target;
            v.contains(le) ? (M.current = le) : wn(M.current, { select: !0 });
          },
          O = function (ue) {
            if (V.paused || !v) return;
            const le = ue.relatedTarget;
            le !== null && (v.contains(le) || wn(M.current, { select: !0 }));
          },
          re = function (ue) {
            if (document.activeElement === document.body)
              for (const de of ue) de.removedNodes.length > 0 && wn(v);
          };
        document.addEventListener("focusin", j),
          document.addEventListener("focusout", O);
        const ce = new MutationObserver(re);
        return (
          v && ce.observe(v, { childList: !0, subtree: !0 }),
          () => {
            document.removeEventListener("focusin", j),
              document.removeEventListener("focusout", O),
              ce.disconnect();
          }
        );
      }
    }, [c, v, V.paused]),
      w.useEffect(() => {
        if (v) {
          od.add(V);
          const j = document.activeElement;
          if (!v.contains(j)) {
            const re = new CustomEvent(Pa, nd);
            v.addEventListener(Pa, P),
              v.dispatchEvent(re),
              re.defaultPrevented ||
                (Fh(Vh(Md(v)), { select: !0 }),
                document.activeElement === j && wn(v));
          }
          return () => {
            v.removeEventListener(Pa, P),
              setTimeout(() => {
                const re = new CustomEvent(_a, nd);
                v.addEventListener(_a, N),
                  v.dispatchEvent(re),
                  re.defaultPrevented || wn(j ?? document.body, { select: !0 }),
                  v.removeEventListener(_a, N),
                  od.remove(V);
              }, 0);
          };
        }
      }, [v, P, N, V]);
    const q = w.useCallback(
      (j) => {
        if ((!a && !c) || V.paused) return;
        const O = j.key === "Tab" && !j.altKey && !j.ctrlKey && !j.metaKey,
          re = document.activeElement;
        if (O && re) {
          const ce = j.currentTarget,
            [ue, le] = $h(ce);
          ue && le
            ? !j.shiftKey && re === le
              ? (j.preventDefault(), a && wn(ue, { select: !0 }))
              : j.shiftKey &&
                re === ue &&
                (j.preventDefault(), a && wn(le, { select: !0 }))
            : re === ce && j.preventDefault();
        }
      },
      [a, c, V.paused]
    );
    return h.jsx($t.div, { tabIndex: -1, ...x, ref: A, onKeyDown: q });
  });
Ld.displayName = bh;
function Fh(o, { select: s = !1 } = {}) {
  const a = document.activeElement;
  for (const c of o)
    if ((wn(c, { select: s }), document.activeElement !== a)) return;
}
function $h(o) {
  const s = Md(o),
    a = rd(s, o),
    c = rd(s.reverse(), o);
  return [a, c];
}
function Md(o) {
  const s = [],
    a = document.createTreeWalker(o, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (c) => {
        const d = c.tagName === "INPUT" && c.type === "hidden";
        return c.disabled || c.hidden || d
          ? NodeFilter.FILTER_SKIP
          : c.tabIndex >= 0
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
      },
    });
  for (; a.nextNode(); ) s.push(a.currentNode);
  return s;
}
function rd(o, s) {
  for (const a of o) if (!Uh(a, { upTo: s })) return a;
}
function Uh(o, { upTo: s }) {
  if (getComputedStyle(o).visibility === "hidden") return !0;
  for (; o; ) {
    if (s !== void 0 && o === s) return !1;
    if (getComputedStyle(o).display === "none") return !0;
    o = o.parentElement;
  }
  return !1;
}
function Bh(o) {
  return o instanceof HTMLInputElement && "select" in o;
}
function wn(o, { select: s = !1 } = {}) {
  if (o && o.focus) {
    const a = document.activeElement;
    o.focus({ preventScroll: !0 }), o !== a && Bh(o) && s && o.select();
  }
}
var od = Wh();
function Wh() {
  let o = [];
  return {
    add(s) {
      const a = o[0];
      s !== a && a?.pause(), (o = ld(o, s)), o.unshift(s);
    },
    remove(s) {
      (o = ld(o, s)), o[0]?.resume();
    },
  };
}
function ld(o, s) {
  const a = [...o],
    c = a.indexOf(s);
  return c !== -1 && a.splice(c, 1), a;
}
function Vh(o) {
  return o.filter((s) => s.tagName !== "A");
}
var Hh = "Portal",
  Id = w.forwardRef((o, s) => {
    const { container: a, ...c } = o,
      [d, f] = w.useState(!1);
    oo(() => f(!0), []);
    const x = a || (d && globalThis?.document?.body);
    return x ? kh.createPortal(h.jsx($t.div, { ...c, ref: s }), x) : null;
  });
Id.displayName = Hh;
function Qh(o, s) {
  return w.useReducer((a, c) => s[a][c] ?? a, o);
}
var _l = (o) => {
  const { present: s, children: a } = o,
    c = Gh(s),
    d =
      typeof a == "function" ? a({ present: c.isPresent }) : w.Children.only(a),
    f = On(c.ref, Kh(d));
  return typeof a == "function" || c.isPresent
    ? w.cloneElement(d, { ref: f })
    : null;
};
_l.displayName = "Presence";
function Gh(o) {
  const [s, a] = w.useState(),
    c = w.useRef(null),
    d = w.useRef(o),
    f = w.useRef("none"),
    x = o ? "mounted" : "unmounted",
    [v, C] = Qh(x, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    w.useEffect(() => {
      const P = gl(c.current);
      f.current = v === "mounted" ? P : "none";
    }, [v]),
    oo(() => {
      const P = c.current,
        N = d.current;
      if (N !== o) {
        const A = f.current,
          V = gl(P);
        o
          ? C("MOUNT")
          : V === "none" || P?.display === "none"
          ? C("UNMOUNT")
          : C(N && A !== V ? "ANIMATION_OUT" : "UNMOUNT"),
          (d.current = o);
      }
    }, [o, C]),
    oo(() => {
      if (s) {
        let P;
        const N = s.ownerDocument.defaultView ?? window,
          M = (V) => {
            const j = gl(c.current).includes(CSS.escape(V.animationName));
            if (V.target === s && j && (C("ANIMATION_END"), !d.current)) {
              const O = s.style.animationFillMode;
              (s.style.animationFillMode = "forwards"),
                (P = N.setTimeout(() => {
                  s.style.animationFillMode === "forwards" &&
                    (s.style.animationFillMode = O);
                }));
            }
          },
          A = (V) => {
            V.target === s && (f.current = gl(c.current));
          };
        return (
          s.addEventListener("animationstart", A),
          s.addEventListener("animationcancel", M),
          s.addEventListener("animationend", M),
          () => {
            N.clearTimeout(P),
              s.removeEventListener("animationstart", A),
              s.removeEventListener("animationcancel", M),
              s.removeEventListener("animationend", M);
          }
        );
      } else C("ANIMATION_END");
    }, [s, C]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(v),
      ref: w.useCallback((P) => {
        (c.current = P ? getComputedStyle(P) : null), a(P);
      }, []),
    }
  );
}
function gl(o) {
  return o?.animationName || "none";
}
function Kh(o) {
  let s = Object.getOwnPropertyDescriptor(o.props, "ref")?.get,
    a = s && "isReactWarning" in s && s.isReactWarning;
  return a
    ? o.ref
    : ((s = Object.getOwnPropertyDescriptor(o, "ref")?.get),
      (a = s && "isReactWarning" in s && s.isReactWarning),
      a ? o.props.ref : o.props.ref || o.ref);
}
var ja = 0;
function Yh() {
  w.useEffect(() => {
    const o = document.querySelectorAll("[data-radix-focus-guard]");
    return (
      document.body.insertAdjacentElement("afterbegin", o[0] ?? id()),
      document.body.insertAdjacentElement("beforeend", o[1] ?? id()),
      ja++,
      () => {
        ja === 1 &&
          document
            .querySelectorAll("[data-radix-focus-guard]")
            .forEach((s) => s.remove()),
          ja--;
      }
    );
  }, []);
}
function id() {
  const o = document.createElement("span");
  return (
    o.setAttribute("data-radix-focus-guard", ""),
    (o.tabIndex = 0),
    (o.style.outline = "none"),
    (o.style.opacity = "0"),
    (o.style.position = "fixed"),
    (o.style.pointerEvents = "none"),
    o
  );
}
var Ft = function () {
  return (
    (Ft =
      Object.assign ||
      function (s) {
        for (var a, c = 1, d = arguments.length; c < d; c++) {
          a = arguments[c];
          for (var f in a)
            Object.prototype.hasOwnProperty.call(a, f) && (s[f] = a[f]);
        }
        return s;
      }),
    Ft.apply(this, arguments)
  );
};
function Ad(o, s) {
  var a = {};
  for (var c in o)
    Object.prototype.hasOwnProperty.call(o, c) &&
      s.indexOf(c) < 0 &&
      (a[c] = o[c]);
  if (o != null && typeof Object.getOwnPropertySymbols == "function")
    for (var d = 0, c = Object.getOwnPropertySymbols(o); d < c.length; d++)
      s.indexOf(c[d]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(o, c[d]) &&
        (a[c[d]] = o[c[d]]);
  return a;
}
function Xh(o, s, a) {
  if (a || arguments.length === 2)
    for (var c = 0, d = s.length, f; c < d; c++)
      (f || !(c in s)) &&
        (f || (f = Array.prototype.slice.call(s, 0, c)), (f[c] = s[c]));
  return o.concat(f || Array.prototype.slice.call(s));
}
var El = "right-scroll-bar-position",
  Cl = "width-before-scroll-bar",
  qh = "with-scroll-bars-hidden",
  Zh = "--removed-body-scroll-bar-size";
function Ta(o, s) {
  return typeof o == "function" ? o(s) : o && (o.current = s), o;
}
function Jh(o, s) {
  var a = w.useState(function () {
    return {
      value: o,
      callback: s,
      facade: {
        get current() {
          return a.value;
        },
        set current(c) {
          var d = a.value;
          d !== c && ((a.value = c), a.callback(c, d));
        },
      },
    };
  })[0];
  return (a.callback = s), a.facade;
}
var eg = typeof window < "u" ? w.useLayoutEffect : w.useEffect,
  ad = new WeakMap();
function tg(o, s) {
  var a = Jh(null, function (c) {
    return o.forEach(function (d) {
      return Ta(d, c);
    });
  });
  return (
    eg(
      function () {
        var c = ad.get(a);
        if (c) {
          var d = new Set(c),
            f = new Set(o),
            x = a.current;
          d.forEach(function (v) {
            f.has(v) || Ta(v, null);
          }),
            f.forEach(function (v) {
              d.has(v) || Ta(v, x);
            });
        }
        ad.set(a, o);
      },
      [o]
    ),
    a
  );
}
function ng(o) {
  return o;
}
function rg(o, s) {
  s === void 0 && (s = ng);
  var a = [],
    c = !1,
    d = {
      read: function () {
        if (c)
          throw new Error(
            "Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`."
          );
        return a.length ? a[a.length - 1] : o;
      },
      useMedium: function (f) {
        var x = s(f, c);
        return (
          a.push(x),
          function () {
            a = a.filter(function (v) {
              return v !== x;
            });
          }
        );
      },
      assignSyncMedium: function (f) {
        for (c = !0; a.length; ) {
          var x = a;
          (a = []), x.forEach(f);
        }
        a = {
          push: function (v) {
            return f(v);
          },
          filter: function () {
            return a;
          },
        };
      },
      assignMedium: function (f) {
        c = !0;
        var x = [];
        if (a.length) {
          var v = a;
          (a = []), v.forEach(f), (x = a);
        }
        var C = function () {
            var N = x;
            (x = []), N.forEach(f);
          },
          P = function () {
            return Promise.resolve().then(C);
          };
        P(),
          (a = {
            push: function (N) {
              x.push(N), P();
            },
            filter: function (N) {
              return (x = x.filter(N)), a;
            },
          });
      },
    };
  return d;
}
function og(o) {
  o === void 0 && (o = {});
  var s = rg(null);
  return (s.options = Ft({ async: !0, ssr: !1 }, o)), s;
}
var zd = function (o) {
  var s = o.sideCar,
    a = Ad(o, ["sideCar"]);
  if (!s)
    throw new Error(
      "Sidecar: please provide `sideCar` property to import the right car"
    );
  var c = s.read();
  if (!c) throw new Error("Sidecar medium not found");
  return w.createElement(c, Ft({}, a));
};
zd.isSideCarExport = !0;
function lg(o, s) {
  return o.useMedium(s), zd;
}
var Od = og(),
  Ra = function () {},
  jl = w.forwardRef(function (o, s) {
    var a = w.useRef(null),
      c = w.useState({
        onScrollCapture: Ra,
        onWheelCapture: Ra,
        onTouchMoveCapture: Ra,
      }),
      d = c[0],
      f = c[1],
      x = o.forwardProps,
      v = o.children,
      C = o.className,
      P = o.removeScrollBar,
      N = o.enabled,
      M = o.shards,
      A = o.sideCar,
      V = o.noRelative,
      q = o.noIsolation,
      j = o.inert,
      O = o.allowPinchZoom,
      re = o.as,
      ce = re === void 0 ? "div" : re,
      ue = o.gapMode,
      le = Ad(o, [
        "forwardProps",
        "children",
        "className",
        "removeScrollBar",
        "enabled",
        "shards",
        "sideCar",
        "noRelative",
        "noIsolation",
        "inert",
        "allowPinchZoom",
        "as",
        "gapMode",
      ]),
      de = A,
      ge = tg([a, s]),
      ne = Ft(Ft({}, le), d);
    return w.createElement(
      w.Fragment,
      null,
      N &&
        w.createElement(de, {
          sideCar: Od,
          removeScrollBar: P,
          shards: M,
          noRelative: V,
          noIsolation: q,
          inert: j,
          setCallbacks: f,
          allowPinchZoom: !!O,
          lockRef: a,
          gapMode: ue,
        }),
      x
        ? w.cloneElement(w.Children.only(v), Ft(Ft({}, ne), { ref: ge }))
        : w.createElement(ce, Ft({}, ne, { className: C, ref: ge }), v)
    );
  });
jl.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 };
jl.classNames = { fullWidth: Cl, zeroRight: El };
var ig = function () {
  if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
function ag() {
  if (!document) return null;
  var o = document.createElement("style");
  o.type = "text/css";
  var s = ig();
  return s && o.setAttribute("nonce", s), o;
}
function sg(o, s) {
  o.styleSheet
    ? (o.styleSheet.cssText = s)
    : o.appendChild(document.createTextNode(s));
}
function ug(o) {
  var s = document.head || document.getElementsByTagName("head")[0];
  s.appendChild(o);
}
var cg = function () {
    var o = 0,
      s = null;
    return {
      add: function (a) {
        o == 0 && (s = ag()) && (sg(s, a), ug(s)), o++;
      },
      remove: function () {
        o--,
          !o && s && (s.parentNode && s.parentNode.removeChild(s), (s = null));
      },
    };
  },
  dg = function () {
    var o = cg();
    return function (s, a) {
      w.useEffect(
        function () {
          return (
            o.add(s),
            function () {
              o.remove();
            }
          );
        },
        [s && a]
      );
    };
  },
  Dd = function () {
    var o = dg(),
      s = function (a) {
        var c = a.styles,
          d = a.dynamic;
        return o(c, d), null;
      };
    return s;
  },
  fg = { left: 0, top: 0, right: 0, gap: 0 },
  La = function (o) {
    return parseInt(o || "", 10) || 0;
  },
  pg = function (o) {
    var s = window.getComputedStyle(document.body),
      a = s[o === "padding" ? "paddingLeft" : "marginLeft"],
      c = s[o === "padding" ? "paddingTop" : "marginTop"],
      d = s[o === "padding" ? "paddingRight" : "marginRight"];
    return [La(a), La(c), La(d)];
  },
  mg = function (o) {
    if ((o === void 0 && (o = "margin"), typeof window > "u")) return fg;
    var s = pg(o),
      a = document.documentElement.clientWidth,
      c = window.innerWidth;
    return {
      left: s[0],
      top: s[1],
      right: s[2],
      gap: Math.max(0, c - a + s[2] - s[0]),
    };
  },
  hg = Dd(),
  pr = "data-scroll-locked",
  gg = function (o, s, a, c) {
    var d = o.left,
      f = o.top,
      x = o.right,
      v = o.gap;
    return (
      a === void 0 && (a = "margin"),
      `
  .`
        .concat(
          qh,
          ` {
   overflow: hidden `
        )
        .concat(
          c,
          `;
   padding-right: `
        )
        .concat(v, "px ")
        .concat(
          c,
          `;
  }
  body[`
        )
        .concat(
          pr,
          `] {
    overflow: hidden `
        )
        .concat(
          c,
          `;
    overscroll-behavior: contain;
    `
        )
        .concat(
          [
            s && "position: relative ".concat(c, ";"),
            a === "margin" &&
              `
    padding-left: `
                .concat(
                  d,
                  `px;
    padding-top: `
                )
                .concat(
                  f,
                  `px;
    padding-right: `
                )
                .concat(
                  x,
                  `px;
    margin-left:0;
    margin-top:0;
    margin-right: `
                )
                .concat(v, "px ")
                .concat(
                  c,
                  `;
    `
                ),
            a === "padding" &&
              "padding-right: ".concat(v, "px ").concat(c, ";"),
          ]
            .filter(Boolean)
            .join(""),
          `
  }
  
  .`
        )
        .concat(
          El,
          ` {
    right: `
        )
        .concat(v, "px ")
        .concat(
          c,
          `;
  }
  
  .`
        )
        .concat(
          Cl,
          ` {
    margin-right: `
        )
        .concat(v, "px ")
        .concat(
          c,
          `;
  }
  
  .`
        )
        .concat(El, " .")
        .concat(
          El,
          ` {
    right: 0 `
        )
        .concat(
          c,
          `;
  }
  
  .`
        )
        .concat(Cl, " .")
        .concat(
          Cl,
          ` {
    margin-right: 0 `
        )
        .concat(
          c,
          `;
  }
  
  body[`
        )
        .concat(
          pr,
          `] {
    `
        )
        .concat(Zh, ": ")
        .concat(
          v,
          `px;
  }
`
        )
    );
  },
  sd = function () {
    var o = parseInt(document.body.getAttribute(pr) || "0", 10);
    return isFinite(o) ? o : 0;
  },
  vg = function () {
    w.useEffect(function () {
      return (
        document.body.setAttribute(pr, (sd() + 1).toString()),
        function () {
          var o = sd() - 1;
          o <= 0
            ? document.body.removeAttribute(pr)
            : document.body.setAttribute(pr, o.toString());
        }
      );
    }, []);
  },
  yg = function (o) {
    var s = o.noRelative,
      a = o.noImportant,
      c = o.gapMode,
      d = c === void 0 ? "margin" : c;
    vg();
    var f = w.useMemo(
      function () {
        return mg(d);
      },
      [d]
    );
    return w.createElement(hg, { styles: gg(f, !s, d, a ? "" : "!important") });
  },
  Da = !1;
if (typeof window < "u")
  try {
    var vl = Object.defineProperty({}, "passive", {
      get: function () {
        return (Da = !0), !0;
      },
    });
    window.addEventListener("test", vl, vl),
      window.removeEventListener("test", vl, vl);
  } catch {
    Da = !1;
  }
var ur = Da ? { passive: !1 } : !1,
  wg = function (o) {
    return o.tagName === "TEXTAREA";
  },
  bd = function (o, s) {
    if (!(o instanceof Element)) return !1;
    var a = window.getComputedStyle(o);
    return (
      a[s] !== "hidden" &&
      !(a.overflowY === a.overflowX && !wg(o) && a[s] === "visible")
    );
  },
  xg = function (o) {
    return bd(o, "overflowY");
  },
  Sg = function (o) {
    return bd(o, "overflowX");
  },
  ud = function (o, s) {
    var a = s.ownerDocument,
      c = s;
    do {
      typeof ShadowRoot < "u" && c instanceof ShadowRoot && (c = c.host);
      var d = Fd(o, c);
      if (d) {
        var f = $d(o, c),
          x = f[1],
          v = f[2];
        if (x > v) return !0;
      }
      c = c.parentNode;
    } while (c && c !== a.body);
    return !1;
  },
  kg = function (o) {
    var s = o.scrollTop,
      a = o.scrollHeight,
      c = o.clientHeight;
    return [s, a, c];
  },
  Eg = function (o) {
    var s = o.scrollLeft,
      a = o.scrollWidth,
      c = o.clientWidth;
    return [s, a, c];
  },
  Fd = function (o, s) {
    return o === "v" ? xg(s) : Sg(s);
  },
  $d = function (o, s) {
    return o === "v" ? kg(s) : Eg(s);
  },
  Cg = function (o, s) {
    return o === "h" && s === "rtl" ? -1 : 1;
  },
  Ng = function (o, s, a, c, d) {
    var f = Cg(o, window.getComputedStyle(s).direction),
      x = f * c,
      v = a.target,
      C = s.contains(v),
      P = !1,
      N = x > 0,
      M = 0,
      A = 0;
    do {
      if (!v) break;
      var V = $d(o, v),
        q = V[0],
        j = V[1],
        O = V[2],
        re = j - O - f * q;
      (q || re) && Fd(o, v) && ((M += re), (A += q));
      var ce = v.parentNode;
      v = ce && ce.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? ce.host : ce;
    } while ((!C && v !== document.body) || (C && (s.contains(v) || s === v)));
    return ((N && Math.abs(M) < 1) || (!N && Math.abs(A) < 1)) && (P = !0), P;
  },
  yl = function (o) {
    return "changedTouches" in o
      ? [o.changedTouches[0].clientX, o.changedTouches[0].clientY]
      : [0, 0];
  },
  cd = function (o) {
    return [o.deltaX, o.deltaY];
  },
  dd = function (o) {
    return o && "current" in o ? o.current : o;
  },
  Pg = function (o, s) {
    return o[0] === s[0] && o[1] === s[1];
  },
  _g = function (o) {
    return `
  .block-interactivity-`
      .concat(
        o,
        ` {pointer-events: none;}
  .allow-interactivity-`
      )
      .concat(
        o,
        ` {pointer-events: all;}
`
      );
  },
  jg = 0,
  cr = [];
function Tg(o) {
  var s = w.useRef([]),
    a = w.useRef([0, 0]),
    c = w.useRef(),
    d = w.useState(jg++)[0],
    f = w.useState(Dd)[0],
    x = w.useRef(o);
  w.useEffect(
    function () {
      x.current = o;
    },
    [o]
  ),
    w.useEffect(
      function () {
        if (o.inert) {
          document.body.classList.add("block-interactivity-".concat(d));
          var j = Xh([o.lockRef.current], (o.shards || []).map(dd), !0).filter(
            Boolean
          );
          return (
            j.forEach(function (O) {
              return O.classList.add("allow-interactivity-".concat(d));
            }),
            function () {
              document.body.classList.remove("block-interactivity-".concat(d)),
                j.forEach(function (O) {
                  return O.classList.remove("allow-interactivity-".concat(d));
                });
            }
          );
        }
      },
      [o.inert, o.lockRef.current, o.shards]
    );
  var v = w.useCallback(function (j, O) {
      if (
        ("touches" in j && j.touches.length === 2) ||
        (j.type === "wheel" && j.ctrlKey)
      )
        return !x.current.allowPinchZoom;
      var re = yl(j),
        ce = a.current,
        ue = "deltaX" in j ? j.deltaX : ce[0] - re[0],
        le = "deltaY" in j ? j.deltaY : ce[1] - re[1],
        de,
        ge = j.target,
        ne = Math.abs(ue) > Math.abs(le) ? "h" : "v";
      if ("touches" in j && ne === "h" && ge.type === "range") return !1;
      var U = ud(ne, ge);
      if (!U) return !0;
      if (
        (U ? (de = ne) : ((de = ne === "v" ? "h" : "v"), (U = ud(ne, ge))), !U)
      )
        return !1;
      if (
        (!c.current && "changedTouches" in j && (ue || le) && (c.current = de),
        !de)
      )
        return !0;
      var ke = c.current || de;
      return Ng(ke, O, j, ke === "h" ? ue : le);
    }, []),
    C = w.useCallback(function (j) {
      var O = j;
      if (!(!cr.length || cr[cr.length - 1] !== f)) {
        var re = "deltaY" in O ? cd(O) : yl(O),
          ce = s.current.filter(function (de) {
            return (
              de.name === O.type &&
              (de.target === O.target || O.target === de.shadowParent) &&
              Pg(de.delta, re)
            );
          })[0];
        if (ce && ce.should) {
          O.cancelable && O.preventDefault();
          return;
        }
        if (!ce) {
          var ue = (x.current.shards || [])
              .map(dd)
              .filter(Boolean)
              .filter(function (de) {
                return de.contains(O.target);
              }),
            le = ue.length > 0 ? v(O, ue[0]) : !x.current.noIsolation;
          le && O.cancelable && O.preventDefault();
        }
      }
    }, []),
    P = w.useCallback(function (j, O, re, ce) {
      var ue = {
        name: j,
        delta: O,
        target: re,
        should: ce,
        shadowParent: Rg(re),
      };
      s.current.push(ue),
        setTimeout(function () {
          s.current = s.current.filter(function (le) {
            return le !== ue;
          });
        }, 1);
    }, []),
    N = w.useCallback(function (j) {
      (a.current = yl(j)), (c.current = void 0);
    }, []),
    M = w.useCallback(function (j) {
      P(j.type, cd(j), j.target, v(j, o.lockRef.current));
    }, []),
    A = w.useCallback(function (j) {
      P(j.type, yl(j), j.target, v(j, o.lockRef.current));
    }, []);
  w.useEffect(function () {
    return (
      cr.push(f),
      o.setCallbacks({
        onScrollCapture: M,
        onWheelCapture: M,
        onTouchMoveCapture: A,
      }),
      document.addEventListener("wheel", C, ur),
      document.addEventListener("touchmove", C, ur),
      document.addEventListener("touchstart", N, ur),
      function () {
        (cr = cr.filter(function (j) {
          return j !== f;
        })),
          document.removeEventListener("wheel", C, ur),
          document.removeEventListener("touchmove", C, ur),
          document.removeEventListener("touchstart", N, ur);
      }
    );
  }, []);
  var V = o.removeScrollBar,
    q = o.inert;
  return w.createElement(
    w.Fragment,
    null,
    q ? w.createElement(f, { styles: _g(d) }) : null,
    V
      ? w.createElement(yg, { noRelative: o.noRelative, gapMode: o.gapMode })
      : null
  );
}
function Rg(o) {
  for (var s = null; o !== null; )
    o instanceof ShadowRoot && ((s = o.host), (o = o.host)), (o = o.parentNode);
  return s;
}
const Lg = lg(Od, Tg);
var Ud = w.forwardRef(function (o, s) {
  return w.createElement(jl, Ft({}, o, { ref: s, sideCar: Lg }));
});
Ud.classNames = jl.classNames;
var Mg = function (o) {
    if (typeof document > "u") return null;
    var s = Array.isArray(o) ? o[0] : o;
    return s.ownerDocument.body;
  },
  dr = new WeakMap(),
  wl = new WeakMap(),
  xl = {},
  Ma = 0,
  Bd = function (o) {
    return o && (o.host || Bd(o.parentNode));
  },
  Ig = function (o, s) {
    return s
      .map(function (a) {
        if (o.contains(a)) return a;
        var c = Bd(a);
        return c && o.contains(c)
          ? c
          : (console.error(
              "aria-hidden",
              a,
              "in not contained inside",
              o,
              ". Doing nothing"
            ),
            null);
      })
      .filter(function (a) {
        return !!a;
      });
  },
  Ag = function (o, s, a, c) {
    var d = Ig(s, Array.isArray(o) ? o : [o]);
    xl[a] || (xl[a] = new WeakMap());
    var f = xl[a],
      x = [],
      v = new Set(),
      C = new Set(d),
      P = function (M) {
        !M || v.has(M) || (v.add(M), P(M.parentNode));
      };
    d.forEach(P);
    var N = function (M) {
      !M ||
        C.has(M) ||
        Array.prototype.forEach.call(M.children, function (A) {
          if (v.has(A)) N(A);
          else
            try {
              var V = A.getAttribute(c),
                q = V !== null && V !== "false",
                j = (dr.get(A) || 0) + 1,
                O = (f.get(A) || 0) + 1;
              dr.set(A, j),
                f.set(A, O),
                x.push(A),
                j === 1 && q && wl.set(A, !0),
                O === 1 && A.setAttribute(a, "true"),
                q || A.setAttribute(c, "true");
            } catch (re) {
              console.error("aria-hidden: cannot operate on ", A, re);
            }
        });
    };
    return (
      N(s),
      v.clear(),
      Ma++,
      function () {
        x.forEach(function (M) {
          var A = dr.get(M) - 1,
            V = f.get(M) - 1;
          dr.set(M, A),
            f.set(M, V),
            A || (wl.has(M) || M.removeAttribute(c), wl.delete(M)),
            V || M.removeAttribute(a);
        }),
          Ma--,
          Ma ||
            ((dr = new WeakMap()),
            (dr = new WeakMap()),
            (wl = new WeakMap()),
            (xl = {}));
      }
    );
  },
  zg = function (o, s, a) {
    a === void 0 && (a = "data-aria-hidden");
    var c = Array.from(Array.isArray(o) ? o : [o]),
      d = Mg(o);
    return d
      ? (c.push.apply(c, Array.from(d.querySelectorAll("[aria-live], script"))),
        Ag(c, d, a, "aria-hidden"))
      : function () {
          return null;
        };
  },
  Tl = "Dialog",
  [Wd] = mh(Tl),
  [Og, Lt] = Wd(Tl),
  Vd = (o) => {
    const {
        __scopeDialog: s,
        children: a,
        open: c,
        defaultOpen: d,
        onOpenChange: f,
        modal: x = !0,
      } = o,
      v = w.useRef(null),
      C = w.useRef(null),
      [P, N] = wh({ prop: c, defaultProp: d ?? !1, onChange: f, caller: Tl });
    return h.jsx(Og, {
      scope: s,
      triggerRef: v,
      contentRef: C,
      contentId: Na(),
      titleId: Na(),
      descriptionId: Na(),
      open: P,
      onOpenChange: N,
      onOpenToggle: w.useCallback(() => N((M) => !M), [N]),
      modal: x,
      children: a,
    });
  };
Vd.displayName = Tl;
var Hd = "DialogTrigger",
  Dg = w.forwardRef((o, s) => {
    const { __scopeDialog: a, ...c } = o,
      d = Lt(Hd, a),
      f = On(s, d.triggerRef);
    return h.jsx($t.button, {
      type: "button",
      "aria-haspopup": "dialog",
      "aria-expanded": d.open,
      "aria-controls": d.contentId,
      "data-state": Ha(d.open),
      ...c,
      ref: f,
      onClick: xn(o.onClick, d.onOpenToggle),
    });
  });
Dg.displayName = Hd;
var Wa = "DialogPortal",
  [bg, Qd] = Wd(Wa, { forceMount: void 0 }),
  Gd = (o) => {
    const { __scopeDialog: s, forceMount: a, children: c, container: d } = o,
      f = Lt(Wa, s);
    return h.jsx(bg, {
      scope: s,
      forceMount: a,
      children: w.Children.map(c, (x) =>
        h.jsx(_l, {
          present: a || f.open,
          children: h.jsx(Id, { asChild: !0, container: d, children: x }),
        })
      ),
    });
  };
Gd.displayName = Wa;
var Nl = "DialogOverlay",
  Kd = w.forwardRef((o, s) => {
    const a = Qd(Nl, o.__scopeDialog),
      { forceMount: c = a.forceMount, ...d } = o,
      f = Lt(Nl, o.__scopeDialog);
    return f.modal
      ? h.jsx(_l, {
          present: c || f.open,
          children: h.jsx($g, { ...d, ref: s }),
        })
      : null;
  });
Kd.displayName = Nl;
var Fg = Ba("DialogOverlay.RemoveScroll"),
  $g = w.forwardRef((o, s) => {
    const { __scopeDialog: a, ...c } = o,
      d = Lt(Nl, a);
    return h.jsx(Ud, {
      as: Fg,
      allowPinchZoom: !0,
      shards: [d.contentRef],
      children: h.jsx($t.div, {
        "data-state": Ha(d.open),
        ...c,
        ref: s,
        style: { pointerEvents: "auto", ...c.style },
      }),
    });
  }),
  zn = "DialogContent",
  Yd = w.forwardRef((o, s) => {
    const a = Qd(zn, o.__scopeDialog),
      { forceMount: c = a.forceMount, ...d } = o,
      f = Lt(zn, o.__scopeDialog);
    return h.jsx(_l, {
      present: c || f.open,
      children: f.modal
        ? h.jsx(Ug, { ...d, ref: s })
        : h.jsx(Bg, { ...d, ref: s }),
    });
  });
Yd.displayName = zn;
var Ug = w.forwardRef((o, s) => {
    const a = Lt(zn, o.__scopeDialog),
      c = w.useRef(null),
      d = On(s, a.contentRef, c);
    return (
      w.useEffect(() => {
        const f = c.current;
        if (f) return zg(f);
      }, []),
      h.jsx(Xd, {
        ...o,
        ref: d,
        trapFocus: a.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: xn(o.onCloseAutoFocus, (f) => {
          f.preventDefault(), a.triggerRef.current?.focus();
        }),
        onPointerDownOutside: xn(o.onPointerDownOutside, (f) => {
          const x = f.detail.originalEvent,
            v = x.button === 0 && x.ctrlKey === !0;
          (x.button === 2 || v) && f.preventDefault();
        }),
        onFocusOutside: xn(o.onFocusOutside, (f) => f.preventDefault()),
      })
    );
  }),
  Bg = w.forwardRef((o, s) => {
    const a = Lt(zn, o.__scopeDialog),
      c = w.useRef(!1),
      d = w.useRef(!1);
    return h.jsx(Xd, {
      ...o,
      ref: s,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      onCloseAutoFocus: (f) => {
        o.onCloseAutoFocus?.(f),
          f.defaultPrevented ||
            (c.current || a.triggerRef.current?.focus(), f.preventDefault()),
          (c.current = !1),
          (d.current = !1);
      },
      onInteractOutside: (f) => {
        o.onInteractOutside?.(f),
          f.defaultPrevented ||
            ((c.current = !0),
            f.detail.originalEvent.type === "pointerdown" && (d.current = !0));
        const x = f.target;
        a.triggerRef.current?.contains(x) && f.preventDefault(),
          f.detail.originalEvent.type === "focusin" &&
            d.current &&
            f.preventDefault();
      },
    });
  }),
  Xd = w.forwardRef((o, s) => {
    const {
        __scopeDialog: a,
        trapFocus: c,
        onOpenAutoFocus: d,
        onCloseAutoFocus: f,
        ...x
      } = o,
      v = Lt(zn, a),
      C = w.useRef(null),
      P = On(s, C);
    return (
      Yh(),
      h.jsxs(h.Fragment, {
        children: [
          h.jsx(Ld, {
            asChild: !0,
            loop: !0,
            trapped: c,
            onMountAutoFocus: d,
            onUnmountAutoFocus: f,
            children: h.jsx(Td, {
              role: "dialog",
              id: v.contentId,
              "aria-describedby": v.descriptionId,
              "aria-labelledby": v.titleId,
              "data-state": Ha(v.open),
              ...x,
              ref: P,
              onDismiss: () => v.onOpenChange(!1),
            }),
          }),
          h.jsxs(h.Fragment, {
            children: [
              h.jsx(Wg, { titleId: v.titleId }),
              h.jsx(Hg, { contentRef: C, descriptionId: v.descriptionId }),
            ],
          }),
        ],
      })
    );
  }),
  Va = "DialogTitle",
  qd = w.forwardRef((o, s) => {
    const { __scopeDialog: a, ...c } = o,
      d = Lt(Va, a);
    return h.jsx($t.h2, { id: d.titleId, ...c, ref: s });
  });
qd.displayName = Va;
var Zd = "DialogDescription",
  Jd = w.forwardRef((o, s) => {
    const { __scopeDialog: a, ...c } = o,
      d = Lt(Zd, a);
    return h.jsx($t.p, { id: d.descriptionId, ...c, ref: s });
  });
Jd.displayName = Zd;
var ef = "DialogClose",
  tf = w.forwardRef((o, s) => {
    const { __scopeDialog: a, ...c } = o,
      d = Lt(ef, a);
    return h.jsx($t.button, {
      type: "button",
      ...c,
      ref: s,
      onClick: xn(o.onClick, () => d.onOpenChange(!1)),
    });
  });
tf.displayName = ef;
function Ha(o) {
  return o ? "open" : "closed";
}
var nf = "DialogTitleWarning",
  [ry, rf] = ph(nf, { contentName: zn, titleName: Va, docsSlug: "dialog" }),
  Wg = ({ titleId: o }) => {
    const s = rf(nf),
      a = `\`${s.contentName}\` requires a \`${s.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${s.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${s.docsSlug}`;
    return (
      w.useEffect(() => {
        o && (document.getElementById(o) || console.error(a));
      }, [a, o]),
      null
    );
  },
  Vg = "DialogDescriptionWarning",
  Hg = ({ contentRef: o, descriptionId: s }) => {
    const c = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${
      rf(Vg).contentName
    }}.`;
    return (
      w.useEffect(() => {
        const d = o.current?.getAttribute("aria-describedby");
        s && d && (document.getElementById(s) || console.warn(c));
      }, [c, o, s]),
      null
    );
  },
  Qg = Vd,
  Gg = Gd,
  Kg = Kd,
  Yg = Yd,
  Xg = qd,
  qg = Jd,
  Zg = tf;
function of(o) {
  var s,
    a,
    c = "";
  if (typeof o == "string" || typeof o == "number") c += o;
  else if (typeof o == "object")
    if (Array.isArray(o)) {
      var d = o.length;
      for (s = 0; s < d; s++)
        o[s] && (a = of(o[s])) && (c && (c += " "), (c += a));
    } else for (a in o) o[a] && (c && (c += " "), (c += a));
  return c;
}
function lf() {
  for (var o, s, a = 0, c = "", d = arguments.length; a < d; a++)
    (o = arguments[a]) && (s = of(o)) && (c && (c += " "), (c += s));
  return c;
}
const Qa = "-",
  Jg = (o) => {
    const s = tv(o),
      { conflictingClassGroups: a, conflictingClassGroupModifiers: c } = o;
    return {
      getClassGroupId: (x) => {
        const v = x.split(Qa);
        return v[0] === "" && v.length !== 1 && v.shift(), af(v, s) || ev(x);
      },
      getConflictingClassGroupIds: (x, v) => {
        const C = a[x] || [];
        return v && c[x] ? [...C, ...c[x]] : C;
      },
    };
  },
  af = (o, s) => {
    if (o.length === 0) return s.classGroupId;
    const a = o[0],
      c = s.nextPart.get(a),
      d = c ? af(o.slice(1), c) : void 0;
    if (d) return d;
    if (s.validators.length === 0) return;
    const f = o.join(Qa);
    return s.validators.find(({ validator: x }) => x(f))?.classGroupId;
  },
  fd = /^\[(.+)\]$/,
  ev = (o) => {
    if (fd.test(o)) {
      const s = fd.exec(o)[1],
        a = s?.substring(0, s.indexOf(":"));
      if (a) return "arbitrary.." + a;
    }
  },
  tv = (o) => {
    const { theme: s, classGroups: a } = o,
      c = { nextPart: new Map(), validators: [] };
    for (const d in a) ba(a[d], c, d, s);
    return c;
  },
  ba = (o, s, a, c) => {
    o.forEach((d) => {
      if (typeof d == "string") {
        const f = d === "" ? s : pd(s, d);
        f.classGroupId = a;
        return;
      }
      if (typeof d == "function") {
        if (nv(d)) {
          ba(d(c), s, a, c);
          return;
        }
        s.validators.push({ validator: d, classGroupId: a });
        return;
      }
      Object.entries(d).forEach(([f, x]) => {
        ba(x, pd(s, f), a, c);
      });
    });
  },
  pd = (o, s) => {
    let a = o;
    return (
      s.split(Qa).forEach((c) => {
        a.nextPart.has(c) ||
          a.nextPart.set(c, { nextPart: new Map(), validators: [] }),
          (a = a.nextPart.get(c));
      }),
      a
    );
  },
  nv = (o) => o.isThemeGetter,
  rv = (o) => {
    if (o < 1) return { get: () => {}, set: () => {} };
    let s = 0,
      a = new Map(),
      c = new Map();
    const d = (f, x) => {
      a.set(f, x), s++, s > o && ((s = 0), (c = a), (a = new Map()));
    };
    return {
      get(f) {
        let x = a.get(f);
        if (x !== void 0) return x;
        if ((x = c.get(f)) !== void 0) return d(f, x), x;
      },
      set(f, x) {
        a.has(f) ? a.set(f, x) : d(f, x);
      },
    };
  },
  Fa = "!",
  $a = ":",
  ov = $a.length,
  lv = (o) => {
    const { prefix: s, experimentalParseClassName: a } = o;
    let c = (d) => {
      const f = [];
      let x = 0,
        v = 0,
        C = 0,
        P;
      for (let q = 0; q < d.length; q++) {
        let j = d[q];
        if (x === 0 && v === 0) {
          if (j === $a) {
            f.push(d.slice(C, q)), (C = q + ov);
            continue;
          }
          if (j === "/") {
            P = q;
            continue;
          }
        }
        j === "[" ? x++ : j === "]" ? x-- : j === "(" ? v++ : j === ")" && v--;
      }
      const N = f.length === 0 ? d : d.substring(C),
        M = iv(N),
        A = M !== N,
        V = P && P > C ? P - C : void 0;
      return {
        modifiers: f,
        hasImportantModifier: A,
        baseClassName: M,
        maybePostfixModifierPosition: V,
      };
    };
    if (s) {
      const d = s + $a,
        f = c;
      c = (x) =>
        x.startsWith(d)
          ? f(x.substring(d.length))
          : {
              isExternal: !0,
              modifiers: [],
              hasImportantModifier: !1,
              baseClassName: x,
              maybePostfixModifierPosition: void 0,
            };
    }
    if (a) {
      const d = c;
      c = (f) => a({ className: f, parseClassName: d });
    }
    return c;
  },
  iv = (o) =>
    o.endsWith(Fa)
      ? o.substring(0, o.length - 1)
      : o.startsWith(Fa)
      ? o.substring(1)
      : o,
  av = (o) => {
    const s = Object.fromEntries(o.orderSensitiveModifiers.map((c) => [c, !0]));
    return (c) => {
      if (c.length <= 1) return c;
      const d = [];
      let f = [];
      return (
        c.forEach((x) => {
          x[0] === "[" || s[x] ? (d.push(...f.sort(), x), (f = [])) : f.push(x);
        }),
        d.push(...f.sort()),
        d
      );
    };
  },
  sv = (o) => ({
    cache: rv(o.cacheSize),
    parseClassName: lv(o),
    sortModifiers: av(o),
    ...Jg(o),
  }),
  uv = /\s+/,
  cv = (o, s) => {
    const {
        parseClassName: a,
        getClassGroupId: c,
        getConflictingClassGroupIds: d,
        sortModifiers: f,
      } = s,
      x = [],
      v = o.trim().split(uv);
    let C = "";
    for (let P = v.length - 1; P >= 0; P -= 1) {
      const N = v[P],
        {
          isExternal: M,
          modifiers: A,
          hasImportantModifier: V,
          baseClassName: q,
          maybePostfixModifierPosition: j,
        } = a(N);
      if (M) {
        C = N + (C.length > 0 ? " " + C : C);
        continue;
      }
      let O = !!j,
        re = c(O ? q.substring(0, j) : q);
      if (!re) {
        if (!O) {
          C = N + (C.length > 0 ? " " + C : C);
          continue;
        }
        if (((re = c(q)), !re)) {
          C = N + (C.length > 0 ? " " + C : C);
          continue;
        }
        O = !1;
      }
      const ce = f(A).join(":"),
        ue = V ? ce + Fa : ce,
        le = ue + re;
      if (x.includes(le)) continue;
      x.push(le);
      const de = d(re, O);
      for (let ge = 0; ge < de.length; ++ge) {
        const ne = de[ge];
        x.push(ue + ne);
      }
      C = N + (C.length > 0 ? " " + C : C);
    }
    return C;
  };
function dv() {
  let o = 0,
    s,
    a,
    c = "";
  for (; o < arguments.length; )
    (s = arguments[o++]) && (a = sf(s)) && (c && (c += " "), (c += a));
  return c;
}
const sf = (o) => {
  if (typeof o == "string") return o;
  let s,
    a = "";
  for (let c = 0; c < o.length; c++)
    o[c] && (s = sf(o[c])) && (a && (a += " "), (a += s));
  return a;
};
function fv(o, ...s) {
  let a,
    c,
    d,
    f = x;
  function x(C) {
    const P = s.reduce((N, M) => M(N), o());
    return (a = sv(P)), (c = a.cache.get), (d = a.cache.set), (f = v), v(C);
  }
  function v(C) {
    const P = c(C);
    if (P) return P;
    const N = cv(C, a);
    return d(C, N), N;
  }
  return function () {
    return f(dv.apply(null, arguments));
  };
}
const $e = (o) => {
    const s = (a) => a[o] || [];
    return (s.isThemeGetter = !0), s;
  },
  uf = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  cf = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  pv = /^\d+\/\d+$/,
  mv = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  hv =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  gv = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  vv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  yv =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  fr = (o) => pv.test(o),
  pe = (o) => !!o && !Number.isNaN(Number(o)),
  yn = (o) => !!o && Number.isInteger(Number(o)),
  Ia = (o) => o.endsWith("%") && pe(o.slice(0, -1)),
  Xt = (o) => mv.test(o),
  wv = () => !0,
  xv = (o) => hv.test(o) && !gv.test(o),
  df = () => !1,
  Sv = (o) => vv.test(o),
  kv = (o) => yv.test(o),
  Ev = (o) => !Q(o) && !G(o),
  Cv = (o) => mr(o, mf, df),
  Q = (o) => uf.test(o),
  An = (o) => mr(o, hf, xv),
  Aa = (o) => mr(o, Tv, pe),
  md = (o) => mr(o, ff, df),
  Nv = (o) => mr(o, pf, kv),
  Sl = (o) => mr(o, gf, Sv),
  G = (o) => cf.test(o),
  to = (o) => hr(o, hf),
  Pv = (o) => hr(o, Rv),
  hd = (o) => hr(o, ff),
  _v = (o) => hr(o, mf),
  jv = (o) => hr(o, pf),
  kl = (o) => hr(o, gf, !0),
  mr = (o, s, a) => {
    const c = uf.exec(o);
    return c ? (c[1] ? s(c[1]) : a(c[2])) : !1;
  },
  hr = (o, s, a = !1) => {
    const c = cf.exec(o);
    return c ? (c[1] ? s(c[1]) : a) : !1;
  },
  ff = (o) => o === "position" || o === "percentage",
  pf = (o) => o === "image" || o === "url",
  mf = (o) => o === "length" || o === "size" || o === "bg-size",
  hf = (o) => o === "length",
  Tv = (o) => o === "number",
  Rv = (o) => o === "family-name",
  gf = (o) => o === "shadow",
  Lv = () => {
    const o = $e("color"),
      s = $e("font"),
      a = $e("text"),
      c = $e("font-weight"),
      d = $e("tracking"),
      f = $e("leading"),
      x = $e("breakpoint"),
      v = $e("container"),
      C = $e("spacing"),
      P = $e("radius"),
      N = $e("shadow"),
      M = $e("inset-shadow"),
      A = $e("text-shadow"),
      V = $e("drop-shadow"),
      q = $e("blur"),
      j = $e("perspective"),
      O = $e("aspect"),
      re = $e("ease"),
      ce = $e("animate"),
      ue = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      le = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      de = () => [...le(), G, Q],
      ge = () => ["auto", "hidden", "clip", "visible", "scroll"],
      ne = () => ["auto", "contain", "none"],
      U = () => [G, Q, C],
      ke = () => [fr, "full", "auto", ...U()],
      Be = () => [yn, "none", "subgrid", G, Q],
      ht = () => ["auto", { span: ["full", yn, G, Q] }, yn, G, Q],
      We = () => [yn, "auto", G, Q],
      Me = () => ["auto", "min", "max", "fr", G, Q],
      Ge = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      De = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      Ee = () => ["auto", ...U()],
      B = () => [
        fr,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ...U(),
      ],
      _ = () => [o, G, Q],
      Z = () => [...le(), hd, md, { position: [G, Q] }],
      D = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      y = () => ["auto", "cover", "contain", _v, Cv, { size: [G, Q] }],
      T = () => [Ia, to, An],
      X = () => ["", "none", "full", P, G, Q],
      J = () => ["", pe, to, An],
      fe = () => ["solid", "dashed", "dotted", "double"],
      he = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      ie = () => [pe, Ia, hd, md],
      ve = () => ["", "none", q, G, Q],
      xe = () => ["none", pe, G, Q],
      ze = () => ["none", pe, G, Q],
      It = () => [pe, G, Q],
      Ut = () => [fr, "full", ...U()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [Xt],
        breakpoint: [Xt],
        color: [wv],
        container: [Xt],
        "drop-shadow": [Xt],
        ease: ["in", "out", "in-out"],
        font: [Ev],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [Xt],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [Xt],
        shadow: [Xt],
        spacing: ["px", pe],
        text: [Xt],
        "text-shadow": [Xt],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", fr, Q, G, O] }],
        container: ["container"],
        columns: [{ columns: [pe, Q, G, v] }],
        "break-after": [{ "break-after": ue() }],
        "break-before": [{ "break-before": ue() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only", "not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: de() }],
        overflow: [{ overflow: ge() }],
        "overflow-x": [{ "overflow-x": ge() }],
        "overflow-y": [{ "overflow-y": ge() }],
        overscroll: [{ overscroll: ne() }],
        "overscroll-x": [{ "overscroll-x": ne() }],
        "overscroll-y": [{ "overscroll-y": ne() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: ke() }],
        "inset-x": [{ "inset-x": ke() }],
        "inset-y": [{ "inset-y": ke() }],
        start: [{ start: ke() }],
        end: [{ end: ke() }],
        top: [{ top: ke() }],
        right: [{ right: ke() }],
        bottom: [{ bottom: ke() }],
        left: [{ left: ke() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [yn, "auto", G, Q] }],
        basis: [{ basis: [fr, "full", "auto", v, ...U()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [pe, fr, "auto", "initial", "none", Q] }],
        grow: [{ grow: ["", pe, G, Q] }],
        shrink: [{ shrink: ["", pe, G, Q] }],
        order: [{ order: [yn, "first", "last", "none", G, Q] }],
        "grid-cols": [{ "grid-cols": Be() }],
        "col-start-end": [{ col: ht() }],
        "col-start": [{ "col-start": We() }],
        "col-end": [{ "col-end": We() }],
        "grid-rows": [{ "grid-rows": Be() }],
        "row-start-end": [{ row: ht() }],
        "row-start": [{ "row-start": We() }],
        "row-end": [{ "row-end": We() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": Me() }],
        "auto-rows": [{ "auto-rows": Me() }],
        gap: [{ gap: U() }],
        "gap-x": [{ "gap-x": U() }],
        "gap-y": [{ "gap-y": U() }],
        "justify-content": [{ justify: [...Ge(), "normal"] }],
        "justify-items": [{ "justify-items": [...De(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...De()] }],
        "align-content": [{ content: ["normal", ...Ge()] }],
        "align-items": [{ items: [...De(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...De(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": Ge() }],
        "place-items": [{ "place-items": [...De(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...De()] }],
        p: [{ p: U() }],
        px: [{ px: U() }],
        py: [{ py: U() }],
        ps: [{ ps: U() }],
        pe: [{ pe: U() }],
        pt: [{ pt: U() }],
        pr: [{ pr: U() }],
        pb: [{ pb: U() }],
        pl: [{ pl: U() }],
        m: [{ m: Ee() }],
        mx: [{ mx: Ee() }],
        my: [{ my: Ee() }],
        ms: [{ ms: Ee() }],
        me: [{ me: Ee() }],
        mt: [{ mt: Ee() }],
        mr: [{ mr: Ee() }],
        mb: [{ mb: Ee() }],
        ml: [{ ml: Ee() }],
        "space-x": [{ "space-x": U() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": U() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: B() }],
        w: [{ w: [v, "screen", ...B()] }],
        "min-w": [{ "min-w": [v, "screen", "none", ...B()] }],
        "max-w": [
          { "max-w": [v, "screen", "none", "prose", { screen: [x] }, ...B()] },
        ],
        h: [{ h: ["screen", "lh", ...B()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...B()] }],
        "max-h": [{ "max-h": ["screen", "lh", ...B()] }],
        "font-size": [{ text: ["base", a, to, An] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [c, G, Aa] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              Ia,
              Q,
            ],
          },
        ],
        "font-family": [{ font: [Pv, Q, s] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [d, G, Q] }],
        "line-clamp": [{ "line-clamp": [pe, "none", G, Aa] }],
        leading: [{ leading: [f, ...U()] }],
        "list-image": [{ "list-image": ["none", G, Q] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", G, Q] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: _() }],
        "text-color": [{ text: _() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...fe(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [pe, "from-font", "auto", G, An] },
        ],
        "text-decoration-color": [{ decoration: _() }],
        "underline-offset": [{ "underline-offset": [pe, "auto", G, Q] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: U() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              G,
              Q,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", G, Q] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: Z() }],
        "bg-repeat": [{ bg: D() }],
        "bg-size": [{ bg: y() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  yn,
                  G,
                  Q,
                ],
                radial: ["", G, Q],
                conic: [yn, G, Q],
              },
              jv,
              Nv,
            ],
          },
        ],
        "bg-color": [{ bg: _() }],
        "gradient-from-pos": [{ from: T() }],
        "gradient-via-pos": [{ via: T() }],
        "gradient-to-pos": [{ to: T() }],
        "gradient-from": [{ from: _() }],
        "gradient-via": [{ via: _() }],
        "gradient-to": [{ to: _() }],
        rounded: [{ rounded: X() }],
        "rounded-s": [{ "rounded-s": X() }],
        "rounded-e": [{ "rounded-e": X() }],
        "rounded-t": [{ "rounded-t": X() }],
        "rounded-r": [{ "rounded-r": X() }],
        "rounded-b": [{ "rounded-b": X() }],
        "rounded-l": [{ "rounded-l": X() }],
        "rounded-ss": [{ "rounded-ss": X() }],
        "rounded-se": [{ "rounded-se": X() }],
        "rounded-ee": [{ "rounded-ee": X() }],
        "rounded-es": [{ "rounded-es": X() }],
        "rounded-tl": [{ "rounded-tl": X() }],
        "rounded-tr": [{ "rounded-tr": X() }],
        "rounded-br": [{ "rounded-br": X() }],
        "rounded-bl": [{ "rounded-bl": X() }],
        "border-w": [{ border: J() }],
        "border-w-x": [{ "border-x": J() }],
        "border-w-y": [{ "border-y": J() }],
        "border-w-s": [{ "border-s": J() }],
        "border-w-e": [{ "border-e": J() }],
        "border-w-t": [{ "border-t": J() }],
        "border-w-r": [{ "border-r": J() }],
        "border-w-b": [{ "border-b": J() }],
        "border-w-l": [{ "border-l": J() }],
        "divide-x": [{ "divide-x": J() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": J() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...fe(), "hidden", "none"] }],
        "divide-style": [{ divide: [...fe(), "hidden", "none"] }],
        "border-color": [{ border: _() }],
        "border-color-x": [{ "border-x": _() }],
        "border-color-y": [{ "border-y": _() }],
        "border-color-s": [{ "border-s": _() }],
        "border-color-e": [{ "border-e": _() }],
        "border-color-t": [{ "border-t": _() }],
        "border-color-r": [{ "border-r": _() }],
        "border-color-b": [{ "border-b": _() }],
        "border-color-l": [{ "border-l": _() }],
        "divide-color": [{ divide: _() }],
        "outline-style": [{ outline: [...fe(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [pe, G, Q] }],
        "outline-w": [{ outline: ["", pe, to, An] }],
        "outline-color": [{ outline: _() }],
        shadow: [{ shadow: ["", "none", N, kl, Sl] }],
        "shadow-color": [{ shadow: _() }],
        "inset-shadow": [{ "inset-shadow": ["none", M, kl, Sl] }],
        "inset-shadow-color": [{ "inset-shadow": _() }],
        "ring-w": [{ ring: J() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: _() }],
        "ring-offset-w": [{ "ring-offset": [pe, An] }],
        "ring-offset-color": [{ "ring-offset": _() }],
        "inset-ring-w": [{ "inset-ring": J() }],
        "inset-ring-color": [{ "inset-ring": _() }],
        "text-shadow": [{ "text-shadow": ["none", A, kl, Sl] }],
        "text-shadow-color": [{ "text-shadow": _() }],
        opacity: [{ opacity: [pe, G, Q] }],
        "mix-blend": [
          { "mix-blend": [...he(), "plus-darker", "plus-lighter"] },
        ],
        "bg-blend": [{ "bg-blend": he() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [pe] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": ie() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": ie() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": _() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": _() }],
        "mask-image-t-from-pos": [{ "mask-t-from": ie() }],
        "mask-image-t-to-pos": [{ "mask-t-to": ie() }],
        "mask-image-t-from-color": [{ "mask-t-from": _() }],
        "mask-image-t-to-color": [{ "mask-t-to": _() }],
        "mask-image-r-from-pos": [{ "mask-r-from": ie() }],
        "mask-image-r-to-pos": [{ "mask-r-to": ie() }],
        "mask-image-r-from-color": [{ "mask-r-from": _() }],
        "mask-image-r-to-color": [{ "mask-r-to": _() }],
        "mask-image-b-from-pos": [{ "mask-b-from": ie() }],
        "mask-image-b-to-pos": [{ "mask-b-to": ie() }],
        "mask-image-b-from-color": [{ "mask-b-from": _() }],
        "mask-image-b-to-color": [{ "mask-b-to": _() }],
        "mask-image-l-from-pos": [{ "mask-l-from": ie() }],
        "mask-image-l-to-pos": [{ "mask-l-to": ie() }],
        "mask-image-l-from-color": [{ "mask-l-from": _() }],
        "mask-image-l-to-color": [{ "mask-l-to": _() }],
        "mask-image-x-from-pos": [{ "mask-x-from": ie() }],
        "mask-image-x-to-pos": [{ "mask-x-to": ie() }],
        "mask-image-x-from-color": [{ "mask-x-from": _() }],
        "mask-image-x-to-color": [{ "mask-x-to": _() }],
        "mask-image-y-from-pos": [{ "mask-y-from": ie() }],
        "mask-image-y-to-pos": [{ "mask-y-to": ie() }],
        "mask-image-y-from-color": [{ "mask-y-from": _() }],
        "mask-image-y-to-color": [{ "mask-y-to": _() }],
        "mask-image-radial": [{ "mask-radial": [G, Q] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": ie() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": ie() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": _() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": _() }],
        "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": le() }],
        "mask-image-conic-pos": [{ "mask-conic": [pe] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": ie() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": ie() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": _() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": _() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: Z() }],
        "mask-repeat": [{ mask: D() }],
        "mask-size": [{ mask: y() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", G, Q] }],
        filter: [{ filter: ["", "none", G, Q] }],
        blur: [{ blur: ve() }],
        brightness: [{ brightness: [pe, G, Q] }],
        contrast: [{ contrast: [pe, G, Q] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", V, kl, Sl] }],
        "drop-shadow-color": [{ "drop-shadow": _() }],
        grayscale: [{ grayscale: ["", pe, G, Q] }],
        "hue-rotate": [{ "hue-rotate": [pe, G, Q] }],
        invert: [{ invert: ["", pe, G, Q] }],
        saturate: [{ saturate: [pe, G, Q] }],
        sepia: [{ sepia: ["", pe, G, Q] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", G, Q] }],
        "backdrop-blur": [{ "backdrop-blur": ve() }],
        "backdrop-brightness": [{ "backdrop-brightness": [pe, G, Q] }],
        "backdrop-contrast": [{ "backdrop-contrast": [pe, G, Q] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", pe, G, Q] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [pe, G, Q] }],
        "backdrop-invert": [{ "backdrop-invert": ["", pe, G, Q] }],
        "backdrop-opacity": [{ "backdrop-opacity": [pe, G, Q] }],
        "backdrop-saturate": [{ "backdrop-saturate": [pe, G, Q] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", pe, G, Q] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": U() }],
        "border-spacing-x": [{ "border-spacing-x": U() }],
        "border-spacing-y": [{ "border-spacing-y": U() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              G,
              Q,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [pe, "initial", G, Q] }],
        ease: [{ ease: ["linear", "initial", re, G, Q] }],
        delay: [{ delay: [pe, G, Q] }],
        animate: [{ animate: ["none", ce, G, Q] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [j, G, Q] }],
        "perspective-origin": [{ "perspective-origin": de() }],
        rotate: [{ rotate: xe() }],
        "rotate-x": [{ "rotate-x": xe() }],
        "rotate-y": [{ "rotate-y": xe() }],
        "rotate-z": [{ "rotate-z": xe() }],
        scale: [{ scale: ze() }],
        "scale-x": [{ "scale-x": ze() }],
        "scale-y": [{ "scale-y": ze() }],
        "scale-z": [{ "scale-z": ze() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: It() }],
        "skew-x": [{ "skew-x": It() }],
        "skew-y": [{ "skew-y": It() }],
        transform: [{ transform: [G, Q, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: de() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        translate: [{ translate: Ut() }],
        "translate-x": [{ "translate-x": Ut() }],
        "translate-y": [{ "translate-y": Ut() }],
        "translate-z": [{ "translate-z": Ut() }],
        "translate-none": ["translate-none"],
        accent: [{ accent: _() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: _() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              G,
              Q,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": U() }],
        "scroll-mx": [{ "scroll-mx": U() }],
        "scroll-my": [{ "scroll-my": U() }],
        "scroll-ms": [{ "scroll-ms": U() }],
        "scroll-me": [{ "scroll-me": U() }],
        "scroll-mt": [{ "scroll-mt": U() }],
        "scroll-mr": [{ "scroll-mr": U() }],
        "scroll-mb": [{ "scroll-mb": U() }],
        "scroll-ml": [{ "scroll-ml": U() }],
        "scroll-p": [{ "scroll-p": U() }],
        "scroll-px": [{ "scroll-px": U() }],
        "scroll-py": [{ "scroll-py": U() }],
        "scroll-ps": [{ "scroll-ps": U() }],
        "scroll-pe": [{ "scroll-pe": U() }],
        "scroll-pt": [{ "scroll-pt": U() }],
        "scroll-pr": [{ "scroll-pr": U() }],
        "scroll-pb": [{ "scroll-pb": U() }],
        "scroll-pl": [{ "scroll-pl": U() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", G, Q] },
        ],
        fill: [{ fill: ["none", ..._()] }],
        "stroke-w": [{ stroke: [pe, to, An, Aa] }],
        stroke: [{ stroke: ["none", ..._()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
        ],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  Mv = fv(Lv);
function Mt(...o) {
  return Mv(lf(o));
}
function Ga({ ...o }) {
  return h.jsx(Qg, { "data-slot": "dialog", ...o });
}
function Iv({ ...o }) {
  return h.jsx(Gg, { "data-slot": "dialog-portal", ...o });
}
function Av({ className: o, ...s }) {
  return h.jsx(Kg, {
    "data-slot": "dialog-overlay",
    className: Mt(
      "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
      o
    ),
    ...s,
  });
}
function Ka({ className: o, children: s, ...a }) {
  return h.jsxs(Iv, {
    "data-slot": "dialog-portal",
    children: [
      h.jsx(Av, {}),
      h.jsxs(Yg, {
        "data-slot": "dialog-content",
        className: Mt(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          o
        ),
        ...a,
        children: [
          s,
          h.jsxs(Zg, {
            className:
              "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            children: [
              h.jsx(sh, {}),
              h.jsx("span", { className: "sr-only", children: "Close" }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Ya({ className: o, ...s }) {
  return h.jsx("div", {
    "data-slot": "dialog-header",
    className: Mt("flex flex-col gap-2 text-center sm:text-left", o),
    ...s,
  });
}
function Xa({ className: o, ...s }) {
  return h.jsx(Xg, {
    "data-slot": "dialog-title",
    className: Mt("text-lg leading-none font-semibold", o),
    ...s,
  });
}
function vf({ className: o, ...s }) {
  return h.jsx(qg, {
    "data-slot": "dialog-description",
    className: Mt("text-muted-foreground text-sm", o),
    ...s,
  });
}
const gd = (o) => (typeof o == "boolean" ? `${o}` : o === 0 ? "0" : o),
  vd = lf,
  yf = (o, s) => (a) => {
    var c;
    if (s?.variants == null) return vd(o, a?.class, a?.className);
    const { variants: d, defaultVariants: f } = s,
      x = Object.keys(d).map((P) => {
        const N = a?.[P],
          M = f?.[P];
        if (N === null) return null;
        const A = gd(N) || gd(M);
        return d[P][A];
      }),
      v =
        a &&
        Object.entries(a).reduce((P, N) => {
          let [M, A] = N;
          return A === void 0 || (P[M] = A), P;
        }, {}),
      C =
        s == null || (c = s.compoundVariants) === null || c === void 0
          ? void 0
          : c.reduce((P, N) => {
              let { class: M, className: A, ...V } = N;
              return Object.entries(V).every((q) => {
                let [j, O] = q;
                return Array.isArray(O)
                  ? O.includes({ ...f, ...v }[j])
                  : { ...f, ...v }[j] === O;
              })
                ? [...P, M, A]
                : P;
            }, []);
    return vd(o, x, C, a?.class, a?.className);
  },
  zv = yf(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
    {
      variants: {
        variant: {
          default: "bg-primary text-primary-foreground hover:bg-primary/90",
          destructive:
            "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
          outline:
            "border bg-background hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
          secondary:
            "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          ghost:
            "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
          link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
          default: "h-9 px-4 py-2 has-[>svg]:px-3",
          sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
          lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
          icon: "size-9 rounded-md",
        },
      },
      defaultVariants: { variant: "default", size: "default" },
    }
  );
function qt({ className: o, variant: s, size: a, asChild: c = !1, ...d }) {
  const f = c ? _d : "button";
  return h.jsx(f, {
    "data-slot": "button",
    className: Mt(zv({ variant: s, size: a, className: o })),
    ...d,
  });
}
function ro({ className: o, type: s, ...a }) {
  return h.jsx("input", {
    type: s,
    "data-slot": "input",
    className: Mt(
      "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base bg-input-background transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
      "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
      o
    ),
    ...a,
  });
}
var Ov = "Label",
  wf = w.forwardRef((o, s) =>
    h.jsx($t.label, {
      ...o,
      ref: s,
      onMouseDown: (a) => {
        a.target.closest("button, input, select, textarea") ||
          (o.onMouseDown?.(a),
          !a.defaultPrevented && a.detail > 1 && a.preventDefault());
      },
    })
  );
wf.displayName = Ov;
var Dv = wf;
function no({ className: o, ...s }) {
  return h.jsx(Dv, {
    "data-slot": "label",
    className: Mt(
      "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
      o
    ),
    ...s,
  });
}
function bv({
  open: o,
  onClose: s,
  documentName: a,
  documentPreview: c,
  onSign: d,
}) {
  const [f, x] = w.useState(""),
    [v, C] = w.useState(!1),
    [P, N] = w.useState(!1),
    M = async () => {
      if (f.trim()) {
        C(!0);
        try {
          await d(f),
            N(!0),
            setTimeout(() => {
              s(), x(""), N(!1);
            }, 2e3);
        } catch (A) {
          console.error("Error signing document:", A),
            alert("Failed to sign document. Please try again.");
        } finally {
          C(!1);
        }
      }
    };
  return h.jsx(Ga, {
    open: o,
    onOpenChange: s,
    children: h.jsxs(Ka, {
      className: "max-w-2xl max-h-[90vh] overflow-y-auto",
      children: [
        h.jsxs(Ya, {
          children: [
            h.jsxs(Xa, {
              className: "flex items-center gap-2",
              children: [
                h.jsx(Wm, { className: "w-5 h-5" }),
                "E-Signature Required",
              ],
            }),
            h.jsxs(vf, { children: ["Please review and sign the ", a] }),
          ],
        }),
        P
          ? h.jsxs("div", {
              className: "flex flex-col items-center justify-center py-8",
              children: [
                h.jsx(Pl, { className: "w-16 h-16 text-green-600 mb-4" }),
                h.jsx("h3", {
                  className: "text-green-600 mb-2",
                  children: "Document Signed Successfully!",
                }),
                h.jsx("p", {
                  className: "text-sm text-gray-500",
                  children: "You will receive a copy via email.",
                }),
              ],
            })
          : h.jsxs(h.Fragment, {
              children: [
                h.jsx("div", {
                  className:
                    "border rounded-lg p-4 bg-gray-50 max-h-64 overflow-y-auto mb-4",
                  children: h.jsx("pre", {
                    className: "text-xs whitespace-pre-wrap",
                    children: c,
                  }),
                }),
                h.jsxs("div", {
                  className: "space-y-4",
                  children: [
                    h.jsxs("div", {
                      children: [
                        h.jsx(no, {
                          htmlFor: "signature",
                          children: "Type your full name to sign",
                        }),
                        h.jsx(ro, {
                          id: "signature",
                          value: f,
                          onChange: (A) => x(A.target.value),
                          placeholder: "Enter your full name",
                          className: "mt-1",
                          disabled: v,
                        }),
                      ],
                    }),
                    h.jsx("div", {
                      className:
                        "bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800",
                      children: h.jsxs("p", {
                        children: [
                          h.jsx("strong", { children: "Legal Notice:" }),
                          ' By typing your name and clicking "Sign Document", you are agreeing to electronically sign this document. This has the same legal effect as a handwritten signature.',
                        ],
                      }),
                    }),
                    h.jsxs("div", {
                      className: "flex gap-2 justify-end",
                      children: [
                        h.jsx(qt, {
                          variant: "outline",
                          onClick: s,
                          disabled: v,
                          children: "Cancel",
                        }),
                        h.jsx(qt, {
                          onClick: M,
                          disabled: !f.trim() || v,
                          children: v ? "Signing..." : "Sign Document",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
      ],
    }),
  });
}
function Fv({ className: o, ...s }) {
  return h.jsx("div", {
    "data-slot": "card",
    className: Mt(
      "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border",
      o
    ),
    ...s,
  });
}
function $v({ notifications: o }) {
  return o.length === 0
    ? null
    : h.jsxs(Fv, {
        className:
          "p-4 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200",
        children: [
          h.jsxs("div", {
            className: "flex items-center gap-2 mb-3",
            children: [
              h.jsx(Ed, { className: "w-4 h-4 text-purple-600" }),
              h.jsx("h3", {
                className: "text-purple-900",
                children: "Notifications Sent",
              }),
            ],
          }),
          h.jsx("div", {
            className: "space-y-2",
            children: o.map((s, a) =>
              h.jsxs(
                "div",
                {
                  className:
                    "flex items-start gap-2 text-sm bg-white rounded-lg p-2",
                  children: [
                    s.type === "email"
                      ? h.jsx(Xm, {
                          className:
                            "w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5",
                        })
                      : h.jsx(za, {
                          className:
                            "w-4 h-4 text-green-600 flex-shrink-0 mt-0.5",
                        }),
                    h.jsxs("div", {
                      className: "flex-1",
                      children: [
                        h.jsx("p", {
                          className: "text-gray-700",
                          children: s.message,
                        }),
                        h.jsx("p", {
                          className: "text-xs text-gray-400 mt-1",
                          children: s.timestamp.toLocaleTimeString("en-IN"),
                        }),
                      ],
                    }),
                    s.status === "sent" &&
                      h.jsx(Pl, {
                        className: "w-4 h-4 text-green-600 flex-shrink-0",
                      }),
                  ],
                },
                a
              )
            ),
          }),
        ],
      });
}
const Uv = "puumsqjclogewmxbuopn",
  nt =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB1dW1zcWpjbG9nZXdteGJ1b3BuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE3Mzg2NDUsImV4cCI6MjA3NzMxNDY0NX0.5GKiMyN-xOytXQVPuGqaDuBm0nVuNWNiMINA-ITMva0",
  rt = `https://${Uv}.supabase.co/functions/v1/make-server-cdb59a24`,
  mt = {
    async saveMessage(o, s) {
      const a = await fetch(`${rt}/conversations/${o}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${nt}`,
        },
        body: JSON.stringify(s),
      });
      if (!a.ok) {
        const c = await a.json();
        throw new Error(`Failed to save message: ${c.details || c.error}`);
      }
      return a.json();
    },
    async getMessages(o) {
      const s = await fetch(`${rt}/conversations/${o}/messages`, {
        headers: { Authorization: `Bearer ${nt}` },
      });
      if (!s.ok) {
        const a = await s.json();
        throw new Error(`Failed to fetch messages: ${a.details || a.error}`);
      }
      return s.json();
    },
    async saveConversationState(o, s) {
      const a = await fetch(`${rt}/conversations/${o}/state`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${nt}`,
        },
        body: JSON.stringify(s),
      });
      if (!a.ok) {
        const c = await a.json();
        throw new Error(`Failed to save state: ${c.details || c.error}`);
      }
      return a.json();
    },
    async getConversationState(o) {
      const s = await fetch(`${rt}/conversations/${o}/state`, {
        headers: { Authorization: `Bearer ${nt}` },
      });
      if (!s.ok) {
        const a = await s.json();
        throw new Error(`Failed to fetch state: ${a.details || a.error}`);
      }
      return s.json();
    },
    async getConversations() {
      const o = await fetch(`${rt}/conversations`, {
        headers: { Authorization: `Bearer ${nt}` },
      });
      if (!o.ok) {
        const s = await o.json();
        throw new Error(
          `Failed to fetch conversations: ${s.details || s.error}`
        );
      }
      return o.json();
    },
    async saveLoanApplication(o) {
      const s = await fetch(`${rt}/loan-applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${nt}`,
        },
        body: JSON.stringify(o),
      });
      if (!s.ok) {
        const a = await s.json();
        throw new Error(
          `Failed to save loan application: ${a.details || a.error}`
        );
      }
      return s.json();
    },
    async getLoanApplication(o) {
      const s = await fetch(`${rt}/loan-applications/${o}`, {
        headers: { Authorization: `Bearer ${nt}` },
      });
      if (!s.ok) {
        const a = await s.json();
        throw new Error(
          `Failed to fetch loan application: ${a.details || a.error}`
        );
      }
      return s.json();
    },
    async registerCustomer(o) {
      const s = await fetch(`${rt}/register-customer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${nt}`,
        },
        body: JSON.stringify(o),
      });
      if (!s.ok) {
        const a = await s.json();
        throw new Error(`Failed to register customer: ${a.details || a.error}`);
      }
      return s.json();
    },
    async getCustomerByPhone(o) {
      const s = await fetch(`${rt}/customer/${encodeURIComponent(o)}`, {
        headers: { Authorization: `Bearer ${nt}` },
      });
      if (!s.ok) {
        const a = await s.json();
        throw new Error(`Failed to fetch customer: ${a.details || a.error}`);
      }
      return s.json();
    },
    async uploadSalarySlip(o) {
      const s = new FormData();
      s.append("file", o);
      const a = await fetch(`${rt}/upload-salary-slip`, {
        method: "POST",
        headers: { Authorization: `Bearer ${nt}` },
        body: s,
      });
      if (!a.ok) {
        const c = await a.json();
        throw new Error(
          `Failed to upload salary slip: ${c.details || c.error}`
        );
      }
      return a.json();
    },
    async sendEmail(o, s, a, c) {
      const d = await fetch(`${rt}/send-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${nt}`,
        },
        body: JSON.stringify({ to: o, subject: s, body: a, attachmentUrl: c }),
      });
      if (!d.ok) {
        const f = await d.json();
        throw new Error(`Failed to send email: ${f.details || f.error}`);
      }
      return d.json();
    },
    async sendSMS(o, s) {
      const a = await fetch(`${rt}/send-sms`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${nt}`,
        },
        body: JSON.stringify({ to: o, message: s }),
      });
      if (!a.ok) {
        const c = await a.json();
        throw new Error(`Failed to send SMS: ${c.details || c.error}`);
      }
      return a.json();
    },
    async createESignature(o, s, a, c) {
      const d = await fetch(`${rt}/create-esignature`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${nt}`,
        },
        body: JSON.stringify({
          documentName: o,
          documentContent: s,
          customerEmail: a,
          customerName: c,
        }),
      });
      if (!d.ok) {
        const f = await d.json();
        throw new Error(
          `Failed to create e-signature: ${f.details || f.error}`
        );
      }
      return d.json();
    },
    async getESignatureStatus(o) {
      const s = await fetch(`${rt}/esignature/${o}`, {
        headers: { Authorization: `Bearer ${nt}` },
      });
      if (!s.ok) {
        const a = await s.json();
        throw new Error(
          `Failed to fetch e-signature status: ${a.details || a.error}`
        );
      }
      return s.json();
    },
    async signDocument(o, s) {
      const a = await fetch(`${rt}/esignature/${o}/sign`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${nt}`,
        },
        body: JSON.stringify({ signature: s }),
      });
      if (!a.ok) {
        const c = await a.json();
        throw new Error(`Failed to sign document: ${c.details || c.error}`);
      }
      return a.json();
    },
  };
function Bv({ open: o, onClose: s, onLoadConversation: a }) {
  const [c, d] = w.useState([]),
    [f, x] = w.useState(!1);
  w.useEffect(() => {
    o && v();
  }, [o]);
  const v = async () => {
      x(!0);
      try {
        const { conversations: N } = await mt.getConversations();
        d(N);
      } catch (N) {
        console.error("Error loading conversations:", N);
      } finally {
        x(!1);
      }
    },
    C = (N) =>
      N === "complete"
        ? h.jsx(Pl, { className: "w-4 h-4 text-green-600" })
        : N === "rejected"
        ? h.jsx(Dm, { className: "w-4 h-4 text-red-600" })
        : h.jsx(Fm, { className: "w-4 h-4 text-yellow-600" }),
    P = (N) => {
      switch (N) {
        case "complete":
          return "Loan Approved";
        case "rejected":
          return "Loan Rejected";
        case "sanction":
          return "Awaiting Sanction";
        case "underwriting":
          return "Under Review";
        case "verification":
          return "Verifying KYC";
        case "sales":
          return "In Discussion";
        default:
          return "In Progress";
      }
    };
  return h.jsx(Ga, {
    open: o,
    onOpenChange: s,
    children: h.jsxs(Ka, {
      className: "max-w-2xl",
      children: [
        h.jsx(Ya, {
          children: h.jsxs(Xa, {
            className: "flex items-center gap-2",
            children: [
              h.jsx(za, { className: "w-5 h-5" }),
              "Previous Conversations",
            ],
          }),
        }),
        h.jsx("div", {
          className: "space-y-3",
          children: f
            ? h.jsxs("div", {
                className: "flex items-center justify-center py-8",
                children: [
                  h.jsx(Cd, {
                    className: "w-6 h-6 animate-spin text-blue-600",
                  }),
                  h.jsx("span", {
                    className: "ml-2 text-gray-600",
                    children: "Loading conversations...",
                  }),
                ],
              })
            : c.length === 0
            ? h.jsxs("div", {
                className: "text-center py-8 text-gray-500",
                children: [
                  h.jsx(za, {
                    className: "w-12 h-12 mx-auto mb-2 text-gray-400",
                  }),
                  h.jsx("p", { children: "No previous conversations found" }),
                ],
              })
            : c.map((N) =>
                h.jsx(
                  "div",
                  {
                    className:
                      "border rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors",
                    onClick: () => {
                      a(N.id), s();
                    },
                    children: h.jsxs("div", {
                      className: "flex items-start justify-between",
                      children: [
                        h.jsxs("div", {
                          className: "flex-1",
                          children: [
                            h.jsxs("div", {
                              className: "flex items-center gap-2 mb-2",
                              children: [
                                C(N.state?.stage),
                                h.jsx("span", {
                                  className: "text-sm text-gray-600",
                                  children: P(N.state?.stage),
                                }),
                              ],
                            }),
                            N.state?.customer &&
                              h.jsx("p", {
                                className: "mb-1",
                                children: h.jsx("strong", {
                                  children: N.state.customer.name,
                                }),
                              }),
                            N.state?.loanApplication &&
                              h.jsxs("p", {
                                className: "text-sm text-gray-600",
                                children: [
                                  "Loan: ₹",
                                  N.state.loanApplication.loanAmount.toLocaleString(
                                    "en-IN"
                                  ),
                                  N.state.loanApplication.tenure > 0 &&
                                    ` for ${N.state.loanApplication.tenure} months`,
                                ],
                              }),
                            N.lastMessage &&
                              h.jsx("p", {
                                className:
                                  "text-xs text-gray-400 mt-2 line-clamp-2",
                                children: N.lastMessage.content,
                              }),
                          ],
                        }),
                        h.jsxs("div", {
                          className: "text-right text-xs text-gray-400",
                          children: [N.messageCount, " messages"],
                        }),
                      ],
                    }),
                  },
                  N.id
                )
              ),
        }),
        h.jsx("div", {
          className: "flex justify-end",
          children: h.jsx(qt, {
            variant: "outline",
            onClick: s,
            children: "Close",
          }),
        }),
      ],
    }),
  });
}
function Wv({ className: o, ...s }) {
  return h.jsx("textarea", {
    "data-slot": "textarea",
    className: Mt(
      "resize-none border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-input-background px-3 py-2 text-base transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      o
    ),
    ...s,
  });
}
function Vv({ open: o, onClose: s, phone: a, onRegister: c }) {
  const [d, f] = w.useState({ name: "", phone: a, email: "", address: "" }),
    [x, v] = w.useState(!1),
    [C, P] = w.useState(""),
    N = (A) => {
      f((V) => ({ ...V, [A.target.name]: A.target.value })), P("");
    },
    M = async (A) => {
      if ((A.preventDefault(), !d.phone.trim())) {
        P("Please enter your mobile number");
        return;
      }
      const V = d.phone.replace(/\D/g, "");
      if (V.length !== 10) {
        P("Please enter a valid 10-digit mobile number");
        return;
      }
      if (!d.name.trim()) {
        P("Please enter your full name");
        return;
      }
      if (!d.email.trim() || !d.email.includes("@")) {
        P("Please enter a valid email address");
        return;
      }
      if (!d.address.trim()) {
        P("Please enter your complete address");
        return;
      }
      v(!0), P("");
      try {
        const q = { ...d, phone: V };
        await c(q);
      } catch (q) {
        P(q.message || "Failed to register. Please try again.");
      } finally {
        v(!1);
      }
    };
  return h.jsx(Ga, {
    open: o,
    onOpenChange: s,
    children: h.jsxs(Ka, {
      className: "max-w-md",
      children: [
        h.jsxs(Ya, {
          children: [
            h.jsxs(Xa, {
              className: "flex items-center gap-2",
              children: [
                h.jsx(Zc, { className: "w-5 h-5 text-blue-600" }),
                "New Customer Registration",
              ],
            }),
            h.jsx(vf, {
              children:
                "Welcome! Let's set up your account to get you pre-approved for a personal loan.",
            }),
          ],
        }),
        h.jsxs("form", {
          onSubmit: M,
          className: "space-y-4",
          children: [
            h.jsxs("div", {
              children: [
                h.jsx(no, { htmlFor: "phone", children: "Mobile Number *" }),
                h.jsx(ro, {
                  id: "phone",
                  name: "phone",
                  type: "tel",
                  value: d.phone,
                  onChange: N,
                  placeholder: "e.g., 9876543210",
                  disabled: x,
                  required: !0,
                  maxLength: 10,
                }),
                h.jsx("p", {
                  className: "text-xs text-gray-500 mt-1",
                  children: "Enter 10-digit mobile number",
                }),
              ],
            }),
            h.jsxs("div", {
              children: [
                h.jsx(no, { htmlFor: "name", children: "Full Name *" }),
                h.jsx(ro, {
                  id: "name",
                  name: "name",
                  value: d.name,
                  onChange: N,
                  placeholder: "e.g., Rajesh Kumar",
                  disabled: x,
                  required: !0,
                }),
              ],
            }),
            h.jsxs("div", {
              children: [
                h.jsx(no, { htmlFor: "email", children: "Email Address *" }),
                h.jsx(ro, {
                  id: "email",
                  name: "email",
                  type: "email",
                  value: d.email,
                  onChange: N,
                  placeholder: "e.g., rajesh@email.com",
                  disabled: x,
                  required: !0,
                }),
              ],
            }),
            h.jsxs("div", {
              children: [
                h.jsx(no, {
                  htmlFor: "address",
                  children: "Complete Address *",
                }),
                h.jsx(Wv, {
                  id: "address",
                  name: "address",
                  value: d.address,
                  onChange: N,
                  placeholder:
                    "Enter your full address with city, state, and PIN code",
                  disabled: x,
                  rows: 3,
                  required: !0,
                }),
              ],
            }),
            C &&
              h.jsx("div", {
                className:
                  "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm",
                children: C,
              }),
            h.jsxs("div", {
              className:
                "bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800",
              children: [
                h.jsx("p", {
                  className: "mb-2",
                  children: h.jsx("strong", { children: "What happens next?" }),
                }),
                h.jsxs("ul", {
                  className: "list-disc list-inside space-y-1 text-xs",
                  children: [
                    h.jsx("li", {
                      children: "Your account will be created instantly",
                    }),
                    h.jsx("li", {
                      children:
                        "You'll receive a pre-approved loan limit of ₹2,00,000",
                    }),
                    h.jsx("li", {
                      children:
                        "We'll assess your eligibility for higher amounts during the application",
                    }),
                  ],
                }),
              ],
            }),
            h.jsxs("div", {
              className: "flex gap-2 justify-end pt-2",
              children: [
                h.jsx(qt, {
                  type: "button",
                  variant: "outline",
                  onClick: s,
                  disabled: x,
                  children: "Cancel",
                }),
                h.jsx(qt, {
                  type: "submit",
                  disabled: x,
                  children: x
                    ? h.jsxs(h.Fragment, {
                        children: [
                          h.jsx(Cd, { className: "w-4 h-4 mr-2 animate-spin" }),
                          "Registering...",
                        ],
                      })
                    : h.jsxs(h.Fragment, {
                        children: [
                          h.jsx(Zc, { className: "w-4 h-4 mr-2" }),
                          "Register",
                        ],
                      }),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
const qa = [
    {
      id: "CUST001",
      name: "Rajesh Kumar",
      phone: "+91-9876543210",
      email: "rajesh.kumar@email.com",
      address: "123 MG Road, Bangalore, Karnataka 560001",
      creditScore: 780,
      preApprovedLimit: 5e5,
      salary: 12e4,
    },
    {
      id: "CUST002",
      name: "Priya Sharma",
      phone: "+91-9876543211",
      email: "priya.sharma@email.com",
      address: "456 Park Street, Kolkata, West Bengal 700016",
      creditScore: 720,
      preApprovedLimit: 3e5,
      salary: 8e4,
    },
    {
      id: "CUST003",
      name: "Amit Patel",
      phone: "+91-9876543212",
      email: "amit.patel@email.com",
      address: "789 SG Highway, Ahmedabad, Gujarat 380015",
      creditScore: 650,
      preApprovedLimit: 2e5,
      salary: 6e4,
    },
    {
      id: "CUST004",
      name: "Sneha Reddy",
      phone: "+91-9876543213",
      email: "sneha.reddy@email.com",
      address: "321 Banjara Hills, Hyderabad, Telangana 500034",
      creditScore: 810,
      preApprovedLimit: 8e5,
      salary: 18e4,
    },
    {
      id: "CUST005",
      name: "Vikram Singh",
      phone: "+91-9876543214",
      email: "vikram.singh@email.com",
      address: "654 Connaught Place, New Delhi 110001",
      creditScore: 690,
      preApprovedLimit: 25e4,
      salary: 7e4,
    },
    {
      id: "CUST006",
      name: "Ananya Iyer",
      phone: "+91-9876543215",
      email: "ananya.iyer@email.com",
      address: "987 Anna Salai, Chennai, Tamil Nadu 600002",
      creditScore: 750,
      preApprovedLimit: 4e5,
      salary: 1e5,
    },
    {
      id: "CUST007",
      name: "Rohit Mehta",
      phone: "+91-9876543216",
      email: "rohit.mehta@email.com",
      address: "147 Marine Drive, Mumbai, Maharashtra 400002",
      creditScore: 820,
      preApprovedLimit: 1e6,
      salary: 25e4,
    },
    {
      id: "CUST008",
      name: "Kavya Nair",
      phone: "+91-9876543217",
      email: "kavya.nair@email.com",
      address: "258 MG Road, Kochi, Kerala 682016",
      creditScore: 680,
      preApprovedLimit: 18e4,
      salary: 55e3,
    },
    {
      id: "CUST009",
      name: "Arjun Desai",
      phone: "+91-9876543218",
      email: "arjun.desai@email.com",
      address: "369 FC Road, Pune, Maharashtra 411004",
      creditScore: 620,
      preApprovedLimit: 15e4,
      salary: 5e4,
    },
    {
      id: "CUST010",
      name: "Meera Gupta",
      phone: "+91-9876543219",
      email: "meera.gupta@email.com",
      address: "741 Mall Road, Jaipur, Rajasthan 302001",
      creditScore: 790,
      preApprovedLimit: 6e5,
      salary: 14e4,
    },
  ],
  Hv = (o) => qa.find((s) => s.phone === o) || null,
  Qv = (o) => qa.find((a) => a.id === o)?.creditScore || 0,
  Gv = (o, s, a) => {
    const c = qa.find((d) => d.id === o);
    return c ? c.phone === s && c.address === a : !1;
  },
  Kv = (o, s, a) => {
    const c = s / 12 / 100,
      d = (o * c * Math.pow(1 + c, a)) / (Math.pow(1 + c, a) - 1);
    return Math.round(d);
  },
  Yv = (o) =>
    o >= 800 ? 10.5 : o >= 750 ? 11.5 : o >= 700 ? 12.5 : o >= 650 ? 13.5 : 15,
  Xv = (o, s, a, c) =>
    a < 700
      ? {
          approved: !1,
          reason: "Credit score below minimum requirement of 700",
          requiresSalarySlip: !1,
        }
      : o <= s
      ? { approved: !0, requiresSalarySlip: !1 }
      : o <= s * 2
      ? {
          approved: !1,
          reason: "Requires salary slip verification",
          requiresSalarySlip: !0,
        }
      : {
          approved: !1,
          reason: "Loan amount exceeds maximum eligible limit",
          requiresSalarySlip: !1,
        },
  qv = (o, s) =>
    o / s <= 0.5
      ? { approved: !0 }
      : { approved: !1, reason: "EMI exceeds 50% of monthly salary" },
  yd = (o, s) =>
    `
LOAN SANCTION LETTER

Date: ${new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })}
Sanction Letter No: SL${Date.now()}

To,
${o.name}
${o.address}

Dear ${o.name.split(" ")[0]},

Subject: Sanction of Personal Loan

We are pleased to inform you that your application for a Personal Loan has been approved by our Credit Committee, subject to the terms and conditions mentioned below:

LOAN DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Loan Amount Sanctioned    : ₹${s.loanAmount.toLocaleString("en-IN")}
Rate of Interest          : ${s.interestRate}% per annum
Tenure                    : ${s.tenure} months
EMI Amount                : ₹${s.emi.toLocaleString("en-IN")}
Total Interest Payable    : ₹${(s.emi * s.tenure - s.loanAmount).toLocaleString(
      "en-IN"
    )}
Total Amount Payable      : ₹${(s.emi * s.tenure).toLocaleString("en-IN")}

TERMS AND CONDITIONS:
1. The loan is subject to the execution of loan documents.
2. EMI will be auto-debited from your registered bank account.
3. Pre-payment charges: 2% of outstanding principal (if prepaid within 12 months).
4. Late payment charges: 2% per month on overdue amount.
5. Loan disbursal will be completed within 3-5 working days.

NEXT STEPS:
1. Sign and return the loan agreement documents.
2. Submit post-dated cheques (PDCs) for EMI payments.
3. Provide bank account details for loan disbursal.

This sanction letter is valid for 30 days from the date of issue.

For any queries, please contact us at:
Email: loans@nbfcfinance.com
Phone: 1800-123-4567

We look forward to serving you.

Yours sincerely,

Authorized Signatory
NBFC Finance Ltd.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is a computer-generated document and does not require a physical signature.
Generated on: ${new Date().toLocaleString("en-IN")}
  `.trim(),
  Zv = (o, s) => {
    const a = new Blob([o], { type: "text/plain" }),
      c = URL.createObjectURL(a),
      d = document.createElement("a");
    (d.href = c),
      (d.download = `Sanction_Letter_${s.replace(
        /\s+/g,
        "_"
      )}_${Date.now()}.txt`),
      document.body.appendChild(d),
      d.click(),
      document.body.removeChild(d),
      URL.revokeObjectURL(c);
  },
  Jv = yf(
    "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
    {
      variants: {
        variant: {
          default:
            "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
          secondary:
            "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
          destructive:
            "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
          outline:
            "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        },
      },
      defaultVariants: { variant: "default" },
    }
  );
function ey({ className: o, variant: s, asChild: a = !1, ...c }) {
  const d = a ? _d : "span";
  return h.jsx(d, {
    "data-slot": "badge",
    className: Mt(Jv({ variant: s }), o),
    ...c,
  });
}
function ty() {
  const [o, s] = w.useState([]),
    [a, c] = w.useState(""),
    [d, f] = w.useState({
      stage: "greeting",
      customer: null,
      loanApplication: null,
      verificationComplete: !1,
      underwritingComplete: !1,
      requiresSalarySlip: !1,
      salarySlipUploaded: !1,
    }),
    [x, v] = w.useState([]),
    [C, P] = w.useState(!1),
    [N, M] = w.useState(`conv-${Date.now()}`),
    [A, V] = w.useState([]),
    [q, j] = w.useState(!1),
    [O, re] = w.useState(null),
    [ce, ue] = w.useState(""),
    [le, de] = w.useState(!1),
    [ge, ne] = w.useState(!1),
    [U, ke] = w.useState(!1),
    [Be, ht] = w.useState(""),
    We = w.useRef(null),
    Me = w.useRef(null),
    Ge = () => {
      We.current?.scrollIntoView({ behavior: "smooth" });
    };
  w.useEffect(() => {
    Ge();
  }, [o]),
    w.useEffect(() => {
      B({
        role: "agent",
        content: `Hello! 👋 I'm your personal loan assistant. I'm here to help you get the best loan offer tailored to your needs.

To get started, could you please provide your registered mobile number?`,
        agentType: "master",
      }),
        v([]);
    }, []),
    w.useEffect(() => {
      o.length > 1 && De();
    }, [o, d]);
  const De = async () => {
      try {
        o.length > 0 && (await mt.saveMessage(N, o[o.length - 1])),
          await mt.saveConversationState(N, d),
          d.loanApplication &&
            (await mt.saveLoanApplication(d.loanApplication));
      } catch (b) {
        console.error("Error saving conversation data:", b);
      }
    },
    Ee = async (b) => {
      try {
        const { messages: F } = await mt.getMessages(b);
        F &&
          F.length > 0 &&
          s(F.map((oe) => ({ ...oe, timestamp: new Date(oe.timestamp) })));
        const { state: se } = await mt.getConversationState(b);
        se && f(se), M(b);
      } catch (F) {
        console.error("Error loading conversation:", F);
      }
    },
    B = (b) => {
      const F = { ...b, id: Date.now().toString(), timestamp: new Date() };
      s((se) => [...se, F]);
    },
    _ = (b, F) => {
      const se = { type: b, message: F, timestamp: new Date(), status: "sent" };
      V((oe) => [...oe, se]);
    },
    Z = async (b) => {
      B({ role: "user", content: b }),
        c(""),
        P(!0),
        v([]),
        await new Promise((F) => setTimeout(F, 1e3)),
        await D(b),
        P(!1);
    },
    D = async (b) => {
      const { stage: F } = d;
      switch (F) {
        case "greeting":
          await y(b);
          break;
        case "needs-assessment":
          await T(b);
          break;
        case "sales":
          await X(b);
          break;
        case "verification":
          await fe(b);
          break;
        case "underwriting":
          await ie();
          break;
        default:
          B({
            role: "agent",
            content:
              "I'm not sure how to help with that. Could you please clarify?",
            agentType: "master",
          });
      }
    },
    y = async (b) => {
      const F = Hv(b);
      F
        ? (f((se) => ({ ...se, customer: F, stage: "needs-assessment" })),
          B({
            role: "agent",
            content: `Great! I found your profile, ${F.name}. 🎉

I can see you have a pre-approved personal loan offer of up to ₹${F.preApprovedLimit.toLocaleString(
              "en-IN"
            )}!

May I ask, what brings you here today? Are you looking for funds for a specific purpose?`,
            agentType: "master",
          }),
          v([
            "Home renovation",
            "Medical emergency",
            "Wedding expenses",
            "Debt consolidation",
            "Business needs",
            "Personal use",
          ]))
        : (B({
            role: "agent",
            content:
              "I couldn't find your profile with that number. Please make sure you're entering the registered mobile number, or contact our support team to register.",
            agentType: "master",
          }),
          ht(b),
          ke(!0));
    },
    T = async (b) => {
      const { customer: F } = d;
      B({
        role: "agent",
        content: `I understand, ${b.toLowerCase()} is certainly important. Let me help you with that.

Based on your profile, you're eligible for a loan of up to ₹${F.preApprovedLimit.toLocaleString(
          "en-IN"
        )}.

How much would you like to borrow?`,
        agentType: "master",
      }),
        f((se) => ({ ...se, stage: "sales" })),
        v([
          `₹${(F.preApprovedLimit * 0.5).toLocaleString("en-IN")}`,
          `₹${(F.preApprovedLimit * 0.75).toLocaleString("en-IN")}`,
          `₹${F.preApprovedLimit.toLocaleString("en-IN")}`,
        ]);
    },
    X = async (b) => {
      const { customer: F } = d,
        se = parseInt(b.replace(/[₹,]/g, ""));
      if (isNaN(se)) {
        B({
          role: "agent",
          content:
            "Please enter a valid loan amount (e.g., 500000 or ₹5,00,000)",
          agentType: "sales",
        });
        return;
      }
      B({ role: "system", content: "🔄 Transferring to Sales Agent..." }),
        await new Promise((Ne) => setTimeout(Ne, 800));
      const oe = Yv(F.creditScore);
      B({
        role: "agent",
        content: `Perfect! You're requesting ₹${se.toLocaleString("en-IN")}.

Based on your excellent credit score of ${
          F.creditScore
        }, I can offer you an interest rate of ${oe}% per annum.

What tenure would you prefer for this loan?`,
        agentType: "sales",
      }),
        f((Ne) => ({
          ...Ne,
          loanApplication: {
            customerId: F.id,
            loanAmount: se,
            tenure: 0,
            interestRate: oe,
            emi: 0,
            status: "pending",
          },
        })),
        v(["12 months", "24 months", "36 months", "48 months", "60 months"]);
    },
    J = async (b) => {
      const { customer: F, loanApplication: se } = d,
        oe = parseInt(b);
      if (isNaN(oe)) {
        B({
          role: "agent",
          content: "Please select a valid tenure.",
          agentType: "sales",
        });
        return;
      }
      const Ne = Kv(se.loanAmount, se.interestRate, oe),
        kt = { ...se, tenure: oe, emi: Ne };
      f((Et) => ({ ...Et, loanApplication: kt, stage: "verification" })),
        B({
          role: "agent",
          content: `Excellent choice! Here's your loan summary:

💰 Loan Amount: ₹${kt.loanAmount.toLocaleString("en-IN")}
📅 Tenure: ${oe} months
📊 Interest Rate: ${kt.interestRate}%
💳 Monthly EMI: ₹${Ne.toLocaleString("en-IN")}

Let me now verify your details to proceed.`,
          agentType: "sales",
        }),
        await new Promise((Et) => setTimeout(Et, 1e3)),
        B({
          role: "system",
          content: "🔄 Transferring to Verification Agent...",
        }),
        await new Promise((Et) => setTimeout(Et, 800)),
        B({
          role: "agent",
          content: `Hi ${F.name}, I need to verify your KYC details.

I have the following information on file:
📱 Phone: ${F.phone}
📍 Address: ${F.address}

Is this information correct?`,
          agentType: "verification",
        }),
        v(["Yes, proceed", "No, update details"]);
    },
    fe = async (b) => {
      const { customer: F } = d;
      b.toLowerCase().includes("yes") || b.toLowerCase().includes("proceed")
        ? Gv(F.id, F.phone, F.address) &&
          (f((oe) => ({
            ...oe,
            verificationComplete: !0,
            stage: "underwriting",
          })),
          B({
            role: "agent",
            content: `✅ KYC verification successful!

Proceeding to credit assessment...`,
            agentType: "verification",
          }),
          await new Promise((oe) => setTimeout(oe, 1e3)),
          B({
            role: "system",
            content: "🔄 Transferring to Underwriting Agent...",
          }),
          await new Promise((oe) => setTimeout(oe, 1200)),
          await he())
        : B({
            role: "agent",
            content:
              "Please contact our support team to update your KYC details before proceeding.",
            agentType: "verification",
          });
    },
    he = async () => {
      const { customer: b, loanApplication: F } = d;
      B({
        role: "agent",
        content: "🔍 Fetching your credit score from the credit bureau...",
        agentType: "underwriting",
      }),
        await new Promise((Ne) => setTimeout(Ne, 1500));
      const se = Qv(b.id);
      B({
        role: "agent",
        content: `Credit Score Retrieved: ${se}

Evaluating loan eligibility...`,
        agentType: "underwriting",
      }),
        await new Promise((Ne) => setTimeout(Ne, 1e3));
      const oe = Xv(F.loanAmount, b.preApprovedLimit, se, b.salary);
      !oe.approved && !oe.requiresSalarySlip
        ? (f((Ne) => ({
            ...Ne,
            stage: "rejected",
            loanApplication: {
              ...F,
              status: "rejected",
              rejectionReason: oe.reason,
            },
          })),
          B({
            role: "agent",
            content: `❌ Unfortunately, your loan application cannot be approved at this time.

Reason: ${oe.reason}

You may reapply after improving your credit profile.`,
            agentType: "underwriting",
          }),
          v(["Start New Application"]))
        : oe.requiresSalarySlip
        ? (f((Ne) => ({ ...Ne, requiresSalarySlip: !0 })),
          B({
            role: "agent",
            content: `Your requested amount (₹${F.loanAmount.toLocaleString(
              "en-IN"
            )}) exceeds your pre-approved limit.

To proceed, please upload your latest salary slip for verification.`,
            agentType: "underwriting",
          }),
          v(["Upload Salary Slip"]))
        : await ve();
    },
    ie = async (b) => {
      const { customer: F, loanApplication: se } = d;
      if (!d.salarySlipUploaded) {
        B({
          role: "agent",
          content: "Please upload your salary slip first.",
          agentType: "underwriting",
        });
        return;
      }
      B({
        role: "agent",
        content: "📄 Analyzing salary slip...",
        agentType: "underwriting",
      }),
        await new Promise((Ne) => setTimeout(Ne, 1500));
      const oe = qv(se.emi, F.salary);
      oe.approved
        ? await ve()
        : (f((Ne) => ({
            ...Ne,
            stage: "rejected",
            loanApplication: {
              ...se,
              status: "rejected",
              rejectionReason: oe.reason,
            },
          })),
          B({
            role: "agent",
            content: `❌ Unfortunately, your loan application cannot be approved.

Reason: ${oe.reason}

Please consider applying for a lower amount.`,
            agentType: "underwriting",
          }),
          v(["Start New Application"]));
    },
    ve = async () => {
      const { customer: b, loanApplication: F } = d;
      f((oe) => ({
        ...oe,
        underwritingComplete: !0,
        loanApplication: { ...F, status: "approved" },
        stage: "sanction",
      })),
        B({
          role: "agent",
          content: "✅ Congratulations! Your loan has been approved! 🎉",
          agentType: "underwriting",
        }),
        await new Promise((oe) => setTimeout(oe, 800)),
        B({
          role: "system",
          content: "🔄 Transferring to Sanction Letter Generator...",
        }),
        await new Promise((oe) => setTimeout(oe, 1e3));
      const se = yd(b, F);
      ue(se),
        B({
          role: "agent",
          content: `📄 Your loan sanction letter has been generated!

Loan Amount: ₹${F.loanAmount.toLocaleString("en-IN")}
Tenure: ${F.tenure} months
EMI: ₹${F.emi.toLocaleString("en-IN")}

You can download your sanction letter or sign it electronically. We'll also send you email and SMS notifications.`,
          agentType: "sanction",
        }),
        await xe();
      try {
        const { signatureId: oe, signatureUrl: Ne } = await mt.createESignature(
          "Loan Sanction Letter",
          se,
          b.email,
          b.name
        );
        re(oe),
          B({
            role: "agent",
            content:
              "📝 E-signature link created. You can sign the document electronically or download it for manual signing.",
            agentType: "sanction",
          });
      } catch (oe) {
        console.error("Error creating e-signature:", oe);
      }
      f((oe) => ({ ...oe, stage: "complete" })),
        v([
          "Download Sanction Letter",
          "Sign Electronically",
          "Start New Application",
        ]);
    },
    xe = async () => {
      const { customer: b, loanApplication: F } = d;
      try {
        await mt.sendEmail(
          b.email,
          "Loan Approved - NBFC Finance",
          `Dear ${b.name},

Congratulations! Your personal loan of ₹${F.loanAmount.toLocaleString(
            "en-IN"
          )} has been approved.

Please review and sign your sanction letter to complete the process.

Best regards,
NBFC Finance Team`,
          void 0
        ),
          _("email", `Email sent to ${b.email}`),
          await mt.sendSMS(
            b.phone,
            `Dear ${b.name}, your loan of Rs.${F.loanAmount.toLocaleString(
              "en-IN"
            )} is approved! Check your email for details. -NBFC Finance`
          ),
          _("sms", `SMS sent to ${b.phone}`),
          ne(!0);
      } catch (se) {
        console.error("Error sending notifications:", se);
      }
    },
    ze = (b) => {
      const { stage: F, customer: se, loanApplication: oe } = d;
      if (b === "Download Sanction Letter") {
        const Ne = yd(se, oe);
        Zv(Ne, se.name),
          B({
            role: "system",
            content: "✅ Sanction letter downloaded successfully!",
          });
        return;
      }
      if (b === "Sign Electronically") {
        j(!0);
        return;
      }
      if (b === "Start New Application") {
        window.location.reload();
        return;
      }
      if (b === "Upload Salary Slip") {
        Me.current?.click();
        return;
      }
      if (F === "sales" && b.includes("months")) {
        J(b.replace(/\D/g, ""));
        return;
      }
      Z(b);
    },
    It = async (b) => {
      const F = b.target.files?.[0];
      if (F) {
        B({ role: "user", content: `📎 Uploading: ${F.name}` }), P(!0);
        try {
          const {
            success: se,
            fileName: oe,
            signedUrl: Ne,
          } = await mt.uploadSalarySlip(F);
          se &&
            (f((kt) => ({ ...kt, salarySlipUploaded: !0 })),
            B({
              role: "agent",
              content: `✅ Salary slip "${oe}" uploaded and verified!

Proceeding with final eligibility check...`,
              agentType: "underwriting",
            }),
            await new Promise((kt) => setTimeout(kt, 500)),
            ie("verify"));
        } catch (se) {
          console.error("Error uploading file:", se),
            B({
              role: "agent",
              content: "❌ Failed to upload salary slip. Please try again.",
              agentType: "underwriting",
            });
        } finally {
          P(!1), Me.current && (Me.current.value = "");
        }
      }
    },
    Ut = async (b) => {
      if (O)
        try {
          await mt.signDocument(O, b),
            B({
              role: "agent",
              content:
                "✅ Document signed electronically! A copy has been sent to your email.",
              agentType: "sanction",
            });
          const { customer: F } = d;
          await mt.sendEmail(
            F.email,
            "Loan Agreement Signed - NBFC Finance",
            `Dear ${F.name},

Your loan sanction letter has been electronically signed.

The loan disbursal process will begin shortly.

Best regards,
NBFC Finance Team`,
            void 0
          ),
            _("email", `Signed document sent to ${F.email}`);
        } catch (F) {
          console.error("Error completing e-signature:", F),
            B({
              role: "agent",
              content: "❌ Failed to complete signature. Please try again.",
              agentType: "sanction",
            });
        }
    },
    Dn = (b) => {
      b.preventDefault(), a.trim() && !C && Z(a);
    };
  return h.jsxs("div", {
    className:
      "flex flex-col h-screen bg-gradient-to-br from-blue-50 to-indigo-50",
    children: [
      h.jsx("div", {
        className: "bg-white shadow-sm border-b border-gray-200 px-6 py-4",
        children: h.jsxs("div", {
          className: "max-w-4xl mx-auto flex items-center justify-between",
          children: [
            h.jsxs("div", {
              children: [
                h.jsx("h1", {
                  className: "text-blue-600",
                  children: "NBFC Finance - Personal Loan Assistant",
                }),
                h.jsx("p", {
                  className: "text-sm text-gray-500",
                  children: "Powered by Agentic AI • Session persisted",
                }),
              ],
            }),
            h.jsxs("div", {
              className: "flex gap-2",
              children: [
                h.jsxs(qt, {
                  variant: "outline",
                  size: "sm",
                  onClick: () => de(!0),
                  children: [
                    h.jsx(Gm, { className: "w-4 h-4 mr-2" }),
                    "History",
                  ],
                }),
                A.length > 0 &&
                  h.jsxs(qt, {
                    variant: "outline",
                    size: "sm",
                    onClick: () => ne(!ge),
                    className: "relative",
                    children: [
                      h.jsx(Ed, { className: "w-4 h-4 mr-2" }),
                      "Notifications",
                      h.jsx(ey, {
                        className: "ml-2 px-1.5 py-0.5 text-xs",
                        children: A.length,
                      }),
                    ],
                  }),
                h.jsxs(qt, {
                  variant: "outline",
                  size: "sm",
                  onClick: () => window.location.reload(),
                  children: [
                    h.jsx(Jm, { className: "w-4 h-4 mr-2" }),
                    "New Chat",
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      h.jsx("div", {
        className: "flex-1 overflow-y-auto px-6 py-4",
        children: h.jsxs("div", {
          className: "max-w-4xl mx-auto space-y-4",
          children: [
            ge && A.length > 0 && h.jsx($v, { notifications: A }),
            o.map((b) => h.jsx(dh, { message: b }, b.id)),
            C &&
              h.jsxs("div", {
                className: "flex gap-3 mb-4",
                children: [
                  h.jsx("div", {
                    className:
                      "flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center",
                    children: h.jsx("div", {
                      className:
                        "w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin",
                    }),
                  }),
                  h.jsx("div", {
                    className:
                      "bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-2",
                    children: h.jsx("p", {
                      className: "text-gray-500",
                      children: "Thinking...",
                    }),
                  }),
                ],
              }),
            h.jsx("div", { ref: We }),
          ],
        }),
      }),
      h.jsx("div", {
        className: "bg-white border-t border-gray-200 px-6 py-4",
        children: h.jsxs("div", {
          className: "max-w-4xl mx-auto",
          children: [
            h.jsx(fh, { actions: x, onActionClick: ze, disabled: C }),
            h.jsxs("form", {
              onSubmit: Dn,
              className: "flex gap-2",
              children: [
                h.jsx(ro, {
                  value: a,
                  onChange: (b) => c(b.target.value),
                  placeholder: "Type your message...",
                  disabled: C,
                  className: "flex-1",
                }),
                h.jsx(qt, {
                  type: "submit",
                  disabled: C || !a.trim(),
                  children: h.jsx(rh, { className: "w-4 h-4" }),
                }),
              ],
            }),
            h.jsx("input", {
              ref: Me,
              type: "file",
              accept: ".pdf,.jpg,.jpeg,.png",
              onChange: It,
              className: "hidden",
            }),
          ],
        }),
      }),
      h.jsx(bv, {
        open: q,
        onClose: () => j(!1),
        documentName: "Loan Sanction Letter",
        documentPreview: ce,
        onSign: Ut,
      }),
      h.jsx(Bv, { open: le, onClose: () => de(!1), onLoadConversation: Ee }),
      h.jsx(Vv, {
        open: U,
        onClose: () => ke(!1),
        phone: Be,
        onRegister: async (b) => {
          try {
            const { success: F, customer: se } = await mt.registerCustomer(b);
            F &&
              se &&
              (ke(!1),
              B({
                role: "system",
                content: "✅ Registration successful! Welcome to NBFC Finance!",
              }),
              f((oe) => ({ ...oe, customer: se, stage: "needs-assessment" })),
              B({
                role: "agent",
                content: `Great! Your account has been created, ${se.name}. 🎉

You've been pre-approved for a personal loan of up to ₹${se.preApprovedLimit.toLocaleString(
                  "en-IN"
                )}!

May I ask, what brings you here today? Are you looking for funds for a specific purpose?`,
                agentType: "master",
              }),
              v([
                "Home renovation",
                "Medical emergency",
                "Wedding expenses",
                "Debt consolidation",
                "Business needs",
                "Personal use",
              ]));
          } catch (F) {
            throw (console.error("Registration error:", F), F);
          }
        },
      }),
    ],
  });
}
function ny() {
  return h.jsx(ty, {});
}
Cm.createRoot(document.getElementById("root")).render(h.jsx(ny, {}));
