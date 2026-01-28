var sg = t => {
    throw TypeError(t)
}
;
var Uc = (t, e, r) => e.has(t) || sg("Cannot " + r);
var _ = (t, e, r) => (Uc(t, e, "read from private field"),
r ? r.call(t) : e.get(t))
  , de = (t, e, r) => e.has(t) ? sg("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r)
  , Y = (t, e, r, i) => (Uc(t, e, "write to private field"),
i ? i.call(t, r) : e.set(t, r),
r)
  , Ee = (t, e, r) => (Uc(t, e, "access private method"),
r);
var Ka = (t, e, r, i) => ({
    set _(a) {
        Y(t, e, a, r)
    },
    get _() {
        return _(t, e, i)
    }
});
function JS(t, e) {
    for (var r = 0; r < e.length; r++) {
        const i = e[r];
        if (typeof i != "string" && !Array.isArray(i)) {
            for (const a in i)
                if (a !== "default" && !(a in t)) {
                    const u = Object.getOwnPropertyDescriptor(i, a);
                    u && Object.defineProperty(t, a, u.get ? u : {
                        enumerable: !0,
                        get: () => i[a]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(t, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const e = document.createElement("link").relList;
    if (e && e.supports && e.supports("modulepreload"))
        return;
    for (const a of document.querySelectorAll('link[rel="modulepreload"]'))
        i(a);
    new MutationObserver(a => {
        for (const u of a)
            if (u.type === "childList")
                for (const c of u.addedNodes)
                    c.tagName === "LINK" && c.rel === "modulepreload" && i(c)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function r(a) {
        const u = {};
        return a.integrity && (u.integrity = a.integrity),
        a.referrerPolicy && (u.referrerPolicy = a.referrerPolicy),
        a.crossOrigin === "use-credentials" ? u.credentials = "include" : a.crossOrigin === "anonymous" ? u.credentials = "omit" : u.credentials = "same-origin",
        u
    }
    function i(a) {
        if (a.ep)
            return;
        a.ep = !0;
        const u = r(a);
        fetch(a.href, u)
    }
}
)();
function Q0(t) {
    return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t
}
var zc = {
    exports: {}
}
  , Gi = {}
  , $c = {
    exports: {}
}
  , xe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ig;
function ZS() {
    if (ig)
        return xe;
    ig = 1;
    var t = Symbol.for("react.element")
      , e = Symbol.for("react.portal")
      , r = Symbol.for("react.fragment")
      , i = Symbol.for("react.strict_mode")
      , a = Symbol.for("react.profiler")
      , u = Symbol.for("react.provider")
      , c = Symbol.for("react.context")
      , f = Symbol.for("react.forward_ref")
      , h = Symbol.for("react.suspense")
      , m = Symbol.for("react.memo")
      , g = Symbol.for("react.lazy")
      , y = Symbol.iterator;
    function x(R) {
        return R === null || typeof R != "object" ? null : (R = y && R[y] || R["@@iterator"],
        typeof R == "function" ? R : null)
    }
    var E = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , S = Object.assign
      , b = {};
    function k(R, z, ae) {
        this.props = R,
        this.context = z,
        this.refs = b,
        this.updater = ae || E
    }
    k.prototype.isReactComponent = {},
    k.prototype.setState = function(R, z) {
        if (typeof R != "object" && typeof R != "function" && R != null)
            throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, R, z, "setState")
    }
    ,
    k.prototype.forceUpdate = function(R) {
        this.updater.enqueueForceUpdate(this, R, "forceUpdate")
    }
    ;
    function P() {}
    P.prototype = k.prototype;
    function F(R, z, ae) {
        this.props = R,
        this.context = z,
        this.refs = b,
        this.updater = ae || E
    }
    var j = F.prototype = new P;
    j.constructor = F,
    S(j, k.prototype),
    j.isPureReactComponent = !0;
    var N = Array.isArray
      , B = Object.prototype.hasOwnProperty
      , K = {
        current: null
    }
      , Q = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
    function U(R, z, ae) {
        var le, ve = {}, ke = null, ge = null;
        if (z != null)
            for (le in z.ref !== void 0 && (ge = z.ref),
            z.key !== void 0 && (ke = "" + z.key),
            z)
                B.call(z, le) && !Q.hasOwnProperty(le) && (ve[le] = z[le]);
        var _e = arguments.length - 2;
        if (_e === 1)
            ve.children = ae;
        else if (1 < _e) {
            for (var je = Array(_e), it = 0; it < _e; it++)
                je[it] = arguments[it + 2];
            ve.children = je
        }
        if (R && R.defaultProps)
            for (le in _e = R.defaultProps,
            _e)
                ve[le] === void 0 && (ve[le] = _e[le]);
        return {
            $$typeof: t,
            type: R,
            key: ke,
            ref: ge,
            props: ve,
            _owner: K.current
        }
    }
    function he(R, z) {
        return {
            $$typeof: t,
            type: R.type,
            key: z,
            ref: R.ref,
            props: R.props,
            _owner: R._owner
        }
    }
    function ee(R) {
        return typeof R == "object" && R !== null && R.$$typeof === t
    }
    function be(R) {
        var z = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + R.replace(/[=:]/g, function(ae) {
            return z[ae]
        })
    }
    var Re = /\/+/g;
    function Oe(R, z) {
        return typeof R == "object" && R !== null && R.key != null ? be("" + R.key) : z.toString(36)
    }
    function De(R, z, ae, le, ve) {
        var ke = typeof R;
        (ke === "undefined" || ke === "boolean") && (R = null);
        var ge = !1;
        if (R === null)
            ge = !0;
        else
            switch (ke) {
            case "string":
            case "number":
                ge = !0;
                break;
            case "object":
                switch (R.$$typeof) {
                case t:
                case e:
                    ge = !0
                }
            }
        if (ge)
            return ge = R,
            ve = ve(ge),
            R = le === "" ? "." + Oe(ge, 0) : le,
            N(ve) ? (ae = "",
            R != null && (ae = R.replace(Re, "$&/") + "/"),
            De(ve, z, ae, "", function(it) {
                return it
            })) : ve != null && (ee(ve) && (ve = he(ve, ae + (!ve.key || ge && ge.key === ve.key ? "" : ("" + ve.key).replace(Re, "$&/") + "/") + R)),
            z.push(ve)),
            1;
        if (ge = 0,
        le = le === "" ? "." : le + ":",
        N(R))
            for (var _e = 0; _e < R.length; _e++) {
                ke = R[_e];
                var je = le + Oe(ke, _e);
                ge += De(ke, z, ae, je, ve)
            }
        else if (je = x(R),
        typeof je == "function")
            for (R = je.call(R),
            _e = 0; !(ke = R.next()).done; )
                ke = ke.value,
                je = le + Oe(ke, _e++),
                ge += De(ke, z, ae, je, ve);
        else if (ke === "object")
            throw z = String(R),
            Error("Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(R).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead.");
        return ge
    }
    function Ge(R, z, ae) {
        if (R == null)
            return R;
        var le = []
          , ve = 0;
        return De(R, le, "", "", function(ke) {
            return z.call(ae, ke, ve++)
        }),
        le
    }
    function Se(R) {
        if (R._status === -1) {
            var z = R._result;
            z = z(),
            z.then(function(ae) {
                (R._status === 0 || R._status === -1) && (R._status = 1,
                R._result = ae)
            }, function(ae) {
                (R._status === 0 || R._status === -1) && (R._status = 2,
                R._result = ae)
            }),
            R._status === -1 && (R._status = 0,
            R._result = z)
        }
        if (R._status === 1)
            return R._result.default;
        throw R._result
    }
    var pe = {
        current: null
    }
      , V = {
        transition: null
    }
      , oe = {
        ReactCurrentDispatcher: pe,
        ReactCurrentBatchConfig: V,
        ReactCurrentOwner: K
    };
    function G() {
        throw Error("act(...) is not supported in production builds of React.")
    }
    return xe.Children = {
        map: Ge,
        forEach: function(R, z, ae) {
            Ge(R, function() {
                z.apply(this, arguments)
            }, ae)
        },
        count: function(R) {
            var z = 0;
            return Ge(R, function() {
                z++
            }),
            z
        },
        toArray: function(R) {
            return Ge(R, function(z) {
                return z
            }) || []
        },
        only: function(R) {
            if (!ee(R))
                throw Error("React.Children.only expected to receive a single React element child.");
            return R
        }
    },
    xe.Component = k,
    xe.Fragment = r,
    xe.Profiler = a,
    xe.PureComponent = F,
    xe.StrictMode = i,
    xe.Suspense = h,
    xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = oe,
    xe.act = G,
    xe.cloneElement = function(R, z, ae) {
        if (R == null)
            throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + R + ".");
        var le = S({}, R.props)
          , ve = R.key
          , ke = R.ref
          , ge = R._owner;
        if (z != null) {
            if (z.ref !== void 0 && (ke = z.ref,
            ge = K.current),
            z.key !== void 0 && (ve = "" + z.key),
            R.type && R.type.defaultProps)
                var _e = R.type.defaultProps;
            for (je in z)
                B.call(z, je) && !Q.hasOwnProperty(je) && (le[je] = z[je] === void 0 && _e !== void 0 ? _e[je] : z[je])
        }
        var je = arguments.length - 2;
        if (je === 1)
            le.children = ae;
        else if (1 < je) {
            _e = Array(je);
            for (var it = 0; it < je; it++)
                _e[it] = arguments[it + 2];
            le.children = _e
        }
        return {
            $$typeof: t,
            type: R.type,
            key: ve,
            ref: ke,
            props: le,
            _owner: ge
        }
    }
    ,
    xe.createContext = function(R) {
        return R = {
            $$typeof: c,
            _currentValue: R,
            _currentValue2: R,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null
        },
        R.Provider = {
            $$typeof: u,
            _context: R
        },
        R.Consumer = R
    }
    ,
    xe.createElement = U,
    xe.createFactory = function(R) {
        var z = U.bind(null, R);
        return z.type = R,
        z
    }
    ,
    xe.createRef = function() {
        return {
            current: null
        }
    }
    ,
    xe.forwardRef = function(R) {
        return {
            $$typeof: f,
            render: R
        }
    }
    ,
    xe.isValidElement = ee,
    xe.lazy = function(R) {
        return {
            $$typeof: g,
            _payload: {
                _status: -1,
                _result: R
            },
            _init: Se
        }
    }
    ,
    xe.memo = function(R, z) {
        return {
            $$typeof: m,
            type: R,
            compare: z === void 0 ? null : z
        }
    }
    ,
    xe.startTransition = function(R) {
        var z = V.transition;
        V.transition = {};
        try {
            R()
        } finally {
            V.transition = z
        }
    }
    ,
    xe.unstable_act = G,
    xe.useCallback = function(R, z) {
        return pe.current.useCallback(R, z)
    }
    ,
    xe.useContext = function(R) {
        return pe.current.useContext(R)
    }
    ,
    xe.useDebugValue = function() {}
    ,
    xe.useDeferredValue = function(R) {
        return pe.current.useDeferredValue(R)
    }
    ,
    xe.useEffect = function(R, z) {
        return pe.current.useEffect(R, z)
    }
    ,
    xe.useId = function() {
        return pe.current.useId()
    }
    ,
    xe.useImperativeHandle = function(R, z, ae) {
        return pe.current.useImperativeHandle(R, z, ae)
    }
    ,
    xe.useInsertionEffect = function(R, z) {
        return pe.current.useInsertionEffect(R, z)
    }
    ,
    xe.useLayoutEffect = function(R, z) {
        return pe.current.useLayoutEffect(R, z)
    }
    ,
    xe.useMemo = function(R, z) {
        return pe.current.useMemo(R, z)
    }
    ,
    xe.useReducer = function(R, z, ae) {
        return pe.current.useReducer(R, z, ae)
    }
    ,
    xe.useRef = function(R) {
        return pe.current.useRef(R)
    }
    ,
    xe.useState = function(R) {
        return pe.current.useState(R)
    }
    ,
    xe.useSyncExternalStore = function(R, z, ae) {
        return pe.current.useSyncExternalStore(R, z, ae)
    }
    ,
    xe.useTransition = function() {
        return pe.current.useTransition()
    }
    ,
    xe.version = "18.3.1",
    xe
}
var og;
function pf() {
    return og || (og = 1,
    $c.exports = ZS()),
    $c.exports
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
var ag;
function eb() {
    if (ag)
        return Gi;
    ag = 1;
    var t = pf()
      , e = Symbol.for("react.element")
      , r = Symbol.for("react.fragment")
      , i = Object.prototype.hasOwnProperty
      , a = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
      , u = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
    function c(f, h, m) {
        var g, y = {}, x = null, E = null;
        m !== void 0 && (x = "" + m),
        h.key !== void 0 && (x = "" + h.key),
        h.ref !== void 0 && (E = h.ref);
        for (g in h)
            i.call(h, g) && !u.hasOwnProperty(g) && (y[g] = h[g]);
        if (f && f.defaultProps)
            for (g in h = f.defaultProps,
            h)
                y[g] === void 0 && (y[g] = h[g]);
        return {
            $$typeof: e,
            type: f,
            key: x,
            ref: E,
            props: y,
            _owner: a.current
        }
    }
    return Gi.Fragment = r,
    Gi.jsx = c,
    Gi.jsxs = c,
    Gi
}
var lg;
function tb() {
    return lg || (lg = 1,
    zc.exports = eb()),
    zc.exports
}
var w = tb()
  , O = pf();
const nb = Q0(O)
  , rb = JS({
    __proto__: null,
    default: nb
}, [O]);
var Qa = {}
  , Hc = {
    exports: {}
}
  , Nt = {}
  , qc = {
    exports: {}
}
  , Wc = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ug;
function sb() {
    return ug || (ug = 1,
    (function(t) {
        function e(V, oe) {
            var G = V.length;
            V.push(oe);
            e: for (; 0 < G; ) {
                var R = G - 1 >>> 1
                  , z = V[R];
                if (0 < a(z, oe))
                    V[R] = oe,
                    V[G] = z,
                    G = R;
                else
                    break e
            }
        }
        function r(V) {
            return V.length === 0 ? null : V[0]
        }
        function i(V) {
            if (V.length === 0)
                return null;
            var oe = V[0]
              , G = V.pop();
            if (G !== oe) {
                V[0] = G;
                e: for (var R = 0, z = V.length, ae = z >>> 1; R < ae; ) {
                    var le = 2 * (R + 1) - 1
                      , ve = V[le]
                      , ke = le + 1
                      , ge = V[ke];
                    if (0 > a(ve, G))
                        ke < z && 0 > a(ge, ve) ? (V[R] = ge,
                        V[ke] = G,
                        R = ke) : (V[R] = ve,
                        V[le] = G,
                        R = le);
                    else if (ke < z && 0 > a(ge, G))
                        V[R] = ge,
                        V[ke] = G,
                        R = ke;
                    else
                        break e
                }
            }
            return oe
        }
        function a(V, oe) {
            var G = V.sortIndex - oe.sortIndex;
            return G !== 0 ? G : V.id - oe.id
        }
        if (typeof performance == "object" && typeof performance.now == "function") {
            var u = performance;
            t.unstable_now = function() {
                return u.now()
            }
        } else {
            var c = Date
              , f = c.now();
            t.unstable_now = function() {
                return c.now() - f
            }
        }
        var h = []
          , m = []
          , g = 1
          , y = null
          , x = 3
          , E = !1
          , S = !1
          , b = !1
          , k = typeof setTimeout == "function" ? setTimeout : null
          , P = typeof clearTimeout == "function" ? clearTimeout : null
          , F = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function j(V) {
            for (var oe = r(m); oe !== null; ) {
                if (oe.callback === null)
                    i(m);
                else if (oe.startTime <= V)
                    i(m),
                    oe.sortIndex = oe.expirationTime,
                    e(h, oe);
                else
                    break;
                oe = r(m)
            }
        }
        function N(V) {
            if (b = !1,
            j(V),
            !S)
                if (r(h) !== null)
                    S = !0,
                    Se(B);
                else {
                    var oe = r(m);
                    oe !== null && pe(N, oe.startTime - V)
                }
        }
        function B(V, oe) {
            S = !1,
            b && (b = !1,
            P(U),
            U = -1),
            E = !0;
            var G = x;
            try {
                for (j(oe),
                y = r(h); y !== null && (!(y.expirationTime > oe) || V && !be()); ) {
                    var R = y.callback;
                    if (typeof R == "function") {
                        y.callback = null,
                        x = y.priorityLevel;
                        var z = R(y.expirationTime <= oe);
                        oe = t.unstable_now(),
                        typeof z == "function" ? y.callback = z : y === r(h) && i(h),
                        j(oe)
                    } else
                        i(h);
                    y = r(h)
                }
                if (y !== null)
                    var ae = !0;
                else {
                    var le = r(m);
                    le !== null && pe(N, le.startTime - oe),
                    ae = !1
                }
                return ae
            } finally {
                y = null,
                x = G,
                E = !1
            }
        }
        var K = !1
          , Q = null
          , U = -1
          , he = 5
          , ee = -1;
        function be() {
            return !(t.unstable_now() - ee < he)
        }
        function Re() {
            if (Q !== null) {
                var V = t.unstable_now();
                ee = V;
                var oe = !0;
                try {
                    oe = Q(!0, V)
                } finally {
                    oe ? Oe() : (K = !1,
                    Q = null)
                }
            } else
                K = !1
        }
        var Oe;
        if (typeof F == "function")
            Oe = function() {
                F(Re)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var De = new MessageChannel
              , Ge = De.port2;
            De.port1.onmessage = Re,
            Oe = function() {
                Ge.postMessage(null)
            }
        } else
            Oe = function() {
                k(Re, 0)
            }
            ;
        function Se(V) {
            Q = V,
            K || (K = !0,
            Oe())
        }
        function pe(V, oe) {
            U = k(function() {
                V(t.unstable_now())
            }, oe)
        }
        t.unstable_IdlePriority = 5,
        t.unstable_ImmediatePriority = 1,
        t.unstable_LowPriority = 4,
        t.unstable_NormalPriority = 3,
        t.unstable_Profiling = null,
        t.unstable_UserBlockingPriority = 2,
        t.unstable_cancelCallback = function(V) {
            V.callback = null
        }
        ,
        t.unstable_continueExecution = function() {
            S || E || (S = !0,
            Se(B))
        }
        ,
        t.unstable_forceFrameRate = function(V) {
            0 > V || 125 < V ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : he = 0 < V ? Math.floor(1e3 / V) : 5
        }
        ,
        t.unstable_getCurrentPriorityLevel = function() {
            return x
        }
        ,
        t.unstable_getFirstCallbackNode = function() {
            return r(h)
        }
        ,
        t.unstable_next = function(V) {
            switch (x) {
            case 1:
            case 2:
            case 3:
                var oe = 3;
                break;
            default:
                oe = x
            }
            var G = x;
            x = oe;
            try {
                return V()
            } finally {
                x = G
            }
        }
        ,
        t.unstable_pauseExecution = function() {}
        ,
        t.unstable_requestPaint = function() {}
        ,
        t.unstable_runWithPriority = function(V, oe) {
            switch (V) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                V = 3
            }
            var G = x;
            x = V;
            try {
                return oe()
            } finally {
                x = G
            }
        }
        ,
        t.unstable_scheduleCallback = function(V, oe, G) {
            var R = t.unstable_now();
            switch (typeof G == "object" && G !== null ? (G = G.delay,
            G = typeof G == "number" && 0 < G ? R + G : R) : G = R,
            V) {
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
                z = 5e3
            }
            return z = G + z,
            V = {
                id: g++,
                callback: oe,
                priorityLevel: V,
                startTime: G,
                expirationTime: z,
                sortIndex: -1
            },
            G > R ? (V.sortIndex = G,
            e(m, V),
            r(h) === null && V === r(m) && (b ? (P(U),
            U = -1) : b = !0,
            pe(N, G - R))) : (V.sortIndex = z,
            e(h, V),
            S || E || (S = !0,
            Se(B))),
            V
        }
        ,
        t.unstable_shouldYield = be,
        t.unstable_wrapCallback = function(V) {
            var oe = x;
            return function() {
                var G = x;
                x = oe;
                try {
                    return V.apply(this, arguments)
                } finally {
                    x = G
                }
            }
        }
    }
    )(Wc)),
    Wc
}
var cg;
function ib() {
    return cg || (cg = 1,
    qc.exports = sb()),
    qc.exports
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
var dg;
function ob() {
    if (dg)
        return Nt;
    dg = 1;
    var t = pf()
      , e = ib();
    function r(n) {
        for (var s = "https://reactjs.org/docs/error-decoder.html?invariant=" + n, o = 1; o < arguments.length; o++)
            s += "&args[]=" + encodeURIComponent(arguments[o]);
        return "Minified React error #" + n + "; visit " + s + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    var i = new Set
      , a = {};
    function u(n, s) {
        c(n, s),
        c(n + "Capture", s)
    }
    function c(n, s) {
        for (a[n] = s,
        n = 0; n < s.length; n++)
            i.add(s[n])
    }
    var f = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , h = Object.prototype.hasOwnProperty
      , m = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
      , g = {}
      , y = {};
    function x(n) {
        return h.call(y, n) ? !0 : h.call(g, n) ? !1 : m.test(n) ? y[n] = !0 : (g[n] = !0,
        !1)
    }
    function E(n, s, o, l) {
        if (o !== null && o.type === 0)
            return !1;
        switch (typeof s) {
        case "function":
        case "symbol":
            return !0;
        case "boolean":
            return l ? !1 : o !== null ? !o.acceptsBooleans : (n = n.toLowerCase().slice(0, 5),
            n !== "data-" && n !== "aria-");
        default:
            return !1
        }
    }
    function S(n, s, o, l) {
        if (s === null || typeof s > "u" || E(n, s, o, l))
            return !0;
        if (l)
            return !1;
        if (o !== null)
            switch (o.type) {
            case 3:
                return !s;
            case 4:
                return s === !1;
            case 5:
                return isNaN(s);
            case 6:
                return isNaN(s) || 1 > s
            }
        return !1
    }
    function b(n, s, o, l, d, p, v) {
        this.acceptsBooleans = s === 2 || s === 3 || s === 4,
        this.attributeName = l,
        this.attributeNamespace = d,
        this.mustUseProperty = o,
        this.propertyName = n,
        this.type = s,
        this.sanitizeURL = p,
        this.removeEmptyString = v
    }
    var k = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n) {
        k[n] = new b(n,0,!1,n,null,!1,!1)
    }),
    [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(n) {
        var s = n[0];
        k[s] = new b(s,1,!1,n[1],null,!1,!1)
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(n) {
        k[n] = new b(n,2,!1,n.toLowerCase(),null,!1,!1)
    }),
    ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(n) {
        k[n] = new b(n,2,!1,n,null,!1,!1)
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n) {
        k[n] = new b(n,3,!1,n.toLowerCase(),null,!1,!1)
    }),
    ["checked", "multiple", "muted", "selected"].forEach(function(n) {
        k[n] = new b(n,3,!0,n,null,!1,!1)
    }),
    ["capture", "download"].forEach(function(n) {
        k[n] = new b(n,4,!1,n,null,!1,!1)
    }),
    ["cols", "rows", "size", "span"].forEach(function(n) {
        k[n] = new b(n,6,!1,n,null,!1,!1)
    }),
    ["rowSpan", "start"].forEach(function(n) {
        k[n] = new b(n,5,!1,n.toLowerCase(),null,!1,!1)
    });
    var P = /[\-:]([a-z])/g;
    function F(n) {
        return n[1].toUpperCase()
    }
    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n) {
        var s = n.replace(P, F);
        k[s] = new b(s,1,!1,n,null,!1,!1)
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
        var s = n.replace(P, F);
        k[s] = new b(s,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)
    }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
        var s = n.replace(P, F);
        k[s] = new b(s,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)
    }),
    ["tabIndex", "crossOrigin"].forEach(function(n) {
        k[n] = new b(n,1,!1,n.toLowerCase(),null,!1,!1)
    }),
    k.xlinkHref = new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),
    ["src", "href", "action", "formAction"].forEach(function(n) {
        k[n] = new b(n,1,!1,n.toLowerCase(),null,!0,!0)
    });
    function j(n, s, o, l) {
        var d = k.hasOwnProperty(s) ? k[s] : null;
        (d !== null ? d.type !== 0 : l || !(2 < s.length) || s[0] !== "o" && s[0] !== "O" || s[1] !== "n" && s[1] !== "N") && (S(s, o, d, l) && (o = null),
        l || d === null ? x(s) && (o === null ? n.removeAttribute(s) : n.setAttribute(s, "" + o)) : d.mustUseProperty ? n[d.propertyName] = o === null ? d.type === 3 ? !1 : "" : o : (s = d.attributeName,
        l = d.attributeNamespace,
        o === null ? n.removeAttribute(s) : (d = d.type,
        o = d === 3 || d === 4 && o === !0 ? "" : "" + o,
        l ? n.setAttributeNS(l, s, o) : n.setAttribute(s, o))))
    }
    var N = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
      , B = Symbol.for("react.element")
      , K = Symbol.for("react.portal")
      , Q = Symbol.for("react.fragment")
      , U = Symbol.for("react.strict_mode")
      , he = Symbol.for("react.profiler")
      , ee = Symbol.for("react.provider")
      , be = Symbol.for("react.context")
      , Re = Symbol.for("react.forward_ref")
      , Oe = Symbol.for("react.suspense")
      , De = Symbol.for("react.suspense_list")
      , Ge = Symbol.for("react.memo")
      , Se = Symbol.for("react.lazy")
      , pe = Symbol.for("react.offscreen")
      , V = Symbol.iterator;
    function oe(n) {
        return n === null || typeof n != "object" ? null : (n = V && n[V] || n["@@iterator"],
        typeof n == "function" ? n : null)
    }
    var G = Object.assign, R;
    function z(n) {
        if (R === void 0)
            try {
                throw Error()
            } catch (o) {
                var s = o.stack.trim().match(/\n( *(at )?)/);
                R = s && s[1] || ""
            }
        return `
` + R + n
    }
    var ae = !1;
    function le(n, s) {
        if (!n || ae)
            return "";
        ae = !0;
        var o = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            if (s)
                if (s = function() {
                    throw Error()
                }
                ,
                Object.defineProperty(s.prototype, "props", {
                    set: function() {
                        throw Error()
                    }
                }),
                typeof Reflect == "object" && Reflect.construct) {
                    try {
                        Reflect.construct(s, [])
                    } catch (D) {
                        var l = D
                    }
                    Reflect.construct(n, [], s)
                } else {
                    try {
                        s.call()
                    } catch (D) {
                        l = D
                    }
                    n.call(s.prototype)
                }
            else {
                try {
                    throw Error()
                } catch (D) {
                    l = D
                }
                n()
            }
        } catch (D) {
            if (D && l && typeof D.stack == "string") {
                for (var d = D.stack.split(`
`), p = l.stack.split(`
`), v = d.length - 1, T = p.length - 1; 1 <= v && 0 <= T && d[v] !== p[T]; )
                    T--;
                for (; 1 <= v && 0 <= T; v--,
                T--)
                    if (d[v] !== p[T]) {
                        if (v !== 1 || T !== 1)
                            do
                                if (v--,
                                T--,
                                0 > T || d[v] !== p[T]) {
                                    var C = `
` + d[v].replace(" at new ", " at ");
                                    return n.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", n.displayName)),
                                    C
                                }
                            while (1 <= v && 0 <= T);
                        break
                    }
            }
        } finally {
            ae = !1,
            Error.prepareStackTrace = o
        }
        return (n = n ? n.displayName || n.name : "") ? z(n) : ""
    }
    function ve(n) {
        switch (n.tag) {
        case 5:
            return z(n.type);
        case 16:
            return z("Lazy");
        case 13:
            return z("Suspense");
        case 19:
            return z("SuspenseList");
        case 0:
        case 2:
        case 15:
            return n = le(n.type, !1),
            n;
        case 11:
            return n = le(n.type.render, !1),
            n;
        case 1:
            return n = le(n.type, !0),
            n;
        default:
            return ""
        }
    }
    function ke(n) {
        if (n == null)
            return null;
        if (typeof n == "function")
            return n.displayName || n.name || null;
        if (typeof n == "string")
            return n;
        switch (n) {
        case Q:
            return "Fragment";
        case K:
            return "Portal";
        case he:
            return "Profiler";
        case U:
            return "StrictMode";
        case Oe:
            return "Suspense";
        case De:
            return "SuspenseList"
        }
        if (typeof n == "object")
            switch (n.$$typeof) {
            case be:
                return (n.displayName || "Context") + ".Consumer";
            case ee:
                return (n._context.displayName || "Context") + ".Provider";
            case Re:
                var s = n.render;
                return n = n.displayName,
                n || (n = s.displayName || s.name || "",
                n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"),
                n;
            case Ge:
                return s = n.displayName || null,
                s !== null ? s : ke(n.type) || "Memo";
            case Se:
                s = n._payload,
                n = n._init;
                try {
                    return ke(n(s))
                } catch {}
            }
        return null
    }
    function ge(n) {
        var s = n.type;
        switch (n.tag) {
        case 24:
            return "Cache";
        case 9:
            return (s.displayName || "Context") + ".Consumer";
        case 10:
            return (s._context.displayName || "Context") + ".Provider";
        case 18:
            return "DehydratedFragment";
        case 11:
            return n = s.render,
            n = n.displayName || n.name || "",
            s.displayName || (n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef");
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
            return ke(s);
        case 8:
            return s === U ? "StrictMode" : "Mode";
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
            if (typeof s == "function")
                return s.displayName || s.name || null;
            if (typeof s == "string")
                return s
        }
        return null
    }
    function _e(n) {
        switch (typeof n) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return n;
        case "object":
            return n;
        default:
            return ""
        }
    }
    function je(n) {
        var s = n.type;
        return (n = n.nodeName) && n.toLowerCase() === "input" && (s === "checkbox" || s === "radio")
    }
    function it(n) {
        var s = je(n) ? "checked" : "value"
          , o = Object.getOwnPropertyDescriptor(n.constructor.prototype, s)
          , l = "" + n[s];
        if (!n.hasOwnProperty(s) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
            var d = o.get
              , p = o.set;
            return Object.defineProperty(n, s, {
                configurable: !0,
                get: function() {
                    return d.call(this)
                },
                set: function(v) {
                    l = "" + v,
                    p.call(this, v)
                }
            }),
            Object.defineProperty(n, s, {
                enumerable: o.enumerable
            }),
            {
                getValue: function() {
                    return l
                },
                setValue: function(v) {
                    l = "" + v
                },
                stopTracking: function() {
                    n._valueTracker = null,
                    delete n[s]
                }
            }
        }
    }
    function $n(n) {
        n._valueTracker || (n._valueTracker = it(n))
    }
    function Cr(n) {
        if (!n)
            return !1;
        var s = n._valueTracker;
        if (!s)
            return !0;
        var o = s.getValue()
          , l = "";
        return n && (l = je(n) ? n.checked ? "true" : "false" : n.value),
        n = l,
        n !== o ? (s.setValue(n),
        !0) : !1
    }
    function Io(n) {
        if (n = n || (typeof document < "u" ? document : void 0),
        typeof n > "u")
            return null;
        try {
            return n.activeElement || n.body
        } catch {
            return n.body
        }
    }
    function Ql(n, s) {
        var o = s.checked;
        return G({}, s, {
            defaultChecked: void 0,
            defaultValue: void 0,
            value: void 0,
            checked: o ?? n._wrapperState.initialChecked
        })
    }
    function dh(n, s) {
        var o = s.defaultValue == null ? "" : s.defaultValue
          , l = s.checked != null ? s.checked : s.defaultChecked;
        o = _e(s.value != null ? s.value : o),
        n._wrapperState = {
            initialChecked: l,
            initialValue: o,
            controlled: s.type === "checkbox" || s.type === "radio" ? s.checked != null : s.value != null
        }
    }
    function fh(n, s) {
        s = s.checked,
        s != null && j(n, "checked", s, !1)
    }
    function Gl(n, s) {
        fh(n, s);
        var o = _e(s.value)
          , l = s.type;
        if (o != null)
            l === "number" ? (o === 0 && n.value === "" || n.value != o) && (n.value = "" + o) : n.value !== "" + o && (n.value = "" + o);
        else if (l === "submit" || l === "reset") {
            n.removeAttribute("value");
            return
        }
        s.hasOwnProperty("value") ? Xl(n, s.type, o) : s.hasOwnProperty("defaultValue") && Xl(n, s.type, _e(s.defaultValue)),
        s.checked == null && s.defaultChecked != null && (n.defaultChecked = !!s.defaultChecked)
    }
    function hh(n, s, o) {
        if (s.hasOwnProperty("value") || s.hasOwnProperty("defaultValue")) {
            var l = s.type;
            if (!(l !== "submit" && l !== "reset" || s.value !== void 0 && s.value !== null))
                return;
            s = "" + n._wrapperState.initialValue,
            o || s === n.value || (n.value = s),
            n.defaultValue = s
        }
        o = n.name,
        o !== "" && (n.name = ""),
        n.defaultChecked = !!n._wrapperState.initialChecked,
        o !== "" && (n.name = o)
    }
    function Xl(n, s, o) {
        (s !== "number" || Io(n.ownerDocument) !== n) && (o == null ? n.defaultValue = "" + n._wrapperState.initialValue : n.defaultValue !== "" + o && (n.defaultValue = "" + o))
    }
    var ci = Array.isArray;
    function as(n, s, o, l) {
        if (n = n.options,
        s) {
            s = {};
            for (var d = 0; d < o.length; d++)
                s["$" + o[d]] = !0;
            for (o = 0; o < n.length; o++)
                d = s.hasOwnProperty("$" + n[o].value),
                n[o].selected !== d && (n[o].selected = d),
                d && l && (n[o].defaultSelected = !0)
        } else {
            for (o = "" + _e(o),
            s = null,
            d = 0; d < n.length; d++) {
                if (n[d].value === o) {
                    n[d].selected = !0,
                    l && (n[d].defaultSelected = !0);
                    return
                }
                s !== null || n[d].disabled || (s = n[d])
            }
            s !== null && (s.selected = !0)
        }
    }
    function Yl(n, s) {
        if (s.dangerouslySetInnerHTML != null)
            throw Error(r(91));
        return G({}, s, {
            value: void 0,
            defaultValue: void 0,
            children: "" + n._wrapperState.initialValue
        })
    }
    function ph(n, s) {
        var o = s.value;
        if (o == null) {
            if (o = s.children,
            s = s.defaultValue,
            o != null) {
                if (s != null)
                    throw Error(r(92));
                if (ci(o)) {
                    if (1 < o.length)
                        throw Error(r(93));
                    o = o[0]
                }
                s = o
            }
            s == null && (s = ""),
            o = s
        }
        n._wrapperState = {
            initialValue: _e(o)
        }
    }
    function mh(n, s) {
        var o = _e(s.value)
          , l = _e(s.defaultValue);
        o != null && (o = "" + o,
        o !== n.value && (n.value = o),
        s.defaultValue == null && n.defaultValue !== o && (n.defaultValue = o)),
        l != null && (n.defaultValue = "" + l)
    }
    function gh(n) {
        var s = n.textContent;
        s === n._wrapperState.initialValue && s !== "" && s !== null && (n.value = s)
    }
    function yh(n) {
        switch (n) {
        case "svg":
            return "http://www.w3.org/2000/svg";
        case "math":
            return "http://www.w3.org/1998/Math/MathML";
        default:
            return "http://www.w3.org/1999/xhtml"
        }
    }
    function Jl(n, s) {
        return n == null || n === "http://www.w3.org/1999/xhtml" ? yh(s) : n === "http://www.w3.org/2000/svg" && s === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n
    }
    var Vo, vh = (function(n) {
        return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(s, o, l, d) {
            MSApp.execUnsafeLocalFunction(function() {
                return n(s, o, l, d)
            })
        }
        : n
    }
    )(function(n, s) {
        if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in n)
            n.innerHTML = s;
        else {
            for (Vo = Vo || document.createElement("div"),
            Vo.innerHTML = "<svg>" + s.valueOf().toString() + "</svg>",
            s = Vo.firstChild; n.firstChild; )
                n.removeChild(n.firstChild);
            for (; s.firstChild; )
                n.appendChild(s.firstChild)
        }
    });
    function di(n, s) {
        if (s) {
            var o = n.firstChild;
            if (o && o === n.lastChild && o.nodeType === 3) {
                o.nodeValue = s;
                return
            }
        }
        n.textContent = s
    }
    var fi = {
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
    }
      , n1 = ["Webkit", "ms", "Moz", "O"];
    Object.keys(fi).forEach(function(n) {
        n1.forEach(function(s) {
            s = s + n.charAt(0).toUpperCase() + n.substring(1),
            fi[s] = fi[n]
        })
    });
    function wh(n, s, o) {
        return s == null || typeof s == "boolean" || s === "" ? "" : o || typeof s != "number" || s === 0 || fi.hasOwnProperty(n) && fi[n] ? ("" + s).trim() : s + "px"
    }
    function xh(n, s) {
        n = n.style;
        for (var o in s)
            if (s.hasOwnProperty(o)) {
                var l = o.indexOf("--") === 0
                  , d = wh(o, s[o], l);
                o === "float" && (o = "cssFloat"),
                l ? n.setProperty(o, d) : n[o] = d
            }
    }
    var r1 = G({
        menuitem: !0
    }, {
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
        wbr: !0
    });
    function Zl(n, s) {
        if (s) {
            if (r1[n] && (s.children != null || s.dangerouslySetInnerHTML != null))
                throw Error(r(137, n));
            if (s.dangerouslySetInnerHTML != null) {
                if (s.children != null)
                    throw Error(r(60));
                if (typeof s.dangerouslySetInnerHTML != "object" || !("__html"in s.dangerouslySetInnerHTML))
                    throw Error(r(61))
            }
            if (s.style != null && typeof s.style != "object")
                throw Error(r(62))
        }
    }
    function eu(n, s) {
        if (n.indexOf("-") === -1)
            return typeof s.is == "string";
        switch (n) {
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
            return !0
        }
    }
    var tu = null;
    function nu(n) {
        return n = n.target || n.srcElement || window,
        n.correspondingUseElement && (n = n.correspondingUseElement),
        n.nodeType === 3 ? n.parentNode : n
    }
    var ru = null
      , ls = null
      , us = null;
    function Sh(n) {
        if (n = Mi(n)) {
            if (typeof ru != "function")
                throw Error(r(280));
            var s = n.stateNode;
            s && (s = la(s),
            ru(n.stateNode, n.type, s))
        }
    }
    function bh(n) {
        ls ? us ? us.push(n) : us = [n] : ls = n
    }
    function kh() {
        if (ls) {
            var n = ls
              , s = us;
            if (us = ls = null,
            Sh(n),
            s)
                for (n = 0; n < s.length; n++)
                    Sh(s[n])
        }
    }
    function Eh(n, s) {
        return n(s)
    }
    function Th() {}
    var su = !1;
    function Ch(n, s, o) {
        if (su)
            return n(s, o);
        su = !0;
        try {
            return Eh(n, s, o)
        } finally {
            su = !1,
            (ls !== null || us !== null) && (Th(),
            kh())
        }
    }
    function hi(n, s) {
        var o = n.stateNode;
        if (o === null)
            return null;
        var l = la(o);
        if (l === null)
            return null;
        o = l[s];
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
            (l = !l.disabled) || (n = n.type,
            l = !(n === "button" || n === "input" || n === "select" || n === "textarea")),
            n = !l;
            break e;
        default:
            n = !1
        }
        if (n)
            return null;
        if (o && typeof o != "function")
            throw Error(r(231, s, typeof o));
        return o
    }
    var iu = !1;
    if (f)
        try {
            var pi = {};
            Object.defineProperty(pi, "passive", {
                get: function() {
                    iu = !0
                }
            }),
            window.addEventListener("test", pi, pi),
            window.removeEventListener("test", pi, pi)
        } catch {
            iu = !1
        }
    function s1(n, s, o, l, d, p, v, T, C) {
        var D = Array.prototype.slice.call(arguments, 3);
        try {
            s.apply(o, D)
        } catch (H) {
            this.onError(H)
        }
    }
    var mi = !1
      , Bo = null
      , Uo = !1
      , ou = null
      , i1 = {
        onError: function(n) {
            mi = !0,
            Bo = n
        }
    };
    function o1(n, s, o, l, d, p, v, T, C) {
        mi = !1,
        Bo = null,
        s1.apply(i1, arguments)
    }
    function a1(n, s, o, l, d, p, v, T, C) {
        if (o1.apply(this, arguments),
        mi) {
            if (mi) {
                var D = Bo;
                mi = !1,
                Bo = null
            } else
                throw Error(r(198));
            Uo || (Uo = !0,
            ou = D)
        }
    }
    function Pr(n) {
        var s = n
          , o = n;
        if (n.alternate)
            for (; s.return; )
                s = s.return;
        else {
            n = s;
            do
                s = n,
                (s.flags & 4098) !== 0 && (o = s.return),
                n = s.return;
            while (n)
        }
        return s.tag === 3 ? o : null
    }
    function Ph(n) {
        if (n.tag === 13) {
            var s = n.memoizedState;
            if (s === null && (n = n.alternate,
            n !== null && (s = n.memoizedState)),
            s !== null)
                return s.dehydrated
        }
        return null
    }
    function _h(n) {
        if (Pr(n) !== n)
            throw Error(r(188))
    }
    function l1(n) {
        var s = n.alternate;
        if (!s) {
            if (s = Pr(n),
            s === null)
                throw Error(r(188));
            return s !== n ? null : n
        }
        for (var o = n, l = s; ; ) {
            var d = o.return;
            if (d === null)
                break;
            var p = d.alternate;
            if (p === null) {
                if (l = d.return,
                l !== null) {
                    o = l;
                    continue
                }
                break
            }
            if (d.child === p.child) {
                for (p = d.child; p; ) {
                    if (p === o)
                        return _h(d),
                        n;
                    if (p === l)
                        return _h(d),
                        s;
                    p = p.sibling
                }
                throw Error(r(188))
            }
            if (o.return !== l.return)
                o = d,
                l = p;
            else {
                for (var v = !1, T = d.child; T; ) {
                    if (T === o) {
                        v = !0,
                        o = d,
                        l = p;
                        break
                    }
                    if (T === l) {
                        v = !0,
                        l = d,
                        o = p;
                        break
                    }
                    T = T.sibling
                }
                if (!v) {
                    for (T = p.child; T; ) {
                        if (T === o) {
                            v = !0,
                            o = p,
                            l = d;
                            break
                        }
                        if (T === l) {
                            v = !0,
                            l = p,
                            o = d;
                            break
                        }
                        T = T.sibling
                    }
                    if (!v)
                        throw Error(r(189))
                }
            }
            if (o.alternate !== l)
                throw Error(r(190))
        }
        if (o.tag !== 3)
            throw Error(r(188));
        return o.stateNode.current === o ? n : s
    }
    function Ah(n) {
        return n = l1(n),
        n !== null ? Rh(n) : null
    }
    function Rh(n) {
        if (n.tag === 5 || n.tag === 6)
            return n;
        for (n = n.child; n !== null; ) {
            var s = Rh(n);
            if (s !== null)
                return s;
            n = n.sibling
        }
        return null
    }
    var Nh = e.unstable_scheduleCallback
      , Oh = e.unstable_cancelCallback
      , u1 = e.unstable_shouldYield
      , c1 = e.unstable_requestPaint
      , Xe = e.unstable_now
      , d1 = e.unstable_getCurrentPriorityLevel
      , au = e.unstable_ImmediatePriority
      , jh = e.unstable_UserBlockingPriority
      , zo = e.unstable_NormalPriority
      , f1 = e.unstable_LowPriority
      , Mh = e.unstable_IdlePriority
      , $o = null
      , hn = null;
    function h1(n) {
        if (hn && typeof hn.onCommitFiberRoot == "function")
            try {
                hn.onCommitFiberRoot($o, n, void 0, (n.current.flags & 128) === 128)
            } catch {}
    }
    var en = Math.clz32 ? Math.clz32 : g1
      , p1 = Math.log
      , m1 = Math.LN2;
    function g1(n) {
        return n >>>= 0,
        n === 0 ? 32 : 31 - (p1(n) / m1 | 0) | 0
    }
    var Ho = 64
      , qo = 4194304;
    function gi(n) {
        switch (n & -n) {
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
            return n & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return n & 130023424;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 1073741824;
        default:
            return n
        }
    }
    function Wo(n, s) {
        var o = n.pendingLanes;
        if (o === 0)
            return 0;
        var l = 0
          , d = n.suspendedLanes
          , p = n.pingedLanes
          , v = o & 268435455;
        if (v !== 0) {
            var T = v & ~d;
            T !== 0 ? l = gi(T) : (p &= v,
            p !== 0 && (l = gi(p)))
        } else
            v = o & ~d,
            v !== 0 ? l = gi(v) : p !== 0 && (l = gi(p));
        if (l === 0)
            return 0;
        if (s !== 0 && s !== l && (s & d) === 0 && (d = l & -l,
        p = s & -s,
        d >= p || d === 16 && (p & 4194240) !== 0))
            return s;
        if ((l & 4) !== 0 && (l |= o & 16),
        s = n.entangledLanes,
        s !== 0)
            for (n = n.entanglements,
            s &= l; 0 < s; )
                o = 31 - en(s),
                d = 1 << o,
                l |= n[o],
                s &= ~d;
        return l
    }
    function y1(n, s) {
        switch (n) {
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
            return -1
        }
    }
    function v1(n, s) {
        for (var o = n.suspendedLanes, l = n.pingedLanes, d = n.expirationTimes, p = n.pendingLanes; 0 < p; ) {
            var v = 31 - en(p)
              , T = 1 << v
              , C = d[v];
            C === -1 ? ((T & o) === 0 || (T & l) !== 0) && (d[v] = y1(T, s)) : C <= s && (n.expiredLanes |= T),
            p &= ~T
        }
    }
    function lu(n) {
        return n = n.pendingLanes & -1073741825,
        n !== 0 ? n : n & 1073741824 ? 1073741824 : 0
    }
    function Lh() {
        var n = Ho;
        return Ho <<= 1,
        (Ho & 4194240) === 0 && (Ho = 64),
        n
    }
    function uu(n) {
        for (var s = [], o = 0; 31 > o; o++)
            s.push(n);
        return s
    }
    function yi(n, s, o) {
        n.pendingLanes |= s,
        s !== 536870912 && (n.suspendedLanes = 0,
        n.pingedLanes = 0),
        n = n.eventTimes,
        s = 31 - en(s),
        n[s] = o
    }
    function w1(n, s) {
        var o = n.pendingLanes & ~s;
        n.pendingLanes = s,
        n.suspendedLanes = 0,
        n.pingedLanes = 0,
        n.expiredLanes &= s,
        n.mutableReadLanes &= s,
        n.entangledLanes &= s,
        s = n.entanglements;
        var l = n.eventTimes;
        for (n = n.expirationTimes; 0 < o; ) {
            var d = 31 - en(o)
              , p = 1 << d;
            s[d] = 0,
            l[d] = -1,
            n[d] = -1,
            o &= ~p
        }
    }
    function cu(n, s) {
        var o = n.entangledLanes |= s;
        for (n = n.entanglements; o; ) {
            var l = 31 - en(o)
              , d = 1 << l;
            d & s | n[l] & s && (n[l] |= s),
            o &= ~d
        }
    }
    var Me = 0;
    function Dh(n) {
        return n &= -n,
        1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1
    }
    var Fh, du, Ih, Vh, Bh, fu = !1, Ko = [], Hn = null, qn = null, Wn = null, vi = new Map, wi = new Map, Kn = [], x1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
    function Uh(n, s) {
        switch (n) {
        case "focusin":
        case "focusout":
            Hn = null;
            break;
        case "dragenter":
        case "dragleave":
            qn = null;
            break;
        case "mouseover":
        case "mouseout":
            Wn = null;
            break;
        case "pointerover":
        case "pointerout":
            vi.delete(s.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            wi.delete(s.pointerId)
        }
    }
    function xi(n, s, o, l, d, p) {
        return n === null || n.nativeEvent !== p ? (n = {
            blockedOn: s,
            domEventName: o,
            eventSystemFlags: l,
            nativeEvent: p,
            targetContainers: [d]
        },
        s !== null && (s = Mi(s),
        s !== null && du(s)),
        n) : (n.eventSystemFlags |= l,
        s = n.targetContainers,
        d !== null && s.indexOf(d) === -1 && s.push(d),
        n)
    }
    function S1(n, s, o, l, d) {
        switch (s) {
        case "focusin":
            return Hn = xi(Hn, n, s, o, l, d),
            !0;
        case "dragenter":
            return qn = xi(qn, n, s, o, l, d),
            !0;
        case "mouseover":
            return Wn = xi(Wn, n, s, o, l, d),
            !0;
        case "pointerover":
            var p = d.pointerId;
            return vi.set(p, xi(vi.get(p) || null, n, s, o, l, d)),
            !0;
        case "gotpointercapture":
            return p = d.pointerId,
            wi.set(p, xi(wi.get(p) || null, n, s, o, l, d)),
            !0
        }
        return !1
    }
    function zh(n) {
        var s = _r(n.target);
        if (s !== null) {
            var o = Pr(s);
            if (o !== null) {
                if (s = o.tag,
                s === 13) {
                    if (s = Ph(o),
                    s !== null) {
                        n.blockedOn = s,
                        Bh(n.priority, function() {
                            Ih(o)
                        });
                        return
                    }
                } else if (s === 3 && o.stateNode.current.memoizedState.isDehydrated) {
                    n.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
                    return
                }
            }
        }
        n.blockedOn = null
    }
    function Qo(n) {
        if (n.blockedOn !== null)
            return !1;
        for (var s = n.targetContainers; 0 < s.length; ) {
            var o = pu(n.domEventName, n.eventSystemFlags, s[0], n.nativeEvent);
            if (o === null) {
                o = n.nativeEvent;
                var l = new o.constructor(o.type,o);
                tu = l,
                o.target.dispatchEvent(l),
                tu = null
            } else
                return s = Mi(o),
                s !== null && du(s),
                n.blockedOn = o,
                !1;
            s.shift()
        }
        return !0
    }
    function $h(n, s, o) {
        Qo(n) && o.delete(s)
    }
    function b1() {
        fu = !1,
        Hn !== null && Qo(Hn) && (Hn = null),
        qn !== null && Qo(qn) && (qn = null),
        Wn !== null && Qo(Wn) && (Wn = null),
        vi.forEach($h),
        wi.forEach($h)
    }
    function Si(n, s) {
        n.blockedOn === s && (n.blockedOn = null,
        fu || (fu = !0,
        e.unstable_scheduleCallback(e.unstable_NormalPriority, b1)))
    }
    function bi(n) {
        function s(d) {
            return Si(d, n)
        }
        if (0 < Ko.length) {
            Si(Ko[0], n);
            for (var o = 1; o < Ko.length; o++) {
                var l = Ko[o];
                l.blockedOn === n && (l.blockedOn = null)
            }
        }
        for (Hn !== null && Si(Hn, n),
        qn !== null && Si(qn, n),
        Wn !== null && Si(Wn, n),
        vi.forEach(s),
        wi.forEach(s),
        o = 0; o < Kn.length; o++)
            l = Kn[o],
            l.blockedOn === n && (l.blockedOn = null);
        for (; 0 < Kn.length && (o = Kn[0],
        o.blockedOn === null); )
            zh(o),
            o.blockedOn === null && Kn.shift()
    }
    var cs = N.ReactCurrentBatchConfig
      , Go = !0;
    function k1(n, s, o, l) {
        var d = Me
          , p = cs.transition;
        cs.transition = null;
        try {
            Me = 1,
            hu(n, s, o, l)
        } finally {
            Me = d,
            cs.transition = p
        }
    }
    function E1(n, s, o, l) {
        var d = Me
          , p = cs.transition;
        cs.transition = null;
        try {
            Me = 4,
            hu(n, s, o, l)
        } finally {
            Me = d,
            cs.transition = p
        }
    }
    function hu(n, s, o, l) {
        if (Go) {
            var d = pu(n, s, o, l);
            if (d === null)
                Nu(n, s, l, Xo, o),
                Uh(n, l);
            else if (S1(d, n, s, o, l))
                l.stopPropagation();
            else if (Uh(n, l),
            s & 4 && -1 < x1.indexOf(n)) {
                for (; d !== null; ) {
                    var p = Mi(d);
                    if (p !== null && Fh(p),
                    p = pu(n, s, o, l),
                    p === null && Nu(n, s, l, Xo, o),
                    p === d)
                        break;
                    d = p
                }
                d !== null && l.stopPropagation()
            } else
                Nu(n, s, l, null, o)
        }
    }
    var Xo = null;
    function pu(n, s, o, l) {
        if (Xo = null,
        n = nu(l),
        n = _r(n),
        n !== null)
            if (s = Pr(n),
            s === null)
                n = null;
            else if (o = s.tag,
            o === 13) {
                if (n = Ph(s),
                n !== null)
                    return n;
                n = null
            } else if (o === 3) {
                if (s.stateNode.current.memoizedState.isDehydrated)
                    return s.tag === 3 ? s.stateNode.containerInfo : null;
                n = null
            } else
                s !== n && (n = null);
        return Xo = n,
        null
    }
    function Hh(n) {
        switch (n) {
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
            switch (d1()) {
            case au:
                return 1;
            case jh:
                return 4;
            case zo:
            case f1:
                return 16;
            case Mh:
                return 536870912;
            default:
                return 16
            }
        default:
            return 16
        }
    }
    var Qn = null
      , mu = null
      , Yo = null;
    function qh() {
        if (Yo)
            return Yo;
        var n, s = mu, o = s.length, l, d = "value"in Qn ? Qn.value : Qn.textContent, p = d.length;
        for (n = 0; n < o && s[n] === d[n]; n++)
            ;
        var v = o - n;
        for (l = 1; l <= v && s[o - l] === d[p - l]; l++)
            ;
        return Yo = d.slice(n, 1 < l ? 1 - l : void 0)
    }
    function Jo(n) {
        var s = n.keyCode;
        return "charCode"in n ? (n = n.charCode,
        n === 0 && s === 13 && (n = 13)) : n = s,
        n === 10 && (n = 13),
        32 <= n || n === 13 ? n : 0
    }
    function Zo() {
        return !0
    }
    function Wh() {
        return !1
    }
    function Ft(n) {
        function s(o, l, d, p, v) {
            this._reactName = o,
            this._targetInst = d,
            this.type = l,
            this.nativeEvent = p,
            this.target = v,
            this.currentTarget = null;
            for (var T in n)
                n.hasOwnProperty(T) && (o = n[T],
                this[T] = o ? o(p) : p[T]);
            return this.isDefaultPrevented = (p.defaultPrevented != null ? p.defaultPrevented : p.returnValue === !1) ? Zo : Wh,
            this.isPropagationStopped = Wh,
            this
        }
        return G(s.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var o = this.nativeEvent;
                o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1),
                this.isDefaultPrevented = Zo)
            },
            stopPropagation: function() {
                var o = this.nativeEvent;
                o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0),
                this.isPropagationStopped = Zo)
            },
            persist: function() {},
            isPersistent: Zo
        }),
        s
    }
    var ds = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(n) {
            return n.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, gu = Ft(ds), ki = G({}, ds, {
        view: 0,
        detail: 0
    }), T1 = Ft(ki), yu, vu, Ei, ea = G({}, ki, {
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
        getModifierState: xu,
        button: 0,
        buttons: 0,
        relatedTarget: function(n) {
            return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget
        },
        movementX: function(n) {
            return "movementX"in n ? n.movementX : (n !== Ei && (Ei && n.type === "mousemove" ? (yu = n.screenX - Ei.screenX,
            vu = n.screenY - Ei.screenY) : vu = yu = 0,
            Ei = n),
            yu)
        },
        movementY: function(n) {
            return "movementY"in n ? n.movementY : vu
        }
    }), Kh = Ft(ea), C1 = G({}, ea, {
        dataTransfer: 0
    }), P1 = Ft(C1), _1 = G({}, ki, {
        relatedTarget: 0
    }), wu = Ft(_1), A1 = G({}, ds, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), R1 = Ft(A1), N1 = G({}, ds, {
        clipboardData: function(n) {
            return "clipboardData"in n ? n.clipboardData : window.clipboardData
        }
    }), O1 = Ft(N1), j1 = G({}, ds, {
        data: 0
    }), Qh = Ft(j1), M1 = {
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
    }, L1 = {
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
    }, D1 = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function F1(n) {
        var s = this.nativeEvent;
        return s.getModifierState ? s.getModifierState(n) : (n = D1[n]) ? !!s[n] : !1
    }
    function xu() {
        return F1
    }
    var I1 = G({}, ki, {
        key: function(n) {
            if (n.key) {
                var s = M1[n.key] || n.key;
                if (s !== "Unidentified")
                    return s
            }
            return n.type === "keypress" ? (n = Jo(n),
            n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? L1[n.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: xu,
        charCode: function(n) {
            return n.type === "keypress" ? Jo(n) : 0
        },
        keyCode: function(n) {
            return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0
        },
        which: function(n) {
            return n.type === "keypress" ? Jo(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0
        }
    })
      , V1 = Ft(I1)
      , B1 = G({}, ea, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , Gh = Ft(B1)
      , U1 = G({}, ki, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: xu
    })
      , z1 = Ft(U1)
      , $1 = G({}, ds, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , H1 = Ft($1)
      , q1 = G({}, ea, {
        deltaX: function(n) {
            return "deltaX"in n ? n.deltaX : "wheelDeltaX"in n ? -n.wheelDeltaX : 0
        },
        deltaY: function(n) {
            return "deltaY"in n ? n.deltaY : "wheelDeltaY"in n ? -n.wheelDeltaY : "wheelDelta"in n ? -n.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , W1 = Ft(q1)
      , K1 = [9, 13, 27, 32]
      , Su = f && "CompositionEvent"in window
      , Ti = null;
    f && "documentMode"in document && (Ti = document.documentMode);
    var Q1 = f && "TextEvent"in window && !Ti
      , Xh = f && (!Su || Ti && 8 < Ti && 11 >= Ti)
      , Yh = " "
      , Jh = !1;
    function Zh(n, s) {
        switch (n) {
        case "keyup":
            return K1.indexOf(s.keyCode) !== -1;
        case "keydown":
            return s.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function ep(n) {
        return n = n.detail,
        typeof n == "object" && "data"in n ? n.data : null
    }
    var fs = !1;
    function G1(n, s) {
        switch (n) {
        case "compositionend":
            return ep(s);
        case "keypress":
            return s.which !== 32 ? null : (Jh = !0,
            Yh);
        case "textInput":
            return n = s.data,
            n === Yh && Jh ? null : n;
        default:
            return null
        }
    }
    function X1(n, s) {
        if (fs)
            return n === "compositionend" || !Su && Zh(n, s) ? (n = qh(),
            Yo = mu = Qn = null,
            fs = !1,
            n) : null;
        switch (n) {
        case "paste":
            return null;
        case "keypress":
            if (!(s.ctrlKey || s.altKey || s.metaKey) || s.ctrlKey && s.altKey) {
                if (s.char && 1 < s.char.length)
                    return s.char;
                if (s.which)
                    return String.fromCharCode(s.which)
            }
            return null;
        case "compositionend":
            return Xh && s.locale !== "ko" ? null : s.data;
        default:
            return null
        }
    }
    var Y1 = {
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
        week: !0
    };
    function tp(n) {
        var s = n && n.nodeName && n.nodeName.toLowerCase();
        return s === "input" ? !!Y1[n.type] : s === "textarea"
    }
    function np(n, s, o, l) {
        bh(l),
        s = ia(s, "onChange"),
        0 < s.length && (o = new gu("onChange","change",null,o,l),
        n.push({
            event: o,
            listeners: s
        }))
    }
    var Ci = null
      , Pi = null;
    function J1(n) {
        xp(n, 0)
    }
    function ta(n) {
        var s = ys(n);
        if (Cr(s))
            return n
    }
    function Z1(n, s) {
        if (n === "change")
            return s
    }
    var rp = !1;
    if (f) {
        var bu;
        if (f) {
            var ku = "oninput"in document;
            if (!ku) {
                var sp = document.createElement("div");
                sp.setAttribute("oninput", "return;"),
                ku = typeof sp.oninput == "function"
            }
            bu = ku
        } else
            bu = !1;
        rp = bu && (!document.documentMode || 9 < document.documentMode)
    }
    function ip() {
        Ci && (Ci.detachEvent("onpropertychange", op),
        Pi = Ci = null)
    }
    function op(n) {
        if (n.propertyName === "value" && ta(Pi)) {
            var s = [];
            np(s, Pi, n, nu(n)),
            Ch(J1, s)
        }
    }
    function eS(n, s, o) {
        n === "focusin" ? (ip(),
        Ci = s,
        Pi = o,
        Ci.attachEvent("onpropertychange", op)) : n === "focusout" && ip()
    }
    function tS(n) {
        if (n === "selectionchange" || n === "keyup" || n === "keydown")
            return ta(Pi)
    }
    function nS(n, s) {
        if (n === "click")
            return ta(s)
    }
    function rS(n, s) {
        if (n === "input" || n === "change")
            return ta(s)
    }
    function sS(n, s) {
        return n === s && (n !== 0 || 1 / n === 1 / s) || n !== n && s !== s
    }
    var tn = typeof Object.is == "function" ? Object.is : sS;
    function _i(n, s) {
        if (tn(n, s))
            return !0;
        if (typeof n != "object" || n === null || typeof s != "object" || s === null)
            return !1;
        var o = Object.keys(n)
          , l = Object.keys(s);
        if (o.length !== l.length)
            return !1;
        for (l = 0; l < o.length; l++) {
            var d = o[l];
            if (!h.call(s, d) || !tn(n[d], s[d]))
                return !1
        }
        return !0
    }
    function ap(n) {
        for (; n && n.firstChild; )
            n = n.firstChild;
        return n
    }
    function lp(n, s) {
        var o = ap(n);
        n = 0;
        for (var l; o; ) {
            if (o.nodeType === 3) {
                if (l = n + o.textContent.length,
                n <= s && l >= s)
                    return {
                        node: o,
                        offset: s - n
                    };
                n = l
            }
            e: {
                for (; o; ) {
                    if (o.nextSibling) {
                        o = o.nextSibling;
                        break e
                    }
                    o = o.parentNode
                }
                o = void 0
            }
            o = ap(o)
        }
    }
    function up(n, s) {
        return n && s ? n === s ? !0 : n && n.nodeType === 3 ? !1 : s && s.nodeType === 3 ? up(n, s.parentNode) : "contains"in n ? n.contains(s) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(s) & 16) : !1 : !1
    }
    function cp() {
        for (var n = window, s = Io(); s instanceof n.HTMLIFrameElement; ) {
            try {
                var o = typeof s.contentWindow.location.href == "string"
            } catch {
                o = !1
            }
            if (o)
                n = s.contentWindow;
            else
                break;
            s = Io(n.document)
        }
        return s
    }
    function Eu(n) {
        var s = n && n.nodeName && n.nodeName.toLowerCase();
        return s && (s === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || s === "textarea" || n.contentEditable === "true")
    }
    function iS(n) {
        var s = cp()
          , o = n.focusedElem
          , l = n.selectionRange;
        if (s !== o && o && o.ownerDocument && up(o.ownerDocument.documentElement, o)) {
            if (l !== null && Eu(o)) {
                if (s = l.start,
                n = l.end,
                n === void 0 && (n = s),
                "selectionStart"in o)
                    o.selectionStart = s,
                    o.selectionEnd = Math.min(n, o.value.length);
                else if (n = (s = o.ownerDocument || document) && s.defaultView || window,
                n.getSelection) {
                    n = n.getSelection();
                    var d = o.textContent.length
                      , p = Math.min(l.start, d);
                    l = l.end === void 0 ? p : Math.min(l.end, d),
                    !n.extend && p > l && (d = l,
                    l = p,
                    p = d),
                    d = lp(o, p);
                    var v = lp(o, l);
                    d && v && (n.rangeCount !== 1 || n.anchorNode !== d.node || n.anchorOffset !== d.offset || n.focusNode !== v.node || n.focusOffset !== v.offset) && (s = s.createRange(),
                    s.setStart(d.node, d.offset),
                    n.removeAllRanges(),
                    p > l ? (n.addRange(s),
                    n.extend(v.node, v.offset)) : (s.setEnd(v.node, v.offset),
                    n.addRange(s)))
                }
            }
            for (s = [],
            n = o; n = n.parentNode; )
                n.nodeType === 1 && s.push({
                    element: n,
                    left: n.scrollLeft,
                    top: n.scrollTop
                });
            for (typeof o.focus == "function" && o.focus(),
            o = 0; o < s.length; o++)
                n = s[o],
                n.element.scrollLeft = n.left,
                n.element.scrollTop = n.top
        }
    }
    var oS = f && "documentMode"in document && 11 >= document.documentMode
      , hs = null
      , Tu = null
      , Ai = null
      , Cu = !1;
    function dp(n, s, o) {
        var l = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
        Cu || hs == null || hs !== Io(l) || (l = hs,
        "selectionStart"in l && Eu(l) ? l = {
            start: l.selectionStart,
            end: l.selectionEnd
        } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(),
        l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset
        }),
        Ai && _i(Ai, l) || (Ai = l,
        l = ia(Tu, "onSelect"),
        0 < l.length && (s = new gu("onSelect","select",null,s,o),
        n.push({
            event: s,
            listeners: l
        }),
        s.target = hs)))
    }
    function na(n, s) {
        var o = {};
        return o[n.toLowerCase()] = s.toLowerCase(),
        o["Webkit" + n] = "webkit" + s,
        o["Moz" + n] = "moz" + s,
        o
    }
    var ps = {
        animationend: na("Animation", "AnimationEnd"),
        animationiteration: na("Animation", "AnimationIteration"),
        animationstart: na("Animation", "AnimationStart"),
        transitionend: na("Transition", "TransitionEnd")
    }
      , Pu = {}
      , fp = {};
    f && (fp = document.createElement("div").style,
    "AnimationEvent"in window || (delete ps.animationend.animation,
    delete ps.animationiteration.animation,
    delete ps.animationstart.animation),
    "TransitionEvent"in window || delete ps.transitionend.transition);
    function ra(n) {
        if (Pu[n])
            return Pu[n];
        if (!ps[n])
            return n;
        var s = ps[n], o;
        for (o in s)
            if (s.hasOwnProperty(o) && o in fp)
                return Pu[n] = s[o];
        return n
    }
    var hp = ra("animationend")
      , pp = ra("animationiteration")
      , mp = ra("animationstart")
      , gp = ra("transitionend")
      , yp = new Map
      , vp = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    function Gn(n, s) {
        yp.set(n, s),
        u(s, [n])
    }
    for (var _u = 0; _u < vp.length; _u++) {
        var Au = vp[_u]
          , aS = Au.toLowerCase()
          , lS = Au[0].toUpperCase() + Au.slice(1);
        Gn(aS, "on" + lS)
    }
    Gn(hp, "onAnimationEnd"),
    Gn(pp, "onAnimationIteration"),
    Gn(mp, "onAnimationStart"),
    Gn("dblclick", "onDoubleClick"),
    Gn("focusin", "onFocus"),
    Gn("focusout", "onBlur"),
    Gn(gp, "onTransitionEnd"),
    c("onMouseEnter", ["mouseout", "mouseover"]),
    c("onMouseLeave", ["mouseout", "mouseover"]),
    c("onPointerEnter", ["pointerout", "pointerover"]),
    c("onPointerLeave", ["pointerout", "pointerover"]),
    u("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    u("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    u("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    u("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    u("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    u("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Ri = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , uS = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ri));
    function wp(n, s, o) {
        var l = n.type || "unknown-event";
        n.currentTarget = o,
        a1(l, s, void 0, n),
        n.currentTarget = null
    }
    function xp(n, s) {
        s = (s & 4) !== 0;
        for (var o = 0; o < n.length; o++) {
            var l = n[o]
              , d = l.event;
            l = l.listeners;
            e: {
                var p = void 0;
                if (s)
                    for (var v = l.length - 1; 0 <= v; v--) {
                        var T = l[v]
                          , C = T.instance
                          , D = T.currentTarget;
                        if (T = T.listener,
                        C !== p && d.isPropagationStopped())
                            break e;
                        wp(d, T, D),
                        p = C
                    }
                else
                    for (v = 0; v < l.length; v++) {
                        if (T = l[v],
                        C = T.instance,
                        D = T.currentTarget,
                        T = T.listener,
                        C !== p && d.isPropagationStopped())
                            break e;
                        wp(d, T, D),
                        p = C
                    }
            }
        }
        if (Uo)
            throw n = ou,
            Uo = !1,
            ou = null,
            n
    }
    function Ie(n, s) {
        var o = s[Fu];
        o === void 0 && (o = s[Fu] = new Set);
        var l = n + "__bubble";
        o.has(l) || (Sp(s, n, 2, !1),
        o.add(l))
    }
    function Ru(n, s, o) {
        var l = 0;
        s && (l |= 4),
        Sp(o, n, l, s)
    }
    var sa = "_reactListening" + Math.random().toString(36).slice(2);
    function Ni(n) {
        if (!n[sa]) {
            n[sa] = !0,
            i.forEach(function(o) {
                o !== "selectionchange" && (uS.has(o) || Ru(o, !1, n),
                Ru(o, !0, n))
            });
            var s = n.nodeType === 9 ? n : n.ownerDocument;
            s === null || s[sa] || (s[sa] = !0,
            Ru("selectionchange", !1, s))
        }
    }
    function Sp(n, s, o, l) {
        switch (Hh(s)) {
        case 1:
            var d = k1;
            break;
        case 4:
            d = E1;
            break;
        default:
            d = hu
        }
        o = d.bind(null, s, o, n),
        d = void 0,
        !iu || s !== "touchstart" && s !== "touchmove" && s !== "wheel" || (d = !0),
        l ? d !== void 0 ? n.addEventListener(s, o, {
            capture: !0,
            passive: d
        }) : n.addEventListener(s, o, !0) : d !== void 0 ? n.addEventListener(s, o, {
            passive: d
        }) : n.addEventListener(s, o, !1)
    }
    function Nu(n, s, o, l, d) {
        var p = l;
        if ((s & 1) === 0 && (s & 2) === 0 && l !== null)
            e: for (; ; ) {
                if (l === null)
                    return;
                var v = l.tag;
                if (v === 3 || v === 4) {
                    var T = l.stateNode.containerInfo;
                    if (T === d || T.nodeType === 8 && T.parentNode === d)
                        break;
                    if (v === 4)
                        for (v = l.return; v !== null; ) {
                            var C = v.tag;
                            if ((C === 3 || C === 4) && (C = v.stateNode.containerInfo,
                            C === d || C.nodeType === 8 && C.parentNode === d))
                                return;
                            v = v.return
                        }
                    for (; T !== null; ) {
                        if (v = _r(T),
                        v === null)
                            return;
                        if (C = v.tag,
                        C === 5 || C === 6) {
                            l = p = v;
                            continue e
                        }
                        T = T.parentNode
                    }
                }
                l = l.return
            }
        Ch(function() {
            var D = p
              , H = nu(o)
              , q = [];
            e: {
                var $ = yp.get(n);
                if ($ !== void 0) {
                    var X = gu
                      , te = n;
                    switch (n) {
                    case "keypress":
                        if (Jo(o) === 0)
                            break e;
                    case "keydown":
                    case "keyup":
                        X = V1;
                        break;
                    case "focusin":
                        te = "focus",
                        X = wu;
                        break;
                    case "focusout":
                        te = "blur",
                        X = wu;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        X = wu;
                        break;
                    case "click":
                        if (o.button === 2)
                            break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        X = Kh;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        X = P1;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        X = z1;
                        break;
                    case hp:
                    case pp:
                    case mp:
                        X = R1;
                        break;
                    case gp:
                        X = H1;
                        break;
                    case "scroll":
                        X = T1;
                        break;
                    case "wheel":
                        X = W1;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        X = O1;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        X = Gh
                    }
                    var se = (s & 4) !== 0
                      , Ye = !se && n === "scroll"
                      , M = se ? $ !== null ? $ + "Capture" : null : $;
                    se = [];
                    for (var A = D, L; A !== null; ) {
                        L = A;
                        var W = L.stateNode;
                        if (L.tag === 5 && W !== null && (L = W,
                        M !== null && (W = hi(A, M),
                        W != null && se.push(Oi(A, W, L)))),
                        Ye)
                            break;
                        A = A.return
                    }
                    0 < se.length && ($ = new X($,te,null,o,H),
                    q.push({
                        event: $,
                        listeners: se
                    }))
                }
            }
            if ((s & 7) === 0) {
                e: {
                    if ($ = n === "mouseover" || n === "pointerover",
                    X = n === "mouseout" || n === "pointerout",
                    $ && o !== tu && (te = o.relatedTarget || o.fromElement) && (_r(te) || te[Pn]))
                        break e;
                    if ((X || $) && ($ = H.window === H ? H : ($ = H.ownerDocument) ? $.defaultView || $.parentWindow : window,
                    X ? (te = o.relatedTarget || o.toElement,
                    X = D,
                    te = te ? _r(te) : null,
                    te !== null && (Ye = Pr(te),
                    te !== Ye || te.tag !== 5 && te.tag !== 6) && (te = null)) : (X = null,
                    te = D),
                    X !== te)) {
                        if (se = Kh,
                        W = "onMouseLeave",
                        M = "onMouseEnter",
                        A = "mouse",
                        (n === "pointerout" || n === "pointerover") && (se = Gh,
                        W = "onPointerLeave",
                        M = "onPointerEnter",
                        A = "pointer"),
                        Ye = X == null ? $ : ys(X),
                        L = te == null ? $ : ys(te),
                        $ = new se(W,A + "leave",X,o,H),
                        $.target = Ye,
                        $.relatedTarget = L,
                        W = null,
                        _r(H) === D && (se = new se(M,A + "enter",te,o,H),
                        se.target = L,
                        se.relatedTarget = Ye,
                        W = se),
                        Ye = W,
                        X && te)
                            t: {
                                for (se = X,
                                M = te,
                                A = 0,
                                L = se; L; L = ms(L))
                                    A++;
                                for (L = 0,
                                W = M; W; W = ms(W))
                                    L++;
                                for (; 0 < A - L; )
                                    se = ms(se),
                                    A--;
                                for (; 0 < L - A; )
                                    M = ms(M),
                                    L--;
                                for (; A--; ) {
                                    if (se === M || M !== null && se === M.alternate)
                                        break t;
                                    se = ms(se),
                                    M = ms(M)
                                }
                                se = null
                            }
                        else
                            se = null;
                        X !== null && bp(q, $, X, se, !1),
                        te !== null && Ye !== null && bp(q, Ye, te, se, !0)
                    }
                }
                e: {
                    if ($ = D ? ys(D) : window,
                    X = $.nodeName && $.nodeName.toLowerCase(),
                    X === "select" || X === "input" && $.type === "file")
                        var ie = Z1;
                    else if (tp($))
                        if (rp)
                            ie = rS;
                        else {
                            ie = tS;
                            var ue = eS
                        }
                    else
                        (X = $.nodeName) && X.toLowerCase() === "input" && ($.type === "checkbox" || $.type === "radio") && (ie = nS);
                    if (ie && (ie = ie(n, D))) {
                        np(q, ie, o, H);
                        break e
                    }
                    ue && ue(n, $, D),
                    n === "focusout" && (ue = $._wrapperState) && ue.controlled && $.type === "number" && Xl($, "number", $.value)
                }
                switch (ue = D ? ys(D) : window,
                n) {
                case "focusin":
                    (tp(ue) || ue.contentEditable === "true") && (hs = ue,
                    Tu = D,
                    Ai = null);
                    break;
                case "focusout":
                    Ai = Tu = hs = null;
                    break;
                case "mousedown":
                    Cu = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    Cu = !1,
                    dp(q, o, H);
                    break;
                case "selectionchange":
                    if (oS)
                        break;
                case "keydown":
                case "keyup":
                    dp(q, o, H)
                }
                var ce;
                if (Su)
                    e: {
                        switch (n) {
                        case "compositionstart":
                            var me = "onCompositionStart";
                            break e;
                        case "compositionend":
                            me = "onCompositionEnd";
                            break e;
                        case "compositionupdate":
                            me = "onCompositionUpdate";
                            break e
                        }
                        me = void 0
                    }
                else
                    fs ? Zh(n, o) && (me = "onCompositionEnd") : n === "keydown" && o.keyCode === 229 && (me = "onCompositionStart");
                me && (Xh && o.locale !== "ko" && (fs || me !== "onCompositionStart" ? me === "onCompositionEnd" && fs && (ce = qh()) : (Qn = H,
                mu = "value"in Qn ? Qn.value : Qn.textContent,
                fs = !0)),
                ue = ia(D, me),
                0 < ue.length && (me = new Qh(me,n,null,o,H),
                q.push({
                    event: me,
                    listeners: ue
                }),
                ce ? me.data = ce : (ce = ep(o),
                ce !== null && (me.data = ce)))),
                (ce = Q1 ? G1(n, o) : X1(n, o)) && (D = ia(D, "onBeforeInput"),
                0 < D.length && (H = new Qh("onBeforeInput","beforeinput",null,o,H),
                q.push({
                    event: H,
                    listeners: D
                }),
                H.data = ce))
            }
            xp(q, s)
        })
    }
    function Oi(n, s, o) {
        return {
            instance: n,
            listener: s,
            currentTarget: o
        }
    }
    function ia(n, s) {
        for (var o = s + "Capture", l = []; n !== null; ) {
            var d = n
              , p = d.stateNode;
            d.tag === 5 && p !== null && (d = p,
            p = hi(n, o),
            p != null && l.unshift(Oi(n, p, d)),
            p = hi(n, s),
            p != null && l.push(Oi(n, p, d))),
            n = n.return
        }
        return l
    }
    function ms(n) {
        if (n === null)
            return null;
        do
            n = n.return;
        while (n && n.tag !== 5);
        return n || null
    }
    function bp(n, s, o, l, d) {
        for (var p = s._reactName, v = []; o !== null && o !== l; ) {
            var T = o
              , C = T.alternate
              , D = T.stateNode;
            if (C !== null && C === l)
                break;
            T.tag === 5 && D !== null && (T = D,
            d ? (C = hi(o, p),
            C != null && v.unshift(Oi(o, C, T))) : d || (C = hi(o, p),
            C != null && v.push(Oi(o, C, T)))),
            o = o.return
        }
        v.length !== 0 && n.push({
            event: s,
            listeners: v
        })
    }
    var cS = /\r\n?/g
      , dS = /\u0000|\uFFFD/g;
    function kp(n) {
        return (typeof n == "string" ? n : "" + n).replace(cS, `
`).replace(dS, "")
    }
    function oa(n, s, o) {
        if (s = kp(s),
        kp(n) !== s && o)
            throw Error(r(425))
    }
    function aa() {}
    var Ou = null
      , ju = null;
    function Mu(n, s) {
        return n === "textarea" || n === "noscript" || typeof s.children == "string" || typeof s.children == "number" || typeof s.dangerouslySetInnerHTML == "object" && s.dangerouslySetInnerHTML !== null && s.dangerouslySetInnerHTML.__html != null
    }
    var Lu = typeof setTimeout == "function" ? setTimeout : void 0
      , fS = typeof clearTimeout == "function" ? clearTimeout : void 0
      , Ep = typeof Promise == "function" ? Promise : void 0
      , hS = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ep < "u" ? function(n) {
        return Ep.resolve(null).then(n).catch(pS)
    }
    : Lu;
    function pS(n) {
        setTimeout(function() {
            throw n
        })
    }
    function Du(n, s) {
        var o = s
          , l = 0;
        do {
            var d = o.nextSibling;
            if (n.removeChild(o),
            d && d.nodeType === 8)
                if (o = d.data,
                o === "/$") {
                    if (l === 0) {
                        n.removeChild(d),
                        bi(s);
                        return
                    }
                    l--
                } else
                    o !== "$" && o !== "$?" && o !== "$!" || l++;
            o = d
        } while (o);
        bi(s)
    }
    function Xn(n) {
        for (; n != null; n = n.nextSibling) {
            var s = n.nodeType;
            if (s === 1 || s === 3)
                break;
            if (s === 8) {
                if (s = n.data,
                s === "$" || s === "$!" || s === "$?")
                    break;
                if (s === "/$")
                    return null
            }
        }
        return n
    }
    function Tp(n) {
        n = n.previousSibling;
        for (var s = 0; n; ) {
            if (n.nodeType === 8) {
                var o = n.data;
                if (o === "$" || o === "$!" || o === "$?") {
                    if (s === 0)
                        return n;
                    s--
                } else
                    o === "/$" && s++
            }
            n = n.previousSibling
        }
        return null
    }
    var gs = Math.random().toString(36).slice(2)
      , pn = "__reactFiber$" + gs
      , ji = "__reactProps$" + gs
      , Pn = "__reactContainer$" + gs
      , Fu = "__reactEvents$" + gs
      , mS = "__reactListeners$" + gs
      , gS = "__reactHandles$" + gs;
    function _r(n) {
        var s = n[pn];
        if (s)
            return s;
        for (var o = n.parentNode; o; ) {
            if (s = o[Pn] || o[pn]) {
                if (o = s.alternate,
                s.child !== null || o !== null && o.child !== null)
                    for (n = Tp(n); n !== null; ) {
                        if (o = n[pn])
                            return o;
                        n = Tp(n)
                    }
                return s
            }
            n = o,
            o = n.parentNode
        }
        return null
    }
    function Mi(n) {
        return n = n[pn] || n[Pn],
        !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n
    }
    function ys(n) {
        if (n.tag === 5 || n.tag === 6)
            return n.stateNode;
        throw Error(r(33))
    }
    function la(n) {
        return n[ji] || null
    }
    var Iu = []
      , vs = -1;
    function Yn(n) {
        return {
            current: n
        }
    }
    function Ve(n) {
        0 > vs || (n.current = Iu[vs],
        Iu[vs] = null,
        vs--)
    }
    function Fe(n, s) {
        vs++,
        Iu[vs] = n.current,
        n.current = s
    }
    var Jn = {}
      , mt = Yn(Jn)
      , Ct = Yn(!1)
      , Ar = Jn;
    function ws(n, s) {
        var o = n.type.contextTypes;
        if (!o)
            return Jn;
        var l = n.stateNode;
        if (l && l.__reactInternalMemoizedUnmaskedChildContext === s)
            return l.__reactInternalMemoizedMaskedChildContext;
        var d = {}, p;
        for (p in o)
            d[p] = s[p];
        return l && (n = n.stateNode,
        n.__reactInternalMemoizedUnmaskedChildContext = s,
        n.__reactInternalMemoizedMaskedChildContext = d),
        d
    }
    function Pt(n) {
        return n = n.childContextTypes,
        n != null
    }
    function ua() {
        Ve(Ct),
        Ve(mt)
    }
    function Cp(n, s, o) {
        if (mt.current !== Jn)
            throw Error(r(168));
        Fe(mt, s),
        Fe(Ct, o)
    }
    function Pp(n, s, o) {
        var l = n.stateNode;
        if (s = s.childContextTypes,
        typeof l.getChildContext != "function")
            return o;
        l = l.getChildContext();
        for (var d in l)
            if (!(d in s))
                throw Error(r(108, ge(n) || "Unknown", d));
        return G({}, o, l)
    }
    function ca(n) {
        return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || Jn,
        Ar = mt.current,
        Fe(mt, n),
        Fe(Ct, Ct.current),
        !0
    }
    function _p(n, s, o) {
        var l = n.stateNode;
        if (!l)
            throw Error(r(169));
        o ? (n = Pp(n, s, Ar),
        l.__reactInternalMemoizedMergedChildContext = n,
        Ve(Ct),
        Ve(mt),
        Fe(mt, n)) : Ve(Ct),
        Fe(Ct, o)
    }
    var _n = null
      , da = !1
      , Vu = !1;
    function Ap(n) {
        _n === null ? _n = [n] : _n.push(n)
    }
    function yS(n) {
        da = !0,
        Ap(n)
    }
    function Zn() {
        if (!Vu && _n !== null) {
            Vu = !0;
            var n = 0
              , s = Me;
            try {
                var o = _n;
                for (Me = 1; n < o.length; n++) {
                    var l = o[n];
                    do
                        l = l(!0);
                    while (l !== null)
                }
                _n = null,
                da = !1
            } catch (d) {
                throw _n !== null && (_n = _n.slice(n + 1)),
                Nh(au, Zn),
                d
            } finally {
                Me = s,
                Vu = !1
            }
        }
        return null
    }
    var xs = []
      , Ss = 0
      , fa = null
      , ha = 0
      , $t = []
      , Ht = 0
      , Rr = null
      , An = 1
      , Rn = "";
    function Nr(n, s) {
        xs[Ss++] = ha,
        xs[Ss++] = fa,
        fa = n,
        ha = s
    }
    function Rp(n, s, o) {
        $t[Ht++] = An,
        $t[Ht++] = Rn,
        $t[Ht++] = Rr,
        Rr = n;
        var l = An;
        n = Rn;
        var d = 32 - en(l) - 1;
        l &= ~(1 << d),
        o += 1;
        var p = 32 - en(s) + d;
        if (30 < p) {
            var v = d - d % 5;
            p = (l & (1 << v) - 1).toString(32),
            l >>= v,
            d -= v,
            An = 1 << 32 - en(s) + d | o << d | l,
            Rn = p + n
        } else
            An = 1 << p | o << d | l,
            Rn = n
    }
    function Bu(n) {
        n.return !== null && (Nr(n, 1),
        Rp(n, 1, 0))
    }
    function Uu(n) {
        for (; n === fa; )
            fa = xs[--Ss],
            xs[Ss] = null,
            ha = xs[--Ss],
            xs[Ss] = null;
        for (; n === Rr; )
            Rr = $t[--Ht],
            $t[Ht] = null,
            Rn = $t[--Ht],
            $t[Ht] = null,
            An = $t[--Ht],
            $t[Ht] = null
    }
    var It = null
      , Vt = null
      , Ue = !1
      , nn = null;
    function Np(n, s) {
        var o = Qt(5, null, null, 0);
        o.elementType = "DELETED",
        o.stateNode = s,
        o.return = n,
        s = n.deletions,
        s === null ? (n.deletions = [o],
        n.flags |= 16) : s.push(o)
    }
    function Op(n, s) {
        switch (n.tag) {
        case 5:
            var o = n.type;
            return s = s.nodeType !== 1 || o.toLowerCase() !== s.nodeName.toLowerCase() ? null : s,
            s !== null ? (n.stateNode = s,
            It = n,
            Vt = Xn(s.firstChild),
            !0) : !1;
        case 6:
            return s = n.pendingProps === "" || s.nodeType !== 3 ? null : s,
            s !== null ? (n.stateNode = s,
            It = n,
            Vt = null,
            !0) : !1;
        case 13:
            return s = s.nodeType !== 8 ? null : s,
            s !== null ? (o = Rr !== null ? {
                id: An,
                overflow: Rn
            } : null,
            n.memoizedState = {
                dehydrated: s,
                treeContext: o,
                retryLane: 1073741824
            },
            o = Qt(18, null, null, 0),
            o.stateNode = s,
            o.return = n,
            n.child = o,
            It = n,
            Vt = null,
            !0) : !1;
        default:
            return !1
        }
    }
    function zu(n) {
        return (n.mode & 1) !== 0 && (n.flags & 128) === 0
    }
    function $u(n) {
        if (Ue) {
            var s = Vt;
            if (s) {
                var o = s;
                if (!Op(n, s)) {
                    if (zu(n))
                        throw Error(r(418));
                    s = Xn(o.nextSibling);
                    var l = It;
                    s && Op(n, s) ? Np(l, o) : (n.flags = n.flags & -4097 | 2,
                    Ue = !1,
                    It = n)
                }
            } else {
                if (zu(n))
                    throw Error(r(418));
                n.flags = n.flags & -4097 | 2,
                Ue = !1,
                It = n
            }
        }
    }
    function jp(n) {
        for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; )
            n = n.return;
        It = n
    }
    function pa(n) {
        if (n !== It)
            return !1;
        if (!Ue)
            return jp(n),
            Ue = !0,
            !1;
        var s;
        if ((s = n.tag !== 3) && !(s = n.tag !== 5) && (s = n.type,
        s = s !== "head" && s !== "body" && !Mu(n.type, n.memoizedProps)),
        s && (s = Vt)) {
            if (zu(n))
                throw Mp(),
                Error(r(418));
            for (; s; )
                Np(n, s),
                s = Xn(s.nextSibling)
        }
        if (jp(n),
        n.tag === 13) {
            if (n = n.memoizedState,
            n = n !== null ? n.dehydrated : null,
            !n)
                throw Error(r(317));
            e: {
                for (n = n.nextSibling,
                s = 0; n; ) {
                    if (n.nodeType === 8) {
                        var o = n.data;
                        if (o === "/$") {
                            if (s === 0) {
                                Vt = Xn(n.nextSibling);
                                break e
                            }
                            s--
                        } else
                            o !== "$" && o !== "$!" && o !== "$?" || s++
                    }
                    n = n.nextSibling
                }
                Vt = null
            }
        } else
            Vt = It ? Xn(n.stateNode.nextSibling) : null;
        return !0
    }
    function Mp() {
        for (var n = Vt; n; )
            n = Xn(n.nextSibling)
    }
    function bs() {
        Vt = It = null,
        Ue = !1
    }
    function Hu(n) {
        nn === null ? nn = [n] : nn.push(n)
    }
    var vS = N.ReactCurrentBatchConfig;
    function Li(n, s, o) {
        if (n = o.ref,
        n !== null && typeof n != "function" && typeof n != "object") {
            if (o._owner) {
                if (o = o._owner,
                o) {
                    if (o.tag !== 1)
                        throw Error(r(309));
                    var l = o.stateNode
                }
                if (!l)
                    throw Error(r(147, n));
                var d = l
                  , p = "" + n;
                return s !== null && s.ref !== null && typeof s.ref == "function" && s.ref._stringRef === p ? s.ref : (s = function(v) {
                    var T = d.refs;
                    v === null ? delete T[p] : T[p] = v
                }
                ,
                s._stringRef = p,
                s)
            }
            if (typeof n != "string")
                throw Error(r(284));
            if (!o._owner)
                throw Error(r(290, n))
        }
        return n
    }
    function ma(n, s) {
        throw n = Object.prototype.toString.call(s),
        Error(r(31, n === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : n))
    }
    function Lp(n) {
        var s = n._init;
        return s(n._payload)
    }
    function Dp(n) {
        function s(M, A) {
            if (n) {
                var L = M.deletions;
                L === null ? (M.deletions = [A],
                M.flags |= 16) : L.push(A)
            }
        }
        function o(M, A) {
            if (!n)
                return null;
            for (; A !== null; )
                s(M, A),
                A = A.sibling;
            return null
        }
        function l(M, A) {
            for (M = new Map; A !== null; )
                A.key !== null ? M.set(A.key, A) : M.set(A.index, A),
                A = A.sibling;
            return M
        }
        function d(M, A) {
            return M = ar(M, A),
            M.index = 0,
            M.sibling = null,
            M
        }
        function p(M, A, L) {
            return M.index = L,
            n ? (L = M.alternate,
            L !== null ? (L = L.index,
            L < A ? (M.flags |= 2,
            A) : L) : (M.flags |= 2,
            A)) : (M.flags |= 1048576,
            A)
        }
        function v(M) {
            return n && M.alternate === null && (M.flags |= 2),
            M
        }
        function T(M, A, L, W) {
            return A === null || A.tag !== 6 ? (A = Lc(L, M.mode, W),
            A.return = M,
            A) : (A = d(A, L),
            A.return = M,
            A)
        }
        function C(M, A, L, W) {
            var ie = L.type;
            return ie === Q ? H(M, A, L.props.children, W, L.key) : A !== null && (A.elementType === ie || typeof ie == "object" && ie !== null && ie.$$typeof === Se && Lp(ie) === A.type) ? (W = d(A, L.props),
            W.ref = Li(M, A, L),
            W.return = M,
            W) : (W = Va(L.type, L.key, L.props, null, M.mode, W),
            W.ref = Li(M, A, L),
            W.return = M,
            W)
        }
        function D(M, A, L, W) {
            return A === null || A.tag !== 4 || A.stateNode.containerInfo !== L.containerInfo || A.stateNode.implementation !== L.implementation ? (A = Dc(L, M.mode, W),
            A.return = M,
            A) : (A = d(A, L.children || []),
            A.return = M,
            A)
        }
        function H(M, A, L, W, ie) {
            return A === null || A.tag !== 7 ? (A = Vr(L, M.mode, W, ie),
            A.return = M,
            A) : (A = d(A, L),
            A.return = M,
            A)
        }
        function q(M, A, L) {
            if (typeof A == "string" && A !== "" || typeof A == "number")
                return A = Lc("" + A, M.mode, L),
                A.return = M,
                A;
            if (typeof A == "object" && A !== null) {
                switch (A.$$typeof) {
                case B:
                    return L = Va(A.type, A.key, A.props, null, M.mode, L),
                    L.ref = Li(M, null, A),
                    L.return = M,
                    L;
                case K:
                    return A = Dc(A, M.mode, L),
                    A.return = M,
                    A;
                case Se:
                    var W = A._init;
                    return q(M, W(A._payload), L)
                }
                if (ci(A) || oe(A))
                    return A = Vr(A, M.mode, L, null),
                    A.return = M,
                    A;
                ma(M, A)
            }
            return null
        }
        function $(M, A, L, W) {
            var ie = A !== null ? A.key : null;
            if (typeof L == "string" && L !== "" || typeof L == "number")
                return ie !== null ? null : T(M, A, "" + L, W);
            if (typeof L == "object" && L !== null) {
                switch (L.$$typeof) {
                case B:
                    return L.key === ie ? C(M, A, L, W) : null;
                case K:
                    return L.key === ie ? D(M, A, L, W) : null;
                case Se:
                    return ie = L._init,
                    $(M, A, ie(L._payload), W)
                }
                if (ci(L) || oe(L))
                    return ie !== null ? null : H(M, A, L, W, null);
                ma(M, L)
            }
            return null
        }
        function X(M, A, L, W, ie) {
            if (typeof W == "string" && W !== "" || typeof W == "number")
                return M = M.get(L) || null,
                T(A, M, "" + W, ie);
            if (typeof W == "object" && W !== null) {
                switch (W.$$typeof) {
                case B:
                    return M = M.get(W.key === null ? L : W.key) || null,
                    C(A, M, W, ie);
                case K:
                    return M = M.get(W.key === null ? L : W.key) || null,
                    D(A, M, W, ie);
                case Se:
                    var ue = W._init;
                    return X(M, A, L, ue(W._payload), ie)
                }
                if (ci(W) || oe(W))
                    return M = M.get(L) || null,
                    H(A, M, W, ie, null);
                ma(A, W)
            }
            return null
        }
        function te(M, A, L, W) {
            for (var ie = null, ue = null, ce = A, me = A = 0, lt = null; ce !== null && me < L.length; me++) {
                ce.index > me ? (lt = ce,
                ce = null) : lt = ce.sibling;
                var Ae = $(M, ce, L[me], W);
                if (Ae === null) {
                    ce === null && (ce = lt);
                    break
                }
                n && ce && Ae.alternate === null && s(M, ce),
                A = p(Ae, A, me),
                ue === null ? ie = Ae : ue.sibling = Ae,
                ue = Ae,
                ce = lt
            }
            if (me === L.length)
                return o(M, ce),
                Ue && Nr(M, me),
                ie;
            if (ce === null) {
                for (; me < L.length; me++)
                    ce = q(M, L[me], W),
                    ce !== null && (A = p(ce, A, me),
                    ue === null ? ie = ce : ue.sibling = ce,
                    ue = ce);
                return Ue && Nr(M, me),
                ie
            }
            for (ce = l(M, ce); me < L.length; me++)
                lt = X(ce, M, me, L[me], W),
                lt !== null && (n && lt.alternate !== null && ce.delete(lt.key === null ? me : lt.key),
                A = p(lt, A, me),
                ue === null ? ie = lt : ue.sibling = lt,
                ue = lt);
            return n && ce.forEach(function(lr) {
                return s(M, lr)
            }),
            Ue && Nr(M, me),
            ie
        }
        function se(M, A, L, W) {
            var ie = oe(L);
            if (typeof ie != "function")
                throw Error(r(150));
            if (L = ie.call(L),
            L == null)
                throw Error(r(151));
            for (var ue = ie = null, ce = A, me = A = 0, lt = null, Ae = L.next(); ce !== null && !Ae.done; me++,
            Ae = L.next()) {
                ce.index > me ? (lt = ce,
                ce = null) : lt = ce.sibling;
                var lr = $(M, ce, Ae.value, W);
                if (lr === null) {
                    ce === null && (ce = lt);
                    break
                }
                n && ce && lr.alternate === null && s(M, ce),
                A = p(lr, A, me),
                ue === null ? ie = lr : ue.sibling = lr,
                ue = lr,
                ce = lt
            }
            if (Ae.done)
                return o(M, ce),
                Ue && Nr(M, me),
                ie;
            if (ce === null) {
                for (; !Ae.done; me++,
                Ae = L.next())
                    Ae = q(M, Ae.value, W),
                    Ae !== null && (A = p(Ae, A, me),
                    ue === null ? ie = Ae : ue.sibling = Ae,
                    ue = Ae);
                return Ue && Nr(M, me),
                ie
            }
            for (ce = l(M, ce); !Ae.done; me++,
            Ae = L.next())
                Ae = X(ce, M, me, Ae.value, W),
                Ae !== null && (n && Ae.alternate !== null && ce.delete(Ae.key === null ? me : Ae.key),
                A = p(Ae, A, me),
                ue === null ? ie = Ae : ue.sibling = Ae,
                ue = Ae);
            return n && ce.forEach(function(YS) {
                return s(M, YS)
            }),
            Ue && Nr(M, me),
            ie
        }
        function Ye(M, A, L, W) {
            if (typeof L == "object" && L !== null && L.type === Q && L.key === null && (L = L.props.children),
            typeof L == "object" && L !== null) {
                switch (L.$$typeof) {
                case B:
                    e: {
                        for (var ie = L.key, ue = A; ue !== null; ) {
                            if (ue.key === ie) {
                                if (ie = L.type,
                                ie === Q) {
                                    if (ue.tag === 7) {
                                        o(M, ue.sibling),
                                        A = d(ue, L.props.children),
                                        A.return = M,
                                        M = A;
                                        break e
                                    }
                                } else if (ue.elementType === ie || typeof ie == "object" && ie !== null && ie.$$typeof === Se && Lp(ie) === ue.type) {
                                    o(M, ue.sibling),
                                    A = d(ue, L.props),
                                    A.ref = Li(M, ue, L),
                                    A.return = M,
                                    M = A;
                                    break e
                                }
                                o(M, ue);
                                break
                            } else
                                s(M, ue);
                            ue = ue.sibling
                        }
                        L.type === Q ? (A = Vr(L.props.children, M.mode, W, L.key),
                        A.return = M,
                        M = A) : (W = Va(L.type, L.key, L.props, null, M.mode, W),
                        W.ref = Li(M, A, L),
                        W.return = M,
                        M = W)
                    }
                    return v(M);
                case K:
                    e: {
                        for (ue = L.key; A !== null; ) {
                            if (A.key === ue)
                                if (A.tag === 4 && A.stateNode.containerInfo === L.containerInfo && A.stateNode.implementation === L.implementation) {
                                    o(M, A.sibling),
                                    A = d(A, L.children || []),
                                    A.return = M,
                                    M = A;
                                    break e
                                } else {
                                    o(M, A);
                                    break
                                }
                            else
                                s(M, A);
                            A = A.sibling
                        }
                        A = Dc(L, M.mode, W),
                        A.return = M,
                        M = A
                    }
                    return v(M);
                case Se:
                    return ue = L._init,
                    Ye(M, A, ue(L._payload), W)
                }
                if (ci(L))
                    return te(M, A, L, W);
                if (oe(L))
                    return se(M, A, L, W);
                ma(M, L)
            }
            return typeof L == "string" && L !== "" || typeof L == "number" ? (L = "" + L,
            A !== null && A.tag === 6 ? (o(M, A.sibling),
            A = d(A, L),
            A.return = M,
            M = A) : (o(M, A),
            A = Lc(L, M.mode, W),
            A.return = M,
            M = A),
            v(M)) : o(M, A)
        }
        return Ye
    }
    var ks = Dp(!0)
      , Fp = Dp(!1)
      , ga = Yn(null)
      , ya = null
      , Es = null
      , qu = null;
    function Wu() {
        qu = Es = ya = null
    }
    function Ku(n) {
        var s = ga.current;
        Ve(ga),
        n._currentValue = s
    }
    function Qu(n, s, o) {
        for (; n !== null; ) {
            var l = n.alternate;
            if ((n.childLanes & s) !== s ? (n.childLanes |= s,
            l !== null && (l.childLanes |= s)) : l !== null && (l.childLanes & s) !== s && (l.childLanes |= s),
            n === o)
                break;
            n = n.return
        }
    }
    function Ts(n, s) {
        ya = n,
        qu = Es = null,
        n = n.dependencies,
        n !== null && n.firstContext !== null && ((n.lanes & s) !== 0 && (_t = !0),
        n.firstContext = null)
    }
    function qt(n) {
        var s = n._currentValue;
        if (qu !== n)
            if (n = {
                context: n,
                memoizedValue: s,
                next: null
            },
            Es === null) {
                if (ya === null)
                    throw Error(r(308));
                Es = n,
                ya.dependencies = {
                    lanes: 0,
                    firstContext: n
                }
            } else
                Es = Es.next = n;
        return s
    }
    var Or = null;
    function Gu(n) {
        Or === null ? Or = [n] : Or.push(n)
    }
    function Ip(n, s, o, l) {
        var d = s.interleaved;
        return d === null ? (o.next = o,
        Gu(s)) : (o.next = d.next,
        d.next = o),
        s.interleaved = o,
        Nn(n, l)
    }
    function Nn(n, s) {
        n.lanes |= s;
        var o = n.alternate;
        for (o !== null && (o.lanes |= s),
        o = n,
        n = n.return; n !== null; )
            n.childLanes |= s,
            o = n.alternate,
            o !== null && (o.childLanes |= s),
            o = n,
            n = n.return;
        return o.tag === 3 ? o.stateNode : null
    }
    var er = !1;
    function Xu(n) {
        n.updateQueue = {
            baseState: n.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                interleaved: null,
                lanes: 0
            },
            effects: null
        }
    }
    function Vp(n, s) {
        n = n.updateQueue,
        s.updateQueue === n && (s.updateQueue = {
            baseState: n.baseState,
            firstBaseUpdate: n.firstBaseUpdate,
            lastBaseUpdate: n.lastBaseUpdate,
            shared: n.shared,
            effects: n.effects
        })
    }
    function On(n, s) {
        return {
            eventTime: n,
            lane: s,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function tr(n, s, o) {
        var l = n.updateQueue;
        if (l === null)
            return null;
        if (l = l.shared,
        (Pe & 2) !== 0) {
            var d = l.pending;
            return d === null ? s.next = s : (s.next = d.next,
            d.next = s),
            l.pending = s,
            Nn(n, o)
        }
        return d = l.interleaved,
        d === null ? (s.next = s,
        Gu(l)) : (s.next = d.next,
        d.next = s),
        l.interleaved = s,
        Nn(n, o)
    }
    function va(n, s, o) {
        if (s = s.updateQueue,
        s !== null && (s = s.shared,
        (o & 4194240) !== 0)) {
            var l = s.lanes;
            l &= n.pendingLanes,
            o |= l,
            s.lanes = o,
            cu(n, o)
        }
    }
    function Bp(n, s) {
        var o = n.updateQueue
          , l = n.alternate;
        if (l !== null && (l = l.updateQueue,
        o === l)) {
            var d = null
              , p = null;
            if (o = o.firstBaseUpdate,
            o !== null) {
                do {
                    var v = {
                        eventTime: o.eventTime,
                        lane: o.lane,
                        tag: o.tag,
                        payload: o.payload,
                        callback: o.callback,
                        next: null
                    };
                    p === null ? d = p = v : p = p.next = v,
                    o = o.next
                } while (o !== null);
                p === null ? d = p = s : p = p.next = s
            } else
                d = p = s;
            o = {
                baseState: l.baseState,
                firstBaseUpdate: d,
                lastBaseUpdate: p,
                shared: l.shared,
                effects: l.effects
            },
            n.updateQueue = o;
            return
        }
        n = o.lastBaseUpdate,
        n === null ? o.firstBaseUpdate = s : n.next = s,
        o.lastBaseUpdate = s
    }
    function wa(n, s, o, l) {
        var d = n.updateQueue;
        er = !1;
        var p = d.firstBaseUpdate
          , v = d.lastBaseUpdate
          , T = d.shared.pending;
        if (T !== null) {
            d.shared.pending = null;
            var C = T
              , D = C.next;
            C.next = null,
            v === null ? p = D : v.next = D,
            v = C;
            var H = n.alternate;
            H !== null && (H = H.updateQueue,
            T = H.lastBaseUpdate,
            T !== v && (T === null ? H.firstBaseUpdate = D : T.next = D,
            H.lastBaseUpdate = C))
        }
        if (p !== null) {
            var q = d.baseState;
            v = 0,
            H = D = C = null,
            T = p;
            do {
                var $ = T.lane
                  , X = T.eventTime;
                if ((l & $) === $) {
                    H !== null && (H = H.next = {
                        eventTime: X,
                        lane: 0,
                        tag: T.tag,
                        payload: T.payload,
                        callback: T.callback,
                        next: null
                    });
                    e: {
                        var te = n
                          , se = T;
                        switch ($ = s,
                        X = o,
                        se.tag) {
                        case 1:
                            if (te = se.payload,
                            typeof te == "function") {
                                q = te.call(X, q, $);
                                break e
                            }
                            q = te;
                            break e;
                        case 3:
                            te.flags = te.flags & -65537 | 128;
                        case 0:
                            if (te = se.payload,
                            $ = typeof te == "function" ? te.call(X, q, $) : te,
                            $ == null)
                                break e;
                            q = G({}, q, $);
                            break e;
                        case 2:
                            er = !0
                        }
                    }
                    T.callback !== null && T.lane !== 0 && (n.flags |= 64,
                    $ = d.effects,
                    $ === null ? d.effects = [T] : $.push(T))
                } else
                    X = {
                        eventTime: X,
                        lane: $,
                        tag: T.tag,
                        payload: T.payload,
                        callback: T.callback,
                        next: null
                    },
                    H === null ? (D = H = X,
                    C = q) : H = H.next = X,
                    v |= $;
                if (T = T.next,
                T === null) {
                    if (T = d.shared.pending,
                    T === null)
                        break;
                    $ = T,
                    T = $.next,
                    $.next = null,
                    d.lastBaseUpdate = $,
                    d.shared.pending = null
                }
            } while (!0);
            if (H === null && (C = q),
            d.baseState = C,
            d.firstBaseUpdate = D,
            d.lastBaseUpdate = H,
            s = d.shared.interleaved,
            s !== null) {
                d = s;
                do
                    v |= d.lane,
                    d = d.next;
                while (d !== s)
            } else
                p === null && (d.shared.lanes = 0);
            Lr |= v,
            n.lanes = v,
            n.memoizedState = q
        }
    }
    function Up(n, s, o) {
        if (n = s.effects,
        s.effects = null,
        n !== null)
            for (s = 0; s < n.length; s++) {
                var l = n[s]
                  , d = l.callback;
                if (d !== null) {
                    if (l.callback = null,
                    l = o,
                    typeof d != "function")
                        throw Error(r(191, d));
                    d.call(l)
                }
            }
    }
    var Di = {}
      , mn = Yn(Di)
      , Fi = Yn(Di)
      , Ii = Yn(Di);
    function jr(n) {
        if (n === Di)
            throw Error(r(174));
        return n
    }
    function Yu(n, s) {
        switch (Fe(Ii, s),
        Fe(Fi, n),
        Fe(mn, Di),
        n = s.nodeType,
        n) {
        case 9:
        case 11:
            s = (s = s.documentElement) ? s.namespaceURI : Jl(null, "");
            break;
        default:
            n = n === 8 ? s.parentNode : s,
            s = n.namespaceURI || null,
            n = n.tagName,
            s = Jl(s, n)
        }
        Ve(mn),
        Fe(mn, s)
    }
    function Cs() {
        Ve(mn),
        Ve(Fi),
        Ve(Ii)
    }
    function zp(n) {
        jr(Ii.current);
        var s = jr(mn.current)
          , o = Jl(s, n.type);
        s !== o && (Fe(Fi, n),
        Fe(mn, o))
    }
    function Ju(n) {
        Fi.current === n && (Ve(mn),
        Ve(Fi))
    }
    var $e = Yn(0);
    function xa(n) {
        for (var s = n; s !== null; ) {
            if (s.tag === 13) {
                var o = s.memoizedState;
                if (o !== null && (o = o.dehydrated,
                o === null || o.data === "$?" || o.data === "$!"))
                    return s
            } else if (s.tag === 19 && s.memoizedProps.revealOrder !== void 0) {
                if ((s.flags & 128) !== 0)
                    return s
            } else if (s.child !== null) {
                s.child.return = s,
                s = s.child;
                continue
            }
            if (s === n)
                break;
            for (; s.sibling === null; ) {
                if (s.return === null || s.return === n)
                    return null;
                s = s.return
            }
            s.sibling.return = s.return,
            s = s.sibling
        }
        return null
    }
    var Zu = [];
    function ec() {
        for (var n = 0; n < Zu.length; n++)
            Zu[n]._workInProgressVersionPrimary = null;
        Zu.length = 0
    }
    var Sa = N.ReactCurrentDispatcher
      , tc = N.ReactCurrentBatchConfig
      , Mr = 0
      , He = null
      , nt = null
      , ot = null
      , ba = !1
      , Vi = !1
      , Bi = 0
      , wS = 0;
    function gt() {
        throw Error(r(321))
    }
    function nc(n, s) {
        if (s === null)
            return !1;
        for (var o = 0; o < s.length && o < n.length; o++)
            if (!tn(n[o], s[o]))
                return !1;
        return !0
    }
    function rc(n, s, o, l, d, p) {
        if (Mr = p,
        He = s,
        s.memoizedState = null,
        s.updateQueue = null,
        s.lanes = 0,
        Sa.current = n === null || n.memoizedState === null ? kS : ES,
        n = o(l, d),
        Vi) {
            p = 0;
            do {
                if (Vi = !1,
                Bi = 0,
                25 <= p)
                    throw Error(r(301));
                p += 1,
                ot = nt = null,
                s.updateQueue = null,
                Sa.current = TS,
                n = o(l, d)
            } while (Vi)
        }
        if (Sa.current = Ta,
        s = nt !== null && nt.next !== null,
        Mr = 0,
        ot = nt = He = null,
        ba = !1,
        s)
            throw Error(r(300));
        return n
    }
    function sc() {
        var n = Bi !== 0;
        return Bi = 0,
        n
    }
    function gn() {
        var n = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return ot === null ? He.memoizedState = ot = n : ot = ot.next = n,
        ot
    }
    function Wt() {
        if (nt === null) {
            var n = He.alternate;
            n = n !== null ? n.memoizedState : null
        } else
            n = nt.next;
        var s = ot === null ? He.memoizedState : ot.next;
        if (s !== null)
            ot = s,
            nt = n;
        else {
            if (n === null)
                throw Error(r(310));
            nt = n,
            n = {
                memoizedState: nt.memoizedState,
                baseState: nt.baseState,
                baseQueue: nt.baseQueue,
                queue: nt.queue,
                next: null
            },
            ot === null ? He.memoizedState = ot = n : ot = ot.next = n
        }
        return ot
    }
    function Ui(n, s) {
        return typeof s == "function" ? s(n) : s
    }
    function ic(n) {
        var s = Wt()
          , o = s.queue;
        if (o === null)
            throw Error(r(311));
        o.lastRenderedReducer = n;
        var l = nt
          , d = l.baseQueue
          , p = o.pending;
        if (p !== null) {
            if (d !== null) {
                var v = d.next;
                d.next = p.next,
                p.next = v
            }
            l.baseQueue = d = p,
            o.pending = null
        }
        if (d !== null) {
            p = d.next,
            l = l.baseState;
            var T = v = null
              , C = null
              , D = p;
            do {
                var H = D.lane;
                if ((Mr & H) === H)
                    C !== null && (C = C.next = {
                        lane: 0,
                        action: D.action,
                        hasEagerState: D.hasEagerState,
                        eagerState: D.eagerState,
                        next: null
                    }),
                    l = D.hasEagerState ? D.eagerState : n(l, D.action);
                else {
                    var q = {
                        lane: H,
                        action: D.action,
                        hasEagerState: D.hasEagerState,
                        eagerState: D.eagerState,
                        next: null
                    };
                    C === null ? (T = C = q,
                    v = l) : C = C.next = q,
                    He.lanes |= H,
                    Lr |= H
                }
                D = D.next
            } while (D !== null && D !== p);
            C === null ? v = l : C.next = T,
            tn(l, s.memoizedState) || (_t = !0),
            s.memoizedState = l,
            s.baseState = v,
            s.baseQueue = C,
            o.lastRenderedState = l
        }
        if (n = o.interleaved,
        n !== null) {
            d = n;
            do
                p = d.lane,
                He.lanes |= p,
                Lr |= p,
                d = d.next;
            while (d !== n)
        } else
            d === null && (o.lanes = 0);
        return [s.memoizedState, o.dispatch]
    }
    function oc(n) {
        var s = Wt()
          , o = s.queue;
        if (o === null)
            throw Error(r(311));
        o.lastRenderedReducer = n;
        var l = o.dispatch
          , d = o.pending
          , p = s.memoizedState;
        if (d !== null) {
            o.pending = null;
            var v = d = d.next;
            do
                p = n(p, v.action),
                v = v.next;
            while (v !== d);
            tn(p, s.memoizedState) || (_t = !0),
            s.memoizedState = p,
            s.baseQueue === null && (s.baseState = p),
            o.lastRenderedState = p
        }
        return [p, l]
    }
    function $p() {}
    function Hp(n, s) {
        var o = He
          , l = Wt()
          , d = s()
          , p = !tn(l.memoizedState, d);
        if (p && (l.memoizedState = d,
        _t = !0),
        l = l.queue,
        ac(Kp.bind(null, o, l, n), [n]),
        l.getSnapshot !== s || p || ot !== null && ot.memoizedState.tag & 1) {
            if (o.flags |= 2048,
            zi(9, Wp.bind(null, o, l, d, s), void 0, null),
            at === null)
                throw Error(r(349));
            (Mr & 30) !== 0 || qp(o, s, d)
        }
        return d
    }
    function qp(n, s, o) {
        n.flags |= 16384,
        n = {
            getSnapshot: s,
            value: o
        },
        s = He.updateQueue,
        s === null ? (s = {
            lastEffect: null,
            stores: null
        },
        He.updateQueue = s,
        s.stores = [n]) : (o = s.stores,
        o === null ? s.stores = [n] : o.push(n))
    }
    function Wp(n, s, o, l) {
        s.value = o,
        s.getSnapshot = l,
        Qp(s) && Gp(n)
    }
    function Kp(n, s, o) {
        return o(function() {
            Qp(s) && Gp(n)
        })
    }
    function Qp(n) {
        var s = n.getSnapshot;
        n = n.value;
        try {
            var o = s();
            return !tn(n, o)
        } catch {
            return !0
        }
    }
    function Gp(n) {
        var s = Nn(n, 1);
        s !== null && an(s, n, 1, -1)
    }
    function Xp(n) {
        var s = gn();
        return typeof n == "function" && (n = n()),
        s.memoizedState = s.baseState = n,
        n = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Ui,
            lastRenderedState: n
        },
        s.queue = n,
        n = n.dispatch = bS.bind(null, He, n),
        [s.memoizedState, n]
    }
    function zi(n, s, o, l) {
        return n = {
            tag: n,
            create: s,
            destroy: o,
            deps: l,
            next: null
        },
        s = He.updateQueue,
        s === null ? (s = {
            lastEffect: null,
            stores: null
        },
        He.updateQueue = s,
        s.lastEffect = n.next = n) : (o = s.lastEffect,
        o === null ? s.lastEffect = n.next = n : (l = o.next,
        o.next = n,
        n.next = l,
        s.lastEffect = n)),
        n
    }
    function Yp() {
        return Wt().memoizedState
    }
    function ka(n, s, o, l) {
        var d = gn();
        He.flags |= n,
        d.memoizedState = zi(1 | s, o, void 0, l === void 0 ? null : l)
    }
    function Ea(n, s, o, l) {
        var d = Wt();
        l = l === void 0 ? null : l;
        var p = void 0;
        if (nt !== null) {
            var v = nt.memoizedState;
            if (p = v.destroy,
            l !== null && nc(l, v.deps)) {
                d.memoizedState = zi(s, o, p, l);
                return
            }
        }
        He.flags |= n,
        d.memoizedState = zi(1 | s, o, p, l)
    }
    function Jp(n, s) {
        return ka(8390656, 8, n, s)
    }
    function ac(n, s) {
        return Ea(2048, 8, n, s)
    }
    function Zp(n, s) {
        return Ea(4, 2, n, s)
    }
    function em(n, s) {
        return Ea(4, 4, n, s)
    }
    function tm(n, s) {
        if (typeof s == "function")
            return n = n(),
            s(n),
            function() {
                s(null)
            }
            ;
        if (s != null)
            return n = n(),
            s.current = n,
            function() {
                s.current = null
            }
    }
    function nm(n, s, o) {
        return o = o != null ? o.concat([n]) : null,
        Ea(4, 4, tm.bind(null, s, n), o)
    }
    function lc() {}
    function rm(n, s) {
        var o = Wt();
        s = s === void 0 ? null : s;
        var l = o.memoizedState;
        return l !== null && s !== null && nc(s, l[1]) ? l[0] : (o.memoizedState = [n, s],
        n)
    }
    function sm(n, s) {
        var o = Wt();
        s = s === void 0 ? null : s;
        var l = o.memoizedState;
        return l !== null && s !== null && nc(s, l[1]) ? l[0] : (n = n(),
        o.memoizedState = [n, s],
        n)
    }
    function im(n, s, o) {
        return (Mr & 21) === 0 ? (n.baseState && (n.baseState = !1,
        _t = !0),
        n.memoizedState = o) : (tn(o, s) || (o = Lh(),
        He.lanes |= o,
        Lr |= o,
        n.baseState = !0),
        s)
    }
    function xS(n, s) {
        var o = Me;
        Me = o !== 0 && 4 > o ? o : 4,
        n(!0);
        var l = tc.transition;
        tc.transition = {};
        try {
            n(!1),
            s()
        } finally {
            Me = o,
            tc.transition = l
        }
    }
    function om() {
        return Wt().memoizedState
    }
    function SS(n, s, o) {
        var l = ir(n);
        if (o = {
            lane: l,
            action: o,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        am(n))
            lm(s, o);
        else if (o = Ip(n, s, o, l),
        o !== null) {
            var d = kt();
            an(o, n, l, d),
            um(o, s, l)
        }
    }
    function bS(n, s, o) {
        var l = ir(n)
          , d = {
            lane: l,
            action: o,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (am(n))
            lm(s, d);
        else {
            var p = n.alternate;
            if (n.lanes === 0 && (p === null || p.lanes === 0) && (p = s.lastRenderedReducer,
            p !== null))
                try {
                    var v = s.lastRenderedState
                      , T = p(v, o);
                    if (d.hasEagerState = !0,
                    d.eagerState = T,
                    tn(T, v)) {
                        var C = s.interleaved;
                        C === null ? (d.next = d,
                        Gu(s)) : (d.next = C.next,
                        C.next = d),
                        s.interleaved = d;
                        return
                    }
                } catch {} finally {}
            o = Ip(n, s, d, l),
            o !== null && (d = kt(),
            an(o, n, l, d),
            um(o, s, l))
        }
    }
    function am(n) {
        var s = n.alternate;
        return n === He || s !== null && s === He
    }
    function lm(n, s) {
        Vi = ba = !0;
        var o = n.pending;
        o === null ? s.next = s : (s.next = o.next,
        o.next = s),
        n.pending = s
    }
    function um(n, s, o) {
        if ((o & 4194240) !== 0) {
            var l = s.lanes;
            l &= n.pendingLanes,
            o |= l,
            s.lanes = o,
            cu(n, o)
        }
    }
    var Ta = {
        readContext: qt,
        useCallback: gt,
        useContext: gt,
        useEffect: gt,
        useImperativeHandle: gt,
        useInsertionEffect: gt,
        useLayoutEffect: gt,
        useMemo: gt,
        useReducer: gt,
        useRef: gt,
        useState: gt,
        useDebugValue: gt,
        useDeferredValue: gt,
        useTransition: gt,
        useMutableSource: gt,
        useSyncExternalStore: gt,
        useId: gt,
        unstable_isNewReconciler: !1
    }
      , kS = {
        readContext: qt,
        useCallback: function(n, s) {
            return gn().memoizedState = [n, s === void 0 ? null : s],
            n
        },
        useContext: qt,
        useEffect: Jp,
        useImperativeHandle: function(n, s, o) {
            return o = o != null ? o.concat([n]) : null,
            ka(4194308, 4, tm.bind(null, s, n), o)
        },
        useLayoutEffect: function(n, s) {
            return ka(4194308, 4, n, s)
        },
        useInsertionEffect: function(n, s) {
            return ka(4, 2, n, s)
        },
        useMemo: function(n, s) {
            var o = gn();
            return s = s === void 0 ? null : s,
            n = n(),
            o.memoizedState = [n, s],
            n
        },
        useReducer: function(n, s, o) {
            var l = gn();
            return s = o !== void 0 ? o(s) : s,
            l.memoizedState = l.baseState = s,
            n = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: n,
                lastRenderedState: s
            },
            l.queue = n,
            n = n.dispatch = SS.bind(null, He, n),
            [l.memoizedState, n]
        },
        useRef: function(n) {
            var s = gn();
            return n = {
                current: n
            },
            s.memoizedState = n
        },
        useState: Xp,
        useDebugValue: lc,
        useDeferredValue: function(n) {
            return gn().memoizedState = n
        },
        useTransition: function() {
            var n = Xp(!1)
              , s = n[0];
            return n = xS.bind(null, n[1]),
            gn().memoizedState = n,
            [s, n]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(n, s, o) {
            var l = He
              , d = gn();
            if (Ue) {
                if (o === void 0)
                    throw Error(r(407));
                o = o()
            } else {
                if (o = s(),
                at === null)
                    throw Error(r(349));
                (Mr & 30) !== 0 || qp(l, s, o)
            }
            d.memoizedState = o;
            var p = {
                value: o,
                getSnapshot: s
            };
            return d.queue = p,
            Jp(Kp.bind(null, l, p, n), [n]),
            l.flags |= 2048,
            zi(9, Wp.bind(null, l, p, o, s), void 0, null),
            o
        },
        useId: function() {
            var n = gn()
              , s = at.identifierPrefix;
            if (Ue) {
                var o = Rn
                  , l = An;
                o = (l & ~(1 << 32 - en(l) - 1)).toString(32) + o,
                s = ":" + s + "R" + o,
                o = Bi++,
                0 < o && (s += "H" + o.toString(32)),
                s += ":"
            } else
                o = wS++,
                s = ":" + s + "r" + o.toString(32) + ":";
            return n.memoizedState = s
        },
        unstable_isNewReconciler: !1
    }
      , ES = {
        readContext: qt,
        useCallback: rm,
        useContext: qt,
        useEffect: ac,
        useImperativeHandle: nm,
        useInsertionEffect: Zp,
        useLayoutEffect: em,
        useMemo: sm,
        useReducer: ic,
        useRef: Yp,
        useState: function() {
            return ic(Ui)
        },
        useDebugValue: lc,
        useDeferredValue: function(n) {
            var s = Wt();
            return im(s, nt.memoizedState, n)
        },
        useTransition: function() {
            var n = ic(Ui)[0]
              , s = Wt().memoizedState;
            return [n, s]
        },
        useMutableSource: $p,
        useSyncExternalStore: Hp,
        useId: om,
        unstable_isNewReconciler: !1
    }
      , TS = {
        readContext: qt,
        useCallback: rm,
        useContext: qt,
        useEffect: ac,
        useImperativeHandle: nm,
        useInsertionEffect: Zp,
        useLayoutEffect: em,
        useMemo: sm,
        useReducer: oc,
        useRef: Yp,
        useState: function() {
            return oc(Ui)
        },
        useDebugValue: lc,
        useDeferredValue: function(n) {
            var s = Wt();
            return nt === null ? s.memoizedState = n : im(s, nt.memoizedState, n)
        },
        useTransition: function() {
            var n = oc(Ui)[0]
              , s = Wt().memoizedState;
            return [n, s]
        },
        useMutableSource: $p,
        useSyncExternalStore: Hp,
        useId: om,
        unstable_isNewReconciler: !1
    };
    function rn(n, s) {
        if (n && n.defaultProps) {
            s = G({}, s),
            n = n.defaultProps;
            for (var o in n)
                s[o] === void 0 && (s[o] = n[o]);
            return s
        }
        return s
    }
    function uc(n, s, o, l) {
        s = n.memoizedState,
        o = o(l, s),
        o = o == null ? s : G({}, s, o),
        n.memoizedState = o,
        n.lanes === 0 && (n.updateQueue.baseState = o)
    }
    var Ca = {
        isMounted: function(n) {
            return (n = n._reactInternals) ? Pr(n) === n : !1
        },
        enqueueSetState: function(n, s, o) {
            n = n._reactInternals;
            var l = kt()
              , d = ir(n)
              , p = On(l, d);
            p.payload = s,
            o != null && (p.callback = o),
            s = tr(n, p, d),
            s !== null && (an(s, n, d, l),
            va(s, n, d))
        },
        enqueueReplaceState: function(n, s, o) {
            n = n._reactInternals;
            var l = kt()
              , d = ir(n)
              , p = On(l, d);
            p.tag = 1,
            p.payload = s,
            o != null && (p.callback = o),
            s = tr(n, p, d),
            s !== null && (an(s, n, d, l),
            va(s, n, d))
        },
        enqueueForceUpdate: function(n, s) {
            n = n._reactInternals;
            var o = kt()
              , l = ir(n)
              , d = On(o, l);
            d.tag = 2,
            s != null && (d.callback = s),
            s = tr(n, d, l),
            s !== null && (an(s, n, l, o),
            va(s, n, l))
        }
    };
    function cm(n, s, o, l, d, p, v) {
        return n = n.stateNode,
        typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(l, p, v) : s.prototype && s.prototype.isPureReactComponent ? !_i(o, l) || !_i(d, p) : !0
    }
    function dm(n, s, o) {
        var l = !1
          , d = Jn
          , p = s.contextType;
        return typeof p == "object" && p !== null ? p = qt(p) : (d = Pt(s) ? Ar : mt.current,
        l = s.contextTypes,
        p = (l = l != null) ? ws(n, d) : Jn),
        s = new s(o,p),
        n.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null,
        s.updater = Ca,
        n.stateNode = s,
        s._reactInternals = n,
        l && (n = n.stateNode,
        n.__reactInternalMemoizedUnmaskedChildContext = d,
        n.__reactInternalMemoizedMaskedChildContext = p),
        s
    }
    function fm(n, s, o, l) {
        n = s.state,
        typeof s.componentWillReceiveProps == "function" && s.componentWillReceiveProps(o, l),
        typeof s.UNSAFE_componentWillReceiveProps == "function" && s.UNSAFE_componentWillReceiveProps(o, l),
        s.state !== n && Ca.enqueueReplaceState(s, s.state, null)
    }
    function cc(n, s, o, l) {
        var d = n.stateNode;
        d.props = o,
        d.state = n.memoizedState,
        d.refs = {},
        Xu(n);
        var p = s.contextType;
        typeof p == "object" && p !== null ? d.context = qt(p) : (p = Pt(s) ? Ar : mt.current,
        d.context = ws(n, p)),
        d.state = n.memoizedState,
        p = s.getDerivedStateFromProps,
        typeof p == "function" && (uc(n, s, p, o),
        d.state = n.memoizedState),
        typeof s.getDerivedStateFromProps == "function" || typeof d.getSnapshotBeforeUpdate == "function" || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (s = d.state,
        typeof d.componentWillMount == "function" && d.componentWillMount(),
        typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount(),
        s !== d.state && Ca.enqueueReplaceState(d, d.state, null),
        wa(n, o, d, l),
        d.state = n.memoizedState),
        typeof d.componentDidMount == "function" && (n.flags |= 4194308)
    }
    function Ps(n, s) {
        try {
            var o = ""
              , l = s;
            do
                o += ve(l),
                l = l.return;
            while (l);
            var d = o
        } catch (p) {
            d = `
Error generating stack: ` + p.message + `
` + p.stack
        }
        return {
            value: n,
            source: s,
            stack: d,
            digest: null
        }
    }
    function dc(n, s, o) {
        return {
            value: n,
            source: null,
            stack: o ?? null,
            digest: s ?? null
        }
    }
    function fc(n, s) {
        try {
            console.error(s.value)
        } catch (o) {
            setTimeout(function() {
                throw o
            })
        }
    }
    var CS = typeof WeakMap == "function" ? WeakMap : Map;
    function hm(n, s, o) {
        o = On(-1, o),
        o.tag = 3,
        o.payload = {
            element: null
        };
        var l = s.value;
        return o.callback = function() {
            ja || (ja = !0,
            Pc = l),
            fc(n, s)
        }
        ,
        o
    }
    function pm(n, s, o) {
        o = On(-1, o),
        o.tag = 3;
        var l = n.type.getDerivedStateFromError;
        if (typeof l == "function") {
            var d = s.value;
            o.payload = function() {
                return l(d)
            }
            ,
            o.callback = function() {
                fc(n, s)
            }
        }
        var p = n.stateNode;
        return p !== null && typeof p.componentDidCatch == "function" && (o.callback = function() {
            fc(n, s),
            typeof l != "function" && (rr === null ? rr = new Set([this]) : rr.add(this));
            var v = s.stack;
            this.componentDidCatch(s.value, {
                componentStack: v !== null ? v : ""
            })
        }
        ),
        o
    }
    function mm(n, s, o) {
        var l = n.pingCache;
        if (l === null) {
            l = n.pingCache = new CS;
            var d = new Set;
            l.set(s, d)
        } else
            d = l.get(s),
            d === void 0 && (d = new Set,
            l.set(s, d));
        d.has(o) || (d.add(o),
        n = BS.bind(null, n, s, o),
        s.then(n, n))
    }
    function gm(n) {
        do {
            var s;
            if ((s = n.tag === 13) && (s = n.memoizedState,
            s = s !== null ? s.dehydrated !== null : !0),
            s)
                return n;
            n = n.return
        } while (n !== null);
        return null
    }
    function ym(n, s, o, l, d) {
        return (n.mode & 1) === 0 ? (n === s ? n.flags |= 65536 : (n.flags |= 128,
        o.flags |= 131072,
        o.flags &= -52805,
        o.tag === 1 && (o.alternate === null ? o.tag = 17 : (s = On(-1, 1),
        s.tag = 2,
        tr(o, s, 1))),
        o.lanes |= 1),
        n) : (n.flags |= 65536,
        n.lanes = d,
        n)
    }
    var PS = N.ReactCurrentOwner
      , _t = !1;
    function bt(n, s, o, l) {
        s.child = n === null ? Fp(s, null, o, l) : ks(s, n.child, o, l)
    }
    function vm(n, s, o, l, d) {
        o = o.render;
        var p = s.ref;
        return Ts(s, d),
        l = rc(n, s, o, l, p, d),
        o = sc(),
        n !== null && !_t ? (s.updateQueue = n.updateQueue,
        s.flags &= -2053,
        n.lanes &= ~d,
        jn(n, s, d)) : (Ue && o && Bu(s),
        s.flags |= 1,
        bt(n, s, l, d),
        s.child)
    }
    function wm(n, s, o, l, d) {
        if (n === null) {
            var p = o.type;
            return typeof p == "function" && !Mc(p) && p.defaultProps === void 0 && o.compare === null && o.defaultProps === void 0 ? (s.tag = 15,
            s.type = p,
            xm(n, s, p, l, d)) : (n = Va(o.type, null, l, s, s.mode, d),
            n.ref = s.ref,
            n.return = s,
            s.child = n)
        }
        if (p = n.child,
        (n.lanes & d) === 0) {
            var v = p.memoizedProps;
            if (o = o.compare,
            o = o !== null ? o : _i,
            o(v, l) && n.ref === s.ref)
                return jn(n, s, d)
        }
        return s.flags |= 1,
        n = ar(p, l),
        n.ref = s.ref,
        n.return = s,
        s.child = n
    }
    function xm(n, s, o, l, d) {
        if (n !== null) {
            var p = n.memoizedProps;
            if (_i(p, l) && n.ref === s.ref)
                if (_t = !1,
                s.pendingProps = l = p,
                (n.lanes & d) !== 0)
                    (n.flags & 131072) !== 0 && (_t = !0);
                else
                    return s.lanes = n.lanes,
                    jn(n, s, d)
        }
        return hc(n, s, o, l, d)
    }
    function Sm(n, s, o) {
        var l = s.pendingProps
          , d = l.children
          , p = n !== null ? n.memoizedState : null;
        if (l.mode === "hidden")
            if ((s.mode & 1) === 0)
                s.memoizedState = {
                    baseLanes: 0,
                    cachePool: null,
                    transitions: null
                },
                Fe(As, Bt),
                Bt |= o;
            else {
                if ((o & 1073741824) === 0)
                    return n = p !== null ? p.baseLanes | o : o,
                    s.lanes = s.childLanes = 1073741824,
                    s.memoizedState = {
                        baseLanes: n,
                        cachePool: null,
                        transitions: null
                    },
                    s.updateQueue = null,
                    Fe(As, Bt),
                    Bt |= n,
                    null;
                s.memoizedState = {
                    baseLanes: 0,
                    cachePool: null,
                    transitions: null
                },
                l = p !== null ? p.baseLanes : o,
                Fe(As, Bt),
                Bt |= l
            }
        else
            p !== null ? (l = p.baseLanes | o,
            s.memoizedState = null) : l = o,
            Fe(As, Bt),
            Bt |= l;
        return bt(n, s, d, o),
        s.child
    }
    function bm(n, s) {
        var o = s.ref;
        (n === null && o !== null || n !== null && n.ref !== o) && (s.flags |= 512,
        s.flags |= 2097152)
    }
    function hc(n, s, o, l, d) {
        var p = Pt(o) ? Ar : mt.current;
        return p = ws(s, p),
        Ts(s, d),
        o = rc(n, s, o, l, p, d),
        l = sc(),
        n !== null && !_t ? (s.updateQueue = n.updateQueue,
        s.flags &= -2053,
        n.lanes &= ~d,
        jn(n, s, d)) : (Ue && l && Bu(s),
        s.flags |= 1,
        bt(n, s, o, d),
        s.child)
    }
    function km(n, s, o, l, d) {
        if (Pt(o)) {
            var p = !0;
            ca(s)
        } else
            p = !1;
        if (Ts(s, d),
        s.stateNode === null)
            _a(n, s),
            dm(s, o, l),
            cc(s, o, l, d),
            l = !0;
        else if (n === null) {
            var v = s.stateNode
              , T = s.memoizedProps;
            v.props = T;
            var C = v.context
              , D = o.contextType;
            typeof D == "object" && D !== null ? D = qt(D) : (D = Pt(o) ? Ar : mt.current,
            D = ws(s, D));
            var H = o.getDerivedStateFromProps
              , q = typeof H == "function" || typeof v.getSnapshotBeforeUpdate == "function";
            q || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (T !== l || C !== D) && fm(s, v, l, D),
            er = !1;
            var $ = s.memoizedState;
            v.state = $,
            wa(s, l, v, d),
            C = s.memoizedState,
            T !== l || $ !== C || Ct.current || er ? (typeof H == "function" && (uc(s, o, H, l),
            C = s.memoizedState),
            (T = er || cm(s, o, T, l, $, C, D)) ? (q || typeof v.UNSAFE_componentWillMount != "function" && typeof v.componentWillMount != "function" || (typeof v.componentWillMount == "function" && v.componentWillMount(),
            typeof v.UNSAFE_componentWillMount == "function" && v.UNSAFE_componentWillMount()),
            typeof v.componentDidMount == "function" && (s.flags |= 4194308)) : (typeof v.componentDidMount == "function" && (s.flags |= 4194308),
            s.memoizedProps = l,
            s.memoizedState = C),
            v.props = l,
            v.state = C,
            v.context = D,
            l = T) : (typeof v.componentDidMount == "function" && (s.flags |= 4194308),
            l = !1)
        } else {
            v = s.stateNode,
            Vp(n, s),
            T = s.memoizedProps,
            D = s.type === s.elementType ? T : rn(s.type, T),
            v.props = D,
            q = s.pendingProps,
            $ = v.context,
            C = o.contextType,
            typeof C == "object" && C !== null ? C = qt(C) : (C = Pt(o) ? Ar : mt.current,
            C = ws(s, C));
            var X = o.getDerivedStateFromProps;
            (H = typeof X == "function" || typeof v.getSnapshotBeforeUpdate == "function") || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (T !== q || $ !== C) && fm(s, v, l, C),
            er = !1,
            $ = s.memoizedState,
            v.state = $,
            wa(s, l, v, d);
            var te = s.memoizedState;
            T !== q || $ !== te || Ct.current || er ? (typeof X == "function" && (uc(s, o, X, l),
            te = s.memoizedState),
            (D = er || cm(s, o, D, l, $, te, C) || !1) ? (H || typeof v.UNSAFE_componentWillUpdate != "function" && typeof v.componentWillUpdate != "function" || (typeof v.componentWillUpdate == "function" && v.componentWillUpdate(l, te, C),
            typeof v.UNSAFE_componentWillUpdate == "function" && v.UNSAFE_componentWillUpdate(l, te, C)),
            typeof v.componentDidUpdate == "function" && (s.flags |= 4),
            typeof v.getSnapshotBeforeUpdate == "function" && (s.flags |= 1024)) : (typeof v.componentDidUpdate != "function" || T === n.memoizedProps && $ === n.memoizedState || (s.flags |= 4),
            typeof v.getSnapshotBeforeUpdate != "function" || T === n.memoizedProps && $ === n.memoizedState || (s.flags |= 1024),
            s.memoizedProps = l,
            s.memoizedState = te),
            v.props = l,
            v.state = te,
            v.context = C,
            l = D) : (typeof v.componentDidUpdate != "function" || T === n.memoizedProps && $ === n.memoizedState || (s.flags |= 4),
            typeof v.getSnapshotBeforeUpdate != "function" || T === n.memoizedProps && $ === n.memoizedState || (s.flags |= 1024),
            l = !1)
        }
        return pc(n, s, o, l, p, d)
    }
    function pc(n, s, o, l, d, p) {
        bm(n, s);
        var v = (s.flags & 128) !== 0;
        if (!l && !v)
            return d && _p(s, o, !1),
            jn(n, s, p);
        l = s.stateNode,
        PS.current = s;
        var T = v && typeof o.getDerivedStateFromError != "function" ? null : l.render();
        return s.flags |= 1,
        n !== null && v ? (s.child = ks(s, n.child, null, p),
        s.child = ks(s, null, T, p)) : bt(n, s, T, p),
        s.memoizedState = l.state,
        d && _p(s, o, !0),
        s.child
    }
    function Em(n) {
        var s = n.stateNode;
        s.pendingContext ? Cp(n, s.pendingContext, s.pendingContext !== s.context) : s.context && Cp(n, s.context, !1),
        Yu(n, s.containerInfo)
    }
    function Tm(n, s, o, l, d) {
        return bs(),
        Hu(d),
        s.flags |= 256,
        bt(n, s, o, l),
        s.child
    }
    var mc = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0
    };
    function gc(n) {
        return {
            baseLanes: n,
            cachePool: null,
            transitions: null
        }
    }
    function Cm(n, s, o) {
        var l = s.pendingProps, d = $e.current, p = !1, v = (s.flags & 128) !== 0, T;
        if ((T = v) || (T = n !== null && n.memoizedState === null ? !1 : (d & 2) !== 0),
        T ? (p = !0,
        s.flags &= -129) : (n === null || n.memoizedState !== null) && (d |= 1),
        Fe($e, d & 1),
        n === null)
            return $u(s),
            n = s.memoizedState,
            n !== null && (n = n.dehydrated,
            n !== null) ? ((s.mode & 1) === 0 ? s.lanes = 1 : n.data === "$!" ? s.lanes = 8 : s.lanes = 1073741824,
            null) : (v = l.children,
            n = l.fallback,
            p ? (l = s.mode,
            p = s.child,
            v = {
                mode: "hidden",
                children: v
            },
            (l & 1) === 0 && p !== null ? (p.childLanes = 0,
            p.pendingProps = v) : p = Ba(v, l, 0, null),
            n = Vr(n, l, o, null),
            p.return = s,
            n.return = s,
            p.sibling = n,
            s.child = p,
            s.child.memoizedState = gc(o),
            s.memoizedState = mc,
            n) : yc(s, v));
        if (d = n.memoizedState,
        d !== null && (T = d.dehydrated,
        T !== null))
            return _S(n, s, v, l, T, d, o);
        if (p) {
            p = l.fallback,
            v = s.mode,
            d = n.child,
            T = d.sibling;
            var C = {
                mode: "hidden",
                children: l.children
            };
            return (v & 1) === 0 && s.child !== d ? (l = s.child,
            l.childLanes = 0,
            l.pendingProps = C,
            s.deletions = null) : (l = ar(d, C),
            l.subtreeFlags = d.subtreeFlags & 14680064),
            T !== null ? p = ar(T, p) : (p = Vr(p, v, o, null),
            p.flags |= 2),
            p.return = s,
            l.return = s,
            l.sibling = p,
            s.child = l,
            l = p,
            p = s.child,
            v = n.child.memoizedState,
            v = v === null ? gc(o) : {
                baseLanes: v.baseLanes | o,
                cachePool: null,
                transitions: v.transitions
            },
            p.memoizedState = v,
            p.childLanes = n.childLanes & ~o,
            s.memoizedState = mc,
            l
        }
        return p = n.child,
        n = p.sibling,
        l = ar(p, {
            mode: "visible",
            children: l.children
        }),
        (s.mode & 1) === 0 && (l.lanes = o),
        l.return = s,
        l.sibling = null,
        n !== null && (o = s.deletions,
        o === null ? (s.deletions = [n],
        s.flags |= 16) : o.push(n)),
        s.child = l,
        s.memoizedState = null,
        l
    }
    function yc(n, s) {
        return s = Ba({
            mode: "visible",
            children: s
        }, n.mode, 0, null),
        s.return = n,
        n.child = s
    }
    function Pa(n, s, o, l) {
        return l !== null && Hu(l),
        ks(s, n.child, null, o),
        n = yc(s, s.pendingProps.children),
        n.flags |= 2,
        s.memoizedState = null,
        n
    }
    function _S(n, s, o, l, d, p, v) {
        if (o)
            return s.flags & 256 ? (s.flags &= -257,
            l = dc(Error(r(422))),
            Pa(n, s, v, l)) : s.memoizedState !== null ? (s.child = n.child,
            s.flags |= 128,
            null) : (p = l.fallback,
            d = s.mode,
            l = Ba({
                mode: "visible",
                children: l.children
            }, d, 0, null),
            p = Vr(p, d, v, null),
            p.flags |= 2,
            l.return = s,
            p.return = s,
            l.sibling = p,
            s.child = l,
            (s.mode & 1) !== 0 && ks(s, n.child, null, v),
            s.child.memoizedState = gc(v),
            s.memoizedState = mc,
            p);
        if ((s.mode & 1) === 0)
            return Pa(n, s, v, null);
        if (d.data === "$!") {
            if (l = d.nextSibling && d.nextSibling.dataset,
            l)
                var T = l.dgst;
            return l = T,
            p = Error(r(419)),
            l = dc(p, l, void 0),
            Pa(n, s, v, l)
        }
        if (T = (v & n.childLanes) !== 0,
        _t || T) {
            if (l = at,
            l !== null) {
                switch (v & -v) {
                case 4:
                    d = 2;
                    break;
                case 16:
                    d = 8;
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
                    d = 32;
                    break;
                case 536870912:
                    d = 268435456;
                    break;
                default:
                    d = 0
                }
                d = (d & (l.suspendedLanes | v)) !== 0 ? 0 : d,
                d !== 0 && d !== p.retryLane && (p.retryLane = d,
                Nn(n, d),
                an(l, n, d, -1))
            }
            return jc(),
            l = dc(Error(r(421))),
            Pa(n, s, v, l)
        }
        return d.data === "$?" ? (s.flags |= 128,
        s.child = n.child,
        s = US.bind(null, n),
        d._reactRetry = s,
        null) : (n = p.treeContext,
        Vt = Xn(d.nextSibling),
        It = s,
        Ue = !0,
        nn = null,
        n !== null && ($t[Ht++] = An,
        $t[Ht++] = Rn,
        $t[Ht++] = Rr,
        An = n.id,
        Rn = n.overflow,
        Rr = s),
        s = yc(s, l.children),
        s.flags |= 4096,
        s)
    }
    function Pm(n, s, o) {
        n.lanes |= s;
        var l = n.alternate;
        l !== null && (l.lanes |= s),
        Qu(n.return, s, o)
    }
    function vc(n, s, o, l, d) {
        var p = n.memoizedState;
        p === null ? n.memoizedState = {
            isBackwards: s,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: o,
            tailMode: d
        } : (p.isBackwards = s,
        p.rendering = null,
        p.renderingStartTime = 0,
        p.last = l,
        p.tail = o,
        p.tailMode = d)
    }
    function _m(n, s, o) {
        var l = s.pendingProps
          , d = l.revealOrder
          , p = l.tail;
        if (bt(n, s, l.children, o),
        l = $e.current,
        (l & 2) !== 0)
            l = l & 1 | 2,
            s.flags |= 128;
        else {
            if (n !== null && (n.flags & 128) !== 0)
                e: for (n = s.child; n !== null; ) {
                    if (n.tag === 13)
                        n.memoizedState !== null && Pm(n, o, s);
                    else if (n.tag === 19)
                        Pm(n, o, s);
                    else if (n.child !== null) {
                        n.child.return = n,
                        n = n.child;
                        continue
                    }
                    if (n === s)
                        break e;
                    for (; n.sibling === null; ) {
                        if (n.return === null || n.return === s)
                            break e;
                        n = n.return
                    }
                    n.sibling.return = n.return,
                    n = n.sibling
                }
            l &= 1
        }
        if (Fe($e, l),
        (s.mode & 1) === 0)
            s.memoizedState = null;
        else
            switch (d) {
            case "forwards":
                for (o = s.child,
                d = null; o !== null; )
                    n = o.alternate,
                    n !== null && xa(n) === null && (d = o),
                    o = o.sibling;
                o = d,
                o === null ? (d = s.child,
                s.child = null) : (d = o.sibling,
                o.sibling = null),
                vc(s, !1, d, o, p);
                break;
            case "backwards":
                for (o = null,
                d = s.child,
                s.child = null; d !== null; ) {
                    if (n = d.alternate,
                    n !== null && xa(n) === null) {
                        s.child = d;
                        break
                    }
                    n = d.sibling,
                    d.sibling = o,
                    o = d,
                    d = n
                }
                vc(s, !0, o, null, p);
                break;
            case "together":
                vc(s, !1, null, null, void 0);
                break;
            default:
                s.memoizedState = null
            }
        return s.child
    }
    function _a(n, s) {
        (s.mode & 1) === 0 && n !== null && (n.alternate = null,
        s.alternate = null,
        s.flags |= 2)
    }
    function jn(n, s, o) {
        if (n !== null && (s.dependencies = n.dependencies),
        Lr |= s.lanes,
        (o & s.childLanes) === 0)
            return null;
        if (n !== null && s.child !== n.child)
            throw Error(r(153));
        if (s.child !== null) {
            for (n = s.child,
            o = ar(n, n.pendingProps),
            s.child = o,
            o.return = s; n.sibling !== null; )
                n = n.sibling,
                o = o.sibling = ar(n, n.pendingProps),
                o.return = s;
            o.sibling = null
        }
        return s.child
    }
    function AS(n, s, o) {
        switch (s.tag) {
        case 3:
            Em(s),
            bs();
            break;
        case 5:
            zp(s);
            break;
        case 1:
            Pt(s.type) && ca(s);
            break;
        case 4:
            Yu(s, s.stateNode.containerInfo);
            break;
        case 10:
            var l = s.type._context
              , d = s.memoizedProps.value;
            Fe(ga, l._currentValue),
            l._currentValue = d;
            break;
        case 13:
            if (l = s.memoizedState,
            l !== null)
                return l.dehydrated !== null ? (Fe($e, $e.current & 1),
                s.flags |= 128,
                null) : (o & s.child.childLanes) !== 0 ? Cm(n, s, o) : (Fe($e, $e.current & 1),
                n = jn(n, s, o),
                n !== null ? n.sibling : null);
            Fe($e, $e.current & 1);
            break;
        case 19:
            if (l = (o & s.childLanes) !== 0,
            (n.flags & 128) !== 0) {
                if (l)
                    return _m(n, s, o);
                s.flags |= 128
            }
            if (d = s.memoizedState,
            d !== null && (d.rendering = null,
            d.tail = null,
            d.lastEffect = null),
            Fe($e, $e.current),
            l)
                break;
            return null;
        case 22:
        case 23:
            return s.lanes = 0,
            Sm(n, s, o)
        }
        return jn(n, s, o)
    }
    var Am, wc, Rm, Nm;
    Am = function(n, s) {
        for (var o = s.child; o !== null; ) {
            if (o.tag === 5 || o.tag === 6)
                n.appendChild(o.stateNode);
            else if (o.tag !== 4 && o.child !== null) {
                o.child.return = o,
                o = o.child;
                continue
            }
            if (o === s)
                break;
            for (; o.sibling === null; ) {
                if (o.return === null || o.return === s)
                    return;
                o = o.return
            }
            o.sibling.return = o.return,
            o = o.sibling
        }
    }
    ,
    wc = function() {}
    ,
    Rm = function(n, s, o, l) {
        var d = n.memoizedProps;
        if (d !== l) {
            n = s.stateNode,
            jr(mn.current);
            var p = null;
            switch (o) {
            case "input":
                d = Ql(n, d),
                l = Ql(n, l),
                p = [];
                break;
            case "select":
                d = G({}, d, {
                    value: void 0
                }),
                l = G({}, l, {
                    value: void 0
                }),
                p = [];
                break;
            case "textarea":
                d = Yl(n, d),
                l = Yl(n, l),
                p = [];
                break;
            default:
                typeof d.onClick != "function" && typeof l.onClick == "function" && (n.onclick = aa)
            }
            Zl(o, l);
            var v;
            o = null;
            for (D in d)
                if (!l.hasOwnProperty(D) && d.hasOwnProperty(D) && d[D] != null)
                    if (D === "style") {
                        var T = d[D];
                        for (v in T)
                            T.hasOwnProperty(v) && (o || (o = {}),
                            o[v] = "")
                    } else
                        D !== "dangerouslySetInnerHTML" && D !== "children" && D !== "suppressContentEditableWarning" && D !== "suppressHydrationWarning" && D !== "autoFocus" && (a.hasOwnProperty(D) ? p || (p = []) : (p = p || []).push(D, null));
            for (D in l) {
                var C = l[D];
                if (T = d != null ? d[D] : void 0,
                l.hasOwnProperty(D) && C !== T && (C != null || T != null))
                    if (D === "style")
                        if (T) {
                            for (v in T)
                                !T.hasOwnProperty(v) || C && C.hasOwnProperty(v) || (o || (o = {}),
                                o[v] = "");
                            for (v in C)
                                C.hasOwnProperty(v) && T[v] !== C[v] && (o || (o = {}),
                                o[v] = C[v])
                        } else
                            o || (p || (p = []),
                            p.push(D, o)),
                            o = C;
                    else
                        D === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0,
                        T = T ? T.__html : void 0,
                        C != null && T !== C && (p = p || []).push(D, C)) : D === "children" ? typeof C != "string" && typeof C != "number" || (p = p || []).push(D, "" + C) : D !== "suppressContentEditableWarning" && D !== "suppressHydrationWarning" && (a.hasOwnProperty(D) ? (C != null && D === "onScroll" && Ie("scroll", n),
                        p || T === C || (p = [])) : (p = p || []).push(D, C))
            }
            o && (p = p || []).push("style", o);
            var D = p;
            (s.updateQueue = D) && (s.flags |= 4)
        }
    }
    ,
    Nm = function(n, s, o, l) {
        o !== l && (s.flags |= 4)
    }
    ;
    function $i(n, s) {
        if (!Ue)
            switch (n.tailMode) {
            case "hidden":
                s = n.tail;
                for (var o = null; s !== null; )
                    s.alternate !== null && (o = s),
                    s = s.sibling;
                o === null ? n.tail = null : o.sibling = null;
                break;
            case "collapsed":
                o = n.tail;
                for (var l = null; o !== null; )
                    o.alternate !== null && (l = o),
                    o = o.sibling;
                l === null ? s || n.tail === null ? n.tail = null : n.tail.sibling = null : l.sibling = null
            }
    }
    function yt(n) {
        var s = n.alternate !== null && n.alternate.child === n.child
          , o = 0
          , l = 0;
        if (s)
            for (var d = n.child; d !== null; )
                o |= d.lanes | d.childLanes,
                l |= d.subtreeFlags & 14680064,
                l |= d.flags & 14680064,
                d.return = n,
                d = d.sibling;
        else
            for (d = n.child; d !== null; )
                o |= d.lanes | d.childLanes,
                l |= d.subtreeFlags,
                l |= d.flags,
                d.return = n,
                d = d.sibling;
        return n.subtreeFlags |= l,
        n.childLanes = o,
        s
    }
    function RS(n, s, o) {
        var l = s.pendingProps;
        switch (Uu(s),
        s.tag) {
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
            return yt(s),
            null;
        case 1:
            return Pt(s.type) && ua(),
            yt(s),
            null;
        case 3:
            return l = s.stateNode,
            Cs(),
            Ve(Ct),
            Ve(mt),
            ec(),
            l.pendingContext && (l.context = l.pendingContext,
            l.pendingContext = null),
            (n === null || n.child === null) && (pa(s) ? s.flags |= 4 : n === null || n.memoizedState.isDehydrated && (s.flags & 256) === 0 || (s.flags |= 1024,
            nn !== null && (Rc(nn),
            nn = null))),
            wc(n, s),
            yt(s),
            null;
        case 5:
            Ju(s);
            var d = jr(Ii.current);
            if (o = s.type,
            n !== null && s.stateNode != null)
                Rm(n, s, o, l, d),
                n.ref !== s.ref && (s.flags |= 512,
                s.flags |= 2097152);
            else {
                if (!l) {
                    if (s.stateNode === null)
                        throw Error(r(166));
                    return yt(s),
                    null
                }
                if (n = jr(mn.current),
                pa(s)) {
                    l = s.stateNode,
                    o = s.type;
                    var p = s.memoizedProps;
                    switch (l[pn] = s,
                    l[ji] = p,
                    n = (s.mode & 1) !== 0,
                    o) {
                    case "dialog":
                        Ie("cancel", l),
                        Ie("close", l);
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        Ie("load", l);
                        break;
                    case "video":
                    case "audio":
                        for (d = 0; d < Ri.length; d++)
                            Ie(Ri[d], l);
                        break;
                    case "source":
                        Ie("error", l);
                        break;
                    case "img":
                    case "image":
                    case "link":
                        Ie("error", l),
                        Ie("load", l);
                        break;
                    case "details":
                        Ie("toggle", l);
                        break;
                    case "input":
                        dh(l, p),
                        Ie("invalid", l);
                        break;
                    case "select":
                        l._wrapperState = {
                            wasMultiple: !!p.multiple
                        },
                        Ie("invalid", l);
                        break;
                    case "textarea":
                        ph(l, p),
                        Ie("invalid", l)
                    }
                    Zl(o, p),
                    d = null;
                    for (var v in p)
                        if (p.hasOwnProperty(v)) {
                            var T = p[v];
                            v === "children" ? typeof T == "string" ? l.textContent !== T && (p.suppressHydrationWarning !== !0 && oa(l.textContent, T, n),
                            d = ["children", T]) : typeof T == "number" && l.textContent !== "" + T && (p.suppressHydrationWarning !== !0 && oa(l.textContent, T, n),
                            d = ["children", "" + T]) : a.hasOwnProperty(v) && T != null && v === "onScroll" && Ie("scroll", l)
                        }
                    switch (o) {
                    case "input":
                        $n(l),
                        hh(l, p, !0);
                        break;
                    case "textarea":
                        $n(l),
                        gh(l);
                        break;
                    case "select":
                    case "option":
                        break;
                    default:
                        typeof p.onClick == "function" && (l.onclick = aa)
                    }
                    l = d,
                    s.updateQueue = l,
                    l !== null && (s.flags |= 4)
                } else {
                    v = d.nodeType === 9 ? d : d.ownerDocument,
                    n === "http://www.w3.org/1999/xhtml" && (n = yh(o)),
                    n === "http://www.w3.org/1999/xhtml" ? o === "script" ? (n = v.createElement("div"),
                    n.innerHTML = "<script><\/script>",
                    n = n.removeChild(n.firstChild)) : typeof l.is == "string" ? n = v.createElement(o, {
                        is: l.is
                    }) : (n = v.createElement(o),
                    o === "select" && (v = n,
                    l.multiple ? v.multiple = !0 : l.size && (v.size = l.size))) : n = v.createElementNS(n, o),
                    n[pn] = s,
                    n[ji] = l,
                    Am(n, s, !1, !1),
                    s.stateNode = n;
                    e: {
                        switch (v = eu(o, l),
                        o) {
                        case "dialog":
                            Ie("cancel", n),
                            Ie("close", n),
                            d = l;
                            break;
                        case "iframe":
                        case "object":
                        case "embed":
                            Ie("load", n),
                            d = l;
                            break;
                        case "video":
                        case "audio":
                            for (d = 0; d < Ri.length; d++)
                                Ie(Ri[d], n);
                            d = l;
                            break;
                        case "source":
                            Ie("error", n),
                            d = l;
                            break;
                        case "img":
                        case "image":
                        case "link":
                            Ie("error", n),
                            Ie("load", n),
                            d = l;
                            break;
                        case "details":
                            Ie("toggle", n),
                            d = l;
                            break;
                        case "input":
                            dh(n, l),
                            d = Ql(n, l),
                            Ie("invalid", n);
                            break;
                        case "option":
                            d = l;
                            break;
                        case "select":
                            n._wrapperState = {
                                wasMultiple: !!l.multiple
                            },
                            d = G({}, l, {
                                value: void 0
                            }),
                            Ie("invalid", n);
                            break;
                        case "textarea":
                            ph(n, l),
                            d = Yl(n, l),
                            Ie("invalid", n);
                            break;
                        default:
                            d = l
                        }
                        Zl(o, d),
                        T = d;
                        for (p in T)
                            if (T.hasOwnProperty(p)) {
                                var C = T[p];
                                p === "style" ? xh(n, C) : p === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0,
                                C != null && vh(n, C)) : p === "children" ? typeof C == "string" ? (o !== "textarea" || C !== "") && di(n, C) : typeof C == "number" && di(n, "" + C) : p !== "suppressContentEditableWarning" && p !== "suppressHydrationWarning" && p !== "autoFocus" && (a.hasOwnProperty(p) ? C != null && p === "onScroll" && Ie("scroll", n) : C != null && j(n, p, C, v))
                            }
                        switch (o) {
                        case "input":
                            $n(n),
                            hh(n, l, !1);
                            break;
                        case "textarea":
                            $n(n),
                            gh(n);
                            break;
                        case "option":
                            l.value != null && n.setAttribute("value", "" + _e(l.value));
                            break;
                        case "select":
                            n.multiple = !!l.multiple,
                            p = l.value,
                            p != null ? as(n, !!l.multiple, p, !1) : l.defaultValue != null && as(n, !!l.multiple, l.defaultValue, !0);
                            break;
                        default:
                            typeof d.onClick == "function" && (n.onclick = aa)
                        }
                        switch (o) {
                        case "button":
                        case "input":
                        case "select":
                        case "textarea":
                            l = !!l.autoFocus;
                            break e;
                        case "img":
                            l = !0;
                            break e;
                        default:
                            l = !1
                        }
                    }
                    l && (s.flags |= 4)
                }
                s.ref !== null && (s.flags |= 512,
                s.flags |= 2097152)
            }
            return yt(s),
            null;
        case 6:
            if (n && s.stateNode != null)
                Nm(n, s, n.memoizedProps, l);
            else {
                if (typeof l != "string" && s.stateNode === null)
                    throw Error(r(166));
                if (o = jr(Ii.current),
                jr(mn.current),
                pa(s)) {
                    if (l = s.stateNode,
                    o = s.memoizedProps,
                    l[pn] = s,
                    (p = l.nodeValue !== o) && (n = It,
                    n !== null))
                        switch (n.tag) {
                        case 3:
                            oa(l.nodeValue, o, (n.mode & 1) !== 0);
                            break;
                        case 5:
                            n.memoizedProps.suppressHydrationWarning !== !0 && oa(l.nodeValue, o, (n.mode & 1) !== 0)
                        }
                    p && (s.flags |= 4)
                } else
                    l = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(l),
                    l[pn] = s,
                    s.stateNode = l
            }
            return yt(s),
            null;
        case 13:
            if (Ve($e),
            l = s.memoizedState,
            n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
                if (Ue && Vt !== null && (s.mode & 1) !== 0 && (s.flags & 128) === 0)
                    Mp(),
                    bs(),
                    s.flags |= 98560,
                    p = !1;
                else if (p = pa(s),
                l !== null && l.dehydrated !== null) {
                    if (n === null) {
                        if (!p)
                            throw Error(r(318));
                        if (p = s.memoizedState,
                        p = p !== null ? p.dehydrated : null,
                        !p)
                            throw Error(r(317));
                        p[pn] = s
                    } else
                        bs(),
                        (s.flags & 128) === 0 && (s.memoizedState = null),
                        s.flags |= 4;
                    yt(s),
                    p = !1
                } else
                    nn !== null && (Rc(nn),
                    nn = null),
                    p = !0;
                if (!p)
                    return s.flags & 65536 ? s : null
            }
            return (s.flags & 128) !== 0 ? (s.lanes = o,
            s) : (l = l !== null,
            l !== (n !== null && n.memoizedState !== null) && l && (s.child.flags |= 8192,
            (s.mode & 1) !== 0 && (n === null || ($e.current & 1) !== 0 ? rt === 0 && (rt = 3) : jc())),
            s.updateQueue !== null && (s.flags |= 4),
            yt(s),
            null);
        case 4:
            return Cs(),
            wc(n, s),
            n === null && Ni(s.stateNode.containerInfo),
            yt(s),
            null;
        case 10:
            return Ku(s.type._context),
            yt(s),
            null;
        case 17:
            return Pt(s.type) && ua(),
            yt(s),
            null;
        case 19:
            if (Ve($e),
            p = s.memoizedState,
            p === null)
                return yt(s),
                null;
            if (l = (s.flags & 128) !== 0,
            v = p.rendering,
            v === null)
                if (l)
                    $i(p, !1);
                else {
                    if (rt !== 0 || n !== null && (n.flags & 128) !== 0)
                        for (n = s.child; n !== null; ) {
                            if (v = xa(n),
                            v !== null) {
                                for (s.flags |= 128,
                                $i(p, !1),
                                l = v.updateQueue,
                                l !== null && (s.updateQueue = l,
                                s.flags |= 4),
                                s.subtreeFlags = 0,
                                l = o,
                                o = s.child; o !== null; )
                                    p = o,
                                    n = l,
                                    p.flags &= 14680066,
                                    v = p.alternate,
                                    v === null ? (p.childLanes = 0,
                                    p.lanes = n,
                                    p.child = null,
                                    p.subtreeFlags = 0,
                                    p.memoizedProps = null,
                                    p.memoizedState = null,
                                    p.updateQueue = null,
                                    p.dependencies = null,
                                    p.stateNode = null) : (p.childLanes = v.childLanes,
                                    p.lanes = v.lanes,
                                    p.child = v.child,
                                    p.subtreeFlags = 0,
                                    p.deletions = null,
                                    p.memoizedProps = v.memoizedProps,
                                    p.memoizedState = v.memoizedState,
                                    p.updateQueue = v.updateQueue,
                                    p.type = v.type,
                                    n = v.dependencies,
                                    p.dependencies = n === null ? null : {
                                        lanes: n.lanes,
                                        firstContext: n.firstContext
                                    }),
                                    o = o.sibling;
                                return Fe($e, $e.current & 1 | 2),
                                s.child
                            }
                            n = n.sibling
                        }
                    p.tail !== null && Xe() > Rs && (s.flags |= 128,
                    l = !0,
                    $i(p, !1),
                    s.lanes = 4194304)
                }
            else {
                if (!l)
                    if (n = xa(v),
                    n !== null) {
                        if (s.flags |= 128,
                        l = !0,
                        o = n.updateQueue,
                        o !== null && (s.updateQueue = o,
                        s.flags |= 4),
                        $i(p, !0),
                        p.tail === null && p.tailMode === "hidden" && !v.alternate && !Ue)
                            return yt(s),
                            null
                    } else
                        2 * Xe() - p.renderingStartTime > Rs && o !== 1073741824 && (s.flags |= 128,
                        l = !0,
                        $i(p, !1),
                        s.lanes = 4194304);
                p.isBackwards ? (v.sibling = s.child,
                s.child = v) : (o = p.last,
                o !== null ? o.sibling = v : s.child = v,
                p.last = v)
            }
            return p.tail !== null ? (s = p.tail,
            p.rendering = s,
            p.tail = s.sibling,
            p.renderingStartTime = Xe(),
            s.sibling = null,
            o = $e.current,
            Fe($e, l ? o & 1 | 2 : o & 1),
            s) : (yt(s),
            null);
        case 22:
        case 23:
            return Oc(),
            l = s.memoizedState !== null,
            n !== null && n.memoizedState !== null !== l && (s.flags |= 8192),
            l && (s.mode & 1) !== 0 ? (Bt & 1073741824) !== 0 && (yt(s),
            s.subtreeFlags & 6 && (s.flags |= 8192)) : yt(s),
            null;
        case 24:
            return null;
        case 25:
            return null
        }
        throw Error(r(156, s.tag))
    }
    function NS(n, s) {
        switch (Uu(s),
        s.tag) {
        case 1:
            return Pt(s.type) && ua(),
            n = s.flags,
            n & 65536 ? (s.flags = n & -65537 | 128,
            s) : null;
        case 3:
            return Cs(),
            Ve(Ct),
            Ve(mt),
            ec(),
            n = s.flags,
            (n & 65536) !== 0 && (n & 128) === 0 ? (s.flags = n & -65537 | 128,
            s) : null;
        case 5:
            return Ju(s),
            null;
        case 13:
            if (Ve($e),
            n = s.memoizedState,
            n !== null && n.dehydrated !== null) {
                if (s.alternate === null)
                    throw Error(r(340));
                bs()
            }
            return n = s.flags,
            n & 65536 ? (s.flags = n & -65537 | 128,
            s) : null;
        case 19:
            return Ve($e),
            null;
        case 4:
            return Cs(),
            null;
        case 10:
            return Ku(s.type._context),
            null;
        case 22:
        case 23:
            return Oc(),
            null;
        case 24:
            return null;
        default:
            return null
        }
    }
    var Aa = !1
      , vt = !1
      , OS = typeof WeakSet == "function" ? WeakSet : Set
      , J = null;
    function _s(n, s) {
        var o = n.ref;
        if (o !== null)
            if (typeof o == "function")
                try {
                    o(null)
                } catch (l) {
                    We(n, s, l)
                }
            else
                o.current = null
    }
    function xc(n, s, o) {
        try {
            o()
        } catch (l) {
            We(n, s, l)
        }
    }
    var Om = !1;
    function jS(n, s) {
        if (Ou = Go,
        n = cp(),
        Eu(n)) {
            if ("selectionStart"in n)
                var o = {
                    start: n.selectionStart,
                    end: n.selectionEnd
                };
            else
                e: {
                    o = (o = n.ownerDocument) && o.defaultView || window;
                    var l = o.getSelection && o.getSelection();
                    if (l && l.rangeCount !== 0) {
                        o = l.anchorNode;
                        var d = l.anchorOffset
                          , p = l.focusNode;
                        l = l.focusOffset;
                        try {
                            o.nodeType,
                            p.nodeType
                        } catch {
                            o = null;
                            break e
                        }
                        var v = 0
                          , T = -1
                          , C = -1
                          , D = 0
                          , H = 0
                          , q = n
                          , $ = null;
                        t: for (; ; ) {
                            for (var X; q !== o || d !== 0 && q.nodeType !== 3 || (T = v + d),
                            q !== p || l !== 0 && q.nodeType !== 3 || (C = v + l),
                            q.nodeType === 3 && (v += q.nodeValue.length),
                            (X = q.firstChild) !== null; )
                                $ = q,
                                q = X;
                            for (; ; ) {
                                if (q === n)
                                    break t;
                                if ($ === o && ++D === d && (T = v),
                                $ === p && ++H === l && (C = v),
                                (X = q.nextSibling) !== null)
                                    break;
                                q = $,
                                $ = q.parentNode
                            }
                            q = X
                        }
                        o = T === -1 || C === -1 ? null : {
                            start: T,
                            end: C
                        }
                    } else
                        o = null
                }
            o = o || {
                start: 0,
                end: 0
            }
        } else
            o = null;
        for (ju = {
            focusedElem: n,
            selectionRange: o
        },
        Go = !1,
        J = s; J !== null; )
            if (s = J,
            n = s.child,
            (s.subtreeFlags & 1028) !== 0 && n !== null)
                n.return = s,
                J = n;
            else
                for (; J !== null; ) {
                    s = J;
                    try {
                        var te = s.alternate;
                        if ((s.flags & 1024) !== 0)
                            switch (s.tag) {
                            case 0:
                            case 11:
                            case 15:
                                break;
                            case 1:
                                if (te !== null) {
                                    var se = te.memoizedProps
                                      , Ye = te.memoizedState
                                      , M = s.stateNode
                                      , A = M.getSnapshotBeforeUpdate(s.elementType === s.type ? se : rn(s.type, se), Ye);
                                    M.__reactInternalSnapshotBeforeUpdate = A
                                }
                                break;
                            case 3:
                                var L = s.stateNode.containerInfo;
                                L.nodeType === 1 ? L.textContent = "" : L.nodeType === 9 && L.documentElement && L.removeChild(L.documentElement);
                                break;
                            case 5:
                            case 6:
                            case 4:
                            case 17:
                                break;
                            default:
                                throw Error(r(163))
                            }
                    } catch (W) {
                        We(s, s.return, W)
                    }
                    if (n = s.sibling,
                    n !== null) {
                        n.return = s.return,
                        J = n;
                        break
                    }
                    J = s.return
                }
        return te = Om,
        Om = !1,
        te
    }
    function Hi(n, s, o) {
        var l = s.updateQueue;
        if (l = l !== null ? l.lastEffect : null,
        l !== null) {
            var d = l = l.next;
            do {
                if ((d.tag & n) === n) {
                    var p = d.destroy;
                    d.destroy = void 0,
                    p !== void 0 && xc(s, o, p)
                }
                d = d.next
            } while (d !== l)
        }
    }
    function Ra(n, s) {
        if (s = s.updateQueue,
        s = s !== null ? s.lastEffect : null,
        s !== null) {
            var o = s = s.next;
            do {
                if ((o.tag & n) === n) {
                    var l = o.create;
                    o.destroy = l()
                }
                o = o.next
            } while (o !== s)
        }
    }
    function Sc(n) {
        var s = n.ref;
        if (s !== null) {
            var o = n.stateNode;
            switch (n.tag) {
            case 5:
                n = o;
                break;
            default:
                n = o
            }
            typeof s == "function" ? s(n) : s.current = n
        }
    }
    function jm(n) {
        var s = n.alternate;
        s !== null && (n.alternate = null,
        jm(s)),
        n.child = null,
        n.deletions = null,
        n.sibling = null,
        n.tag === 5 && (s = n.stateNode,
        s !== null && (delete s[pn],
        delete s[ji],
        delete s[Fu],
        delete s[mS],
        delete s[gS])),
        n.stateNode = null,
        n.return = null,
        n.dependencies = null,
        n.memoizedProps = null,
        n.memoizedState = null,
        n.pendingProps = null,
        n.stateNode = null,
        n.updateQueue = null
    }
    function Mm(n) {
        return n.tag === 5 || n.tag === 3 || n.tag === 4
    }
    function Lm(n) {
        e: for (; ; ) {
            for (; n.sibling === null; ) {
                if (n.return === null || Mm(n.return))
                    return null;
                n = n.return
            }
            for (n.sibling.return = n.return,
            n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
                if (n.flags & 2 || n.child === null || n.tag === 4)
                    continue e;
                n.child.return = n,
                n = n.child
            }
            if (!(n.flags & 2))
                return n.stateNode
        }
    }
    function bc(n, s, o) {
        var l = n.tag;
        if (l === 5 || l === 6)
            n = n.stateNode,
            s ? o.nodeType === 8 ? o.parentNode.insertBefore(n, s) : o.insertBefore(n, s) : (o.nodeType === 8 ? (s = o.parentNode,
            s.insertBefore(n, o)) : (s = o,
            s.appendChild(n)),
            o = o._reactRootContainer,
            o != null || s.onclick !== null || (s.onclick = aa));
        else if (l !== 4 && (n = n.child,
        n !== null))
            for (bc(n, s, o),
            n = n.sibling; n !== null; )
                bc(n, s, o),
                n = n.sibling
    }
    function kc(n, s, o) {
        var l = n.tag;
        if (l === 5 || l === 6)
            n = n.stateNode,
            s ? o.insertBefore(n, s) : o.appendChild(n);
        else if (l !== 4 && (n = n.child,
        n !== null))
            for (kc(n, s, o),
            n = n.sibling; n !== null; )
                kc(n, s, o),
                n = n.sibling
    }
    var ct = null
      , sn = !1;
    function nr(n, s, o) {
        for (o = o.child; o !== null; )
            Dm(n, s, o),
            o = o.sibling
    }
    function Dm(n, s, o) {
        if (hn && typeof hn.onCommitFiberUnmount == "function")
            try {
                hn.onCommitFiberUnmount($o, o)
            } catch {}
        switch (o.tag) {
        case 5:
            vt || _s(o, s);
        case 6:
            var l = ct
              , d = sn;
            ct = null,
            nr(n, s, o),
            ct = l,
            sn = d,
            ct !== null && (sn ? (n = ct,
            o = o.stateNode,
            n.nodeType === 8 ? n.parentNode.removeChild(o) : n.removeChild(o)) : ct.removeChild(o.stateNode));
            break;
        case 18:
            ct !== null && (sn ? (n = ct,
            o = o.stateNode,
            n.nodeType === 8 ? Du(n.parentNode, o) : n.nodeType === 1 && Du(n, o),
            bi(n)) : Du(ct, o.stateNode));
            break;
        case 4:
            l = ct,
            d = sn,
            ct = o.stateNode.containerInfo,
            sn = !0,
            nr(n, s, o),
            ct = l,
            sn = d;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!vt && (l = o.updateQueue,
            l !== null && (l = l.lastEffect,
            l !== null))) {
                d = l = l.next;
                do {
                    var p = d
                      , v = p.destroy;
                    p = p.tag,
                    v !== void 0 && ((p & 2) !== 0 || (p & 4) !== 0) && xc(o, s, v),
                    d = d.next
                } while (d !== l)
            }
            nr(n, s, o);
            break;
        case 1:
            if (!vt && (_s(o, s),
            l = o.stateNode,
            typeof l.componentWillUnmount == "function"))
                try {
                    l.props = o.memoizedProps,
                    l.state = o.memoizedState,
                    l.componentWillUnmount()
                } catch (T) {
                    We(o, s, T)
                }
            nr(n, s, o);
            break;
        case 21:
            nr(n, s, o);
            break;
        case 22:
            o.mode & 1 ? (vt = (l = vt) || o.memoizedState !== null,
            nr(n, s, o),
            vt = l) : nr(n, s, o);
            break;
        default:
            nr(n, s, o)
        }
    }
    function Fm(n) {
        var s = n.updateQueue;
        if (s !== null) {
            n.updateQueue = null;
            var o = n.stateNode;
            o === null && (o = n.stateNode = new OS),
            s.forEach(function(l) {
                var d = zS.bind(null, n, l);
                o.has(l) || (o.add(l),
                l.then(d, d))
            })
        }
    }
    function on(n, s) {
        var o = s.deletions;
        if (o !== null)
            for (var l = 0; l < o.length; l++) {
                var d = o[l];
                try {
                    var p = n
                      , v = s
                      , T = v;
                    e: for (; T !== null; ) {
                        switch (T.tag) {
                        case 5:
                            ct = T.stateNode,
                            sn = !1;
                            break e;
                        case 3:
                            ct = T.stateNode.containerInfo,
                            sn = !0;
                            break e;
                        case 4:
                            ct = T.stateNode.containerInfo,
                            sn = !0;
                            break e
                        }
                        T = T.return
                    }
                    if (ct === null)
                        throw Error(r(160));
                    Dm(p, v, d),
                    ct = null,
                    sn = !1;
                    var C = d.alternate;
                    C !== null && (C.return = null),
                    d.return = null
                } catch (D) {
                    We(d, s, D)
                }
            }
        if (s.subtreeFlags & 12854)
            for (s = s.child; s !== null; )
                Im(s, n),
                s = s.sibling
    }
    function Im(n, s) {
        var o = n.alternate
          , l = n.flags;
        switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (on(s, n),
            yn(n),
            l & 4) {
                try {
                    Hi(3, n, n.return),
                    Ra(3, n)
                } catch (se) {
                    We(n, n.return, se)
                }
                try {
                    Hi(5, n, n.return)
                } catch (se) {
                    We(n, n.return, se)
                }
            }
            break;
        case 1:
            on(s, n),
            yn(n),
            l & 512 && o !== null && _s(o, o.return);
            break;
        case 5:
            if (on(s, n),
            yn(n),
            l & 512 && o !== null && _s(o, o.return),
            n.flags & 32) {
                var d = n.stateNode;
                try {
                    di(d, "")
                } catch (se) {
                    We(n, n.return, se)
                }
            }
            if (l & 4 && (d = n.stateNode,
            d != null)) {
                var p = n.memoizedProps
                  , v = o !== null ? o.memoizedProps : p
                  , T = n.type
                  , C = n.updateQueue;
                if (n.updateQueue = null,
                C !== null)
                    try {
                        T === "input" && p.type === "radio" && p.name != null && fh(d, p),
                        eu(T, v);
                        var D = eu(T, p);
                        for (v = 0; v < C.length; v += 2) {
                            var H = C[v]
                              , q = C[v + 1];
                            H === "style" ? xh(d, q) : H === "dangerouslySetInnerHTML" ? vh(d, q) : H === "children" ? di(d, q) : j(d, H, q, D)
                        }
                        switch (T) {
                        case "input":
                            Gl(d, p);
                            break;
                        case "textarea":
                            mh(d, p);
                            break;
                        case "select":
                            var $ = d._wrapperState.wasMultiple;
                            d._wrapperState.wasMultiple = !!p.multiple;
                            var X = p.value;
                            X != null ? as(d, !!p.multiple, X, !1) : $ !== !!p.multiple && (p.defaultValue != null ? as(d, !!p.multiple, p.defaultValue, !0) : as(d, !!p.multiple, p.multiple ? [] : "", !1))
                        }
                        d[ji] = p
                    } catch (se) {
                        We(n, n.return, se)
                    }
            }
            break;
        case 6:
            if (on(s, n),
            yn(n),
            l & 4) {
                if (n.stateNode === null)
                    throw Error(r(162));
                d = n.stateNode,
                p = n.memoizedProps;
                try {
                    d.nodeValue = p
                } catch (se) {
                    We(n, n.return, se)
                }
            }
            break;
        case 3:
            if (on(s, n),
            yn(n),
            l & 4 && o !== null && o.memoizedState.isDehydrated)
                try {
                    bi(s.containerInfo)
                } catch (se) {
                    We(n, n.return, se)
                }
            break;
        case 4:
            on(s, n),
            yn(n);
            break;
        case 13:
            on(s, n),
            yn(n),
            d = n.child,
            d.flags & 8192 && (p = d.memoizedState !== null,
            d.stateNode.isHidden = p,
            !p || d.alternate !== null && d.alternate.memoizedState !== null || (Cc = Xe())),
            l & 4 && Fm(n);
            break;
        case 22:
            if (H = o !== null && o.memoizedState !== null,
            n.mode & 1 ? (vt = (D = vt) || H,
            on(s, n),
            vt = D) : on(s, n),
            yn(n),
            l & 8192) {
                if (D = n.memoizedState !== null,
                (n.stateNode.isHidden = D) && !H && (n.mode & 1) !== 0)
                    for (J = n,
                    H = n.child; H !== null; ) {
                        for (q = J = H; J !== null; ) {
                            switch ($ = J,
                            X = $.child,
                            $.tag) {
                            case 0:
                            case 11:
                            case 14:
                            case 15:
                                Hi(4, $, $.return);
                                break;
                            case 1:
                                _s($, $.return);
                                var te = $.stateNode;
                                if (typeof te.componentWillUnmount == "function") {
                                    l = $,
                                    o = $.return;
                                    try {
                                        s = l,
                                        te.props = s.memoizedProps,
                                        te.state = s.memoizedState,
                                        te.componentWillUnmount()
                                    } catch (se) {
                                        We(l, o, se)
                                    }
                                }
                                break;
                            case 5:
                                _s($, $.return);
                                break;
                            case 22:
                                if ($.memoizedState !== null) {
                                    Um(q);
                                    continue
                                }
                            }
                            X !== null ? (X.return = $,
                            J = X) : Um(q)
                        }
                        H = H.sibling
                    }
                e: for (H = null,
                q = n; ; ) {
                    if (q.tag === 5) {
                        if (H === null) {
                            H = q;
                            try {
                                d = q.stateNode,
                                D ? (p = d.style,
                                typeof p.setProperty == "function" ? p.setProperty("display", "none", "important") : p.display = "none") : (T = q.stateNode,
                                C = q.memoizedProps.style,
                                v = C != null && C.hasOwnProperty("display") ? C.display : null,
                                T.style.display = wh("display", v))
                            } catch (se) {
                                We(n, n.return, se)
                            }
                        }
                    } else if (q.tag === 6) {
                        if (H === null)
                            try {
                                q.stateNode.nodeValue = D ? "" : q.memoizedProps
                            } catch (se) {
                                We(n, n.return, se)
                            }
                    } else if ((q.tag !== 22 && q.tag !== 23 || q.memoizedState === null || q === n) && q.child !== null) {
                        q.child.return = q,
                        q = q.child;
                        continue
                    }
                    if (q === n)
                        break e;
                    for (; q.sibling === null; ) {
                        if (q.return === null || q.return === n)
                            break e;
                        H === q && (H = null),
                        q = q.return
                    }
                    H === q && (H = null),
                    q.sibling.return = q.return,
                    q = q.sibling
                }
            }
            break;
        case 19:
            on(s, n),
            yn(n),
            l & 4 && Fm(n);
            break;
        case 21:
            break;
        default:
            on(s, n),
            yn(n)
        }
    }
    function yn(n) {
        var s = n.flags;
        if (s & 2) {
            try {
                e: {
                    for (var o = n.return; o !== null; ) {
                        if (Mm(o)) {
                            var l = o;
                            break e
                        }
                        o = o.return
                    }
                    throw Error(r(160))
                }
                switch (l.tag) {
                case 5:
                    var d = l.stateNode;
                    l.flags & 32 && (di(d, ""),
                    l.flags &= -33);
                    var p = Lm(n);
                    kc(n, p, d);
                    break;
                case 3:
                case 4:
                    var v = l.stateNode.containerInfo
                      , T = Lm(n);
                    bc(n, T, v);
                    break;
                default:
                    throw Error(r(161))
                }
            } catch (C) {
                We(n, n.return, C)
            }
            n.flags &= -3
        }
        s & 4096 && (n.flags &= -4097)
    }
    function MS(n, s, o) {
        J = n,
        Vm(n)
    }
    function Vm(n, s, o) {
        for (var l = (n.mode & 1) !== 0; J !== null; ) {
            var d = J
              , p = d.child;
            if (d.tag === 22 && l) {
                var v = d.memoizedState !== null || Aa;
                if (!v) {
                    var T = d.alternate
                      , C = T !== null && T.memoizedState !== null || vt;
                    T = Aa;
                    var D = vt;
                    if (Aa = v,
                    (vt = C) && !D)
                        for (J = d; J !== null; )
                            v = J,
                            C = v.child,
                            v.tag === 22 && v.memoizedState !== null ? zm(d) : C !== null ? (C.return = v,
                            J = C) : zm(d);
                    for (; p !== null; )
                        J = p,
                        Vm(p),
                        p = p.sibling;
                    J = d,
                    Aa = T,
                    vt = D
                }
                Bm(n)
            } else
                (d.subtreeFlags & 8772) !== 0 && p !== null ? (p.return = d,
                J = p) : Bm(n)
        }
    }
    function Bm(n) {
        for (; J !== null; ) {
            var s = J;
            if ((s.flags & 8772) !== 0) {
                var o = s.alternate;
                try {
                    if ((s.flags & 8772) !== 0)
                        switch (s.tag) {
                        case 0:
                        case 11:
                        case 15:
                            vt || Ra(5, s);
                            break;
                        case 1:
                            var l = s.stateNode;
                            if (s.flags & 4 && !vt)
                                if (o === null)
                                    l.componentDidMount();
                                else {
                                    var d = s.elementType === s.type ? o.memoizedProps : rn(s.type, o.memoizedProps);
                                    l.componentDidUpdate(d, o.memoizedState, l.__reactInternalSnapshotBeforeUpdate)
                                }
                            var p = s.updateQueue;
                            p !== null && Up(s, p, l);
                            break;
                        case 3:
                            var v = s.updateQueue;
                            if (v !== null) {
                                if (o = null,
                                s.child !== null)
                                    switch (s.child.tag) {
                                    case 5:
                                        o = s.child.stateNode;
                                        break;
                                    case 1:
                                        o = s.child.stateNode
                                    }
                                Up(s, v, o)
                            }
                            break;
                        case 5:
                            var T = s.stateNode;
                            if (o === null && s.flags & 4) {
                                o = T;
                                var C = s.memoizedProps;
                                switch (s.type) {
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                    C.autoFocus && o.focus();
                                    break;
                                case "img":
                                    C.src && (o.src = C.src)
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
                                var D = s.alternate;
                                if (D !== null) {
                                    var H = D.memoizedState;
                                    if (H !== null) {
                                        var q = H.dehydrated;
                                        q !== null && bi(q)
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
                            throw Error(r(163))
                        }
                    vt || s.flags & 512 && Sc(s)
                } catch ($) {
                    We(s, s.return, $)
                }
            }
            if (s === n) {
                J = null;
                break
            }
            if (o = s.sibling,
            o !== null) {
                o.return = s.return,
                J = o;
                break
            }
            J = s.return
        }
    }
    function Um(n) {
        for (; J !== null; ) {
            var s = J;
            if (s === n) {
                J = null;
                break
            }
            var o = s.sibling;
            if (o !== null) {
                o.return = s.return,
                J = o;
                break
            }
            J = s.return
        }
    }
    function zm(n) {
        for (; J !== null; ) {
            var s = J;
            try {
                switch (s.tag) {
                case 0:
                case 11:
                case 15:
                    var o = s.return;
                    try {
                        Ra(4, s)
                    } catch (C) {
                        We(s, o, C)
                    }
                    break;
                case 1:
                    var l = s.stateNode;
                    if (typeof l.componentDidMount == "function") {
                        var d = s.return;
                        try {
                            l.componentDidMount()
                        } catch (C) {
                            We(s, d, C)
                        }
                    }
                    var p = s.return;
                    try {
                        Sc(s)
                    } catch (C) {
                        We(s, p, C)
                    }
                    break;
                case 5:
                    var v = s.return;
                    try {
                        Sc(s)
                    } catch (C) {
                        We(s, v, C)
                    }
                }
            } catch (C) {
                We(s, s.return, C)
            }
            if (s === n) {
                J = null;
                break
            }
            var T = s.sibling;
            if (T !== null) {
                T.return = s.return,
                J = T;
                break
            }
            J = s.return
        }
    }
    var LS = Math.ceil
      , Na = N.ReactCurrentDispatcher
      , Ec = N.ReactCurrentOwner
      , Kt = N.ReactCurrentBatchConfig
      , Pe = 0
      , at = null
      , et = null
      , dt = 0
      , Bt = 0
      , As = Yn(0)
      , rt = 0
      , qi = null
      , Lr = 0
      , Oa = 0
      , Tc = 0
      , Wi = null
      , At = null
      , Cc = 0
      , Rs = 1 / 0
      , Mn = null
      , ja = !1
      , Pc = null
      , rr = null
      , Ma = !1
      , sr = null
      , La = 0
      , Ki = 0
      , _c = null
      , Da = -1
      , Fa = 0;
    function kt() {
        return (Pe & 6) !== 0 ? Xe() : Da !== -1 ? Da : Da = Xe()
    }
    function ir(n) {
        return (n.mode & 1) === 0 ? 1 : (Pe & 2) !== 0 && dt !== 0 ? dt & -dt : vS.transition !== null ? (Fa === 0 && (Fa = Lh()),
        Fa) : (n = Me,
        n !== 0 || (n = window.event,
        n = n === void 0 ? 16 : Hh(n.type)),
        n)
    }
    function an(n, s, o, l) {
        if (50 < Ki)
            throw Ki = 0,
            _c = null,
            Error(r(185));
        yi(n, o, l),
        ((Pe & 2) === 0 || n !== at) && (n === at && ((Pe & 2) === 0 && (Oa |= o),
        rt === 4 && or(n, dt)),
        Rt(n, l),
        o === 1 && Pe === 0 && (s.mode & 1) === 0 && (Rs = Xe() + 500,
        da && Zn()))
    }
    function Rt(n, s) {
        var o = n.callbackNode;
        v1(n, s);
        var l = Wo(n, n === at ? dt : 0);
        if (l === 0)
            o !== null && Oh(o),
            n.callbackNode = null,
            n.callbackPriority = 0;
        else if (s = l & -l,
        n.callbackPriority !== s) {
            if (o != null && Oh(o),
            s === 1)
                n.tag === 0 ? yS(Hm.bind(null, n)) : Ap(Hm.bind(null, n)),
                hS(function() {
                    (Pe & 6) === 0 && Zn()
                }),
                o = null;
            else {
                switch (Dh(l)) {
                case 1:
                    o = au;
                    break;
                case 4:
                    o = jh;
                    break;
                case 16:
                    o = zo;
                    break;
                case 536870912:
                    o = Mh;
                    break;
                default:
                    o = zo
                }
                o = Jm(o, $m.bind(null, n))
            }
            n.callbackPriority = s,
            n.callbackNode = o
        }
    }
    function $m(n, s) {
        if (Da = -1,
        Fa = 0,
        (Pe & 6) !== 0)
            throw Error(r(327));
        var o = n.callbackNode;
        if (Ns() && n.callbackNode !== o)
            return null;
        var l = Wo(n, n === at ? dt : 0);
        if (l === 0)
            return null;
        if ((l & 30) !== 0 || (l & n.expiredLanes) !== 0 || s)
            s = Ia(n, l);
        else {
            s = l;
            var d = Pe;
            Pe |= 2;
            var p = Wm();
            (at !== n || dt !== s) && (Mn = null,
            Rs = Xe() + 500,
            Fr(n, s));
            do
                try {
                    IS();
                    break
                } catch (T) {
                    qm(n, T)
                }
            while (!0);
            Wu(),
            Na.current = p,
            Pe = d,
            et !== null ? s = 0 : (at = null,
            dt = 0,
            s = rt)
        }
        if (s !== 0) {
            if (s === 2 && (d = lu(n),
            d !== 0 && (l = d,
            s = Ac(n, d))),
            s === 1)
                throw o = qi,
                Fr(n, 0),
                or(n, l),
                Rt(n, Xe()),
                o;
            if (s === 6)
                or(n, l);
            else {
                if (d = n.current.alternate,
                (l & 30) === 0 && !DS(d) && (s = Ia(n, l),
                s === 2 && (p = lu(n),
                p !== 0 && (l = p,
                s = Ac(n, p))),
                s === 1))
                    throw o = qi,
                    Fr(n, 0),
                    or(n, l),
                    Rt(n, Xe()),
                    o;
                switch (n.finishedWork = d,
                n.finishedLanes = l,
                s) {
                case 0:
                case 1:
                    throw Error(r(345));
                case 2:
                    Ir(n, At, Mn);
                    break;
                case 3:
                    if (or(n, l),
                    (l & 130023424) === l && (s = Cc + 500 - Xe(),
                    10 < s)) {
                        if (Wo(n, 0) !== 0)
                            break;
                        if (d = n.suspendedLanes,
                        (d & l) !== l) {
                            kt(),
                            n.pingedLanes |= n.suspendedLanes & d;
                            break
                        }
                        n.timeoutHandle = Lu(Ir.bind(null, n, At, Mn), s);
                        break
                    }
                    Ir(n, At, Mn);
                    break;
                case 4:
                    if (or(n, l),
                    (l & 4194240) === l)
                        break;
                    for (s = n.eventTimes,
                    d = -1; 0 < l; ) {
                        var v = 31 - en(l);
                        p = 1 << v,
                        v = s[v],
                        v > d && (d = v),
                        l &= ~p
                    }
                    if (l = d,
                    l = Xe() - l,
                    l = (120 > l ? 120 : 480 > l ? 480 : 1080 > l ? 1080 : 1920 > l ? 1920 : 3e3 > l ? 3e3 : 4320 > l ? 4320 : 1960 * LS(l / 1960)) - l,
                    10 < l) {
                        n.timeoutHandle = Lu(Ir.bind(null, n, At, Mn), l);
                        break
                    }
                    Ir(n, At, Mn);
                    break;
                case 5:
                    Ir(n, At, Mn);
                    break;
                default:
                    throw Error(r(329))
                }
            }
        }
        return Rt(n, Xe()),
        n.callbackNode === o ? $m.bind(null, n) : null
    }
    function Ac(n, s) {
        var o = Wi;
        return n.current.memoizedState.isDehydrated && (Fr(n, s).flags |= 256),
        n = Ia(n, s),
        n !== 2 && (s = At,
        At = o,
        s !== null && Rc(s)),
        n
    }
    function Rc(n) {
        At === null ? At = n : At.push.apply(At, n)
    }
    function DS(n) {
        for (var s = n; ; ) {
            if (s.flags & 16384) {
                var o = s.updateQueue;
                if (o !== null && (o = o.stores,
                o !== null))
                    for (var l = 0; l < o.length; l++) {
                        var d = o[l]
                          , p = d.getSnapshot;
                        d = d.value;
                        try {
                            if (!tn(p(), d))
                                return !1
                        } catch {
                            return !1
                        }
                    }
            }
            if (o = s.child,
            s.subtreeFlags & 16384 && o !== null)
                o.return = s,
                s = o;
            else {
                if (s === n)
                    break;
                for (; s.sibling === null; ) {
                    if (s.return === null || s.return === n)
                        return !0;
                    s = s.return
                }
                s.sibling.return = s.return,
                s = s.sibling
            }
        }
        return !0
    }
    function or(n, s) {
        for (s &= ~Tc,
        s &= ~Oa,
        n.suspendedLanes |= s,
        n.pingedLanes &= ~s,
        n = n.expirationTimes; 0 < s; ) {
            var o = 31 - en(s)
              , l = 1 << o;
            n[o] = -1,
            s &= ~l
        }
    }
    function Hm(n) {
        if ((Pe & 6) !== 0)
            throw Error(r(327));
        Ns();
        var s = Wo(n, 0);
        if ((s & 1) === 0)
            return Rt(n, Xe()),
            null;
        var o = Ia(n, s);
        if (n.tag !== 0 && o === 2) {
            var l = lu(n);
            l !== 0 && (s = l,
            o = Ac(n, l))
        }
        if (o === 1)
            throw o = qi,
            Fr(n, 0),
            or(n, s),
            Rt(n, Xe()),
            o;
        if (o === 6)
            throw Error(r(345));
        return n.finishedWork = n.current.alternate,
        n.finishedLanes = s,
        Ir(n, At, Mn),
        Rt(n, Xe()),
        null
    }
    function Nc(n, s) {
        var o = Pe;
        Pe |= 1;
        try {
            return n(s)
        } finally {
            Pe = o,
            Pe === 0 && (Rs = Xe() + 500,
            da && Zn())
        }
    }
    function Dr(n) {
        sr !== null && sr.tag === 0 && (Pe & 6) === 0 && Ns();
        var s = Pe;
        Pe |= 1;
        var o = Kt.transition
          , l = Me;
        try {
            if (Kt.transition = null,
            Me = 1,
            n)
                return n()
        } finally {
            Me = l,
            Kt.transition = o,
            Pe = s,
            (Pe & 6) === 0 && Zn()
        }
    }
    function Oc() {
        Bt = As.current,
        Ve(As)
    }
    function Fr(n, s) {
        n.finishedWork = null,
        n.finishedLanes = 0;
        var o = n.timeoutHandle;
        if (o !== -1 && (n.timeoutHandle = -1,
        fS(o)),
        et !== null)
            for (o = et.return; o !== null; ) {
                var l = o;
                switch (Uu(l),
                l.tag) {
                case 1:
                    l = l.type.childContextTypes,
                    l != null && ua();
                    break;
                case 3:
                    Cs(),
                    Ve(Ct),
                    Ve(mt),
                    ec();
                    break;
                case 5:
                    Ju(l);
                    break;
                case 4:
                    Cs();
                    break;
                case 13:
                    Ve($e);
                    break;
                case 19:
                    Ve($e);
                    break;
                case 10:
                    Ku(l.type._context);
                    break;
                case 22:
                case 23:
                    Oc()
                }
                o = o.return
            }
        if (at = n,
        et = n = ar(n.current, null),
        dt = Bt = s,
        rt = 0,
        qi = null,
        Tc = Oa = Lr = 0,
        At = Wi = null,
        Or !== null) {
            for (s = 0; s < Or.length; s++)
                if (o = Or[s],
                l = o.interleaved,
                l !== null) {
                    o.interleaved = null;
                    var d = l.next
                      , p = o.pending;
                    if (p !== null) {
                        var v = p.next;
                        p.next = d,
                        l.next = v
                    }
                    o.pending = l
                }
            Or = null
        }
        return n
    }
    function qm(n, s) {
        do {
            var o = et;
            try {
                if (Wu(),
                Sa.current = Ta,
                ba) {
                    for (var l = He.memoizedState; l !== null; ) {
                        var d = l.queue;
                        d !== null && (d.pending = null),
                        l = l.next
                    }
                    ba = !1
                }
                if (Mr = 0,
                ot = nt = He = null,
                Vi = !1,
                Bi = 0,
                Ec.current = null,
                o === null || o.return === null) {
                    rt = 1,
                    qi = s,
                    et = null;
                    break
                }
                e: {
                    var p = n
                      , v = o.return
                      , T = o
                      , C = s;
                    if (s = dt,
                    T.flags |= 32768,
                    C !== null && typeof C == "object" && typeof C.then == "function") {
                        var D = C
                          , H = T
                          , q = H.tag;
                        if ((H.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
                            var $ = H.alternate;
                            $ ? (H.updateQueue = $.updateQueue,
                            H.memoizedState = $.memoizedState,
                            H.lanes = $.lanes) : (H.updateQueue = null,
                            H.memoizedState = null)
                        }
                        var X = gm(v);
                        if (X !== null) {
                            X.flags &= -257,
                            ym(X, v, T, p, s),
                            X.mode & 1 && mm(p, D, s),
                            s = X,
                            C = D;
                            var te = s.updateQueue;
                            if (te === null) {
                                var se = new Set;
                                se.add(C),
                                s.updateQueue = se
                            } else
                                te.add(C);
                            break e
                        } else {
                            if ((s & 1) === 0) {
                                mm(p, D, s),
                                jc();
                                break e
                            }
                            C = Error(r(426))
                        }
                    } else if (Ue && T.mode & 1) {
                        var Ye = gm(v);
                        if (Ye !== null) {
                            (Ye.flags & 65536) === 0 && (Ye.flags |= 256),
                            ym(Ye, v, T, p, s),
                            Hu(Ps(C, T));
                            break e
                        }
                    }
                    p = C = Ps(C, T),
                    rt !== 4 && (rt = 2),
                    Wi === null ? Wi = [p] : Wi.push(p),
                    p = v;
                    do {
                        switch (p.tag) {
                        case 3:
                            p.flags |= 65536,
                            s &= -s,
                            p.lanes |= s;
                            var M = hm(p, C, s);
                            Bp(p, M);
                            break e;
                        case 1:
                            T = C;
                            var A = p.type
                              , L = p.stateNode;
                            if ((p.flags & 128) === 0 && (typeof A.getDerivedStateFromError == "function" || L !== null && typeof L.componentDidCatch == "function" && (rr === null || !rr.has(L)))) {
                                p.flags |= 65536,
                                s &= -s,
                                p.lanes |= s;
                                var W = pm(p, T, s);
                                Bp(p, W);
                                break e
                            }
                        }
                        p = p.return
                    } while (p !== null)
                }
                Qm(o)
            } catch (ie) {
                s = ie,
                et === o && o !== null && (et = o = o.return);
                continue
            }
            break
        } while (!0)
    }
    function Wm() {
        var n = Na.current;
        return Na.current = Ta,
        n === null ? Ta : n
    }
    function jc() {
        (rt === 0 || rt === 3 || rt === 2) && (rt = 4),
        at === null || (Lr & 268435455) === 0 && (Oa & 268435455) === 0 || or(at, dt)
    }
    function Ia(n, s) {
        var o = Pe;
        Pe |= 2;
        var l = Wm();
        (at !== n || dt !== s) && (Mn = null,
        Fr(n, s));
        do
            try {
                FS();
                break
            } catch (d) {
                qm(n, d)
            }
        while (!0);
        if (Wu(),
        Pe = o,
        Na.current = l,
        et !== null)
            throw Error(r(261));
        return at = null,
        dt = 0,
        rt
    }
    function FS() {
        for (; et !== null; )
            Km(et)
    }
    function IS() {
        for (; et !== null && !u1(); )
            Km(et)
    }
    function Km(n) {
        var s = Ym(n.alternate, n, Bt);
        n.memoizedProps = n.pendingProps,
        s === null ? Qm(n) : et = s,
        Ec.current = null
    }
    function Qm(n) {
        var s = n;
        do {
            var o = s.alternate;
            if (n = s.return,
            (s.flags & 32768) === 0) {
                if (o = RS(o, s, Bt),
                o !== null) {
                    et = o;
                    return
                }
            } else {
                if (o = NS(o, s),
                o !== null) {
                    o.flags &= 32767,
                    et = o;
                    return
                }
                if (n !== null)
                    n.flags |= 32768,
                    n.subtreeFlags = 0,
                    n.deletions = null;
                else {
                    rt = 6,
                    et = null;
                    return
                }
            }
            if (s = s.sibling,
            s !== null) {
                et = s;
                return
            }
            et = s = n
        } while (s !== null);
        rt === 0 && (rt = 5)
    }
    function Ir(n, s, o) {
        var l = Me
          , d = Kt.transition;
        try {
            Kt.transition = null,
            Me = 1,
            VS(n, s, o, l)
        } finally {
            Kt.transition = d,
            Me = l
        }
        return null
    }
    function VS(n, s, o, l) {
        do
            Ns();
        while (sr !== null);
        if ((Pe & 6) !== 0)
            throw Error(r(327));
        o = n.finishedWork;
        var d = n.finishedLanes;
        if (o === null)
            return null;
        if (n.finishedWork = null,
        n.finishedLanes = 0,
        o === n.current)
            throw Error(r(177));
        n.callbackNode = null,
        n.callbackPriority = 0;
        var p = o.lanes | o.childLanes;
        if (w1(n, p),
        n === at && (et = at = null,
        dt = 0),
        (o.subtreeFlags & 2064) === 0 && (o.flags & 2064) === 0 || Ma || (Ma = !0,
        Jm(zo, function() {
            return Ns(),
            null
        })),
        p = (o.flags & 15990) !== 0,
        (o.subtreeFlags & 15990) !== 0 || p) {
            p = Kt.transition,
            Kt.transition = null;
            var v = Me;
            Me = 1;
            var T = Pe;
            Pe |= 4,
            Ec.current = null,
            jS(n, o),
            Im(o, n),
            iS(ju),
            Go = !!Ou,
            ju = Ou = null,
            n.current = o,
            MS(o),
            c1(),
            Pe = T,
            Me = v,
            Kt.transition = p
        } else
            n.current = o;
        if (Ma && (Ma = !1,
        sr = n,
        La = d),
        p = n.pendingLanes,
        p === 0 && (rr = null),
        h1(o.stateNode),
        Rt(n, Xe()),
        s !== null)
            for (l = n.onRecoverableError,
            o = 0; o < s.length; o++)
                d = s[o],
                l(d.value, {
                    componentStack: d.stack,
                    digest: d.digest
                });
        if (ja)
            throw ja = !1,
            n = Pc,
            Pc = null,
            n;
        return (La & 1) !== 0 && n.tag !== 0 && Ns(),
        p = n.pendingLanes,
        (p & 1) !== 0 ? n === _c ? Ki++ : (Ki = 0,
        _c = n) : Ki = 0,
        Zn(),
        null
    }
    function Ns() {
        if (sr !== null) {
            var n = Dh(La)
              , s = Kt.transition
              , o = Me;
            try {
                if (Kt.transition = null,
                Me = 16 > n ? 16 : n,
                sr === null)
                    var l = !1;
                else {
                    if (n = sr,
                    sr = null,
                    La = 0,
                    (Pe & 6) !== 0)
                        throw Error(r(331));
                    var d = Pe;
                    for (Pe |= 4,
                    J = n.current; J !== null; ) {
                        var p = J
                          , v = p.child;
                        if ((J.flags & 16) !== 0) {
                            var T = p.deletions;
                            if (T !== null) {
                                for (var C = 0; C < T.length; C++) {
                                    var D = T[C];
                                    for (J = D; J !== null; ) {
                                        var H = J;
                                        switch (H.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            Hi(8, H, p)
                                        }
                                        var q = H.child;
                                        if (q !== null)
                                            q.return = H,
                                            J = q;
                                        else
                                            for (; J !== null; ) {
                                                H = J;
                                                var $ = H.sibling
                                                  , X = H.return;
                                                if (jm(H),
                                                H === D) {
                                                    J = null;
                                                    break
                                                }
                                                if ($ !== null) {
                                                    $.return = X,
                                                    J = $;
                                                    break
                                                }
                                                J = X
                                            }
                                    }
                                }
                                var te = p.alternate;
                                if (te !== null) {
                                    var se = te.child;
                                    if (se !== null) {
                                        te.child = null;
                                        do {
                                            var Ye = se.sibling;
                                            se.sibling = null,
                                            se = Ye
                                        } while (se !== null)
                                    }
                                }
                                J = p
                            }
                        }
                        if ((p.subtreeFlags & 2064) !== 0 && v !== null)
                            v.return = p,
                            J = v;
                        else
                            e: for (; J !== null; ) {
                                if (p = J,
                                (p.flags & 2048) !== 0)
                                    switch (p.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Hi(9, p, p.return)
                                    }
                                var M = p.sibling;
                                if (M !== null) {
                                    M.return = p.return,
                                    J = M;
                                    break e
                                }
                                J = p.return
                            }
                    }
                    var A = n.current;
                    for (J = A; J !== null; ) {
                        v = J;
                        var L = v.child;
                        if ((v.subtreeFlags & 2064) !== 0 && L !== null)
                            L.return = v,
                            J = L;
                        else
                            e: for (v = A; J !== null; ) {
                                if (T = J,
                                (T.flags & 2048) !== 0)
                                    try {
                                        switch (T.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            Ra(9, T)
                                        }
                                    } catch (ie) {
                                        We(T, T.return, ie)
                                    }
                                if (T === v) {
                                    J = null;
                                    break e
                                }
                                var W = T.sibling;
                                if (W !== null) {
                                    W.return = T.return,
                                    J = W;
                                    break e
                                }
                                J = T.return
                            }
                    }
                    if (Pe = d,
                    Zn(),
                    hn && typeof hn.onPostCommitFiberRoot == "function")
                        try {
                            hn.onPostCommitFiberRoot($o, n)
                        } catch {}
                    l = !0
                }
                return l
            } finally {
                Me = o,
                Kt.transition = s
            }
        }
        return !1
    }
    function Gm(n, s, o) {
        s = Ps(o, s),
        s = hm(n, s, 1),
        n = tr(n, s, 1),
        s = kt(),
        n !== null && (yi(n, 1, s),
        Rt(n, s))
    }
    function We(n, s, o) {
        if (n.tag === 3)
            Gm(n, n, o);
        else
            for (; s !== null; ) {
                if (s.tag === 3) {
                    Gm(s, n, o);
                    break
                } else if (s.tag === 1) {
                    var l = s.stateNode;
                    if (typeof s.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (rr === null || !rr.has(l))) {
                        n = Ps(o, n),
                        n = pm(s, n, 1),
                        s = tr(s, n, 1),
                        n = kt(),
                        s !== null && (yi(s, 1, n),
                        Rt(s, n));
                        break
                    }
                }
                s = s.return
            }
    }
    function BS(n, s, o) {
        var l = n.pingCache;
        l !== null && l.delete(s),
        s = kt(),
        n.pingedLanes |= n.suspendedLanes & o,
        at === n && (dt & o) === o && (rt === 4 || rt === 3 && (dt & 130023424) === dt && 500 > Xe() - Cc ? Fr(n, 0) : Tc |= o),
        Rt(n, s)
    }
    function Xm(n, s) {
        s === 0 && ((n.mode & 1) === 0 ? s = 1 : (s = qo,
        qo <<= 1,
        (qo & 130023424) === 0 && (qo = 4194304)));
        var o = kt();
        n = Nn(n, s),
        n !== null && (yi(n, s, o),
        Rt(n, o))
    }
    function US(n) {
        var s = n.memoizedState
          , o = 0;
        s !== null && (o = s.retryLane),
        Xm(n, o)
    }
    function zS(n, s) {
        var o = 0;
        switch (n.tag) {
        case 13:
            var l = n.stateNode
              , d = n.memoizedState;
            d !== null && (o = d.retryLane);
            break;
        case 19:
            l = n.stateNode;
            break;
        default:
            throw Error(r(314))
        }
        l !== null && l.delete(s),
        Xm(n, o)
    }
    var Ym;
    Ym = function(n, s, o) {
        if (n !== null)
            if (n.memoizedProps !== s.pendingProps || Ct.current)
                _t = !0;
            else {
                if ((n.lanes & o) === 0 && (s.flags & 128) === 0)
                    return _t = !1,
                    AS(n, s, o);
                _t = (n.flags & 131072) !== 0
            }
        else
            _t = !1,
            Ue && (s.flags & 1048576) !== 0 && Rp(s, ha, s.index);
        switch (s.lanes = 0,
        s.tag) {
        case 2:
            var l = s.type;
            _a(n, s),
            n = s.pendingProps;
            var d = ws(s, mt.current);
            Ts(s, o),
            d = rc(null, s, l, n, d, o);
            var p = sc();
            return s.flags |= 1,
            typeof d == "object" && d !== null && typeof d.render == "function" && d.$$typeof === void 0 ? (s.tag = 1,
            s.memoizedState = null,
            s.updateQueue = null,
            Pt(l) ? (p = !0,
            ca(s)) : p = !1,
            s.memoizedState = d.state !== null && d.state !== void 0 ? d.state : null,
            Xu(s),
            d.updater = Ca,
            s.stateNode = d,
            d._reactInternals = s,
            cc(s, l, n, o),
            s = pc(null, s, l, !0, p, o)) : (s.tag = 0,
            Ue && p && Bu(s),
            bt(null, s, d, o),
            s = s.child),
            s;
        case 16:
            l = s.elementType;
            e: {
                switch (_a(n, s),
                n = s.pendingProps,
                d = l._init,
                l = d(l._payload),
                s.type = l,
                d = s.tag = HS(l),
                n = rn(l, n),
                d) {
                case 0:
                    s = hc(null, s, l, n, o);
                    break e;
                case 1:
                    s = km(null, s, l, n, o);
                    break e;
                case 11:
                    s = vm(null, s, l, n, o);
                    break e;
                case 14:
                    s = wm(null, s, l, rn(l.type, n), o);
                    break e
                }
                throw Error(r(306, l, ""))
            }
            return s;
        case 0:
            return l = s.type,
            d = s.pendingProps,
            d = s.elementType === l ? d : rn(l, d),
            hc(n, s, l, d, o);
        case 1:
            return l = s.type,
            d = s.pendingProps,
            d = s.elementType === l ? d : rn(l, d),
            km(n, s, l, d, o);
        case 3:
            e: {
                if (Em(s),
                n === null)
                    throw Error(r(387));
                l = s.pendingProps,
                p = s.memoizedState,
                d = p.element,
                Vp(n, s),
                wa(s, l, null, o);
                var v = s.memoizedState;
                if (l = v.element,
                p.isDehydrated)
                    if (p = {
                        element: l,
                        isDehydrated: !1,
                        cache: v.cache,
                        pendingSuspenseBoundaries: v.pendingSuspenseBoundaries,
                        transitions: v.transitions
                    },
                    s.updateQueue.baseState = p,
                    s.memoizedState = p,
                    s.flags & 256) {
                        d = Ps(Error(r(423)), s),
                        s = Tm(n, s, l, o, d);
                        break e
                    } else if (l !== d) {
                        d = Ps(Error(r(424)), s),
                        s = Tm(n, s, l, o, d);
                        break e
                    } else
                        for (Vt = Xn(s.stateNode.containerInfo.firstChild),
                        It = s,
                        Ue = !0,
                        nn = null,
                        o = Fp(s, null, l, o),
                        s.child = o; o; )
                            o.flags = o.flags & -3 | 4096,
                            o = o.sibling;
                else {
                    if (bs(),
                    l === d) {
                        s = jn(n, s, o);
                        break e
                    }
                    bt(n, s, l, o)
                }
                s = s.child
            }
            return s;
        case 5:
            return zp(s),
            n === null && $u(s),
            l = s.type,
            d = s.pendingProps,
            p = n !== null ? n.memoizedProps : null,
            v = d.children,
            Mu(l, d) ? v = null : p !== null && Mu(l, p) && (s.flags |= 32),
            bm(n, s),
            bt(n, s, v, o),
            s.child;
        case 6:
            return n === null && $u(s),
            null;
        case 13:
            return Cm(n, s, o);
        case 4:
            return Yu(s, s.stateNode.containerInfo),
            l = s.pendingProps,
            n === null ? s.child = ks(s, null, l, o) : bt(n, s, l, o),
            s.child;
        case 11:
            return l = s.type,
            d = s.pendingProps,
            d = s.elementType === l ? d : rn(l, d),
            vm(n, s, l, d, o);
        case 7:
            return bt(n, s, s.pendingProps, o),
            s.child;
        case 8:
            return bt(n, s, s.pendingProps.children, o),
            s.child;
        case 12:
            return bt(n, s, s.pendingProps.children, o),
            s.child;
        case 10:
            e: {
                if (l = s.type._context,
                d = s.pendingProps,
                p = s.memoizedProps,
                v = d.value,
                Fe(ga, l._currentValue),
                l._currentValue = v,
                p !== null)
                    if (tn(p.value, v)) {
                        if (p.children === d.children && !Ct.current) {
                            s = jn(n, s, o);
                            break e
                        }
                    } else
                        for (p = s.child,
                        p !== null && (p.return = s); p !== null; ) {
                            var T = p.dependencies;
                            if (T !== null) {
                                v = p.child;
                                for (var C = T.firstContext; C !== null; ) {
                                    if (C.context === l) {
                                        if (p.tag === 1) {
                                            C = On(-1, o & -o),
                                            C.tag = 2;
                                            var D = p.updateQueue;
                                            if (D !== null) {
                                                D = D.shared;
                                                var H = D.pending;
                                                H === null ? C.next = C : (C.next = H.next,
                                                H.next = C),
                                                D.pending = C
                                            }
                                        }
                                        p.lanes |= o,
                                        C = p.alternate,
                                        C !== null && (C.lanes |= o),
                                        Qu(p.return, o, s),
                                        T.lanes |= o;
                                        break
                                    }
                                    C = C.next
                                }
                            } else if (p.tag === 10)
                                v = p.type === s.type ? null : p.child;
                            else if (p.tag === 18) {
                                if (v = p.return,
                                v === null)
                                    throw Error(r(341));
                                v.lanes |= o,
                                T = v.alternate,
                                T !== null && (T.lanes |= o),
                                Qu(v, o, s),
                                v = p.sibling
                            } else
                                v = p.child;
                            if (v !== null)
                                v.return = p;
                            else
                                for (v = p; v !== null; ) {
                                    if (v === s) {
                                        v = null;
                                        break
                                    }
                                    if (p = v.sibling,
                                    p !== null) {
                                        p.return = v.return,
                                        v = p;
                                        break
                                    }
                                    v = v.return
                                }
                            p = v
                        }
                bt(n, s, d.children, o),
                s = s.child
            }
            return s;
        case 9:
            return d = s.type,
            l = s.pendingProps.children,
            Ts(s, o),
            d = qt(d),
            l = l(d),
            s.flags |= 1,
            bt(n, s, l, o),
            s.child;
        case 14:
            return l = s.type,
            d = rn(l, s.pendingProps),
            d = rn(l.type, d),
            wm(n, s, l, d, o);
        case 15:
            return xm(n, s, s.type, s.pendingProps, o);
        case 17:
            return l = s.type,
            d = s.pendingProps,
            d = s.elementType === l ? d : rn(l, d),
            _a(n, s),
            s.tag = 1,
            Pt(l) ? (n = !0,
            ca(s)) : n = !1,
            Ts(s, o),
            dm(s, l, d),
            cc(s, l, d, o),
            pc(null, s, l, !0, n, o);
        case 19:
            return _m(n, s, o);
        case 22:
            return Sm(n, s, o)
        }
        throw Error(r(156, s.tag))
    }
    ;
    function Jm(n, s) {
        return Nh(n, s)
    }
    function $S(n, s, o, l) {
        this.tag = n,
        this.key = o,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.ref = null,
        this.pendingProps = s,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = l,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function Qt(n, s, o, l) {
        return new $S(n,s,o,l)
    }
    function Mc(n) {
        return n = n.prototype,
        !(!n || !n.isReactComponent)
    }
    function HS(n) {
        if (typeof n == "function")
            return Mc(n) ? 1 : 0;
        if (n != null) {
            if (n = n.$$typeof,
            n === Re)
                return 11;
            if (n === Ge)
                return 14
        }
        return 2
    }
    function ar(n, s) {
        var o = n.alternate;
        return o === null ? (o = Qt(n.tag, s, n.key, n.mode),
        o.elementType = n.elementType,
        o.type = n.type,
        o.stateNode = n.stateNode,
        o.alternate = n,
        n.alternate = o) : (o.pendingProps = s,
        o.type = n.type,
        o.flags = 0,
        o.subtreeFlags = 0,
        o.deletions = null),
        o.flags = n.flags & 14680064,
        o.childLanes = n.childLanes,
        o.lanes = n.lanes,
        o.child = n.child,
        o.memoizedProps = n.memoizedProps,
        o.memoizedState = n.memoizedState,
        o.updateQueue = n.updateQueue,
        s = n.dependencies,
        o.dependencies = s === null ? null : {
            lanes: s.lanes,
            firstContext: s.firstContext
        },
        o.sibling = n.sibling,
        o.index = n.index,
        o.ref = n.ref,
        o
    }
    function Va(n, s, o, l, d, p) {
        var v = 2;
        if (l = n,
        typeof n == "function")
            Mc(n) && (v = 1);
        else if (typeof n == "string")
            v = 5;
        else
            e: switch (n) {
            case Q:
                return Vr(o.children, d, p, s);
            case U:
                v = 8,
                d |= 8;
                break;
            case he:
                return n = Qt(12, o, s, d | 2),
                n.elementType = he,
                n.lanes = p,
                n;
            case Oe:
                return n = Qt(13, o, s, d),
                n.elementType = Oe,
                n.lanes = p,
                n;
            case De:
                return n = Qt(19, o, s, d),
                n.elementType = De,
                n.lanes = p,
                n;
            case pe:
                return Ba(o, d, p, s);
            default:
                if (typeof n == "object" && n !== null)
                    switch (n.$$typeof) {
                    case ee:
                        v = 10;
                        break e;
                    case be:
                        v = 9;
                        break e;
                    case Re:
                        v = 11;
                        break e;
                    case Ge:
                        v = 14;
                        break e;
                    case Se:
                        v = 16,
                        l = null;
                        break e
                    }
                throw Error(r(130, n == null ? n : typeof n, ""))
            }
        return s = Qt(v, o, s, d),
        s.elementType = n,
        s.type = l,
        s.lanes = p,
        s
    }
    function Vr(n, s, o, l) {
        return n = Qt(7, n, l, s),
        n.lanes = o,
        n
    }
    function Ba(n, s, o, l) {
        return n = Qt(22, n, l, s),
        n.elementType = pe,
        n.lanes = o,
        n.stateNode = {
            isHidden: !1
        },
        n
    }
    function Lc(n, s, o) {
        return n = Qt(6, n, null, s),
        n.lanes = o,
        n
    }
    function Dc(n, s, o) {
        return s = Qt(4, n.children !== null ? n.children : [], n.key, s),
        s.lanes = o,
        s.stateNode = {
            containerInfo: n.containerInfo,
            pendingChildren: null,
            implementation: n.implementation
        },
        s
    }
    function qS(n, s, o, l, d) {
        this.tag = s,
        this.containerInfo = n,
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.pendingContext = this.context = null,
        this.callbackPriority = 0,
        this.eventTimes = uu(0),
        this.expirationTimes = uu(-1),
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = uu(0),
        this.identifierPrefix = l,
        this.onRecoverableError = d,
        this.mutableSourceEagerHydrationData = null
    }
    function Fc(n, s, o, l, d, p, v, T, C) {
        return n = new qS(n,s,o,T,C),
        s === 1 ? (s = 1,
        p === !0 && (s |= 8)) : s = 0,
        p = Qt(3, null, null, s),
        n.current = p,
        p.stateNode = n,
        p.memoizedState = {
            element: l,
            isDehydrated: o,
            cache: null,
            transitions: null,
            pendingSuspenseBoundaries: null
        },
        Xu(p),
        n
    }
    function WS(n, s, o) {
        var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: K,
            key: l == null ? null : "" + l,
            children: n,
            containerInfo: s,
            implementation: o
        }
    }
    function Zm(n) {
        if (!n)
            return Jn;
        n = n._reactInternals;
        e: {
            if (Pr(n) !== n || n.tag !== 1)
                throw Error(r(170));
            var s = n;
            do {
                switch (s.tag) {
                case 3:
                    s = s.stateNode.context;
                    break e;
                case 1:
                    if (Pt(s.type)) {
                        s = s.stateNode.__reactInternalMemoizedMergedChildContext;
                        break e
                    }
                }
                s = s.return
            } while (s !== null);
            throw Error(r(171))
        }
        if (n.tag === 1) {
            var o = n.type;
            if (Pt(o))
                return Pp(n, o, s)
        }
        return s
    }
    function eg(n, s, o, l, d, p, v, T, C) {
        return n = Fc(o, l, !0, n, d, p, v, T, C),
        n.context = Zm(null),
        o = n.current,
        l = kt(),
        d = ir(o),
        p = On(l, d),
        p.callback = s ?? null,
        tr(o, p, d),
        n.current.lanes = d,
        yi(n, d, l),
        Rt(n, l),
        n
    }
    function Ua(n, s, o, l) {
        var d = s.current
          , p = kt()
          , v = ir(d);
        return o = Zm(o),
        s.context === null ? s.context = o : s.pendingContext = o,
        s = On(p, v),
        s.payload = {
            element: n
        },
        l = l === void 0 ? null : l,
        l !== null && (s.callback = l),
        n = tr(d, s, v),
        n !== null && (an(n, d, v, p),
        va(n, d, v)),
        v
    }
    function za(n) {
        if (n = n.current,
        !n.child)
            return null;
        switch (n.child.tag) {
        case 5:
            return n.child.stateNode;
        default:
            return n.child.stateNode
        }
    }
    function tg(n, s) {
        if (n = n.memoizedState,
        n !== null && n.dehydrated !== null) {
            var o = n.retryLane;
            n.retryLane = o !== 0 && o < s ? o : s
        }
    }
    function Ic(n, s) {
        tg(n, s),
        (n = n.alternate) && tg(n, s)
    }
    function KS() {
        return null
    }
    var ng = typeof reportError == "function" ? reportError : function(n) {
        console.error(n)
    }
    ;
    function Vc(n) {
        this._internalRoot = n
    }
    $a.prototype.render = Vc.prototype.render = function(n) {
        var s = this._internalRoot;
        if (s === null)
            throw Error(r(409));
        Ua(n, s, null, null)
    }
    ,
    $a.prototype.unmount = Vc.prototype.unmount = function() {
        var n = this._internalRoot;
        if (n !== null) {
            this._internalRoot = null;
            var s = n.containerInfo;
            Dr(function() {
                Ua(null, n, null, null)
            }),
            s[Pn] = null
        }
    }
    ;
    function $a(n) {
        this._internalRoot = n
    }
    $a.prototype.unstable_scheduleHydration = function(n) {
        if (n) {
            var s = Vh();
            n = {
                blockedOn: null,
                target: n,
                priority: s
            };
            for (var o = 0; o < Kn.length && s !== 0 && s < Kn[o].priority; o++)
                ;
            Kn.splice(o, 0, n),
            o === 0 && zh(n)
        }
    }
    ;
    function Bc(n) {
        return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11)
    }
    function Ha(n) {
        return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "))
    }
    function rg() {}
    function QS(n, s, o, l, d) {
        if (d) {
            if (typeof l == "function") {
                var p = l;
                l = function() {
                    var D = za(v);
                    p.call(D)
                }
            }
            var v = eg(s, l, n, 0, null, !1, !1, "", rg);
            return n._reactRootContainer = v,
            n[Pn] = v.current,
            Ni(n.nodeType === 8 ? n.parentNode : n),
            Dr(),
            v
        }
        for (; d = n.lastChild; )
            n.removeChild(d);
        if (typeof l == "function") {
            var T = l;
            l = function() {
                var D = za(C);
                T.call(D)
            }
        }
        var C = Fc(n, 0, !1, null, null, !1, !1, "", rg);
        return n._reactRootContainer = C,
        n[Pn] = C.current,
        Ni(n.nodeType === 8 ? n.parentNode : n),
        Dr(function() {
            Ua(s, C, o, l)
        }),
        C
    }
    function qa(n, s, o, l, d) {
        var p = o._reactRootContainer;
        if (p) {
            var v = p;
            if (typeof d == "function") {
                var T = d;
                d = function() {
                    var C = za(v);
                    T.call(C)
                }
            }
            Ua(s, v, n, d)
        } else
            v = QS(o, s, n, d, l);
        return za(v)
    }
    Fh = function(n) {
        switch (n.tag) {
        case 3:
            var s = n.stateNode;
            if (s.current.memoizedState.isDehydrated) {
                var o = gi(s.pendingLanes);
                o !== 0 && (cu(s, o | 1),
                Rt(s, Xe()),
                (Pe & 6) === 0 && (Rs = Xe() + 500,
                Zn()))
            }
            break;
        case 13:
            Dr(function() {
                var l = Nn(n, 1);
                if (l !== null) {
                    var d = kt();
                    an(l, n, 1, d)
                }
            }),
            Ic(n, 1)
        }
    }
    ,
    du = function(n) {
        if (n.tag === 13) {
            var s = Nn(n, 134217728);
            if (s !== null) {
                var o = kt();
                an(s, n, 134217728, o)
            }
            Ic(n, 134217728)
        }
    }
    ,
    Ih = function(n) {
        if (n.tag === 13) {
            var s = ir(n)
              , o = Nn(n, s);
            if (o !== null) {
                var l = kt();
                an(o, n, s, l)
            }
            Ic(n, s)
        }
    }
    ,
    Vh = function() {
        return Me
    }
    ,
    Bh = function(n, s) {
        var o = Me;
        try {
            return Me = n,
            s()
        } finally {
            Me = o
        }
    }
    ,
    ru = function(n, s, o) {
        switch (s) {
        case "input":
            if (Gl(n, o),
            s = o.name,
            o.type === "radio" && s != null) {
                for (o = n; o.parentNode; )
                    o = o.parentNode;
                for (o = o.querySelectorAll("input[name=" + JSON.stringify("" + s) + '][type="radio"]'),
                s = 0; s < o.length; s++) {
                    var l = o[s];
                    if (l !== n && l.form === n.form) {
                        var d = la(l);
                        if (!d)
                            throw Error(r(90));
                        Cr(l),
                        Gl(l, d)
                    }
                }
            }
            break;
        case "textarea":
            mh(n, o);
            break;
        case "select":
            s = o.value,
            s != null && as(n, !!o.multiple, s, !1)
        }
    }
    ,
    Eh = Nc,
    Th = Dr;
    var GS = {
        usingClientEntryPoint: !1,
        Events: [Mi, ys, la, bh, kh, Nc]
    }
      , Qi = {
        findFiberByHostInstance: _r,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom"
    }
      , XS = {
        bundleType: Qi.bundleType,
        version: Qi.version,
        rendererPackageName: Qi.rendererPackageName,
        rendererConfig: Qi.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: N.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(n) {
            return n = Ah(n),
            n === null ? null : n.stateNode
        },
        findFiberByHostInstance: Qi.findFiberByHostInstance || KS,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var Wa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!Wa.isDisabled && Wa.supportsFiber)
            try {
                $o = Wa.inject(XS),
                hn = Wa
            } catch {}
    }
    return Nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = GS,
    Nt.createPortal = function(n, s) {
        var o = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!Bc(s))
            throw Error(r(200));
        return WS(n, s, null, o)
    }
    ,
    Nt.createRoot = function(n, s) {
        if (!Bc(n))
            throw Error(r(299));
        var o = !1
          , l = ""
          , d = ng;
        return s != null && (s.unstable_strictMode === !0 && (o = !0),
        s.identifierPrefix !== void 0 && (l = s.identifierPrefix),
        s.onRecoverableError !== void 0 && (d = s.onRecoverableError)),
        s = Fc(n, 1, !1, null, null, o, !1, l, d),
        n[Pn] = s.current,
        Ni(n.nodeType === 8 ? n.parentNode : n),
        new Vc(s)
    }
    ,
    Nt.findDOMNode = function(n) {
        if (n == null)
            return null;
        if (n.nodeType === 1)
            return n;
        var s = n._reactInternals;
        if (s === void 0)
            throw typeof n.render == "function" ? Error(r(188)) : (n = Object.keys(n).join(","),
            Error(r(268, n)));
        return n = Ah(s),
        n = n === null ? null : n.stateNode,
        n
    }
    ,
    Nt.flushSync = function(n) {
        return Dr(n)
    }
    ,
    Nt.hydrate = function(n, s, o) {
        if (!Ha(s))
            throw Error(r(200));
        return qa(null, n, s, !0, o)
    }
    ,
    Nt.hydrateRoot = function(n, s, o) {
        if (!Bc(n))
            throw Error(r(405));
        var l = o != null && o.hydratedSources || null
          , d = !1
          , p = ""
          , v = ng;
        if (o != null && (o.unstable_strictMode === !0 && (d = !0),
        o.identifierPrefix !== void 0 && (p = o.identifierPrefix),
        o.onRecoverableError !== void 0 && (v = o.onRecoverableError)),
        s = eg(s, null, n, 1, o ?? null, d, !1, p, v),
        n[Pn] = s.current,
        Ni(n),
        l)
            for (n = 0; n < l.length; n++)
                o = l[n],
                d = o._getVersion,
                d = d(o._source),
                s.mutableSourceEagerHydrationData == null ? s.mutableSourceEagerHydrationData = [o, d] : s.mutableSourceEagerHydrationData.push(o, d);
        return new $a(s)
    }
    ,
    Nt.render = function(n, s, o) {
        if (!Ha(s))
            throw Error(r(200));
        return qa(null, n, s, !1, o)
    }
    ,
    Nt.unmountComponentAtNode = function(n) {
        if (!Ha(n))
            throw Error(r(40));
        return n._reactRootContainer ? (Dr(function() {
            qa(null, null, n, !1, function() {
                n._reactRootContainer = null,
                n[Pn] = null
            })
        }),
        !0) : !1
    }
    ,
    Nt.unstable_batchedUpdates = Nc,
    Nt.unstable_renderSubtreeIntoContainer = function(n, s, o, l) {
        if (!Ha(o))
            throw Error(r(200));
        if (n == null || n._reactInternals === void 0)
            throw Error(r(38));
        return qa(n, s, o, !1, l)
    }
    ,
    Nt.version = "18.3.1-next-f1338f8080-20240426",
    Nt
}
var fg;
function G0() {
    if (fg)
        return Hc.exports;
    fg = 1;
    function t() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)
            } catch (e) {
                console.error(e)
            }
    }
    return t(),
    Hc.exports = ob(),
    Hc.exports
}
var hg;
function ab() {
    if (hg)
        return Qa;
    hg = 1;
    var t = G0();
    return Qa.createRoot = t.createRoot,
    Qa.hydrateRoot = t.hydrateRoot,
    Qa
}
var lb = ab();
const ub = Q0(lb)
  , cb = 20
  , db = 1e6
  , Vn = {
    ADD_TOAST: "ADD_TOAST",
    UPDATE_TOAST: "UPDATE_TOAST",
    DISMISS_TOAST: "DISMISS_TOAST",
    REMOVE_TOAST: "REMOVE_TOAST"
};
let Kc = 0;
function fb() {
    return Kc = (Kc + 1) % Number.MAX_VALUE,
    Kc.toString()
}
const Qc = new Map
  , pg = t => {
    if (Qc.has(t))
        return;
    const e = setTimeout( () => {
        Qc.delete(t),
        lo({
            type: Vn.REMOVE_TOAST,
            toastId: t
        })
    }
    , db);
    Qc.set(t, e)
}
  , hb = (t, e) => {
    switch (e.type) {
    case Vn.ADD_TOAST:
        return {
            ...t,
            toasts: [e.toast, ...t.toasts].slice(0, cb)
        };
    case Vn.UPDATE_TOAST:
        return {
            ...t,
            toasts: t.toasts.map(r => r.id === e.toast.id ? {
                ...r,
                ...e.toast
            } : r)
        };
    case Vn.DISMISS_TOAST:
        {
            const {toastId: r} = e;
            return r ? pg(r) : t.toasts.forEach(i => {
                pg(i.id)
            }
            ),
            {
                ...t,
                toasts: t.toasts.map(i => i.id === r || r === void 0 ? {
                    ...i,
                    open: !1
                } : i)
            }
        }
    case Vn.REMOVE_TOAST:
        return e.toastId === void 0 ? {
            ...t,
            toasts: []
        } : {
            ...t,
            toasts: t.toasts.filter(r => r.id !== e.toastId)
        }
    }
}
  , il = [];
let ol = {
    toasts: []
};
function lo(t) {
    ol = hb(ol, t),
    il.forEach(e => {
        e(ol)
    }
    )
}
function pb({...t}) {
    const e = fb()
      , r = a => lo({
        type: Vn.UPDATE_TOAST,
        toast: {
            ...a,
            id: e
        }
    })
      , i = () => lo({
        type: Vn.DISMISS_TOAST,
        toastId: e
    });
    return lo({
        type: Vn.ADD_TOAST,
        toast: {
            ...t,
            id: e,
            open: !0,
            onOpenChange: a => {
                a || i()
            }
        }
    }),
    {
        id: e,
        dismiss: i,
        update: r
    }
}
function mb() {
    const [t,e] = O.useState(ol);
    return O.useEffect( () => (il.push(e),
    () => {
        const r = il.indexOf(e);
        r > -1 && il.splice(r, 1)
    }
    ), [t]),
    {
        ...t,
        toast: pb,
        dismiss: r => lo({
            type: Vn.DISMISS_TOAST,
            toastId: r
        })
    }
}
function X0(t) {
    var e, r, i = "";
    if (typeof t == "string" || typeof t == "number")
        i += t;
    else if (typeof t == "object")
        if (Array.isArray(t)) {
            var a = t.length;
            for (e = 0; e < a; e++)
                t[e] && (r = X0(t[e])) && (i && (i += " "),
                i += r)
        } else
            for (r in t)
                t[r] && (i && (i += " "),
                i += r);
    return i
}
function Y0() {
    for (var t, e, r = 0, i = "", a = arguments.length; r < a; r++)
        (t = arguments[r]) && (e = X0(t)) && (i && (i += " "),
        i += e);
    return i
}
const mg = t => typeof t == "boolean" ? `${t}` : t === 0 ? "0" : t
  , gg = Y0
  , gb = (t, e) => r => {
    var i;
    if ((e == null ? void 0 : e.variants) == null)
        return gg(t, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
    const {variants: a, defaultVariants: u} = e
      , c = Object.keys(a).map(m => {
        const g = r == null ? void 0 : r[m]
          , y = u == null ? void 0 : u[m];
        if (g === null)
            return null;
        const x = mg(g) || mg(y);
        return a[m][x]
    }
    )
      , f = r && Object.entries(r).reduce( (m, g) => {
        let[y,x] = g;
        return x === void 0 || (m[y] = x),
        m
    }
    , {})
      , h = e == null || (i = e.compoundVariants) === null || i === void 0 ? void 0 : i.reduce( (m, g) => {
        let {class: y, className: x, ...E} = g;
        return Object.entries(E).every(S => {
            let[b,k] = S;
            return Array.isArray(k) ? k.includes({
                ...u,
                ...f
            }[b]) : {
                ...u,
                ...f
            }[b] === k
        }
        ) ? [...m, y, x] : m
    }
    , []);
    return gg(t, c, h, r == null ? void 0 : r.class, r == null ? void 0 : r.className)
}
;
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yb = t => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , J0 = (...t) => t.filter( (e, r, i) => !!e && e.trim() !== "" && i.indexOf(e) === r).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var vb = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wb = O.forwardRef( ({color: t="currentColor", size: e=24, strokeWidth: r=2, absoluteStrokeWidth: i, className: a="", children: u, iconNode: c, ...f}, h) => O.createElement("svg", {
    ref: h,
    ...vb,
    width: e,
    height: e,
    stroke: t,
    strokeWidth: i ? Number(r) * 24 / Number(e) : r,
    className: J0("lucide", a),
    ...f
}, [...c.map( ([m,g]) => O.createElement(m, g)), ...Array.isArray(u) ? u : [u]]));
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ze = (t, e) => {
    const r = O.forwardRef( ({className: i, ...a}, u) => O.createElement(wb, {
        ref: u,
        iconNode: e,
        className: J0(`lucide-${yb(t)}`, i),
        ...a
    }));
    return r.displayName = `${t}`,
    r
}
;
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xb = [["path", {
    d: "M21.801 10A10 10 0 1 1 17 3.335",
    key: "yps3ct"
}], ["path", {
    d: "m9 11 3 3L22 4",
    key: "1pflzl"
}]]
  , vl = ze("CircleCheckBig", xb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sb = [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["line", {
    x1: "22",
    x2: "18",
    y1: "12",
    y2: "12",
    key: "l9bcsi"
}], ["line", {
    x1: "6",
    x2: "2",
    y1: "12",
    y2: "12",
    key: "13hhkx"
}], ["line", {
    x1: "12",
    x2: "12",
    y1: "6",
    y2: "2",
    key: "10w3f3"
}], ["line", {
    x1: "12",
    x2: "12",
    y1: "22",
    y2: "18",
    key: "15g9kq"
}]]
  , bb = ze("Crosshair", Sb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kb = [["path", {
    d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
    key: "1vdc57"
}], ["path", {
    d: "M5 21h14",
    key: "11awu3"
}]]
  , Z0 = ze("Crown", kb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Eb = [["path", {
    d: "M15 3h6v6",
    key: "1q9fwt"
}], ["path", {
    d: "M10 14 21 3",
    key: "gplh6r"
}], ["path", {
    d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
    key: "a6xqqp"
}]]
  , wd = ze("ExternalLink", Eb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tb = [["line", {
    x1: "6",
    x2: "10",
    y1: "11",
    y2: "11",
    key: "1gktln"
}], ["line", {
    x1: "8",
    x2: "8",
    y1: "9",
    y2: "13",
    key: "qnk9ow"
}], ["line", {
    x1: "15",
    x2: "15.01",
    y1: "12",
    y2: "12",
    key: "krot7o"
}], ["line", {
    x1: "18",
    x2: "18.01",
    y1: "10",
    y2: "10",
    key: "1lcuu1"
}], ["path", {
    d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",
    key: "mfqc10"
}]]
  , ev = ze("Gamepad2", Tb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cb = [["rect", {
    width: "20",
    height: "20",
    x: "2",
    y: "2",
    rx: "5",
    ry: "5",
    key: "2e1cvw"
}], ["path", {
    d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
    key: "9exkf1"
}], ["line", {
    x1: "17.5",
    x2: "17.51",
    y1: "6.5",
    y2: "6.5",
    key: "r4j83e"
}]]
  , Bs = ze("Instagram", Cb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pb = [["path", {
    d: "M21 12a9 9 0 1 1-6.219-8.56",
    key: "13zald"
}]]
  , yg = ze("LoaderCircle", Pb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _b = [["rect", {
    width: "18",
    height: "11",
    x: "3",
    y: "11",
    rx: "2",
    ry: "2",
    key: "1w4ew1"
}], ["path", {
    d: "M7 11V7a5 5 0 0 1 9.9-1",
    key: "1mm8w8"
}]]
  , Ab = ze("LockOpen", _b);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rb = [["rect", {
    width: "18",
    height: "11",
    x: "3",
    y: "11",
    rx: "2",
    ry: "2",
    key: "1w4ew1"
}], ["path", {
    d: "M7 11V7a5 5 0 0 1 10 0v4",
    key: "fwvmzm"
}]]
  , tv = ze("Lock", Rb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nb = [["path", {
    d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
    key: "143lza"
}], ["path", {
    d: "M11 12 5.12 2.2",
    key: "qhuxz6"
}], ["path", {
    d: "m13 12 5.88-9.8",
    key: "hbye0f"
}], ["path", {
    d: "M8 7h8",
    key: "i86dvs"
}], ["circle", {
    cx: "12",
    cy: "17",
    r: "5",
    key: "qbz8iq"
}], ["path", {
    d: "M12 18v-2h-.5",
    key: "fawc4q"
}]]
  , Ob = ze("Medal", Nb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jb = [["rect", {
    width: "20",
    height: "14",
    x: "2",
    y: "3",
    rx: "2",
    key: "48i651"
}], ["line", {
    x1: "8",
    x2: "16",
    y1: "21",
    y2: "21",
    key: "1svkeh"
}], ["line", {
    x1: "12",
    x2: "12",
    y1: "17",
    y2: "21",
    key: "vw1qmm"
}]]
  , Mb = ze("Monitor", jb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lb = [["path", {
    d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
    key: "1a0edw"
}], ["path", {
    d: "M12 22V12",
    key: "d0xqtd"
}], ["polyline", {
    points: "3.29 7 12 12 20.71 7",
    key: "ousv84"
}], ["path", {
    d: "m7.5 4.27 9 5.15",
    key: "1c824w"
}]]
  , Db = ze("Package", Lb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fb = [["path", {
    d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
    key: "m3kijz"
}], ["path", {
    d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
    key: "1fmvmk"
}], ["path", {
    d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",
    key: "1f8sc4"
}], ["path", {
    d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",
    key: "qeys4"
}]]
  , Ib = ze("Rocket", Fb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vb = [["path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    key: "oel41y"
}]]
  , Bb = ze("Shield", Vb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ub = [["path", {
    d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
    key: "4pj2yx"
}], ["path", {
    d: "M20 3v4",
    key: "1olli1"
}], ["path", {
    d: "M22 5h-4",
    key: "1gvqau"
}], ["path", {
    d: "M4 17v2",
    key: "vumght"
}], ["path", {
    d: "M5 18H3",
    key: "zchphs"
}]]
  , wl = ze("Sparkles", Ub);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zb = [["path", {
    d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
    key: "r04s7s"
}]]
  , $b = ze("Star", zb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hb = [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["circle", {
    cx: "12",
    cy: "12",
    r: "6",
    key: "1vlfrh"
}], ["circle", {
    cx: "12",
    cy: "12",
    r: "2",
    key: "1c9p78"
}]]
  , Nl = ze("Target", Hb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qb = [["line", {
    x1: "10",
    x2: "14",
    y1: "2",
    y2: "2",
    key: "14vaq8"
}], ["line", {
    x1: "12",
    x2: "15",
    y1: "14",
    y2: "11",
    key: "17fdiu"
}], ["circle", {
    cx: "12",
    cy: "14",
    r: "8",
    key: "1e1u0o"
}]]
  , Wb = ze("Timer", qb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kb = [["path", {
    d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6",
    key: "17hqa7"
}], ["path", {
    d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18",
    key: "lmptdp"
}], ["path", {
    d: "M4 22h16",
    key: "57wxv0"
}], ["path", {
    d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",
    key: "1nw9bq"
}], ["path", {
    d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",
    key: "1np0yb"
}], ["path", {
    d: "M18 2H6v7a6 6 0 0 0 12 0V2Z",
    key: "u46fv3"
}]]
  , nv = ze("Trophy", Kb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qb = [["path", {
    d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
    key: "975kel"
}], ["circle", {
    cx: "12",
    cy: "7",
    r: "4",
    key: "17ys0d"
}]]
  , Gb = ze("User", Qb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xb = [["path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    key: "1yyitq"
}], ["circle", {
    cx: "9",
    cy: "7",
    r: "4",
    key: "nufk8"
}], ["path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87",
    key: "kshegd"
}], ["path", {
    d: "M16 3.13a4 4 0 0 1 0 7.75",
    key: "1da9ce"
}]]
  , Yb = ze("Users", Xb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jb = [["path", {
    d: "M12 20h.01",
    key: "zekei9"
}], ["path", {
    d: "M2 8.82a15 15 0 0 1 20 0",
    key: "dnpr2z"
}], ["path", {
    d: "M5 12.859a10 10 0 0 1 14 0",
    key: "1x1e6c"
}], ["path", {
    d: "M8.5 16.429a5 5 0 0 1 7 0",
    key: "1bycff"
}]]
  , Zb = ze("Wifi", Jb);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ek = [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]]
  , rv = ze("X", ek);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tk = [["path", {
    d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
    key: "1xq2db"
}]]
  , sv = ze("Zap", tk)
  , mf = "-"
  , nk = t => {
    const e = sk(t)
      , {conflictingClassGroups: r, conflictingClassGroupModifiers: i} = t;
    return {
        getClassGroupId: c => {
            const f = c.split(mf);
            return f[0] === "" && f.length !== 1 && f.shift(),
            iv(f, e) || rk(c)
        }
        ,
        getConflictingClassGroupIds: (c, f) => {
            const h = r[c] || [];
            return f && i[c] ? [...h, ...i[c]] : h
        }
    }
}
  , iv = (t, e) => {
    var c;
    if (t.length === 0)
        return e.classGroupId;
    const r = t[0]
      , i = e.nextPart.get(r)
      , a = i ? iv(t.slice(1), i) : void 0;
    if (a)
        return a;
    if (e.validators.length === 0)
        return;
    const u = t.join(mf);
    return (c = e.validators.find( ({validator: f}) => f(u))) == null ? void 0 : c.classGroupId
}
  , vg = /^\[(.+)\]$/
  , rk = t => {
    if (vg.test(t)) {
        const e = vg.exec(t)[1]
          , r = e == null ? void 0 : e.substring(0, e.indexOf(":"));
        if (r)
            return "arbitrary.." + r
    }
}
  , sk = t => {
    const {theme: e, classGroups: r} = t
      , i = {
        nextPart: new Map,
        validators: []
    };
    for (const a in r)
        xd(r[a], i, a, e);
    return i
}
  , xd = (t, e, r, i) => {
    t.forEach(a => {
        if (typeof a == "string") {
            const u = a === "" ? e : wg(e, a);
            u.classGroupId = r;
            return
        }
        if (typeof a == "function") {
            if (ik(a)) {
                xd(a(i), e, r, i);
                return
            }
            e.validators.push({
                validator: a,
                classGroupId: r
            });
            return
        }
        Object.entries(a).forEach( ([u,c]) => {
            xd(c, wg(e, u), r, i)
        }
        )
    }
    )
}
  , wg = (t, e) => {
    let r = t;
    return e.split(mf).forEach(i => {
        r.nextPart.has(i) || r.nextPart.set(i, {
            nextPart: new Map,
            validators: []
        }),
        r = r.nextPart.get(i)
    }
    ),
    r
}
  , ik = t => t.isThemeGetter
  , ok = t => {
    if (t < 1)
        return {
            get: () => {}
            ,
            set: () => {}
        };
    let e = 0
      , r = new Map
      , i = new Map;
    const a = (u, c) => {
        r.set(u, c),
        e++,
        e > t && (e = 0,
        i = r,
        r = new Map)
    }
    ;
    return {
        get(u) {
            let c = r.get(u);
            if (c !== void 0)
                return c;
            if ((c = i.get(u)) !== void 0)
                return a(u, c),
                c
        },
        set(u, c) {
            r.has(u) ? r.set(u, c) : a(u, c)
        }
    }
}
  , Sd = "!"
  , bd = ":"
  , ak = bd.length
  , lk = t => {
    const {prefix: e, experimentalParseClassName: r} = t;
    let i = a => {
        const u = [];
        let c = 0, f = 0, h = 0, m;
        for (let S = 0; S < a.length; S++) {
            let b = a[S];
            if (c === 0 && f === 0) {
                if (b === bd) {
                    u.push(a.slice(h, S)),
                    h = S + ak;
                    continue
                }
                if (b === "/") {
                    m = S;
                    continue
                }
            }
            b === "[" ? c++ : b === "]" ? c-- : b === "(" ? f++ : b === ")" && f--
        }
        const g = u.length === 0 ? a : a.substring(h)
          , y = uk(g)
          , x = y !== g
          , E = m && m > h ? m - h : void 0;
        return {
            modifiers: u,
            hasImportantModifier: x,
            baseClassName: y,
            maybePostfixModifierPosition: E
        }
    }
    ;
    if (e) {
        const a = e + bd
          , u = i;
        i = c => c.startsWith(a) ? u(c.substring(a.length)) : {
            isExternal: !0,
            modifiers: [],
            hasImportantModifier: !1,
            baseClassName: c,
            maybePostfixModifierPosition: void 0
        }
    }
    if (r) {
        const a = i;
        i = u => r({
            className: u,
            parseClassName: a
        })
    }
    return i
}
  , uk = t => t.endsWith(Sd) ? t.substring(0, t.length - 1) : t.startsWith(Sd) ? t.substring(1) : t
  , ck = t => {
    const e = Object.fromEntries(t.orderSensitiveModifiers.map(i => [i, !0]));
    return i => {
        if (i.length <= 1)
            return i;
        const a = [];
        let u = [];
        return i.forEach(c => {
            c[0] === "[" || e[c] ? (a.push(...u.sort(), c),
            u = []) : u.push(c)
        }
        ),
        a.push(...u.sort()),
        a
    }
}
  , dk = t => ({
    cache: ok(t.cacheSize),
    parseClassName: lk(t),
    sortModifiers: ck(t),
    ...nk(t)
})
  , fk = /\s+/
  , hk = (t, e) => {
    const {parseClassName: r, getClassGroupId: i, getConflictingClassGroupIds: a, sortModifiers: u} = e
      , c = []
      , f = t.trim().split(fk);
    let h = "";
    for (let m = f.length - 1; m >= 0; m -= 1) {
        const g = f[m]
          , {isExternal: y, modifiers: x, hasImportantModifier: E, baseClassName: S, maybePostfixModifierPosition: b} = r(g);
        if (y) {
            h = g + (h.length > 0 ? " " + h : h);
            continue
        }
        let k = !!b
          , P = i(k ? S.substring(0, b) : S);
        if (!P) {
            if (!k) {
                h = g + (h.length > 0 ? " " + h : h);
                continue
            }
            if (P = i(S),
            !P) {
                h = g + (h.length > 0 ? " " + h : h);
                continue
            }
            k = !1
        }
        const F = u(x).join(":")
          , j = E ? F + Sd : F
          , N = j + P;
        if (c.includes(N))
            continue;
        c.push(N);
        const B = a(P, k);
        for (let K = 0; K < B.length; ++K) {
            const Q = B[K];
            c.push(j + Q)
        }
        h = g + (h.length > 0 ? " " + h : h)
    }
    return h
}
;
function pk() {
    let t = 0, e, r, i = "";
    for (; t < arguments.length; )
        (e = arguments[t++]) && (r = ov(e)) && (i && (i += " "),
        i += r);
    return i
}
const ov = t => {
    if (typeof t == "string")
        return t;
    let e, r = "";
    for (let i = 0; i < t.length; i++)
        t[i] && (e = ov(t[i])) && (r && (r += " "),
        r += e);
    return r
}
;
function mk(t, ...e) {
    let r, i, a, u = c;
    function c(h) {
        const m = e.reduce( (g, y) => y(g), t());
        return r = dk(m),
        i = r.cache.get,
        a = r.cache.set,
        u = f,
        f(h)
    }
    function f(h) {
        const m = i(h);
        if (m)
            return m;
        const g = hk(h, r);
        return a(h, g),
        g
    }
    return function() {
        return u(pk.apply(null, arguments))
    }
}
const st = t => {
    const e = r => r[t] || [];
    return e.isThemeGetter = !0,
    e
}
  , av = /^\[(?:(\w[\w-]*):)?(.+)\]$/i
  , lv = /^\((?:(\w[\w-]*):)?(.+)\)$/i
  , gk = /^\d+\/\d+$/
  , yk = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/
  , vk = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/
  , wk = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/
  , xk = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/
  , Sk = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/
  , Os = t => gk.test(t)
  , we = t => !!t && !Number.isNaN(Number(t))
  , ur = t => !!t && Number.isInteger(Number(t))
  , Gc = t => t.endsWith("%") && we(t.slice(0, -1))
  , Ln = t => yk.test(t)
  , bk = () => !0
  , kk = t => vk.test(t) && !wk.test(t)
  , uv = () => !1
  , Ek = t => xk.test(t)
  , Tk = t => Sk.test(t)
  , Ck = t => !ne(t) && !re(t)
  , Pk = t => si(t, fv, uv)
  , ne = t => av.test(t)
  , Br = t => si(t, hv, kk)
  , Xc = t => si(t, Ok, we)
  , xg = t => si(t, cv, uv)
  , _k = t => si(t, dv, Tk)
  , Ga = t => si(t, pv, Ek)
  , re = t => lv.test(t)
  , Xi = t => ii(t, hv)
  , Ak = t => ii(t, jk)
  , Sg = t => ii(t, cv)
  , Rk = t => ii(t, fv)
  , Nk = t => ii(t, dv)
  , Xa = t => ii(t, pv, !0)
  , si = (t, e, r) => {
    const i = av.exec(t);
    return i ? i[1] ? e(i[1]) : r(i[2]) : !1
}
  , ii = (t, e, r=!1) => {
    const i = lv.exec(t);
    return i ? i[1] ? e(i[1]) : r : !1
}
  , cv = t => t === "position" || t === "percentage"
  , dv = t => t === "image" || t === "url"
  , fv = t => t === "length" || t === "size" || t === "bg-size"
  , hv = t => t === "length"
  , Ok = t => t === "number"
  , jk = t => t === "family-name"
  , pv = t => t === "shadow"
  , Mk = () => {
    const t = st("color")
      , e = st("font")
      , r = st("text")
      , i = st("font-weight")
      , a = st("tracking")
      , u = st("leading")
      , c = st("breakpoint")
      , f = st("container")
      , h = st("spacing")
      , m = st("radius")
      , g = st("shadow")
      , y = st("inset-shadow")
      , x = st("text-shadow")
      , E = st("drop-shadow")
      , S = st("blur")
      , b = st("perspective")
      , k = st("aspect")
      , P = st("ease")
      , F = st("animate")
      , j = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"]
      , N = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"]
      , B = () => [...N(), re, ne]
      , K = () => ["auto", "hidden", "clip", "visible", "scroll"]
      , Q = () => ["auto", "contain", "none"]
      , U = () => [re, ne, h]
      , he = () => [Os, "full", "auto", ...U()]
      , ee = () => [ur, "none", "subgrid", re, ne]
      , be = () => ["auto", {
        span: ["full", ur, re, ne]
    }, ur, re, ne]
      , Re = () => [ur, "auto", re, ne]
      , Oe = () => ["auto", "min", "max", "fr", re, ne]
      , De = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"]
      , Ge = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"]
      , Se = () => ["auto", ...U()]
      , pe = () => [Os, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...U()]
      , V = () => [t, re, ne]
      , oe = () => [...N(), Sg, xg, {
        position: [re, ne]
    }]
      , G = () => ["no-repeat", {
        repeat: ["", "x", "y", "space", "round"]
    }]
      , R = () => ["auto", "cover", "contain", Rk, Pk, {
        size: [re, ne]
    }]
      , z = () => [Gc, Xi, Br]
      , ae = () => ["", "none", "full", m, re, ne]
      , le = () => ["", we, Xi, Br]
      , ve = () => ["solid", "dashed", "dotted", "double"]
      , ke = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
      , ge = () => [we, Gc, Sg, xg]
      , _e = () => ["", "none", S, re, ne]
      , je = () => ["none", we, re, ne]
      , it = () => ["none", we, re, ne]
      , $n = () => [we, re, ne]
      , Cr = () => [Os, "full", ...U()];
    return {
        cacheSize: 500,
        theme: {
            animate: ["spin", "ping", "pulse", "bounce"],
            aspect: ["video"],
            blur: [Ln],
            breakpoint: [Ln],
            color: [bk],
            container: [Ln],
            "drop-shadow": [Ln],
            ease: ["in", "out", "in-out"],
            font: [Ck],
            "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
            "inset-shadow": [Ln],
            leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
            perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
            radius: [Ln],
            shadow: [Ln],
            spacing: ["px", we],
            text: [Ln],
            "text-shadow": [Ln],
            tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
        },
        classGroups: {
            aspect: [{
                aspect: ["auto", "square", Os, ne, re, k]
            }],
            container: ["container"],
            columns: [{
                columns: [we, ne, re, f]
            }],
            "break-after": [{
                "break-after": j()
            }],
            "break-before": [{
                "break-before": j()
            }],
            "break-inside": [{
                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
                "box-decoration": ["slice", "clone"]
            }],
            box: [{
                box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            sr: ["sr-only", "not-sr-only"],
            float: [{
                float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
                clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
                object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
                object: B()
            }],
            overflow: [{
                overflow: K()
            }],
            "overflow-x": [{
                "overflow-x": K()
            }],
            "overflow-y": [{
                "overflow-y": K()
            }],
            overscroll: [{
                overscroll: Q()
            }],
            "overscroll-x": [{
                "overscroll-x": Q()
            }],
            "overscroll-y": [{
                "overscroll-y": Q()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
                inset: he()
            }],
            "inset-x": [{
                "inset-x": he()
            }],
            "inset-y": [{
                "inset-y": he()
            }],
            start: [{
                start: he()
            }],
            end: [{
                end: he()
            }],
            top: [{
                top: he()
            }],
            right: [{
                right: he()
            }],
            bottom: [{
                bottom: he()
            }],
            left: [{
                left: he()
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
                z: [ur, "auto", re, ne]
            }],
            basis: [{
                basis: [Os, "full", "auto", f, ...U()]
            }],
            "flex-direction": [{
                flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
                flex: ["nowrap", "wrap", "wrap-reverse"]
            }],
            flex: [{
                flex: [we, Os, "auto", "initial", "none", ne]
            }],
            grow: [{
                grow: ["", we, re, ne]
            }],
            shrink: [{
                shrink: ["", we, re, ne]
            }],
            order: [{
                order: [ur, "first", "last", "none", re, ne]
            }],
            "grid-cols": [{
                "grid-cols": ee()
            }],
            "col-start-end": [{
                col: be()
            }],
            "col-start": [{
                "col-start": Re()
            }],
            "col-end": [{
                "col-end": Re()
            }],
            "grid-rows": [{
                "grid-rows": ee()
            }],
            "row-start-end": [{
                row: be()
            }],
            "row-start": [{
                "row-start": Re()
            }],
            "row-end": [{
                "row-end": Re()
            }],
            "grid-flow": [{
                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
                "auto-cols": Oe()
            }],
            "auto-rows": [{
                "auto-rows": Oe()
            }],
            gap: [{
                gap: U()
            }],
            "gap-x": [{
                "gap-x": U()
            }],
            "gap-y": [{
                "gap-y": U()
            }],
            "justify-content": [{
                justify: [...De(), "normal"]
            }],
            "justify-items": [{
                "justify-items": [...Ge(), "normal"]
            }],
            "justify-self": [{
                "justify-self": ["auto", ...Ge()]
            }],
            "align-content": [{
                content: ["normal", ...De()]
            }],
            "align-items": [{
                items: [...Ge(), {
                    baseline: ["", "last"]
                }]
            }],
            "align-self": [{
                self: ["auto", ...Ge(), {
                    baseline: ["", "last"]
                }]
            }],
            "place-content": [{
                "place-content": De()
            }],
            "place-items": [{
                "place-items": [...Ge(), "baseline"]
            }],
            "place-self": [{
                "place-self": ["auto", ...Ge()]
            }],
            p: [{
                p: U()
            }],
            px: [{
                px: U()
            }],
            py: [{
                py: U()
            }],
            ps: [{
                ps: U()
            }],
            pe: [{
                pe: U()
            }],
            pt: [{
                pt: U()
            }],
            pr: [{
                pr: U()
            }],
            pb: [{
                pb: U()
            }],
            pl: [{
                pl: U()
            }],
            m: [{
                m: Se()
            }],
            mx: [{
                mx: Se()
            }],
            my: [{
                my: Se()
            }],
            ms: [{
                ms: Se()
            }],
            me: [{
                me: Se()
            }],
            mt: [{
                mt: Se()
            }],
            mr: [{
                mr: Se()
            }],
            mb: [{
                mb: Se()
            }],
            ml: [{
                ml: Se()
            }],
            "space-x": [{
                "space-x": U()
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
                "space-y": U()
            }],
            "space-y-reverse": ["space-y-reverse"],
            size: [{
                size: pe()
            }],
            w: [{
                w: [f, "screen", ...pe()]
            }],
            "min-w": [{
                "min-w": [f, "screen", "none", ...pe()]
            }],
            "max-w": [{
                "max-w": [f, "screen", "none", "prose", {
                    screen: [c]
                }, ...pe()]
            }],
            h: [{
                h: ["screen", "lh", ...pe()]
            }],
            "min-h": [{
                "min-h": ["screen", "lh", "none", ...pe()]
            }],
            "max-h": [{
                "max-h": ["screen", "lh", ...pe()]
            }],
            "font-size": [{
                text: ["base", r, Xi, Br]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
                font: [i, re, Xc]
            }],
            "font-stretch": [{
                "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Gc, ne]
            }],
            "font-family": [{
                font: [Ak, ne, e]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
                tracking: [a, re, ne]
            }],
            "line-clamp": [{
                "line-clamp": [we, "none", re, Xc]
            }],
            leading: [{
                leading: [u, ...U()]
            }],
            "list-image": [{
                "list-image": ["none", re, ne]
            }],
            "list-style-position": [{
                list: ["inside", "outside"]
            }],
            "list-style-type": [{
                list: ["disc", "decimal", "none", re, ne]
            }],
            "text-alignment": [{
                text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "placeholder-color": [{
                placeholder: V()
            }],
            "text-color": [{
                text: V()
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
                decoration: [...ve(), "wavy"]
            }],
            "text-decoration-thickness": [{
                decoration: [we, "from-font", "auto", re, Br]
            }],
            "text-decoration-color": [{
                decoration: V()
            }],
            "underline-offset": [{
                "underline-offset": [we, "auto", re, ne]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
                text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
                indent: U()
            }],
            "vertical-align": [{
                align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", re, ne]
            }],
            whitespace: [{
                whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
                break: ["normal", "words", "all", "keep"]
            }],
            wrap: [{
                wrap: ["break-word", "anywhere", "normal"]
            }],
            hyphens: [{
                hyphens: ["none", "manual", "auto"]
            }],
            content: [{
                content: ["none", re, ne]
            }],
            "bg-attachment": [{
                bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
                "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-origin": [{
                "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
                bg: oe()
            }],
            "bg-repeat": [{
                bg: G()
            }],
            "bg-size": [{
                bg: R()
            }],
            "bg-image": [{
                bg: ["none", {
                    linear: [{
                        to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                    }, ur, re, ne],
                    radial: ["", re, ne],
                    conic: [ur, re, ne]
                }, Nk, _k]
            }],
            "bg-color": [{
                bg: V()
            }],
            "gradient-from-pos": [{
                from: z()
            }],
            "gradient-via-pos": [{
                via: z()
            }],
            "gradient-to-pos": [{
                to: z()
            }],
            "gradient-from": [{
                from: V()
            }],
            "gradient-via": [{
                via: V()
            }],
            "gradient-to": [{
                to: V()
            }],
            rounded: [{
                rounded: ae()
            }],
            "rounded-s": [{
                "rounded-s": ae()
            }],
            "rounded-e": [{
                "rounded-e": ae()
            }],
            "rounded-t": [{
                "rounded-t": ae()
            }],
            "rounded-r": [{
                "rounded-r": ae()
            }],
            "rounded-b": [{
                "rounded-b": ae()
            }],
            "rounded-l": [{
                "rounded-l": ae()
            }],
            "rounded-ss": [{
                "rounded-ss": ae()
            }],
            "rounded-se": [{
                "rounded-se": ae()
            }],
            "rounded-ee": [{
                "rounded-ee": ae()
            }],
            "rounded-es": [{
                "rounded-es": ae()
            }],
            "rounded-tl": [{
                "rounded-tl": ae()
            }],
            "rounded-tr": [{
                "rounded-tr": ae()
            }],
            "rounded-br": [{
                "rounded-br": ae()
            }],
            "rounded-bl": [{
                "rounded-bl": ae()
            }],
            "border-w": [{
                border: le()
            }],
            "border-w-x": [{
                "border-x": le()
            }],
            "border-w-y": [{
                "border-y": le()
            }],
            "border-w-s": [{
                "border-s": le()
            }],
            "border-w-e": [{
                "border-e": le()
            }],
            "border-w-t": [{
                "border-t": le()
            }],
            "border-w-r": [{
                "border-r": le()
            }],
            "border-w-b": [{
                "border-b": le()
            }],
            "border-w-l": [{
                "border-l": le()
            }],
            "divide-x": [{
                "divide-x": le()
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
                "divide-y": le()
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "border-style": [{
                border: [...ve(), "hidden", "none"]
            }],
            "divide-style": [{
                divide: [...ve(), "hidden", "none"]
            }],
            "border-color": [{
                border: V()
            }],
            "border-color-x": [{
                "border-x": V()
            }],
            "border-color-y": [{
                "border-y": V()
            }],
            "border-color-s": [{
                "border-s": V()
            }],
            "border-color-e": [{
                "border-e": V()
            }],
            "border-color-t": [{
                "border-t": V()
            }],
            "border-color-r": [{
                "border-r": V()
            }],
            "border-color-b": [{
                "border-b": V()
            }],
            "border-color-l": [{
                "border-l": V()
            }],
            "divide-color": [{
                divide: V()
            }],
            "outline-style": [{
                outline: [...ve(), "none", "hidden"]
            }],
            "outline-offset": [{
                "outline-offset": [we, re, ne]
            }],
            "outline-w": [{
                outline: ["", we, Xi, Br]
            }],
            "outline-color": [{
                outline: V()
            }],
            shadow: [{
                shadow: ["", "none", g, Xa, Ga]
            }],
            "shadow-color": [{
                shadow: V()
            }],
            "inset-shadow": [{
                "inset-shadow": ["none", y, Xa, Ga]
            }],
            "inset-shadow-color": [{
                "inset-shadow": V()
            }],
            "ring-w": [{
                ring: le()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
                ring: V()
            }],
            "ring-offset-w": [{
                "ring-offset": [we, Br]
            }],
            "ring-offset-color": [{
                "ring-offset": V()
            }],
            "inset-ring-w": [{
                "inset-ring": le()
            }],
            "inset-ring-color": [{
                "inset-ring": V()
            }],
            "text-shadow": [{
                "text-shadow": ["none", x, Xa, Ga]
            }],
            "text-shadow-color": [{
                "text-shadow": V()
            }],
            opacity: [{
                opacity: [we, re, ne]
            }],
            "mix-blend": [{
                "mix-blend": [...ke(), "plus-darker", "plus-lighter"]
            }],
            "bg-blend": [{
                "bg-blend": ke()
            }],
            "mask-clip": [{
                "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
            }, "mask-no-clip"],
            "mask-composite": [{
                mask: ["add", "subtract", "intersect", "exclude"]
            }],
            "mask-image-linear-pos": [{
                "mask-linear": [we]
            }],
            "mask-image-linear-from-pos": [{
                "mask-linear-from": ge()
            }],
            "mask-image-linear-to-pos": [{
                "mask-linear-to": ge()
            }],
            "mask-image-linear-from-color": [{
                "mask-linear-from": V()
            }],
            "mask-image-linear-to-color": [{
                "mask-linear-to": V()
            }],
            "mask-image-t-from-pos": [{
                "mask-t-from": ge()
            }],
            "mask-image-t-to-pos": [{
                "mask-t-to": ge()
            }],
            "mask-image-t-from-color": [{
                "mask-t-from": V()
            }],
            "mask-image-t-to-color": [{
                "mask-t-to": V()
            }],
            "mask-image-r-from-pos": [{
                "mask-r-from": ge()
            }],
            "mask-image-r-to-pos": [{
                "mask-r-to": ge()
            }],
            "mask-image-r-from-color": [{
                "mask-r-from": V()
            }],
            "mask-image-r-to-color": [{
                "mask-r-to": V()
            }],
            "mask-image-b-from-pos": [{
                "mask-b-from": ge()
            }],
            "mask-image-b-to-pos": [{
                "mask-b-to": ge()
            }],
            "mask-image-b-from-color": [{
                "mask-b-from": V()
            }],
            "mask-image-b-to-color": [{
                "mask-b-to": V()
            }],
            "mask-image-l-from-pos": [{
                "mask-l-from": ge()
            }],
            "mask-image-l-to-pos": [{
                "mask-l-to": ge()
            }],
            "mask-image-l-from-color": [{
                "mask-l-from": V()
            }],
            "mask-image-l-to-color": [{
                "mask-l-to": V()
            }],
            "mask-image-x-from-pos": [{
                "mask-x-from": ge()
            }],
            "mask-image-x-to-pos": [{
                "mask-x-to": ge()
            }],
            "mask-image-x-from-color": [{
                "mask-x-from": V()
            }],
            "mask-image-x-to-color": [{
                "mask-x-to": V()
            }],
            "mask-image-y-from-pos": [{
                "mask-y-from": ge()
            }],
            "mask-image-y-to-pos": [{
                "mask-y-to": ge()
            }],
            "mask-image-y-from-color": [{
                "mask-y-from": V()
            }],
            "mask-image-y-to-color": [{
                "mask-y-to": V()
            }],
            "mask-image-radial": [{
                "mask-radial": [re, ne]
            }],
            "mask-image-radial-from-pos": [{
                "mask-radial-from": ge()
            }],
            "mask-image-radial-to-pos": [{
                "mask-radial-to": ge()
            }],
            "mask-image-radial-from-color": [{
                "mask-radial-from": V()
            }],
            "mask-image-radial-to-color": [{
                "mask-radial-to": V()
            }],
            "mask-image-radial-shape": [{
                "mask-radial": ["circle", "ellipse"]
            }],
            "mask-image-radial-size": [{
                "mask-radial": [{
                    closest: ["side", "corner"],
                    farthest: ["side", "corner"]
                }]
            }],
            "mask-image-radial-pos": [{
                "mask-radial-at": N()
            }],
            "mask-image-conic-pos": [{
                "mask-conic": [we]
            }],
            "mask-image-conic-from-pos": [{
                "mask-conic-from": ge()
            }],
            "mask-image-conic-to-pos": [{
                "mask-conic-to": ge()
            }],
            "mask-image-conic-from-color": [{
                "mask-conic-from": V()
            }],
            "mask-image-conic-to-color": [{
                "mask-conic-to": V()
            }],
            "mask-mode": [{
                mask: ["alpha", "luminance", "match"]
            }],
            "mask-origin": [{
                "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
            }],
            "mask-position": [{
                mask: oe()
            }],
            "mask-repeat": [{
                mask: G()
            }],
            "mask-size": [{
                mask: R()
            }],
            "mask-type": [{
                "mask-type": ["alpha", "luminance"]
            }],
            "mask-image": [{
                mask: ["none", re, ne]
            }],
            filter: [{
                filter: ["", "none", re, ne]
            }],
            blur: [{
                blur: _e()
            }],
            brightness: [{
                brightness: [we, re, ne]
            }],
            contrast: [{
                contrast: [we, re, ne]
            }],
            "drop-shadow": [{
                "drop-shadow": ["", "none", E, Xa, Ga]
            }],
            "drop-shadow-color": [{
                "drop-shadow": V()
            }],
            grayscale: [{
                grayscale: ["", we, re, ne]
            }],
            "hue-rotate": [{
                "hue-rotate": [we, re, ne]
            }],
            invert: [{
                invert: ["", we, re, ne]
            }],
            saturate: [{
                saturate: [we, re, ne]
            }],
            sepia: [{
                sepia: ["", we, re, ne]
            }],
            "backdrop-filter": [{
                "backdrop-filter": ["", "none", re, ne]
            }],
            "backdrop-blur": [{
                "backdrop-blur": _e()
            }],
            "backdrop-brightness": [{
                "backdrop-brightness": [we, re, ne]
            }],
            "backdrop-contrast": [{
                "backdrop-contrast": [we, re, ne]
            }],
            "backdrop-grayscale": [{
                "backdrop-grayscale": ["", we, re, ne]
            }],
            "backdrop-hue-rotate": [{
                "backdrop-hue-rotate": [we, re, ne]
            }],
            "backdrop-invert": [{
                "backdrop-invert": ["", we, re, ne]
            }],
            "backdrop-opacity": [{
                "backdrop-opacity": [we, re, ne]
            }],
            "backdrop-saturate": [{
                "backdrop-saturate": [we, re, ne]
            }],
            "backdrop-sepia": [{
                "backdrop-sepia": ["", we, re, ne]
            }],
            "border-collapse": [{
                border: ["collapse", "separate"]
            }],
            "border-spacing": [{
                "border-spacing": U()
            }],
            "border-spacing-x": [{
                "border-spacing-x": U()
            }],
            "border-spacing-y": [{
                "border-spacing-y": U()
            }],
            "table-layout": [{
                table: ["auto", "fixed"]
            }],
            caption: [{
                caption: ["top", "bottom"]
            }],
            transition: [{
                transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", re, ne]
            }],
            "transition-behavior": [{
                transition: ["normal", "discrete"]
            }],
            duration: [{
                duration: [we, "initial", re, ne]
            }],
            ease: [{
                ease: ["linear", "initial", P, re, ne]
            }],
            delay: [{
                delay: [we, re, ne]
            }],
            animate: [{
                animate: ["none", F, re, ne]
            }],
            backface: [{
                backface: ["hidden", "visible"]
            }],
            perspective: [{
                perspective: [b, re, ne]
            }],
            "perspective-origin": [{
                "perspective-origin": B()
            }],
            rotate: [{
                rotate: je()
            }],
            "rotate-x": [{
                "rotate-x": je()
            }],
            "rotate-y": [{
                "rotate-y": je()
            }],
            "rotate-z": [{
                "rotate-z": je()
            }],
            scale: [{
                scale: it()
            }],
            "scale-x": [{
                "scale-x": it()
            }],
            "scale-y": [{
                "scale-y": it()
            }],
            "scale-z": [{
                "scale-z": it()
            }],
            "scale-3d": ["scale-3d"],
            skew: [{
                skew: $n()
            }],
            "skew-x": [{
                "skew-x": $n()
            }],
            "skew-y": [{
                "skew-y": $n()
            }],
            transform: [{
                transform: [re, ne, "", "none", "gpu", "cpu"]
            }],
            "transform-origin": [{
                origin: B()
            }],
            "transform-style": [{
                transform: ["3d", "flat"]
            }],
            translate: [{
                translate: Cr()
            }],
            "translate-x": [{
                "translate-x": Cr()
            }],
            "translate-y": [{
                "translate-y": Cr()
            }],
            "translate-z": [{
                "translate-z": Cr()
            }],
            "translate-none": ["translate-none"],
            accent: [{
                accent: V()
            }],
            appearance: [{
                appearance: ["none", "auto"]
            }],
            "caret-color": [{
                caret: V()
            }],
            "color-scheme": [{
                scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
            }],
            cursor: [{
                cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", re, ne]
            }],
            "field-sizing": [{
                "field-sizing": ["fixed", "content"]
            }],
            "pointer-events": [{
                "pointer-events": ["auto", "none"]
            }],
            resize: [{
                resize: ["none", "", "y", "x"]
            }],
            "scroll-behavior": [{
                scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
                "scroll-m": U()
            }],
            "scroll-mx": [{
                "scroll-mx": U()
            }],
            "scroll-my": [{
                "scroll-my": U()
            }],
            "scroll-ms": [{
                "scroll-ms": U()
            }],
            "scroll-me": [{
                "scroll-me": U()
            }],
            "scroll-mt": [{
                "scroll-mt": U()
            }],
            "scroll-mr": [{
                "scroll-mr": U()
            }],
            "scroll-mb": [{
                "scroll-mb": U()
            }],
            "scroll-ml": [{
                "scroll-ml": U()
            }],
            "scroll-p": [{
                "scroll-p": U()
            }],
            "scroll-px": [{
                "scroll-px": U()
            }],
            "scroll-py": [{
                "scroll-py": U()
            }],
            "scroll-ps": [{
                "scroll-ps": U()
            }],
            "scroll-pe": [{
                "scroll-pe": U()
            }],
            "scroll-pt": [{
                "scroll-pt": U()
            }],
            "scroll-pr": [{
                "scroll-pr": U()
            }],
            "scroll-pb": [{
                "scroll-pb": U()
            }],
            "scroll-pl": [{
                "scroll-pl": U()
            }],
            "snap-align": [{
                snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
                snap: ["normal", "always"]
            }],
            "snap-type": [{
                snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
                snap: ["mandatory", "proximity"]
            }],
            touch: [{
                touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
                "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
                "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
                select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
                "will-change": ["auto", "scroll", "contents", "transform", re, ne]
            }],
            fill: [{
                fill: ["none", ...V()]
            }],
            "stroke-w": [{
                stroke: [we, Xi, Br, Xc]
            }],
            stroke: [{
                stroke: ["none", ...V()]
            }],
            "forced-color-adjust": [{
                "forced-color-adjust": ["auto", "none"]
            }]
        },
        conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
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
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            translate: ["translate-x", "translate-y", "translate-none"],
            "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
            "font-size": ["leading"]
        },
        orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
    }
}
  , Lk = mk(Mk);
function Po(...t) {
    return Lk(Y0(t))
}
const mv = O.forwardRef( ({...t}, e) => w.jsx("div", {
    ref: e,
    className: "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
    ...t
}));
mv.displayName = "ToastProvider";
const gv = O.forwardRef( ({...t}, e) => w.jsx("div", {
    ref: e,
    className: "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
    ...t
}));
gv.displayName = "ToastViewport";
const Dk = gb("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
})
  , yv = O.forwardRef( ({className: t, variant: e, ...r}, i) => w.jsx("div", {
    ref: i,
    className: Po(Dk({
        variant: e
    }), t),
    ...r
}));
yv.displayName = "Toast";
const Fk = O.forwardRef( ({className: t, ...e}, r) => w.jsx("div", {
    ref: r,
    className: Po("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", t),
    ...e
}));
Fk.displayName = "ToastAction";
const vv = O.forwardRef( ({className: t, ...e}, r) => w.jsx("button", {
    ref: r,
    className: Po("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", t),
    "toast-close": "",
    ...e,
    children: w.jsx(rv, {
        className: "h-4 w-4"
    })
}));
vv.displayName = "ToastClose";
const wv = O.forwardRef( ({className: t, ...e}, r) => w.jsx("div", {
    ref: r,
    className: Po("text-sm font-semibold", t),
    ...e
}));
wv.displayName = "ToastTitle";
const xv = O.forwardRef( ({className: t, ...e}, r) => w.jsx("div", {
    ref: r,
    className: Po("text-sm opacity-90", t),
    ...e
}));
xv.displayName = "ToastDescription";
function Ik() {
    const {toasts: t} = mb();
    return w.jsxs(mv, {
        children: [t.map(function({id: e, title: r, description: i, action: a, ...u}) {
            return w.jsxs(yv, {
                ...u,
                children: [w.jsxs("div", {
                    className: "grid gap-1",
                    children: [r && w.jsx(wv, {
                        children: r
                    }), i && w.jsx(xv, {
                        children: i
                    })]
                }), a, w.jsx(vv, {})]
            }, e)
        }), w.jsx(gv, {})]
    })
}
var _o = class {
    constructor() {
        this.listeners = new Set,
        this.subscribe = this.subscribe.bind(this)
    }
    subscribe(t) {
        return this.listeners.add(t),
        this.onSubscribe(),
        () => {
            this.listeners.delete(t),
            this.onUnsubscribe()
        }
    }
    hasListeners() {
        return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
}
, Vk = {
    setTimeout: (t, e) => setTimeout(t, e),
    clearTimeout: t => clearTimeout(t),
    setInterval: (t, e) => setInterval(t, e),
    clearInterval: t => clearInterval(t)
}, fr, hf, I0, Bk = (I0 = class {
    constructor() {
        de(this, fr, Vk);
        de(this, hf, !1)
    }
    setTimeoutProvider(t) {
        Y(this, fr, t)
    }
    setTimeout(t, e) {
        return _(this, fr).setTimeout(t, e)
    }
    clearTimeout(t) {
        _(this, fr).clearTimeout(t)
    }
    setInterval(t, e) {
        return _(this, fr).setInterval(t, e)
    }
    clearInterval(t) {
        _(this, fr).clearInterval(t)
    }
}
,
fr = new WeakMap,
hf = new WeakMap,
I0), Hr = new Bk;
function Uk(t) {
    setTimeout(t, 0)
}
var ss = typeof window > "u" || "Deno"in globalThis;
function jt() {}
function zk(t, e) {
    return typeof t == "function" ? t(e) : t
}
function kd(t) {
    return typeof t == "number" && t >= 0 && t !== 1 / 0
}
function Sv(t, e) {
    return Math.max(t + (e || 0) - Date.now(), 0)
}
function Sr(t, e) {
    return typeof t == "function" ? t(e) : t
}
function Jt(t, e) {
    return typeof t == "function" ? t(e) : t
}
function bg(t, e) {
    const {type: r="all", exact: i, fetchStatus: a, predicate: u, queryKey: c, stale: f} = t;
    if (c) {
        if (i) {
            if (e.queryHash !== gf(c, e.options))
                return !1
        } else if (!go(e.queryKey, c))
            return !1
    }
    if (r !== "all") {
        const h = e.isActive();
        if (r === "active" && !h || r === "inactive" && h)
            return !1
    }
    return !(typeof f == "boolean" && e.isStale() !== f || a && a !== e.state.fetchStatus || u && !u(e))
}
function kg(t, e) {
    const {exact: r, status: i, predicate: a, mutationKey: u} = t;
    if (u) {
        if (!e.options.mutationKey)
            return !1;
        if (r) {
            if (mo(e.options.mutationKey) !== mo(u))
                return !1
        } else if (!go(e.options.mutationKey, u))
            return !1
    }
    return !(i && e.state.status !== i || a && !a(e))
}
function gf(t, e) {
    return ((e == null ? void 0 : e.queryKeyHashFn) || mo)(t)
}
function mo(t) {
    return JSON.stringify(t, (e, r) => Td(r) ? Object.keys(r).sort().reduce( (i, a) => (i[a] = r[a],
    i), {}) : r)
}
function go(t, e) {
    return t === e ? !0 : typeof t != typeof e ? !1 : t && e && typeof t == "object" && typeof e == "object" ? Object.keys(e).every(r => go(t[r], e[r])) : !1
}
var $k = Object.prototype.hasOwnProperty;
function bv(t, e) {
    if (t === e)
        return t;
    const r = Eg(t) && Eg(e);
    if (!r && !(Td(t) && Td(e)))
        return e;
    const a = (r ? t : Object.keys(t)).length
      , u = r ? e : Object.keys(e)
      , c = u.length
      , f = r ? new Array(c) : {};
    let h = 0;
    for (let m = 0; m < c; m++) {
        const g = r ? m : u[m]
          , y = t[g]
          , x = e[g];
        if (y === x) {
            f[g] = y,
            (r ? m < a : $k.call(t, g)) && h++;
            continue
        }
        if (y === null || x === null || typeof y != "object" || typeof x != "object") {
            f[g] = x;
            continue
        }
        const E = bv(y, x);
        f[g] = E,
        E === y && h++
    }
    return a === c && h === a ? t : f
}
function Ed(t, e) {
    if (!e || Object.keys(t).length !== Object.keys(e).length)
        return !1;
    for (const r in t)
        if (t[r] !== e[r])
            return !1;
    return !0
}
function Eg(t) {
    return Array.isArray(t) && t.length === Object.keys(t).length
}
function Td(t) {
    if (!Tg(t))
        return !1;
    const e = t.constructor;
    if (e === void 0)
        return !0;
    const r = e.prototype;
    return !(!Tg(r) || !r.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(t) !== Object.prototype)
}
function Tg(t) {
    return Object.prototype.toString.call(t) === "[object Object]"
}
function Hk(t) {
    return new Promise(e => {
        Hr.setTimeout(e, t)
    }
    )
}
function Cd(t, e, r) {
    return typeof r.structuralSharing == "function" ? r.structuralSharing(t, e) : r.structuralSharing !== !1 ? bv(t, e) : e
}
function qk(t, e, r=0) {
    const i = [...t, e];
    return r && i.length > r ? i.slice(1) : i
}
function Wk(t, e, r=0) {
    const i = [e, ...t];
    return r && i.length > r ? i.slice(0, -1) : i
}
var yf = Symbol();
function kv(t, e) {
    return !t.queryFn && (e != null && e.initialPromise) ? () => e.initialPromise : !t.queryFn || t.queryFn === yf ? () => Promise.reject(new Error(`Missing queryFn: '${t.queryHash}'`)) : t.queryFn
}
function Kk(t, e) {
    return typeof t == "function" ? t(...e) : !!t
}
var Kr, hr, zs, V0, Qk = (V0 = class extends _o {
    constructor() {
        super();
        de(this, Kr);
        de(this, hr);
        de(this, zs);
        Y(this, zs, e => {
            if (!ss && window.addEventListener) {
                const r = () => e();
                return window.addEventListener("visibilitychange", r, !1),
                () => {
                    window.removeEventListener("visibilitychange", r)
                }
            }
        }
        )
    }
    onSubscribe() {
        _(this, hr) || this.setEventListener(_(this, zs))
    }
    onUnsubscribe() {
        var e;
        this.hasListeners() || ((e = _(this, hr)) == null || e.call(this),
        Y(this, hr, void 0))
    }
    setEventListener(e) {
        var r;
        Y(this, zs, e),
        (r = _(this, hr)) == null || r.call(this),
        Y(this, hr, e(i => {
            typeof i == "boolean" ? this.setFocused(i) : this.onFocus()
        }
        ))
    }
    setFocused(e) {
        _(this, Kr) !== e && (Y(this, Kr, e),
        this.onFocus())
    }
    onFocus() {
        const e = this.isFocused();
        this.listeners.forEach(r => {
            r(e)
        }
        )
    }
    isFocused() {
        var e;
        return typeof _(this, Kr) == "boolean" ? _(this, Kr) : ((e = globalThis.document) == null ? void 0 : e.visibilityState) !== "hidden"
    }
}
,
Kr = new WeakMap,
hr = new WeakMap,
zs = new WeakMap,
V0), vf = new Qk;
function Pd() {
    let t, e;
    const r = new Promise( (a, u) => {
        t = a,
        e = u
    }
    );
    r.status = "pending",
    r.catch( () => {}
    );
    function i(a) {
        Object.assign(r, a),
        delete r.resolve,
        delete r.reject
    }
    return r.resolve = a => {
        i({
            status: "fulfilled",
            value: a
        }),
        t(a)
    }
    ,
    r.reject = a => {
        i({
            status: "rejected",
            reason: a
        }),
        e(a)
    }
    ,
    r
}
var Gk = Uk;
function Xk() {
    let t = []
      , e = 0
      , r = f => {
        f()
    }
      , i = f => {
        f()
    }
      , a = Gk;
    const u = f => {
        e ? t.push(f) : a( () => {
            r(f)
        }
        )
    }
      , c = () => {
        const f = t;
        t = [],
        f.length && a( () => {
            i( () => {
                f.forEach(h => {
                    r(h)
                }
                )
            }
            )
        }
        )
    }
    ;
    return {
        batch: f => {
            let h;
            e++;
            try {
                h = f()
            } finally {
                e--,
                e || c()
            }
            return h
        }
        ,
        batchCalls: f => (...h) => {
            u( () => {
                f(...h)
            }
            )
        }
        ,
        schedule: u,
        setNotifyFunction: f => {
            r = f
        }
        ,
        setBatchNotifyFunction: f => {
            i = f
        }
        ,
        setScheduler: f => {
            a = f
        }
    }
}
var pt = Xk(), $s, pr, Hs, B0, Yk = (B0 = class extends _o {
    constructor() {
        super();
        de(this, $s, !0);
        de(this, pr);
        de(this, Hs);
        Y(this, Hs, e => {
            if (!ss && window.addEventListener) {
                const r = () => e(!0)
                  , i = () => e(!1);
                return window.addEventListener("online", r, !1),
                window.addEventListener("offline", i, !1),
                () => {
                    window.removeEventListener("online", r),
                    window.removeEventListener("offline", i)
                }
            }
        }
        )
    }
    onSubscribe() {
        _(this, pr) || this.setEventListener(_(this, Hs))
    }
    onUnsubscribe() {
        var e;
        this.hasListeners() || ((e = _(this, pr)) == null || e.call(this),
        Y(this, pr, void 0))
    }
    setEventListener(e) {
        var r;
        Y(this, Hs, e),
        (r = _(this, pr)) == null || r.call(this),
        Y(this, pr, e(this.setOnline.bind(this)))
    }
    setOnline(e) {
        _(this, $s) !== e && (Y(this, $s, e),
        this.listeners.forEach(i => {
            i(e)
        }
        ))
    }
    isOnline() {
        return _(this, $s)
    }
}
,
$s = new WeakMap,
pr = new WeakMap,
Hs = new WeakMap,
B0), xl = new Yk;
function Jk(t) {
    return Math.min(1e3 * 2 ** t, 3e4)
}
function Ev(t) {
    return (t ?? "online") === "online" ? xl.isOnline() : !0
}
var _d = class extends Error {
    constructor(t) {
        super("CancelledError"),
        this.revert = t == null ? void 0 : t.revert,
        this.silent = t == null ? void 0 : t.silent
    }
}
;
function Tv(t) {
    let e = !1, r = 0, i;
    const a = Pd()
      , u = () => a.status !== "pending"
      , c = b => {
        var k;
        if (!u()) {
            const P = new _d(b);
            x(P),
            (k = t.onCancel) == null || k.call(t, P)
        }
    }
      , f = () => {
        e = !0
    }
      , h = () => {
        e = !1
    }
      , m = () => vf.isFocused() && (t.networkMode === "always" || xl.isOnline()) && t.canRun()
      , g = () => Ev(t.networkMode) && t.canRun()
      , y = b => {
        u() || (i == null || i(),
        a.resolve(b))
    }
      , x = b => {
        u() || (i == null || i(),
        a.reject(b))
    }
      , E = () => new Promise(b => {
        var k;
        i = P => {
            (u() || m()) && b(P)
        }
        ,
        (k = t.onPause) == null || k.call(t)
    }
    ).then( () => {
        var b;
        i = void 0,
        u() || (b = t.onContinue) == null || b.call(t)
    }
    )
      , S = () => {
        if (u())
            return;
        let b;
        const k = r === 0 ? t.initialPromise : void 0;
        try {
            b = k ?? t.fn()
        } catch (P) {
            b = Promise.reject(P)
        }
        Promise.resolve(b).then(y).catch(P => {
            var K;
            if (u())
                return;
            const F = t.retry ?? (ss ? 0 : 3)
              , j = t.retryDelay ?? Jk
              , N = typeof j == "function" ? j(r, P) : j
              , B = F === !0 || typeof F == "number" && r < F || typeof F == "function" && F(r, P);
            if (e || !B) {
                x(P);
                return
            }
            r++,
            (K = t.onFail) == null || K.call(t, r, P),
            Hk(N).then( () => m() ? void 0 : E()).then( () => {
                e ? x(P) : S()
            }
            )
        }
        )
    }
    ;
    return {
        promise: a,
        status: () => a.status,
        cancel: c,
        continue: () => (i == null || i(),
        a),
        cancelRetry: f,
        continueRetry: h,
        canStart: g,
        start: () => (g() ? S() : E().then(S),
        a)
    }
}
var Qr, U0, Cv = (U0 = class {
    constructor() {
        de(this, Qr)
    }
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(),
        kd(this.gcTime) && Y(this, Qr, Hr.setTimeout( () => {
            this.optionalRemove()
        }
        , this.gcTime))
    }
    updateGcTime(t) {
        this.gcTime = Math.max(this.gcTime || 0, t ?? (ss ? 1 / 0 : 300 * 1e3))
    }
    clearGcTimeout() {
        _(this, Qr) && (Hr.clearTimeout(_(this, Qr)),
        Y(this, Qr, void 0))
    }
}
,
Qr = new WeakMap,
U0), Gr, qs, Yt, Xr, ut, bo, Yr, un, Dn, z0, Zk = (z0 = class extends Cv {
    constructor(e) {
        super();
        de(this, un);
        de(this, Gr);
        de(this, qs);
        de(this, Yt);
        de(this, Xr);
        de(this, ut);
        de(this, bo);
        de(this, Yr);
        Y(this, Yr, !1),
        Y(this, bo, e.defaultOptions),
        this.setOptions(e.options),
        this.observers = [],
        Y(this, Xr, e.client),
        Y(this, Yt, _(this, Xr).getQueryCache()),
        this.queryKey = e.queryKey,
        this.queryHash = e.queryHash,
        Y(this, Gr, Cg(this.options)),
        this.state = e.state ?? _(this, Gr),
        this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get promise() {
        var e;
        return (e = _(this, ut)) == null ? void 0 : e.promise
    }
    setOptions(e) {
        if (this.options = {
            ..._(this, bo),
            ...e
        },
        this.updateGcTime(this.options.gcTime),
        this.state && this.state.data === void 0) {
            const r = Cg(this.options);
            r.data !== void 0 && (this.setData(r.data, {
                updatedAt: r.dataUpdatedAt,
                manual: !0
            }),
            Y(this, Gr, r))
        }
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === "idle" && _(this, Yt).remove(this)
    }
    setData(e, r) {
        const i = Cd(this.state.data, e, this.options);
        return Ee(this, un, Dn).call(this, {
            data: i,
            type: "success",
            dataUpdatedAt: r == null ? void 0 : r.updatedAt,
            manual: r == null ? void 0 : r.manual
        }),
        i
    }
    setState(e, r) {
        Ee(this, un, Dn).call(this, {
            type: "setState",
            state: e,
            setStateOptions: r
        })
    }
    cancel(e) {
        var i, a;
        const r = (i = _(this, ut)) == null ? void 0 : i.promise;
        return (a = _(this, ut)) == null || a.cancel(e),
        r ? r.then(jt).catch(jt) : Promise.resolve()
    }
    destroy() {
        super.destroy(),
        this.cancel({
            silent: !0
        })
    }
    reset() {
        this.destroy(),
        this.setState(_(this, Gr))
    }
    isActive() {
        return this.observers.some(e => Jt(e.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === yf || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStatic() {
        return this.getObserversCount() > 0 ? this.observers.some(e => Sr(e.options.staleTime, this) === "static") : !1
    }
    isStale() {
        return this.getObserversCount() > 0 ? this.observers.some(e => e.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(e=0) {
        return this.state.data === void 0 ? !0 : e === "static" ? !1 : this.state.isInvalidated ? !0 : !Sv(this.state.dataUpdatedAt, e)
    }
    onFocus() {
        var r;
        const e = this.observers.find(i => i.shouldFetchOnWindowFocus());
        e == null || e.refetch({
            cancelRefetch: !1
        }),
        (r = _(this, ut)) == null || r.continue()
    }
    onOnline() {
        var r;
        const e = this.observers.find(i => i.shouldFetchOnReconnect());
        e == null || e.refetch({
            cancelRefetch: !1
        }),
        (r = _(this, ut)) == null || r.continue()
    }
    addObserver(e) {
        this.observers.includes(e) || (this.observers.push(e),
        this.clearGcTimeout(),
        _(this, Yt).notify({
            type: "observerAdded",
            query: this,
            observer: e
        }))
    }
    removeObserver(e) {
        this.observers.includes(e) && (this.observers = this.observers.filter(r => r !== e),
        this.observers.length || (_(this, ut) && (_(this, Yr) ? _(this, ut).cancel({
            revert: !0
        }) : _(this, ut).cancelRetry()),
        this.scheduleGc()),
        _(this, Yt).notify({
            type: "observerRemoved",
            query: this,
            observer: e
        }))
    }
    getObserversCount() {
        return this.observers.length
    }
    invalidate() {
        this.state.isInvalidated || Ee(this, un, Dn).call(this, {
            type: "invalidate"
        })
    }
    async fetch(e, r) {
        var h, m, g, y, x, E, S, b, k, P, F, j;
        if (this.state.fetchStatus !== "idle" && ((h = _(this, ut)) == null ? void 0 : h.status()) !== "rejected") {
            if (this.state.data !== void 0 && (r != null && r.cancelRefetch))
                this.cancel({
                    silent: !0
                });
            else if (_(this, ut))
                return _(this, ut).continueRetry(),
                _(this, ut).promise
        }
        if (e && this.setOptions(e),
        !this.options.queryFn) {
            const N = this.observers.find(B => B.options.queryFn);
            N && this.setOptions(N.options)
        }
        const i = new AbortController
          , a = N => {
            Object.defineProperty(N, "signal", {
                enumerable: !0,
                get: () => (Y(this, Yr, !0),
                i.signal)
            })
        }
          , u = () => {
            const N = kv(this.options, r)
              , K = ( () => {
                const Q = {
                    client: _(this, Xr),
                    queryKey: this.queryKey,
                    meta: this.meta
                };
                return a(Q),
                Q
            }
            )();
            return Y(this, Yr, !1),
            this.options.persister ? this.options.persister(N, K, this) : N(K)
        }
          , f = ( () => {
            const N = {
                fetchOptions: r,
                options: this.options,
                queryKey: this.queryKey,
                client: _(this, Xr),
                state: this.state,
                fetchFn: u
            };
            return a(N),
            N
        }
        )();
        (m = this.options.behavior) == null || m.onFetch(f, this),
        Y(this, qs, this.state),
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((g = f.fetchOptions) == null ? void 0 : g.meta)) && Ee(this, un, Dn).call(this, {
            type: "fetch",
            meta: (y = f.fetchOptions) == null ? void 0 : y.meta
        }),
        Y(this, ut, Tv({
            initialPromise: r == null ? void 0 : r.initialPromise,
            fn: f.fetchFn,
            onCancel: N => {
                N instanceof _d && N.revert && this.setState({
                    ..._(this, qs),
                    fetchStatus: "idle"
                }),
                i.abort()
            }
            ,
            onFail: (N, B) => {
                Ee(this, un, Dn).call(this, {
                    type: "failed",
                    failureCount: N,
                    error: B
                })
            }
            ,
            onPause: () => {
                Ee(this, un, Dn).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: () => {
                Ee(this, un, Dn).call(this, {
                    type: "continue"
                })
            }
            ,
            retry: f.options.retry,
            retryDelay: f.options.retryDelay,
            networkMode: f.options.networkMode,
            canRun: () => !0
        }));
        try {
            const N = await _(this, ut).start();
            if (N === void 0)
                throw new Error(`${this.queryHash} data is undefined`);
            return this.setData(N),
            (E = (x = _(this, Yt).config).onSuccess) == null || E.call(x, N, this),
            (b = (S = _(this, Yt).config).onSettled) == null || b.call(S, N, this.state.error, this),
            N
        } catch (N) {
            if (N instanceof _d) {
                if (N.silent)
                    return _(this, ut).promise;
                if (N.revert) {
                    if (this.state.data === void 0)
                        throw N;
                    return this.state.data
                }
            }
            throw Ee(this, un, Dn).call(this, {
                type: "error",
                error: N
            }),
            (P = (k = _(this, Yt).config).onError) == null || P.call(k, N, this),
            (j = (F = _(this, Yt).config).onSettled) == null || j.call(F, this.state.data, N, this),
            N
        } finally {
            this.scheduleGc()
        }
    }
}
,
Gr = new WeakMap,
qs = new WeakMap,
Yt = new WeakMap,
Xr = new WeakMap,
ut = new WeakMap,
bo = new WeakMap,
Yr = new WeakMap,
un = new WeakSet,
Dn = function(e) {
    const r = i => {
        switch (e.type) {
        case "failed":
            return {
                ...i,
                fetchFailureCount: e.failureCount,
                fetchFailureReason: e.error
            };
        case "pause":
            return {
                ...i,
                fetchStatus: "paused"
            };
        case "continue":
            return {
                ...i,
                fetchStatus: "fetching"
            };
        case "fetch":
            return {
                ...i,
                ...Pv(i.data, this.options),
                fetchMeta: e.meta ?? null
            };
        case "success":
            const a = {
                ...i,
                data: e.data,
                dataUpdateCount: i.dataUpdateCount + 1,
                dataUpdatedAt: e.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...!e.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null
                }
            };
            return Y(this, qs, e.manual ? a : void 0),
            a;
        case "error":
            const u = e.error;
            return {
                ...i,
                error: u,
                errorUpdateCount: i.errorUpdateCount + 1,
                errorUpdatedAt: Date.now(),
                fetchFailureCount: i.fetchFailureCount + 1,
                fetchFailureReason: u,
                fetchStatus: "idle",
                status: "error"
            };
        case "invalidate":
            return {
                ...i,
                isInvalidated: !0
            };
        case "setState":
            return {
                ...i,
                ...e.state
            }
        }
    }
    ;
    this.state = r(this.state),
    pt.batch( () => {
        this.observers.forEach(i => {
            i.onQueryUpdate()
        }
        ),
        _(this, Yt).notify({
            query: this,
            type: "updated",
            action: e
        })
    }
    )
}
,
z0);
function Pv(t, e) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: Ev(e.networkMode) ? "fetching" : "paused",
        ...t === void 0 && {
            error: null,
            status: "pending"
        }
    }
}
function Cg(t) {
    const e = typeof t.initialData == "function" ? t.initialData() : t.initialData
      , r = e !== void 0
      , i = r ? typeof t.initialDataUpdatedAt == "function" ? t.initialDataUpdatedAt() : t.initialDataUpdatedAt : 0;
    return {
        data: e,
        dataUpdateCount: 0,
        dataUpdatedAt: r ? i ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: r ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var Ot, Te, ko, Et, Jr, Ws, Fn, mr, Eo, Ks, Qs, Zr, es, gr, Gs, Ne, to, Ad, Rd, Nd, Od, jd, Md, Ld, _v, $0, eE = ($0 = class extends _o {
    constructor(e, r) {
        super();
        de(this, Ne);
        de(this, Ot);
        de(this, Te);
        de(this, ko);
        de(this, Et);
        de(this, Jr);
        de(this, Ws);
        de(this, Fn);
        de(this, mr);
        de(this, Eo);
        de(this, Ks);
        de(this, Qs);
        de(this, Zr);
        de(this, es);
        de(this, gr);
        de(this, Gs, new Set);
        this.options = r,
        Y(this, Ot, e),
        Y(this, mr, null),
        Y(this, Fn, Pd()),
        this.bindMethods(),
        this.setOptions(r)
    }
    bindMethods() {
        this.refetch = this.refetch.bind(this)
    }
    onSubscribe() {
        this.listeners.size === 1 && (_(this, Te).addObserver(this),
        Pg(_(this, Te), this.options) ? Ee(this, Ne, to).call(this) : this.updateResult(),
        Ee(this, Ne, Od).call(this))
    }
    onUnsubscribe() {
        this.hasListeners() || this.destroy()
    }
    shouldFetchOnReconnect() {
        return Dd(_(this, Te), this.options, this.options.refetchOnReconnect)
    }
    shouldFetchOnWindowFocus() {
        return Dd(_(this, Te), this.options, this.options.refetchOnWindowFocus)
    }
    destroy() {
        this.listeners = new Set,
        Ee(this, Ne, jd).call(this),
        Ee(this, Ne, Md).call(this),
        _(this, Te).removeObserver(this)
    }
    setOptions(e) {
        const r = this.options
          , i = _(this, Te);
        if (this.options = _(this, Ot).defaultQueryOptions(e),
        this.options.enabled !== void 0 && typeof this.options.enabled != "boolean" && typeof this.options.enabled != "function" && typeof Jt(this.options.enabled, _(this, Te)) != "boolean")
            throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
        Ee(this, Ne, Ld).call(this),
        _(this, Te).setOptions(this.options),
        r._defaulted && !Ed(this.options, r) && _(this, Ot).getQueryCache().notify({
            type: "observerOptionsUpdated",
            query: _(this, Te),
            observer: this
        });
        const a = this.hasListeners();
        a && _g(_(this, Te), i, this.options, r) && Ee(this, Ne, to).call(this),
        this.updateResult(),
        a && (_(this, Te) !== i || Jt(this.options.enabled, _(this, Te)) !== Jt(r.enabled, _(this, Te)) || Sr(this.options.staleTime, _(this, Te)) !== Sr(r.staleTime, _(this, Te))) && Ee(this, Ne, Ad).call(this);
        const u = Ee(this, Ne, Rd).call(this);
        a && (_(this, Te) !== i || Jt(this.options.enabled, _(this, Te)) !== Jt(r.enabled, _(this, Te)) || u !== _(this, gr)) && Ee(this, Ne, Nd).call(this, u)
    }
    getOptimisticResult(e) {
        const r = _(this, Ot).getQueryCache().build(_(this, Ot), e)
          , i = this.createResult(r, e);
        return nE(this, i) && (Y(this, Et, i),
        Y(this, Ws, this.options),
        Y(this, Jr, _(this, Te).state)),
        i
    }
    getCurrentResult() {
        return _(this, Et)
    }
    trackResult(e, r) {
        return new Proxy(e,{
            get: (i, a) => (this.trackProp(a),
            r == null || r(a),
            a === "promise" && !this.options.experimental_prefetchInRender && _(this, Fn).status === "pending" && _(this, Fn).reject(new Error("experimental_prefetchInRender feature flag is not enabled")),
            Reflect.get(i, a))
        })
    }
    trackProp(e) {
        _(this, Gs).add(e)
    }
    getCurrentQuery() {
        return _(this, Te)
    }
    refetch({...e}={}) {
        return this.fetch({
            ...e
        })
    }
    fetchOptimistic(e) {
        const r = _(this, Ot).defaultQueryOptions(e)
          , i = _(this, Ot).getQueryCache().build(_(this, Ot), r);
        return i.fetch().then( () => this.createResult(i, r))
    }
    fetch(e) {
        return Ee(this, Ne, to).call(this, {
            ...e,
            cancelRefetch: e.cancelRefetch ?? !0
        }).then( () => (this.updateResult(),
        _(this, Et)))
    }
    createResult(e, r) {
        var he;
        const i = _(this, Te)
          , a = this.options
          , u = _(this, Et)
          , c = _(this, Jr)
          , f = _(this, Ws)
          , m = e !== i ? e.state : _(this, ko)
          , {state: g} = e;
        let y = {
            ...g
        }, x = !1, E;
        if (r._optimisticResults) {
            const ee = this.hasListeners()
              , be = !ee && Pg(e, r)
              , Re = ee && _g(e, i, r, a);
            (be || Re) && (y = {
                ...y,
                ...Pv(g.data, e.options)
            }),
            r._optimisticResults === "isRestoring" && (y.fetchStatus = "idle")
        }
        let {error: S, errorUpdatedAt: b, status: k} = y;
        E = y.data;
        let P = !1;
        if (r.placeholderData !== void 0 && E === void 0 && k === "pending") {
            let ee;
            u != null && u.isPlaceholderData && r.placeholderData === (f == null ? void 0 : f.placeholderData) ? (ee = u.data,
            P = !0) : ee = typeof r.placeholderData == "function" ? r.placeholderData((he = _(this, Qs)) == null ? void 0 : he.state.data, _(this, Qs)) : r.placeholderData,
            ee !== void 0 && (k = "success",
            E = Cd(u == null ? void 0 : u.data, ee, r),
            x = !0)
        }
        if (r.select && E !== void 0 && !P)
            if (u && E === (c == null ? void 0 : c.data) && r.select === _(this, Eo))
                E = _(this, Ks);
            else
                try {
                    Y(this, Eo, r.select),
                    E = r.select(E),
                    E = Cd(u == null ? void 0 : u.data, E, r),
                    Y(this, Ks, E),
                    Y(this, mr, null)
                } catch (ee) {
                    Y(this, mr, ee)
                }
        _(this, mr) && (S = _(this, mr),
        E = _(this, Ks),
        b = Date.now(),
        k = "error");
        const F = y.fetchStatus === "fetching"
          , j = k === "pending"
          , N = k === "error"
          , B = j && F
          , K = E !== void 0
          , U = {
            status: k,
            fetchStatus: y.fetchStatus,
            isPending: j,
            isSuccess: k === "success",
            isError: N,
            isInitialLoading: B,
            isLoading: B,
            data: E,
            dataUpdatedAt: y.dataUpdatedAt,
            error: S,
            errorUpdatedAt: b,
            failureCount: y.fetchFailureCount,
            failureReason: y.fetchFailureReason,
            errorUpdateCount: y.errorUpdateCount,
            isFetched: y.dataUpdateCount > 0 || y.errorUpdateCount > 0,
            isFetchedAfterMount: y.dataUpdateCount > m.dataUpdateCount || y.errorUpdateCount > m.errorUpdateCount,
            isFetching: F,
            isRefetching: F && !j,
            isLoadingError: N && !K,
            isPaused: y.fetchStatus === "paused",
            isPlaceholderData: x,
            isRefetchError: N && K,
            isStale: wf(e, r),
            refetch: this.refetch,
            promise: _(this, Fn),
            isEnabled: Jt(r.enabled, e) !== !1
        };
        if (this.options.experimental_prefetchInRender) {
            const ee = Oe => {
                U.status === "error" ? Oe.reject(U.error) : U.data !== void 0 && Oe.resolve(U.data)
            }
              , be = () => {
                const Oe = Y(this, Fn, U.promise = Pd());
                ee(Oe)
            }
              , Re = _(this, Fn);
            switch (Re.status) {
            case "pending":
                e.queryHash === i.queryHash && ee(Re);
                break;
            case "fulfilled":
                (U.status === "error" || U.data !== Re.value) && be();
                break;
            case "rejected":
                (U.status !== "error" || U.error !== Re.reason) && be();
                break
            }
        }
        return U
    }
    updateResult() {
        const e = _(this, Et)
          , r = this.createResult(_(this, Te), this.options);
        if (Y(this, Jr, _(this, Te).state),
        Y(this, Ws, this.options),
        _(this, Jr).data !== void 0 && Y(this, Qs, _(this, Te)),
        Ed(r, e))
            return;
        Y(this, Et, r);
        const i = () => {
            if (!e)
                return !0;
            const {notifyOnChangeProps: a} = this.options
              , u = typeof a == "function" ? a() : a;
            if (u === "all" || !u && !_(this, Gs).size)
                return !0;
            const c = new Set(u ?? _(this, Gs));
            return this.options.throwOnError && c.add("error"),
            Object.keys(_(this, Et)).some(f => {
                const h = f;
                return _(this, Et)[h] !== e[h] && c.has(h)
            }
            )
        }
        ;
        Ee(this, Ne, _v).call(this, {
            listeners: i()
        })
    }
    onQueryUpdate() {
        this.updateResult(),
        this.hasListeners() && Ee(this, Ne, Od).call(this)
    }
}
,
Ot = new WeakMap,
Te = new WeakMap,
ko = new WeakMap,
Et = new WeakMap,
Jr = new WeakMap,
Ws = new WeakMap,
Fn = new WeakMap,
mr = new WeakMap,
Eo = new WeakMap,
Ks = new WeakMap,
Qs = new WeakMap,
Zr = new WeakMap,
es = new WeakMap,
gr = new WeakMap,
Gs = new WeakMap,
Ne = new WeakSet,
to = function(e) {
    Ee(this, Ne, Ld).call(this);
    let r = _(this, Te).fetch(this.options, e);
    return e != null && e.throwOnError || (r = r.catch(jt)),
    r
}
,
Ad = function() {
    Ee(this, Ne, jd).call(this);
    const e = Sr(this.options.staleTime, _(this, Te));
    if (ss || _(this, Et).isStale || !kd(e))
        return;
    const i = Sv(_(this, Et).dataUpdatedAt, e) + 1;
    Y(this, Zr, Hr.setTimeout( () => {
        _(this, Et).isStale || this.updateResult()
    }
    , i))
}
,
Rd = function() {
    return (typeof this.options.refetchInterval == "function" ? this.options.refetchInterval(_(this, Te)) : this.options.refetchInterval) ?? !1
}
,
Nd = function(e) {
    Ee(this, Ne, Md).call(this),
    Y(this, gr, e),
    !(ss || Jt(this.options.enabled, _(this, Te)) === !1 || !kd(_(this, gr)) || _(this, gr) === 0) && Y(this, es, Hr.setInterval( () => {
        (this.options.refetchIntervalInBackground || vf.isFocused()) && Ee(this, Ne, to).call(this)
    }
    , _(this, gr)))
}
,
Od = function() {
    Ee(this, Ne, Ad).call(this),
    Ee(this, Ne, Nd).call(this, Ee(this, Ne, Rd).call(this))
}
,
jd = function() {
    _(this, Zr) && (Hr.clearTimeout(_(this, Zr)),
    Y(this, Zr, void 0))
}
,
Md = function() {
    _(this, es) && (Hr.clearInterval(_(this, es)),
    Y(this, es, void 0))
}
,
Ld = function() {
    const e = _(this, Ot).getQueryCache().build(_(this, Ot), this.options);
    if (e === _(this, Te))
        return;
    const r = _(this, Te);
    Y(this, Te, e),
    Y(this, ko, e.state),
    this.hasListeners() && (r == null || r.removeObserver(this),
    e.addObserver(this))
}
,
_v = function(e) {
    pt.batch( () => {
        e.listeners && this.listeners.forEach(r => {
            r(_(this, Et))
        }
        ),
        _(this, Ot).getQueryCache().notify({
            query: _(this, Te),
            type: "observerResultsUpdated"
        })
    }
    )
}
,
$0);
function tE(t, e) {
    return Jt(e.enabled, t) !== !1 && t.state.data === void 0 && !(t.state.status === "error" && e.retryOnMount === !1)
}
function Pg(t, e) {
    return tE(t, e) || t.state.data !== void 0 && Dd(t, e, e.refetchOnMount)
}
function Dd(t, e, r) {
    if (Jt(e.enabled, t) !== !1 && Sr(e.staleTime, t) !== "static") {
        const i = typeof r == "function" ? r(t) : r;
        return i === "always" || i !== !1 && wf(t, e)
    }
    return !1
}
function _g(t, e, r, i) {
    return (t !== e || Jt(i.enabled, t) === !1) && (!r.suspense || t.state.status !== "error") && wf(t, r)
}
function wf(t, e) {
    return Jt(e.enabled, t) !== !1 && t.isStaleByTime(Sr(e.staleTime, t))
}
function nE(t, e) {
    return !Ed(t.getCurrentResult(), e)
}
function Ag(t) {
    return {
        onFetch: (e, r) => {
            var g, y, x, E, S;
            const i = e.options
              , a = (x = (y = (g = e.fetchOptions) == null ? void 0 : g.meta) == null ? void 0 : y.fetchMore) == null ? void 0 : x.direction
              , u = ((E = e.state.data) == null ? void 0 : E.pages) || []
              , c = ((S = e.state.data) == null ? void 0 : S.pageParams) || [];
            let f = {
                pages: [],
                pageParams: []
            }
              , h = 0;
            const m = async () => {
                let b = !1;
                const k = j => {
                    Object.defineProperty(j, "signal", {
                        enumerable: !0,
                        get: () => (e.signal.aborted ? b = !0 : e.signal.addEventListener("abort", () => {
                            b = !0
                        }
                        ),
                        e.signal)
                    })
                }
                  , P = kv(e.options, e.fetchOptions)
                  , F = async (j, N, B) => {
                    if (b)
                        return Promise.reject();
                    if (N == null && j.pages.length)
                        return Promise.resolve(j);
                    const Q = ( () => {
                        const be = {
                            client: e.client,
                            queryKey: e.queryKey,
                            pageParam: N,
                            direction: B ? "backward" : "forward",
                            meta: e.options.meta
                        };
                        return k(be),
                        be
                    }
                    )()
                      , U = await P(Q)
                      , {maxPages: he} = e.options
                      , ee = B ? Wk : qk;
                    return {
                        pages: ee(j.pages, U, he),
                        pageParams: ee(j.pageParams, N, he)
                    }
                }
                ;
                if (a && u.length) {
                    const j = a === "backward"
                      , N = j ? rE : Rg
                      , B = {
                        pages: u,
                        pageParams: c
                    }
                      , K = N(i, B);
                    f = await F(B, K, j)
                } else {
                    const j = t ?? u.length;
                    do {
                        const N = h === 0 ? c[0] ?? i.initialPageParam : Rg(i, f);
                        if (h > 0 && N == null)
                            break;
                        f = await F(f, N),
                        h++
                    } while (h < j)
                }
                return f
            }
            ;
            e.options.persister ? e.fetchFn = () => {
                var b, k;
                return (k = (b = e.options).persister) == null ? void 0 : k.call(b, m, {
                    client: e.client,
                    queryKey: e.queryKey,
                    meta: e.options.meta,
                    signal: e.signal
                }, r)
            }
            : e.fetchFn = m
        }
    }
}
function Rg(t, {pages: e, pageParams: r}) {
    const i = e.length - 1;
    return e.length > 0 ? t.getNextPageParam(e[i], e, r[i], r) : void 0
}
function rE(t, {pages: e, pageParams: r}) {
    var i;
    return e.length > 0 ? (i = t.getPreviousPageParam) == null ? void 0 : i.call(t, e[0], e, r[0], r) : void 0
}
var To, wn, Tt, ts, xn, cr, H0, sE = (H0 = class extends Cv {
    constructor(e) {
        super();
        de(this, xn);
        de(this, To);
        de(this, wn);
        de(this, Tt);
        de(this, ts);
        Y(this, To, e.client),
        this.mutationId = e.mutationId,
        Y(this, Tt, e.mutationCache),
        Y(this, wn, []),
        this.state = e.state || iE(),
        this.setOptions(e.options),
        this.scheduleGc()
    }
    setOptions(e) {
        this.options = e,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(e) {
        _(this, wn).includes(e) || (_(this, wn).push(e),
        this.clearGcTimeout(),
        _(this, Tt).notify({
            type: "observerAdded",
            mutation: this,
            observer: e
        }))
    }
    removeObserver(e) {
        Y(this, wn, _(this, wn).filter(r => r !== e)),
        this.scheduleGc(),
        _(this, Tt).notify({
            type: "observerRemoved",
            mutation: this,
            observer: e
        })
    }
    optionalRemove() {
        _(this, wn).length || (this.state.status === "pending" ? this.scheduleGc() : _(this, Tt).remove(this))
    }
    continue() {
        var e;
        return ((e = _(this, ts)) == null ? void 0 : e.continue()) ?? this.execute(this.state.variables)
    }
    async execute(e) {
        var c, f, h, m, g, y, x, E, S, b, k, P, F, j, N, B, K, Q, U, he;
        const r = () => {
            Ee(this, xn, cr).call(this, {
                type: "continue"
            })
        }
          , i = {
            client: _(this, To),
            meta: this.options.meta,
            mutationKey: this.options.mutationKey
        };
        Y(this, ts, Tv({
            fn: () => this.options.mutationFn ? this.options.mutationFn(e, i) : Promise.reject(new Error("No mutationFn found")),
            onFail: (ee, be) => {
                Ee(this, xn, cr).call(this, {
                    type: "failed",
                    failureCount: ee,
                    error: be
                })
            }
            ,
            onPause: () => {
                Ee(this, xn, cr).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: r,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => _(this, Tt).canRun(this)
        }));
        const a = this.state.status === "pending"
          , u = !_(this, ts).canStart();
        try {
            if (a)
                r();
            else {
                Ee(this, xn, cr).call(this, {
                    type: "pending",
                    variables: e,
                    isPaused: u
                }),
                await ((f = (c = _(this, Tt).config).onMutate) == null ? void 0 : f.call(c, e, this, i));
                const be = await ((m = (h = this.options).onMutate) == null ? void 0 : m.call(h, e, i));
                be !== this.state.context && Ee(this, xn, cr).call(this, {
                    type: "pending",
                    context: be,
                    variables: e,
                    isPaused: u
                })
            }
            const ee = await _(this, ts).start();
            return await ((y = (g = _(this, Tt).config).onSuccess) == null ? void 0 : y.call(g, ee, e, this.state.context, this, i)),
            await ((E = (x = this.options).onSuccess) == null ? void 0 : E.call(x, ee, e, this.state.context, i)),
            await ((b = (S = _(this, Tt).config).onSettled) == null ? void 0 : b.call(S, ee, null, this.state.variables, this.state.context, this, i)),
            await ((P = (k = this.options).onSettled) == null ? void 0 : P.call(k, ee, null, e, this.state.context, i)),
            Ee(this, xn, cr).call(this, {
                type: "success",
                data: ee
            }),
            ee
        } catch (ee) {
            try {
                throw await ((j = (F = _(this, Tt).config).onError) == null ? void 0 : j.call(F, ee, e, this.state.context, this, i)),
                await ((B = (N = this.options).onError) == null ? void 0 : B.call(N, ee, e, this.state.context, i)),
                await ((Q = (K = _(this, Tt).config).onSettled) == null ? void 0 : Q.call(K, void 0, ee, this.state.variables, this.state.context, this, i)),
                await ((he = (U = this.options).onSettled) == null ? void 0 : he.call(U, void 0, ee, e, this.state.context, i)),
                ee
            } finally {
                Ee(this, xn, cr).call(this, {
                    type: "error",
                    error: ee
                })
            }
        } finally {
            _(this, Tt).runNext(this)
        }
    }
}
,
To = new WeakMap,
wn = new WeakMap,
Tt = new WeakMap,
ts = new WeakMap,
xn = new WeakSet,
cr = function(e) {
    const r = i => {
        switch (e.type) {
        case "failed":
            return {
                ...i,
                failureCount: e.failureCount,
                failureReason: e.error
            };
        case "pause":
            return {
                ...i,
                isPaused: !0
            };
        case "continue":
            return {
                ...i,
                isPaused: !1
            };
        case "pending":
            return {
                ...i,
                context: e.context,
                data: void 0,
                failureCount: 0,
                failureReason: null,
                error: null,
                isPaused: e.isPaused,
                status: "pending",
                variables: e.variables,
                submittedAt: Date.now()
            };
        case "success":
            return {
                ...i,
                data: e.data,
                failureCount: 0,
                failureReason: null,
                error: null,
                status: "success",
                isPaused: !1
            };
        case "error":
            return {
                ...i,
                data: void 0,
                error: e.error,
                failureCount: i.failureCount + 1,
                failureReason: e.error,
                isPaused: !1,
                status: "error"
            }
        }
    }
    ;
    this.state = r(this.state),
    pt.batch( () => {
        _(this, wn).forEach(i => {
            i.onMutationUpdate(e)
        }
        ),
        _(this, Tt).notify({
            mutation: this,
            type: "updated",
            action: e
        })
    }
    )
}
,
H0);
function iE() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var In, cn, Co, q0, oE = (q0 = class extends _o {
    constructor(e={}) {
        super();
        de(this, In);
        de(this, cn);
        de(this, Co);
        this.config = e,
        Y(this, In, new Set),
        Y(this, cn, new Map),
        Y(this, Co, 0)
    }
    build(e, r, i) {
        const a = new sE({
            client: e,
            mutationCache: this,
            mutationId: ++Ka(this, Co)._,
            options: e.defaultMutationOptions(r),
            state: i
        });
        return this.add(a),
        a
    }
    add(e) {
        _(this, In).add(e);
        const r = Ya(e);
        if (typeof r == "string") {
            const i = _(this, cn).get(r);
            i ? i.push(e) : _(this, cn).set(r, [e])
        }
        this.notify({
            type: "added",
            mutation: e
        })
    }
    remove(e) {
        if (_(this, In).delete(e)) {
            const r = Ya(e);
            if (typeof r == "string") {
                const i = _(this, cn).get(r);
                if (i)
                    if (i.length > 1) {
                        const a = i.indexOf(e);
                        a !== -1 && i.splice(a, 1)
                    } else
                        i[0] === e && _(this, cn).delete(r)
            }
        }
        this.notify({
            type: "removed",
            mutation: e
        })
    }
    canRun(e) {
        const r = Ya(e);
        if (typeof r == "string") {
            const i = _(this, cn).get(r)
              , a = i == null ? void 0 : i.find(u => u.state.status === "pending");
            return !a || a === e
        } else
            return !0
    }
    runNext(e) {
        var i;
        const r = Ya(e);
        if (typeof r == "string") {
            const a = (i = _(this, cn).get(r)) == null ? void 0 : i.find(u => u !== e && u.state.isPaused);
            return (a == null ? void 0 : a.continue()) ?? Promise.resolve()
        } else
            return Promise.resolve()
    }
    clear() {
        pt.batch( () => {
            _(this, In).forEach(e => {
                this.notify({
                    type: "removed",
                    mutation: e
                })
            }
            ),
            _(this, In).clear(),
            _(this, cn).clear()
        }
        )
    }
    getAll() {
        return Array.from(_(this, In))
    }
    find(e) {
        const r = {
            exact: !0,
            ...e
        };
        return this.getAll().find(i => kg(r, i))
    }
    findAll(e={}) {
        return this.getAll().filter(r => kg(e, r))
    }
    notify(e) {
        pt.batch( () => {
            this.listeners.forEach(r => {
                r(e)
            }
            )
        }
        )
    }
    resumePausedMutations() {
        const e = this.getAll().filter(r => r.state.isPaused);
        return pt.batch( () => Promise.all(e.map(r => r.continue().catch(jt))))
    }
}
,
In = new WeakMap,
cn = new WeakMap,
Co = new WeakMap,
q0);
function Ya(t) {
    var e;
    return (e = t.options.scope) == null ? void 0 : e.id
}
var Sn, W0, aE = (W0 = class extends _o {
    constructor(e={}) {
        super();
        de(this, Sn);
        this.config = e,
        Y(this, Sn, new Map)
    }
    build(e, r, i) {
        const a = r.queryKey
          , u = r.queryHash ?? gf(a, r);
        let c = this.get(u);
        return c || (c = new Zk({
            client: e,
            queryKey: a,
            queryHash: u,
            options: e.defaultQueryOptions(r),
            state: i,
            defaultOptions: e.getQueryDefaults(a)
        }),
        this.add(c)),
        c
    }
    add(e) {
        _(this, Sn).has(e.queryHash) || (_(this, Sn).set(e.queryHash, e),
        this.notify({
            type: "added",
            query: e
        }))
    }
    remove(e) {
        const r = _(this, Sn).get(e.queryHash);
        r && (e.destroy(),
        r === e && _(this, Sn).delete(e.queryHash),
        this.notify({
            type: "removed",
            query: e
        }))
    }
    clear() {
        pt.batch( () => {
            this.getAll().forEach(e => {
                this.remove(e)
            }
            )
        }
        )
    }
    get(e) {
        return _(this, Sn).get(e)
    }
    getAll() {
        return [..._(this, Sn).values()]
    }
    find(e) {
        const r = {
            exact: !0,
            ...e
        };
        return this.getAll().find(i => bg(r, i))
    }
    findAll(e={}) {
        const r = this.getAll();
        return Object.keys(e).length > 0 ? r.filter(i => bg(e, i)) : r
    }
    notify(e) {
        pt.batch( () => {
            this.listeners.forEach(r => {
                r(e)
            }
            )
        }
        )
    }
    onFocus() {
        pt.batch( () => {
            this.getAll().forEach(e => {
                e.onFocus()
            }
            )
        }
        )
    }
    onOnline() {
        pt.batch( () => {
            this.getAll().forEach(e => {
                e.onOnline()
            }
            )
        }
        )
    }
}
,
Sn = new WeakMap,
W0), Ke, yr, vr, Xs, Ys, wr, Js, Zs, K0, lE = (K0 = class {
    constructor(t={}) {
        de(this, Ke);
        de(this, yr);
        de(this, vr);
        de(this, Xs);
        de(this, Ys);
        de(this, wr);
        de(this, Js);
        de(this, Zs);
        Y(this, Ke, t.queryCache || new aE),
        Y(this, yr, t.mutationCache || new oE),
        Y(this, vr, t.defaultOptions || {}),
        Y(this, Xs, new Map),
        Y(this, Ys, new Map),
        Y(this, wr, 0)
    }
    mount() {
        Ka(this, wr)._++,
        _(this, wr) === 1 && (Y(this, Js, vf.subscribe(async t => {
            t && (await this.resumePausedMutations(),
            _(this, Ke).onFocus())
        }
        )),
        Y(this, Zs, xl.subscribe(async t => {
            t && (await this.resumePausedMutations(),
            _(this, Ke).onOnline())
        }
        )))
    }
    unmount() {
        var t, e;
        Ka(this, wr)._--,
        _(this, wr) === 0 && ((t = _(this, Js)) == null || t.call(this),
        Y(this, Js, void 0),
        (e = _(this, Zs)) == null || e.call(this),
        Y(this, Zs, void 0))
    }
    isFetching(t) {
        return _(this, Ke).findAll({
            ...t,
            fetchStatus: "fetching"
        }).length
    }
    isMutating(t) {
        return _(this, yr).findAll({
            ...t,
            status: "pending"
        }).length
    }
    getQueryData(t) {
        var r;
        const e = this.defaultQueryOptions({
            queryKey: t
        });
        return (r = _(this, Ke).get(e.queryHash)) == null ? void 0 : r.state.data
    }
    ensureQueryData(t) {
        const e = this.defaultQueryOptions(t)
          , r = _(this, Ke).build(this, e)
          , i = r.state.data;
        return i === void 0 ? this.fetchQuery(t) : (t.revalidateIfStale && r.isStaleByTime(Sr(e.staleTime, r)) && this.prefetchQuery(e),
        Promise.resolve(i))
    }
    getQueriesData(t) {
        return _(this, Ke).findAll(t).map( ({queryKey: e, state: r}) => {
            const i = r.data;
            return [e, i]
        }
        )
    }
    setQueryData(t, e, r) {
        const i = this.defaultQueryOptions({
            queryKey: t
        })
          , a = _(this, Ke).get(i.queryHash)
          , u = a == null ? void 0 : a.state.data
          , c = zk(e, u);
        if (c !== void 0)
            return _(this, Ke).build(this, i).setData(c, {
                ...r,
                manual: !0
            })
    }
    setQueriesData(t, e, r) {
        return pt.batch( () => _(this, Ke).findAll(t).map( ({queryKey: i}) => [i, this.setQueryData(i, e, r)]))
    }
    getQueryState(t) {
        var r;
        const e = this.defaultQueryOptions({
            queryKey: t
        });
        return (r = _(this, Ke).get(e.queryHash)) == null ? void 0 : r.state
    }
    removeQueries(t) {
        const e = _(this, Ke);
        pt.batch( () => {
            e.findAll(t).forEach(r => {
                e.remove(r)
            }
            )
        }
        )
    }
    resetQueries(t, e) {
        const r = _(this, Ke);
        return pt.batch( () => (r.findAll(t).forEach(i => {
            i.reset()
        }
        ),
        this.refetchQueries({
            type: "active",
            ...t
        }, e)))
    }
    cancelQueries(t, e={}) {
        const r = {
            revert: !0,
            ...e
        }
          , i = pt.batch( () => _(this, Ke).findAll(t).map(a => a.cancel(r)));
        return Promise.all(i).then(jt).catch(jt)
    }
    invalidateQueries(t, e={}) {
        return pt.batch( () => (_(this, Ke).findAll(t).forEach(r => {
            r.invalidate()
        }
        ),
        (t == null ? void 0 : t.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({
            ...t,
            type: (t == null ? void 0 : t.refetchType) ?? (t == null ? void 0 : t.type) ?? "active"
        }, e)))
    }
    refetchQueries(t, e={}) {
        const r = {
            ...e,
            cancelRefetch: e.cancelRefetch ?? !0
        }
          , i = pt.batch( () => _(this, Ke).findAll(t).filter(a => !a.isDisabled() && !a.isStatic()).map(a => {
            let u = a.fetch(void 0, r);
            return r.throwOnError || (u = u.catch(jt)),
            a.state.fetchStatus === "paused" ? Promise.resolve() : u
        }
        ));
        return Promise.all(i).then(jt)
    }
    fetchQuery(t) {
        const e = this.defaultQueryOptions(t);
        e.retry === void 0 && (e.retry = !1);
        const r = _(this, Ke).build(this, e);
        return r.isStaleByTime(Sr(e.staleTime, r)) ? r.fetch(e) : Promise.resolve(r.state.data)
    }
    prefetchQuery(t) {
        return this.fetchQuery(t).then(jt).catch(jt)
    }
    fetchInfiniteQuery(t) {
        return t.behavior = Ag(t.pages),
        this.fetchQuery(t)
    }
    prefetchInfiniteQuery(t) {
        return this.fetchInfiniteQuery(t).then(jt).catch(jt)
    }
    ensureInfiniteQueryData(t) {
        return t.behavior = Ag(t.pages),
        this.ensureQueryData(t)
    }
    resumePausedMutations() {
        return xl.isOnline() ? _(this, yr).resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
        return _(this, Ke)
    }
    getMutationCache() {
        return _(this, yr)
    }
    getDefaultOptions() {
        return _(this, vr)
    }
    setDefaultOptions(t) {
        Y(this, vr, t)
    }
    setQueryDefaults(t, e) {
        _(this, Xs).set(mo(t), {
            queryKey: t,
            defaultOptions: e
        })
    }
    getQueryDefaults(t) {
        const e = [..._(this, Xs).values()]
          , r = {};
        return e.forEach(i => {
            go(t, i.queryKey) && Object.assign(r, i.defaultOptions)
        }
        ),
        r
    }
    setMutationDefaults(t, e) {
        _(this, Ys).set(mo(t), {
            mutationKey: t,
            defaultOptions: e
        })
    }
    getMutationDefaults(t) {
        const e = [..._(this, Ys).values()]
          , r = {};
        return e.forEach(i => {
            go(t, i.mutationKey) && Object.assign(r, i.defaultOptions)
        }
        ),
        r
    }
    defaultQueryOptions(t) {
        if (t._defaulted)
            return t;
        const e = {
            ..._(this, vr).queries,
            ...this.getQueryDefaults(t.queryKey),
            ...t,
            _defaulted: !0
        };
        return e.queryHash || (e.queryHash = gf(e.queryKey, e)),
        e.refetchOnReconnect === void 0 && (e.refetchOnReconnect = e.networkMode !== "always"),
        e.throwOnError === void 0 && (e.throwOnError = !!e.suspense),
        !e.networkMode && e.persister && (e.networkMode = "offlineFirst"),
        e.queryFn === yf && (e.enabled = !1),
        e
    }
    defaultMutationOptions(t) {
        return t != null && t._defaulted ? t : {
            ..._(this, vr).mutations,
            ...(t == null ? void 0 : t.mutationKey) && this.getMutationDefaults(t.mutationKey),
            ...t,
            _defaulted: !0
        }
    }
    clear() {
        _(this, Ke).clear(),
        _(this, yr).clear()
    }
}
,
Ke = new WeakMap,
yr = new WeakMap,
vr = new WeakMap,
Xs = new WeakMap,
Ys = new WeakMap,
wr = new WeakMap,
Js = new WeakMap,
Zs = new WeakMap,
K0), Av = O.createContext(void 0), uE = t => {
    const e = O.useContext(Av);
    if (!e)
        throw new Error("No QueryClient set, use QueryClientProvider to set one");
    return e
}
, cE = ({client: t, children: e}) => (O.useEffect( () => (t.mount(),
() => {
    t.unmount()
}
), [t]),
w.jsx(Av.Provider, {
    value: t,
    children: e
})), Rv = O.createContext(!1), dE = () => O.useContext(Rv);
Rv.Provider;
function fE() {
    let t = !1;
    return {
        clearReset: () => {
            t = !1
        }
        ,
        reset: () => {
            t = !0
        }
        ,
        isReset: () => t
    }
}
var hE = O.createContext(fE())
  , pE = () => O.useContext(hE)
  , mE = (t, e) => {
    (t.suspense || t.throwOnError || t.experimental_prefetchInRender) && (e.isReset() || (t.retryOnMount = !1))
}
  , gE = t => {
    O.useEffect( () => {
        t.clearReset()
    }
    , [t])
}
  , yE = ({result: t, errorResetBoundary: e, throwOnError: r, query: i, suspense: a}) => t.isError && !e.isReset() && !t.isFetching && i && (a && t.data === void 0 || Kk(r, [t.error, i]))
  , vE = t => {
    if (t.suspense) {
        const r = a => a === "static" ? a : Math.max(a ?? 1e3, 1e3)
          , i = t.staleTime;
        t.staleTime = typeof i == "function" ? (...a) => r(i(...a)) : r(i),
        typeof t.gcTime == "number" && (t.gcTime = Math.max(t.gcTime, 1e3))
    }
}
  , wE = (t, e) => t.isLoading && t.isFetching && !e
  , xE = (t, e) => (t == null ? void 0 : t.suspense) && e.isPending
  , Ng = (t, e, r) => e.fetchOptimistic(t).catch( () => {
    r.clearReset()
}
);
function SE(t, e, r) {
    var y, x, E, S, b;
    const i = dE()
      , a = pE()
      , u = uE()
      , c = u.defaultQueryOptions(t);
    (x = (y = u.getDefaultOptions().queries) == null ? void 0 : y._experimental_beforeQuery) == null || x.call(y, c),
    c._optimisticResults = i ? "isRestoring" : "optimistic",
    vE(c),
    mE(c, a),
    gE(a);
    const f = !u.getQueryCache().get(c.queryHash)
      , [h] = O.useState( () => new e(u,c))
      , m = h.getOptimisticResult(c)
      , g = !i && t.subscribed !== !1;
    if (O.useSyncExternalStore(O.useCallback(k => {
        const P = g ? h.subscribe(pt.batchCalls(k)) : jt;
        return h.updateResult(),
        P
    }
    , [h, g]), () => h.getCurrentResult(), () => h.getCurrentResult()),
    O.useEffect( () => {
        h.setOptions(c)
    }
    , [c, h]),
    xE(c, m))
        throw Ng(c, h, a);
    if (yE({
        result: m,
        errorResetBoundary: a,
        throwOnError: c.throwOnError,
        query: u.getQueryCache().get(c.queryHash),
        suspense: c.suspense
    }))
        throw m.error;
    if ((S = (E = u.getDefaultOptions().queries) == null ? void 0 : E._experimental_afterQuery) == null || S.call(E, c, m),
    c.experimental_prefetchInRender && !ss && wE(m, i)) {
        const k = f ? Ng(c, h, a) : (b = u.getQueryCache().get(c.queryHash)) == null ? void 0 : b.promise;
        k == null || k.catch(jt).finally( () => {
            h.updateResult()
        }
        )
    }
    return c.notifyOnChangeProps ? m : h.trackResult(m)
}
function bE(t, e) {
    return SE(t, eE)
}
const kE = new lE({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: !1,
            retry: 1
        }
    }
});
G0();
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Sl() {
    return Sl = Object.assign ? Object.assign.bind() : function(t) {
        for (var e = 1; e < arguments.length; e++) {
            var r = arguments[e];
            for (var i in r)
                Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i])
        }
        return t
    }
    ,
    Sl.apply(this, arguments)
}
var xr;
(function(t) {
    t.Pop = "POP",
    t.Push = "PUSH",
    t.Replace = "REPLACE"
}
)(xr || (xr = {}));
const Og = "popstate";
function EE(t) {
    t === void 0 && (t = {});
    function e(i, a) {
        let {pathname: u, search: c, hash: f} = i.location;
        return Fd("", {
            pathname: u,
            search: c,
            hash: f
        }, a.state && a.state.usr || null, a.state && a.state.key || "default")
    }
    function r(i, a) {
        return typeof a == "string" ? a : Ov(a)
    }
    return CE(e, r, null, t)
}
function Dt(t, e) {
    if (t === !1 || t === null || typeof t > "u")
        throw new Error(e)
}
function Nv(t, e) {
    if (!t) {
        typeof console < "u" && console.warn(e);
        try {
            throw new Error(e)
        } catch {}
    }
}
function TE() {
    return Math.random().toString(36).substr(2, 8)
}
function jg(t, e) {
    return {
        usr: t.state,
        key: t.key,
        idx: e
    }
}
function Fd(t, e, r, i) {
    return r === void 0 && (r = null),
    Sl({
        pathname: typeof t == "string" ? t : t.pathname,
        search: "",
        hash: ""
    }, typeof e == "string" ? Ol(e) : e, {
        state: r,
        key: e && e.key || i || TE()
    })
}
function Ov(t) {
    let {pathname: e="/", search: r="", hash: i=""} = t;
    return r && r !== "?" && (e += r.charAt(0) === "?" ? r : "?" + r),
    i && i !== "#" && (e += i.charAt(0) === "#" ? i : "#" + i),
    e
}
function Ol(t) {
    let e = {};
    if (t) {
        let r = t.indexOf("#");
        r >= 0 && (e.hash = t.substr(r),
        t = t.substr(0, r));
        let i = t.indexOf("?");
        i >= 0 && (e.search = t.substr(i),
        t = t.substr(0, i)),
        t && (e.pathname = t)
    }
    return e
}
function CE(t, e, r, i) {
    i === void 0 && (i = {});
    let {window: a=document.defaultView, v5Compat: u=!1} = i
      , c = a.history
      , f = xr.Pop
      , h = null
      , m = g();
    m == null && (m = 0,
    c.replaceState(Sl({}, c.state, {
        idx: m
    }), ""));
    function g() {
        return (c.state || {
            idx: null
        }).idx
    }
    function y() {
        f = xr.Pop;
        let k = g()
          , P = k == null ? null : k - m;
        m = k,
        h && h({
            action: f,
            location: b.location,
            delta: P
        })
    }
    function x(k, P) {
        f = xr.Push;
        let F = Fd(b.location, k, P);
        m = g() + 1;
        let j = jg(F, m)
          , N = b.createHref(F);
        try {
            c.pushState(j, "", N)
        } catch (B) {
            if (B instanceof DOMException && B.name === "DataCloneError")
                throw B;
            a.location.assign(N)
        }
        u && h && h({
            action: f,
            location: b.location,
            delta: 1
        })
    }
    function E(k, P) {
        f = xr.Replace;
        let F = Fd(b.location, k, P);
        m = g();
        let j = jg(F, m)
          , N = b.createHref(F);
        c.replaceState(j, "", N),
        u && h && h({
            action: f,
            location: b.location,
            delta: 0
        })
    }
    function S(k) {
        let P = a.location.origin !== "null" ? a.location.origin : a.location.href
          , F = typeof k == "string" ? k : Ov(k);
        return F = F.replace(/ $/, "%20"),
        Dt(P, "No window.location.(origin|href) available to create URL for href: " + F),
        new URL(F,P)
    }
    let b = {
        get action() {
            return f
        },
        get location() {
            return t(a, c)
        },
        listen(k) {
            if (h)
                throw new Error("A history only accepts one active listener");
            return a.addEventListener(Og, y),
            h = k,
            () => {
                a.removeEventListener(Og, y),
                h = null
            }
        },
        createHref(k) {
            return e(a, k)
        },
        createURL: S,
        encodeLocation(k) {
            let P = S(k);
            return {
                pathname: P.pathname,
                search: P.search,
                hash: P.hash
            }
        },
        push: x,
        replace: E,
        go(k) {
            return c.go(k)
        }
    };
    return b
}
var Mg;
(function(t) {
    t.data = "data",
    t.deferred = "deferred",
    t.redirect = "redirect",
    t.error = "error"
}
)(Mg || (Mg = {}));
function PE(t, e, r) {
    return r === void 0 && (r = "/"),
    _E(t, e, r)
}
function _E(t, e, r, i) {
    let a = typeof e == "string" ? Ol(e) : e
      , u = Lv(a.pathname || "/", r);
    if (u == null)
        return null;
    let c = jv(t);
    AE(c);
    let f = null;
    for (let h = 0; f == null && h < c.length; ++h) {
        let m = UE(u);
        f = IE(c[h], m)
    }
    return f
}
function jv(t, e, r, i) {
    e === void 0 && (e = []),
    r === void 0 && (r = []),
    i === void 0 && (i = "");
    let a = (u, c, f) => {
        let h = {
            relativePath: f === void 0 ? u.path || "" : f,
            caseSensitive: u.caseSensitive === !0,
            childrenIndex: c,
            route: u
        };
        h.relativePath.startsWith("/") && (Dt(h.relativePath.startsWith(i), 'Absolute route path "' + h.relativePath + '" nested under path ' + ('"' + i + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        h.relativePath = h.relativePath.slice(i.length));
        let m = Us([i, h.relativePath])
          , g = r.concat(h);
        u.children && u.children.length > 0 && (Dt(u.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + m + '".')),
        jv(u.children, e, g, m)),
        !(u.path == null && !u.index) && e.push({
            path: m,
            score: DE(m, u.index),
            routesMeta: g
        })
    }
    ;
    return t.forEach( (u, c) => {
        var f;
        if (u.path === "" || !((f = u.path) != null && f.includes("?")))
            a(u, c);
        else
            for (let h of Mv(u.path))
                a(u, c, h)
    }
    ),
    e
}
function Mv(t) {
    let e = t.split("/");
    if (e.length === 0)
        return [];
    let[r,...i] = e
      , a = r.endsWith("?")
      , u = r.replace(/\?$/, "");
    if (i.length === 0)
        return a ? [u, ""] : [u];
    let c = Mv(i.join("/"))
      , f = [];
    return f.push(...c.map(h => h === "" ? u : [u, h].join("/"))),
    a && f.push(...c),
    f.map(h => t.startsWith("/") && h === "" ? "/" : h)
}
function AE(t) {
    t.sort( (e, r) => e.score !== r.score ? r.score - e.score : FE(e.routesMeta.map(i => i.childrenIndex), r.routesMeta.map(i => i.childrenIndex)))
}
const RE = /^:[\w-]+$/
  , NE = 3
  , OE = 2
  , jE = 1
  , ME = 10
  , LE = -2
  , Lg = t => t === "*";
function DE(t, e) {
    let r = t.split("/")
      , i = r.length;
    return r.some(Lg) && (i += LE),
    e && (i += OE),
    r.filter(a => !Lg(a)).reduce( (a, u) => a + (RE.test(u) ? NE : u === "" ? jE : ME), i)
}
function FE(t, e) {
    return t.length === e.length && t.slice(0, -1).every( (i, a) => i === e[a]) ? t[t.length - 1] - e[e.length - 1] : 0
}
function IE(t, e, r) {
    let {routesMeta: i} = t
      , a = {}
      , u = "/"
      , c = [];
    for (let f = 0; f < i.length; ++f) {
        let h = i[f]
          , m = f === i.length - 1
          , g = u === "/" ? e : e.slice(u.length) || "/"
          , y = VE({
            path: h.relativePath,
            caseSensitive: h.caseSensitive,
            end: m
        }, g)
          , x = h.route;
        if (!y)
            return null;
        Object.assign(a, y.params),
        c.push({
            params: a,
            pathname: Us([u, y.pathname]),
            pathnameBase: zE(Us([u, y.pathnameBase])),
            route: x
        }),
        y.pathnameBase !== "/" && (u = Us([u, y.pathnameBase]))
    }
    return c
}
function VE(t, e) {
    typeof t == "string" && (t = {
        path: t,
        caseSensitive: !1,
        end: !0
    });
    let[r,i] = BE(t.path, t.caseSensitive, t.end)
      , a = e.match(r);
    if (!a)
        return null;
    let u = a[0]
      , c = u.replace(/(.)\/+$/, "$1")
      , f = a.slice(1);
    return {
        params: i.reduce( (m, g, y) => {
            let {paramName: x, isOptional: E} = g;
            if (x === "*") {
                let b = f[y] || "";
                c = u.slice(0, u.length - b.length).replace(/(.)\/+$/, "$1")
            }
            const S = f[y];
            return E && !S ? m[x] = void 0 : m[x] = (S || "").replace(/%2F/g, "/"),
            m
        }
        , {}),
        pathname: u,
        pathnameBase: c,
        pattern: t
    }
}
function BE(t, e, r) {
    e === void 0 && (e = !1),
    r === void 0 && (r = !0),
    Nv(t === "*" || !t.endsWith("*") || t.endsWith("/*"), 'Route path "' + t + '" will be treated as if it were ' + ('"' + t.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + t.replace(/\*$/, "/*") + '".'));
    let i = []
      , a = "^" + t.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (c, f, h) => (i.push({
        paramName: f,
        isOptional: h != null
    }),
    h ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return t.endsWith("*") ? (i.push({
        paramName: "*"
    }),
    a += t === "*" || t === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : r ? a += "\\/*$" : t !== "" && t !== "/" && (a += "(?:(?=\\/|$))"),
    [new RegExp(a,e ? void 0 : "i"), i]
}
function UE(t) {
    try {
        return t.split("/").map(e => decodeURIComponent(e).replace(/\//g, "%2F")).join("/")
    } catch (e) {
        return Nv(!1, 'The URL path "' + t + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + e + ").")),
        t
    }
}
function Lv(t, e) {
    if (e === "/")
        return t;
    if (!t.toLowerCase().startsWith(e.toLowerCase()))
        return null;
    let r = e.endsWith("/") ? e.length - 1 : e.length
      , i = t.charAt(r);
    return i && i !== "/" ? null : t.slice(r) || "/"
}
const Us = t => t.join("/").replace(/\/\/+/g, "/")
  , zE = t => t.replace(/\/+$/, "").replace(/^\/*/, "/");
function $E(t) {
    return t != null && typeof t.status == "number" && typeof t.statusText == "string" && typeof t.internal == "boolean" && "data"in t
}
const Dv = ["post", "put", "patch", "delete"];
new Set(Dv);
const HE = ["get", ...Dv];
new Set(HE);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function bl() {
    return bl = Object.assign ? Object.assign.bind() : function(t) {
        for (var e = 1; e < arguments.length; e++) {
            var r = arguments[e];
            for (var i in r)
                Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i])
        }
        return t
    }
    ,
    bl.apply(this, arguments)
}
const qE = O.createContext(null)
  , WE = O.createContext(null)
  , Fv = O.createContext(null)
  , jl = O.createContext(null)
  , Ml = O.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , Iv = O.createContext(null);
function xf() {
    return O.useContext(jl) != null
}
function Sf() {
    return xf() || Dt(!1),
    O.useContext(jl).location
}
function KE(t, e) {
    return QE(t, e)
}
function QE(t, e, r, i) {
    xf() || Dt(!1);
    let {navigator: a} = O.useContext(Fv)
      , {matches: u} = O.useContext(Ml)
      , c = u[u.length - 1]
      , f = c ? c.params : {};
    c && c.pathname;
    let h = c ? c.pathnameBase : "/";
    c && c.route;
    let m = Sf(), g;
    if (e) {
        var y;
        let k = typeof e == "string" ? Ol(e) : e;
        h === "/" || (y = k.pathname) != null && y.startsWith(h) || Dt(!1),
        g = k
    } else
        g = m;
    let x = g.pathname || "/"
      , E = x;
    if (h !== "/") {
        let k = h.replace(/^\//, "").split("/");
        E = "/" + x.replace(/^\//, "").split("/").slice(k.length).join("/")
    }
    let S = PE(t, {
        pathname: E
    })
      , b = ZE(S && S.map(k => Object.assign({}, k, {
        params: Object.assign({}, f, k.params),
        pathname: Us([h, a.encodeLocation ? a.encodeLocation(k.pathname).pathname : k.pathname]),
        pathnameBase: k.pathnameBase === "/" ? h : Us([h, a.encodeLocation ? a.encodeLocation(k.pathnameBase).pathname : k.pathnameBase])
    })), u, r, i);
    return e && b ? O.createElement(jl.Provider, {
        value: {
            location: bl({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, g),
            navigationType: xr.Pop
        }
    }, b) : b
}
function GE() {
    let t = rT()
      , e = $E(t) ? t.status + " " + t.statusText : t instanceof Error ? t.message : JSON.stringify(t)
      , r = t instanceof Error ? t.stack : null
      , a = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return O.createElement(O.Fragment, null, O.createElement("h2", null, "Unexpected Application Error!"), O.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, e), r ? O.createElement("pre", {
        style: a
    }, r) : null, null)
}
const XE = O.createElement(GE, null);
class YE extends O.Component {
    constructor(e) {
        super(e),
        this.state = {
            location: e.location,
            revalidation: e.revalidation,
            error: e.error
        }
    }
    static getDerivedStateFromError(e) {
        return {
            error: e
        }
    }
    static getDerivedStateFromProps(e, r) {
        return r.location !== e.location || r.revalidation !== "idle" && e.revalidation === "idle" ? {
            error: e.error,
            location: e.location,
            revalidation: e.revalidation
        } : {
            error: e.error !== void 0 ? e.error : r.error,
            location: r.location,
            revalidation: e.revalidation || r.revalidation
        }
    }
    componentDidCatch(e, r) {
        console.error("React Router caught the following error during render", e, r)
    }
    render() {
        return this.state.error !== void 0 ? O.createElement(Ml.Provider, {
            value: this.props.routeContext
        }, O.createElement(Iv.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function JE(t) {
    let {routeContext: e, match: r, children: i} = t
      , a = O.useContext(qE);
    return a && a.static && a.staticContext && (r.route.errorElement || r.route.ErrorBoundary) && (a.staticContext._deepestRenderedBoundaryId = r.route.id),
    O.createElement(Ml.Provider, {
        value: e
    }, i)
}
function ZE(t, e, r, i) {
    var a;
    if (e === void 0 && (e = []),
    r === void 0 && (r = null),
    i === void 0 && (i = null),
    t == null) {
        var u;
        if (!r)
            return null;
        if (r.errors)
            t = r.matches;
        else if ((u = i) != null && u.v7_partialHydration && e.length === 0 && !r.initialized && r.matches.length > 0)
            t = r.matches;
        else
            return null
    }
    let c = t
      , f = (a = r) == null ? void 0 : a.errors;
    if (f != null) {
        let g = c.findIndex(y => y.route.id && (f == null ? void 0 : f[y.route.id]) !== void 0);
        g >= 0 || Dt(!1),
        c = c.slice(0, Math.min(c.length, g + 1))
    }
    let h = !1
      , m = -1;
    if (r && i && i.v7_partialHydration)
        for (let g = 0; g < c.length; g++) {
            let y = c[g];
            if ((y.route.HydrateFallback || y.route.hydrateFallbackElement) && (m = g),
            y.route.id) {
                let {loaderData: x, errors: E} = r
                  , S = y.route.loader && x[y.route.id] === void 0 && (!E || E[y.route.id] === void 0);
                if (y.route.lazy || S) {
                    h = !0,
                    m >= 0 ? c = c.slice(0, m + 1) : c = [c[0]];
                    break
                }
            }
        }
    return c.reduceRight( (g, y, x) => {
        let E, S = !1, b = null, k = null;
        r && (E = f && y.route.id ? f[y.route.id] : void 0,
        b = y.route.errorElement || XE,
        h && (m < 0 && x === 0 ? (sT("route-fallback"),
        S = !0,
        k = null) : m === x && (S = !0,
        k = y.route.hydrateFallbackElement || null)));
        let P = e.concat(c.slice(0, x + 1))
          , F = () => {
            let j;
            return E ? j = b : S ? j = k : y.route.Component ? j = O.createElement(y.route.Component, null) : y.route.element ? j = y.route.element : j = g,
            O.createElement(JE, {
                match: y,
                routeContext: {
                    outlet: g,
                    matches: P,
                    isDataRoute: r != null
                },
                children: j
            })
        }
        ;
        return r && (y.route.ErrorBoundary || y.route.errorElement || x === 0) ? O.createElement(YE, {
            location: r.location,
            revalidation: r.revalidation,
            component: b,
            error: E,
            children: F(),
            routeContext: {
                outlet: null,
                matches: P,
                isDataRoute: !0
            }
        }) : F()
    }
    , null)
}
var Vv = (function(t) {
    return t.UseBlocker = "useBlocker",
    t.UseLoaderData = "useLoaderData",
    t.UseActionData = "useActionData",
    t.UseRouteError = "useRouteError",
    t.UseNavigation = "useNavigation",
    t.UseRouteLoaderData = "useRouteLoaderData",
    t.UseMatches = "useMatches",
    t.UseRevalidator = "useRevalidator",
    t.UseNavigateStable = "useNavigate",
    t.UseRouteId = "useRouteId",
    t
}
)(Vv || {});
function eT(t) {
    let e = O.useContext(WE);
    return e || Dt(!1),
    e
}
function tT(t) {
    let e = O.useContext(Ml);
    return e || Dt(!1),
    e
}
function nT(t) {
    let e = tT()
      , r = e.matches[e.matches.length - 1];
    return r.route.id || Dt(!1),
    r.route.id
}
function rT() {
    var t;
    let e = O.useContext(Iv)
      , r = eT(Vv.UseRouteError)
      , i = nT();
    return e !== void 0 ? e : (t = r.errors) == null ? void 0 : t[i]
}
const Dg = {};
function sT(t, e, r) {
    Dg[t] || (Dg[t] = !0)
}
function iT(t, e) {
    t == null || t.v7_startTransition,
    t == null || t.v7_relativeSplatPath
}
function al(t) {
    Dt(!1)
}
function oT(t) {
    let {basename: e="/", children: r=null, location: i, navigationType: a=xr.Pop, navigator: u, static: c=!1, future: f} = t;
    xf() && Dt(!1);
    let h = e.replace(/^\/*/, "/")
      , m = O.useMemo( () => ({
        basename: h,
        navigator: u,
        static: c,
        future: bl({
            v7_relativeSplatPath: !1
        }, f)
    }), [h, f, u, c]);
    typeof i == "string" && (i = Ol(i));
    let {pathname: g="/", search: y="", hash: x="", state: E=null, key: S="default"} = i
      , b = O.useMemo( () => {
        let k = Lv(g, h);
        return k == null ? null : {
            location: {
                pathname: k,
                search: y,
                hash: x,
                state: E,
                key: S
            },
            navigationType: a
        }
    }
    , [h, g, y, x, E, S, a]);
    return b == null ? null : O.createElement(Fv.Provider, {
        value: m
    }, O.createElement(jl.Provider, {
        children: r,
        value: b
    }))
}
function aT(t) {
    let {children: e, location: r} = t;
    return KE(Id(e), r)
}
new Promise( () => {}
);
function Id(t, e) {
    e === void 0 && (e = []);
    let r = [];
    return O.Children.forEach(t, (i, a) => {
        if (!O.isValidElement(i))
            return;
        let u = [...e, a];
        if (i.type === O.Fragment) {
            r.push.apply(r, Id(i.props.children, u));
            return
        }
        i.type !== al && Dt(!1),
        !i.props.index || !i.props.children || Dt(!1);
        let c = {
            id: i.props.id || u.join("-"),
            caseSensitive: i.props.caseSensitive,
            element: i.props.element,
            Component: i.props.Component,
            index: i.props.index,
            path: i.props.path,
            loader: i.props.loader,
            action: i.props.action,
            errorElement: i.props.errorElement,
            ErrorBoundary: i.props.ErrorBoundary,
            hasErrorBoundary: i.props.ErrorBoundary != null || i.props.errorElement != null,
            shouldRevalidate: i.props.shouldRevalidate,
            handle: i.props.handle,
            lazy: i.props.lazy
        };
        i.props.children && (c.children = Id(i.props.children, u)),
        r.push(c)
    }
    ),
    r
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
const lT = "6";
try {
    window.__reactRouterVersion = lT
} catch {}
const uT = "startTransition"
  , Fg = rb[uT];
function cT(t) {
    let {basename: e, children: r, future: i, window: a} = t
      , u = O.useRef();
    u.current == null && (u.current = EE({
        window: a,
        v5Compat: !0
    }));
    let c = u.current
      , [f,h] = O.useState({
        action: c.action,
        location: c.location
    })
      , {v7_startTransition: m} = i || {}
      , g = O.useCallback(y => {
        m && Fg ? Fg( () => h(y)) : h(y)
    }
    , [h, m]);
    return O.useLayoutEffect( () => c.listen(g), [c, g]),
    O.useEffect( () => iT(i), [i]),
    O.createElement(oT, {
        basename: e,
        children: r,
        location: f.location,
        navigationType: f.action,
        navigator: c,
        future: i
    })
}
var Ig;
(function(t) {
    t.UseScrollRestoration = "useScrollRestoration",
    t.UseSubmit = "useSubmit",
    t.UseSubmitFetcher = "useSubmitFetcher",
    t.UseFetcher = "useFetcher",
    t.useViewTransitionState = "useViewTransitionState"
}
)(Ig || (Ig = {}));
var Vg;
(function(t) {
    t.UseFetcher = "useFetcher",
    t.UseFetchers = "useFetchers",
    t.UseScrollRestoration = "useScrollRestoration"
}
)(Vg || (Vg = {}));
function Bv(t, e) {
    return function() {
        return t.apply(e, arguments)
    }
}
const {toString: dT} = Object.prototype
  , {getPrototypeOf: bf} = Object
  , {iterator: Ll, toStringTag: Uv} = Symbol
  , Dl = (t => e => {
    const r = dT.call(e);
    return t[r] || (t[r] = r.slice(8, -1).toLowerCase())
}
)(Object.create(null))
  , fn = t => (t = t.toLowerCase(),
e => Dl(e) === t)
  , Fl = t => e => typeof e === t
  , {isArray: oi} = Array
  , ei = Fl("undefined");
function Ao(t) {
    return t !== null && !ei(t) && t.constructor !== null && !ei(t.constructor) && Mt(t.constructor.isBuffer) && t.constructor.isBuffer(t)
}
const zv = fn("ArrayBuffer");
function fT(t) {
    let e;
    return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? e = ArrayBuffer.isView(t) : e = t && t.buffer && zv(t.buffer),
    e
}
const hT = Fl("string")
  , Mt = Fl("function")
  , $v = Fl("number")
  , Ro = t => t !== null && typeof t == "object"
  , pT = t => t === !0 || t === !1
  , ll = t => {
    if (Dl(t) !== "object")
        return !1;
    const e = bf(t);
    return (e === null || e === Object.prototype || Object.getPrototypeOf(e) === null) && !(Uv in t) && !(Ll in t)
}
  , mT = t => {
    if (!Ro(t) || Ao(t))
        return !1;
    try {
        return Object.keys(t).length === 0 && Object.getPrototypeOf(t) === Object.prototype
    } catch {
        return !1
    }
}
  , gT = fn("Date")
  , yT = fn("File")
  , vT = fn("Blob")
  , wT = fn("FileList")
  , xT = t => Ro(t) && Mt(t.pipe)
  , ST = t => {
    let e;
    return t && (typeof FormData == "function" && t instanceof FormData || Mt(t.append) && ((e = Dl(t)) === "formdata" || e === "object" && Mt(t.toString) && t.toString() === "[object FormData]"))
}
  , bT = fn("URLSearchParams")
  , [kT,ET,TT,CT] = ["ReadableStream", "Request", "Response", "Headers"].map(fn)
  , PT = t => t.trim ? t.trim() : t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function No(t, e, {allOwnKeys: r=!1}={}) {
    if (t === null || typeof t > "u")
        return;
    let i, a;
    if (typeof t != "object" && (t = [t]),
    oi(t))
        for (i = 0,
        a = t.length; i < a; i++)
            e.call(null, t[i], i, t);
    else {
        if (Ao(t))
            return;
        const u = r ? Object.getOwnPropertyNames(t) : Object.keys(t)
          , c = u.length;
        let f;
        for (i = 0; i < c; i++)
            f = u[i],
            e.call(null, t[f], f, t)
    }
}
function Hv(t, e) {
    if (Ao(t))
        return null;
    e = e.toLowerCase();
    const r = Object.keys(t);
    let i = r.length, a;
    for (; i-- > 0; )
        if (a = r[i],
        e === a.toLowerCase())
            return a;
    return null
}
const qr = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global
  , qv = t => !ei(t) && t !== qr;
function Vd() {
    const {caseless: t, skipUndefined: e} = qv(this) && this || {}
      , r = {}
      , i = (a, u) => {
        const c = t && Hv(r, u) || u;
        ll(r[c]) && ll(a) ? r[c] = Vd(r[c], a) : ll(a) ? r[c] = Vd({}, a) : oi(a) ? r[c] = a.slice() : (!e || !ei(a)) && (r[c] = a)
    }
    ;
    for (let a = 0, u = arguments.length; a < u; a++)
        arguments[a] && No(arguments[a], i);
    return r
}
const _T = (t, e, r, {allOwnKeys: i}={}) => (No(e, (a, u) => {
    r && Mt(a) ? t[u] = Bv(a, r) : t[u] = a
}
, {
    allOwnKeys: i
}),
t)
  , AT = t => (t.charCodeAt(0) === 65279 && (t = t.slice(1)),
t)
  , RT = (t, e, r, i) => {
    t.prototype = Object.create(e.prototype, i),
    t.prototype.constructor = t,
    Object.defineProperty(t, "super", {
        value: e.prototype
    }),
    r && Object.assign(t.prototype, r)
}
  , NT = (t, e, r, i) => {
    let a, u, c;
    const f = {};
    if (e = e || {},
    t == null)
        return e;
    do {
        for (a = Object.getOwnPropertyNames(t),
        u = a.length; u-- > 0; )
            c = a[u],
            (!i || i(c, t, e)) && !f[c] && (e[c] = t[c],
            f[c] = !0);
        t = r !== !1 && bf(t)
    } while (t && (!r || r(t, e)) && t !== Object.prototype);
    return e
}
  , OT = (t, e, r) => {
    t = String(t),
    (r === void 0 || r > t.length) && (r = t.length),
    r -= e.length;
    const i = t.indexOf(e, r);
    return i !== -1 && i === r
}
  , jT = t => {
    if (!t)
        return null;
    if (oi(t))
        return t;
    let e = t.length;
    if (!$v(e))
        return null;
    const r = new Array(e);
    for (; e-- > 0; )
        r[e] = t[e];
    return r
}
  , MT = (t => e => t && e instanceof t)(typeof Uint8Array < "u" && bf(Uint8Array))
  , LT = (t, e) => {
    const i = (t && t[Ll]).call(t);
    let a;
    for (; (a = i.next()) && !a.done; ) {
        const u = a.value;
        e.call(t, u[0], u[1])
    }
}
  , DT = (t, e) => {
    let r;
    const i = [];
    for (; (r = t.exec(e)) !== null; )
        i.push(r);
    return i
}
  , FT = fn("HTMLFormElement")
  , IT = t => t.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(r, i, a) {
    return i.toUpperCase() + a
})
  , Bg = ( ({hasOwnProperty: t}) => (e, r) => t.call(e, r))(Object.prototype)
  , VT = fn("RegExp")
  , Wv = (t, e) => {
    const r = Object.getOwnPropertyDescriptors(t)
      , i = {};
    No(r, (a, u) => {
        let c;
        (c = e(a, u, t)) !== !1 && (i[u] = c || a)
    }
    ),
    Object.defineProperties(t, i)
}
  , BT = t => {
    Wv(t, (e, r) => {
        if (Mt(t) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
            return !1;
        const i = t[r];
        if (Mt(i)) {
            if (e.enumerable = !1,
            "writable"in e) {
                e.writable = !1;
                return
            }
            e.set || (e.set = () => {
                throw Error("Can not rewrite read-only method '" + r + "'")
            }
            )
        }
    }
    )
}
  , UT = (t, e) => {
    const r = {}
      , i = a => {
        a.forEach(u => {
            r[u] = !0
        }
        )
    }
    ;
    return oi(t) ? i(t) : i(String(t).split(e)),
    r
}
  , zT = () => {}
  , $T = (t, e) => t != null && Number.isFinite(t = +t) ? t : e;
function HT(t) {
    return !!(t && Mt(t.append) && t[Uv] === "FormData" && t[Ll])
}
const qT = t => {
    const e = new Array(10)
      , r = (i, a) => {
        if (Ro(i)) {
            if (e.indexOf(i) >= 0)
                return;
            if (Ao(i))
                return i;
            if (!("toJSON"in i)) {
                e[a] = i;
                const u = oi(i) ? [] : {};
                return No(i, (c, f) => {
                    const h = r(c, a + 1);
                    !ei(h) && (u[f] = h)
                }
                ),
                e[a] = void 0,
                u
            }
        }
        return i
    }
    ;
    return r(t, 0)
}
  , WT = fn("AsyncFunction")
  , KT = t => t && (Ro(t) || Mt(t)) && Mt(t.then) && Mt(t.catch)
  , Kv = ( (t, e) => t ? setImmediate : e ? ( (r, i) => (qr.addEventListener("message", ({source: a, data: u}) => {
    a === qr && u === r && i.length && i.shift()()
}
, !1),
a => {
    i.push(a),
    qr.postMessage(r, "*")
}
))(`axios@${Math.random()}`, []) : r => setTimeout(r))(typeof setImmediate == "function", Mt(qr.postMessage))
  , QT = typeof queueMicrotask < "u" ? queueMicrotask.bind(qr) : typeof process < "u" && process.nextTick || Kv
  , GT = t => t != null && Mt(t[Ll])
  , I = {
    isArray: oi,
    isArrayBuffer: zv,
    isBuffer: Ao,
    isFormData: ST,
    isArrayBufferView: fT,
    isString: hT,
    isNumber: $v,
    isBoolean: pT,
    isObject: Ro,
    isPlainObject: ll,
    isEmptyObject: mT,
    isReadableStream: kT,
    isRequest: ET,
    isResponse: TT,
    isHeaders: CT,
    isUndefined: ei,
    isDate: gT,
    isFile: yT,
    isBlob: vT,
    isRegExp: VT,
    isFunction: Mt,
    isStream: xT,
    isURLSearchParams: bT,
    isTypedArray: MT,
    isFileList: wT,
    forEach: No,
    merge: Vd,
    extend: _T,
    trim: PT,
    stripBOM: AT,
    inherits: RT,
    toFlatObject: NT,
    kindOf: Dl,
    kindOfTest: fn,
    endsWith: OT,
    toArray: jT,
    forEachEntry: LT,
    matchAll: DT,
    isHTMLForm: FT,
    hasOwnProperty: Bg,
    hasOwnProp: Bg,
    reduceDescriptors: Wv,
    freezeMethods: BT,
    toObjectSet: UT,
    toCamelCase: IT,
    noop: zT,
    toFiniteNumber: $T,
    findKey: Hv,
    global: qr,
    isContextDefined: qv,
    isSpecCompliantForm: HT,
    toJSONObject: qT,
    isAsyncFn: WT,
    isThenable: KT,
    setImmediate: Kv,
    asap: QT,
    isIterable: GT
};
function ye(t, e, r, i, a) {
    Error.call(this),
    Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack,
    this.message = t,
    this.name = "AxiosError",
    e && (this.code = e),
    r && (this.config = r),
    i && (this.request = i),
    a && (this.response = a,
    this.status = a.status ? a.status : null)
}
I.inherits(ye, Error, {
    toJSON: function() {
        return {
            message: this.message,
            name: this.name,
            description: this.description,
            number: this.number,
            fileName: this.fileName,
            lineNumber: this.lineNumber,
            columnNumber: this.columnNumber,
            stack: this.stack,
            config: I.toJSONObject(this.config),
            code: this.code,
            status: this.status
        }
    }
});
const Qv = ye.prototype
  , Gv = {};
["ERR_BAD_OPTION_VALUE", "ERR_BAD_OPTION", "ECONNABORTED", "ETIMEDOUT", "ERR_NETWORK", "ERR_FR_TOO_MANY_REDIRECTS", "ERR_DEPRECATED", "ERR_BAD_RESPONSE", "ERR_BAD_REQUEST", "ERR_CANCELED", "ERR_NOT_SUPPORT", "ERR_INVALID_URL"].forEach(t => {
    Gv[t] = {
        value: t
    }
}
);
Object.defineProperties(ye, Gv);
Object.defineProperty(Qv, "isAxiosError", {
    value: !0
});
ye.from = (t, e, r, i, a, u) => {
    const c = Object.create(Qv);
    I.toFlatObject(t, c, function(g) {
        return g !== Error.prototype
    }, m => m !== "isAxiosError");
    const f = t && t.message ? t.message : "Error"
      , h = e == null && t ? t.code : e;
    return ye.call(c, f, h, r, i, a),
    t && c.cause == null && Object.defineProperty(c, "cause", {
        value: t,
        configurable: !0
    }),
    c.name = t && t.name || "Error",
    u && Object.assign(c, u),
    c
}
;
const XT = null;
function Bd(t) {
    return I.isPlainObject(t) || I.isArray(t)
}
function Xv(t) {
    return I.endsWith(t, "[]") ? t.slice(0, -2) : t
}
function Ug(t, e, r) {
    return t ? t.concat(e).map(function(a, u) {
        return a = Xv(a),
        !r && u ? "[" + a + "]" : a
    }).join(r ? "." : "") : e
}
function YT(t) {
    return I.isArray(t) && !t.some(Bd)
}
const JT = I.toFlatObject(I, {}, null, function(e) {
    return /^is[A-Z]/.test(e)
});
function Il(t, e, r) {
    if (!I.isObject(t))
        throw new TypeError("target must be an object");
    e = e || new FormData,
    r = I.toFlatObject(r, {
        metaTokens: !0,
        dots: !1,
        indexes: !1
    }, !1, function(b, k) {
        return !I.isUndefined(k[b])
    });
    const i = r.metaTokens
      , a = r.visitor || g
      , u = r.dots
      , c = r.indexes
      , h = (r.Blob || typeof Blob < "u" && Blob) && I.isSpecCompliantForm(e);
    if (!I.isFunction(a))
        throw new TypeError("visitor must be a function");
    function m(S) {
        if (S === null)
            return "";
        if (I.isDate(S))
            return S.toISOString();
        if (I.isBoolean(S))
            return S.toString();
        if (!h && I.isBlob(S))
            throw new ye("Blob is not supported. Use a Buffer instead.");
        return I.isArrayBuffer(S) || I.isTypedArray(S) ? h && typeof Blob == "function" ? new Blob([S]) : Buffer.from(S) : S
    }
    function g(S, b, k) {
        let P = S;
        if (S && !k && typeof S == "object") {
            if (I.endsWith(b, "{}"))
                b = i ? b : b.slice(0, -2),
                S = JSON.stringify(S);
            else if (I.isArray(S) && YT(S) || (I.isFileList(S) || I.endsWith(b, "[]")) && (P = I.toArray(S)))
                return b = Xv(b),
                P.forEach(function(j, N) {
                    !(I.isUndefined(j) || j === null) && e.append(c === !0 ? Ug([b], N, u) : c === null ? b : b + "[]", m(j))
                }),
                !1
        }
        return Bd(S) ? !0 : (e.append(Ug(k, b, u), m(S)),
        !1)
    }
    const y = []
      , x = Object.assign(JT, {
        defaultVisitor: g,
        convertValue: m,
        isVisitable: Bd
    });
    function E(S, b) {
        if (!I.isUndefined(S)) {
            if (y.indexOf(S) !== -1)
                throw Error("Circular reference detected in " + b.join("."));
            y.push(S),
            I.forEach(S, function(P, F) {
                (!(I.isUndefined(P) || P === null) && a.call(e, P, I.isString(F) ? F.trim() : F, b, x)) === !0 && E(P, b ? b.concat(F) : [F])
            }),
            y.pop()
        }
    }
    if (!I.isObject(t))
        throw new TypeError("data must be an object");
    return E(t),
    e
}
function zg(t) {
    const e = {
        "!": "%21",
        "'": "%27",
        "(": "%28",
        ")": "%29",
        "~": "%7E",
        "%20": "+",
        "%00": "\0"
    };
    return encodeURIComponent(t).replace(/[!'()~]|%20|%00/g, function(i) {
        return e[i]
    })
}
function kf(t, e) {
    this._pairs = [],
    t && Il(t, this, e)
}
const Yv = kf.prototype;
Yv.append = function(e, r) {
    this._pairs.push([e, r])
}
;
Yv.toString = function(e) {
    const r = e ? function(i) {
        return e.call(this, i, zg)
    }
    : zg;
    return this._pairs.map(function(a) {
        return r(a[0]) + "=" + r(a[1])
    }, "").join("&")
}
;
function ZT(t) {
    return encodeURIComponent(t).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+")
}
function Jv(t, e, r) {
    if (!e)
        return t;
    const i = r && r.encode || ZT;
    I.isFunction(r) && (r = {
        serialize: r
    });
    const a = r && r.serialize;
    let u;
    if (a ? u = a(e, r) : u = I.isURLSearchParams(e) ? e.toString() : new kf(e,r).toString(i),
    u) {
        const c = t.indexOf("#");
        c !== -1 && (t = t.slice(0, c)),
        t += (t.indexOf("?") === -1 ? "?" : "&") + u
    }
    return t
}
class $g {
    constructor() {
        this.handlers = []
    }
    use(e, r, i) {
        return this.handlers.push({
            fulfilled: e,
            rejected: r,
            synchronous: i ? i.synchronous : !1,
            runWhen: i ? i.runWhen : null
        }),
        this.handlers.length - 1
    }
    eject(e) {
        this.handlers[e] && (this.handlers[e] = null)
    }
    clear() {
        this.handlers && (this.handlers = [])
    }
    forEach(e) {
        I.forEach(this.handlers, function(i) {
            i !== null && e(i)
        })
    }
}
const Zv = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1
}
  , eC = typeof URLSearchParams < "u" ? URLSearchParams : kf
  , tC = typeof FormData < "u" ? FormData : null
  , nC = typeof Blob < "u" ? Blob : null
  , rC = {
    isBrowser: !0,
    classes: {
        URLSearchParams: eC,
        FormData: tC,
        Blob: nC
    },
    protocols: ["http", "https", "file", "blob", "url", "data"]
}
  , Ef = typeof window < "u" && typeof document < "u"
  , Ud = typeof navigator == "object" && navigator || void 0
  , sC = Ef && (!Ud || ["ReactNative", "NativeScript", "NS"].indexOf(Ud.product) < 0)
  , iC = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function"
  , oC = Ef && window.location.href || "http://localhost"
  , aC = Object.freeze(Object.defineProperty({
    __proto__: null,
    hasBrowserEnv: Ef,
    hasStandardBrowserEnv: sC,
    hasStandardBrowserWebWorkerEnv: iC,
    navigator: Ud,
    origin: oC
}, Symbol.toStringTag, {
    value: "Module"
}))
  , xt = {
    ...aC,
    ...rC
};
function lC(t, e) {
    return Il(t, new xt.classes.URLSearchParams, {
        visitor: function(r, i, a, u) {
            return xt.isNode && I.isBuffer(r) ? (this.append(i, r.toString("base64")),
            !1) : u.defaultVisitor.apply(this, arguments)
        },
        ...e
    })
}
function uC(t) {
    return I.matchAll(/\w+|\[(\w*)]/g, t).map(e => e[0] === "[]" ? "" : e[1] || e[0])
}
function cC(t) {
    const e = {}
      , r = Object.keys(t);
    let i;
    const a = r.length;
    let u;
    for (i = 0; i < a; i++)
        u = r[i],
        e[u] = t[u];
    return e
}
function ew(t) {
    function e(r, i, a, u) {
        let c = r[u++];
        if (c === "__proto__")
            return !0;
        const f = Number.isFinite(+c)
          , h = u >= r.length;
        return c = !c && I.isArray(a) ? a.length : c,
        h ? (I.hasOwnProp(a, c) ? a[c] = [a[c], i] : a[c] = i,
        !f) : ((!a[c] || !I.isObject(a[c])) && (a[c] = []),
        e(r, i, a[c], u) && I.isArray(a[c]) && (a[c] = cC(a[c])),
        !f)
    }
    if (I.isFormData(t) && I.isFunction(t.entries)) {
        const r = {};
        return I.forEachEntry(t, (i, a) => {
            e(uC(i), a, r, 0)
        }
        ),
        r
    }
    return null
}
function dC(t, e, r) {
    if (I.isString(t))
        try {
            return (e || JSON.parse)(t),
            I.trim(t)
        } catch (i) {
            if (i.name !== "SyntaxError")
                throw i
        }
    return (r || JSON.stringify)(t)
}
const Oo = {
    transitional: Zv,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [function(e, r) {
        const i = r.getContentType() || ""
          , a = i.indexOf("application/json") > -1
          , u = I.isObject(e);
        if (u && I.isHTMLForm(e) && (e = new FormData(e)),
        I.isFormData(e))
            return a ? JSON.stringify(ew(e)) : e;
        if (I.isArrayBuffer(e) || I.isBuffer(e) || I.isStream(e) || I.isFile(e) || I.isBlob(e) || I.isReadableStream(e))
            return e;
        if (I.isArrayBufferView(e))
            return e.buffer;
        if (I.isURLSearchParams(e))
            return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1),
            e.toString();
        let f;
        if (u) {
            if (i.indexOf("application/x-www-form-urlencoded") > -1)
                return lC(e, this.formSerializer).toString();
            if ((f = I.isFileList(e)) || i.indexOf("multipart/form-data") > -1) {
                const h = this.env && this.env.FormData;
                return Il(f ? {
                    "files[]": e
                } : e, h && new h, this.formSerializer)
            }
        }
        return u || a ? (r.setContentType("application/json", !1),
        dC(e)) : e
    }
    ],
    transformResponse: [function(e) {
        const r = this.transitional || Oo.transitional
          , i = r && r.forcedJSONParsing
          , a = this.responseType === "json";
        if (I.isResponse(e) || I.isReadableStream(e))
            return e;
        if (e && I.isString(e) && (i && !this.responseType || a)) {
            const c = !(r && r.silentJSONParsing) && a;
            try {
                return JSON.parse(e, this.parseReviver)
            } catch (f) {
                if (c)
                    throw f.name === "SyntaxError" ? ye.from(f, ye.ERR_BAD_RESPONSE, this, null, this.response) : f
            }
        }
        return e
    }
    ],
    timeout: 0,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
        FormData: xt.classes.FormData,
        Blob: xt.classes.Blob
    },
    validateStatus: function(e) {
        return e >= 200 && e < 300
    },
    headers: {
        common: {
            Accept: "application/json, text/plain, */*",
            "Content-Type": void 0
        }
    }
};
I.forEach(["delete", "get", "head", "post", "put", "patch"], t => {
    Oo.headers[t] = {}
}
);
const fC = I.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"])
  , hC = t => {
    const e = {};
    let r, i, a;
    return t && t.split(`
`).forEach(function(c) {
        a = c.indexOf(":"),
        r = c.substring(0, a).trim().toLowerCase(),
        i = c.substring(a + 1).trim(),
        !(!r || e[r] && fC[r]) && (r === "set-cookie" ? e[r] ? e[r].push(i) : e[r] = [i] : e[r] = e[r] ? e[r] + ", " + i : i)
    }),
    e
}
  , Hg = Symbol("internals");
function Yi(t) {
    return t && String(t).trim().toLowerCase()
}
function ul(t) {
    return t === !1 || t == null ? t : I.isArray(t) ? t.map(ul) : String(t)
}
function pC(t) {
    const e = Object.create(null)
      , r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let i;
    for (; i = r.exec(t); )
        e[i[1]] = i[2];
    return e
}
const mC = t => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(t.trim());
function Yc(t, e, r, i, a) {
    if (I.isFunction(i))
        return i.call(this, e, r);
    if (a && (e = r),
    !!I.isString(e)) {
        if (I.isString(i))
            return e.indexOf(i) !== -1;
        if (I.isRegExp(i))
            return i.test(e)
    }
}
function gC(t) {
    return t.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, r, i) => r.toUpperCase() + i)
}
function yC(t, e) {
    const r = I.toCamelCase(" " + e);
    ["get", "set", "has"].forEach(i => {
        Object.defineProperty(t, i + r, {
            value: function(a, u, c) {
                return this[i].call(this, e, a, u, c)
            },
            configurable: !0
        })
    }
    )
}
let Lt = class {
    constructor(e) {
        e && this.set(e)
    }
    set(e, r, i) {
        const a = this;
        function u(f, h, m) {
            const g = Yi(h);
            if (!g)
                throw new Error("header name must be a non-empty string");
            const y = I.findKey(a, g);
            (!y || a[y] === void 0 || m === !0 || m === void 0 && a[y] !== !1) && (a[y || h] = ul(f))
        }
        const c = (f, h) => I.forEach(f, (m, g) => u(m, g, h));
        if (I.isPlainObject(e) || e instanceof this.constructor)
            c(e, r);
        else if (I.isString(e) && (e = e.trim()) && !mC(e))
            c(hC(e), r);
        else if (I.isObject(e) && I.isIterable(e)) {
            let f = {}, h, m;
            for (const g of e) {
                if (!I.isArray(g))
                    throw TypeError("Object iterator must return a key-value pair");
                f[m = g[0]] = (h = f[m]) ? I.isArray(h) ? [...h, g[1]] : [h, g[1]] : g[1]
            }
            c(f, r)
        } else
            e != null && u(r, e, i);
        return this
    }
    get(e, r) {
        if (e = Yi(e),
        e) {
            const i = I.findKey(this, e);
            if (i) {
                const a = this[i];
                if (!r)
                    return a;
                if (r === !0)
                    return pC(a);
                if (I.isFunction(r))
                    return r.call(this, a, i);
                if (I.isRegExp(r))
                    return r.exec(a);
                throw new TypeError("parser must be boolean|regexp|function")
            }
        }
    }
    has(e, r) {
        if (e = Yi(e),
        e) {
            const i = I.findKey(this, e);
            return !!(i && this[i] !== void 0 && (!r || Yc(this, this[i], i, r)))
        }
        return !1
    }
    delete(e, r) {
        const i = this;
        let a = !1;
        function u(c) {
            if (c = Yi(c),
            c) {
                const f = I.findKey(i, c);
                f && (!r || Yc(i, i[f], f, r)) && (delete i[f],
                a = !0)
            }
        }
        return I.isArray(e) ? e.forEach(u) : u(e),
        a
    }
    clear(e) {
        const r = Object.keys(this);
        let i = r.length
          , a = !1;
        for (; i--; ) {
            const u = r[i];
            (!e || Yc(this, this[u], u, e, !0)) && (delete this[u],
            a = !0)
        }
        return a
    }
    normalize(e) {
        const r = this
          , i = {};
        return I.forEach(this, (a, u) => {
            const c = I.findKey(i, u);
            if (c) {
                r[c] = ul(a),
                delete r[u];
                return
            }
            const f = e ? gC(u) : String(u).trim();
            f !== u && delete r[u],
            r[f] = ul(a),
            i[f] = !0
        }
        ),
        this
    }
    concat(...e) {
        return this.constructor.concat(this, ...e)
    }
    toJSON(e) {
        const r = Object.create(null);
        return I.forEach(this, (i, a) => {
            i != null && i !== !1 && (r[a] = e && I.isArray(i) ? i.join(", ") : i)
        }
        ),
        r
    }
    [Symbol.iterator]() {
        return Object.entries(this.toJSON())[Symbol.iterator]()
    }
    toString() {
        return Object.entries(this.toJSON()).map( ([e,r]) => e + ": " + r).join(`
`)
    }
    getSetCookie() {
        return this.get("set-cookie") || []
    }
    get[Symbol.toStringTag]() {
        return "AxiosHeaders"
    }
    static from(e) {
        return e instanceof this ? e : new this(e)
    }
    static concat(e, ...r) {
        const i = new this(e);
        return r.forEach(a => i.set(a)),
        i
    }
    static accessor(e) {
        const i = (this[Hg] = this[Hg] = {
            accessors: {}
        }).accessors
          , a = this.prototype;
        function u(c) {
            const f = Yi(c);
            i[f] || (yC(a, c),
            i[f] = !0)
        }
        return I.isArray(e) ? e.forEach(u) : u(e),
        this
    }
}
;
Lt.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
I.reduceDescriptors(Lt.prototype, ({value: t}, e) => {
    let r = e[0].toUpperCase() + e.slice(1);
    return {
        get: () => t,
        set(i) {
            this[r] = i
        }
    }
}
);
I.freezeMethods(Lt);
function Jc(t, e) {
    const r = this || Oo
      , i = e || r
      , a = Lt.from(i.headers);
    let u = i.data;
    return I.forEach(t, function(f) {
        u = f.call(r, u, a.normalize(), e ? e.status : void 0)
    }),
    a.normalize(),
    u
}
function tw(t) {
    return !!(t && t.__CANCEL__)
}
function ai(t, e, r) {
    ye.call(this, t ?? "canceled", ye.ERR_CANCELED, e, r),
    this.name = "CanceledError"
}
I.inherits(ai, ye, {
    __CANCEL__: !0
});
function nw(t, e, r) {
    const i = r.config.validateStatus;
    !r.status || !i || i(r.status) ? t(r) : e(new ye("Request failed with status code " + r.status,[ye.ERR_BAD_REQUEST, ye.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],r.config,r.request,r))
}
function vC(t) {
    const e = /^([-+\w]{1,25})(:?\/\/|:)/.exec(t);
    return e && e[1] || ""
}
function wC(t, e) {
    t = t || 10;
    const r = new Array(t)
      , i = new Array(t);
    let a = 0, u = 0, c;
    return e = e !== void 0 ? e : 1e3,
    function(h) {
        const m = Date.now()
          , g = i[u];
        c || (c = m),
        r[a] = h,
        i[a] = m;
        let y = u
          , x = 0;
        for (; y !== a; )
            x += r[y++],
            y = y % t;
        if (a = (a + 1) % t,
        a === u && (u = (u + 1) % t),
        m - c < e)
            return;
        const E = g && m - g;
        return E ? Math.round(x * 1e3 / E) : void 0
    }
}
function xC(t, e) {
    let r = 0, i = 1e3 / e, a, u;
    const c = (m, g=Date.now()) => {
        r = g,
        a = null,
        u && (clearTimeout(u),
        u = null),
        t(...m)
    }
    ;
    return [ (...m) => {
        const g = Date.now()
          , y = g - r;
        y >= i ? c(m, g) : (a = m,
        u || (u = setTimeout( () => {
            u = null,
            c(a)
        }
        , i - y)))
    }
    , () => a && c(a)]
}
const kl = (t, e, r=3) => {
    let i = 0;
    const a = wC(50, 250);
    return xC(u => {
        const c = u.loaded
          , f = u.lengthComputable ? u.total : void 0
          , h = c - i
          , m = a(h)
          , g = c <= f;
        i = c;
        const y = {
            loaded: c,
            total: f,
            progress: f ? c / f : void 0,
            bytes: h,
            rate: m || void 0,
            estimated: m && f && g ? (f - c) / m : void 0,
            event: u,
            lengthComputable: f != null,
            [e ? "download" : "upload"]: !0
        };
        t(y)
    }
    , r)
}
  , qg = (t, e) => {
    const r = t != null;
    return [i => e[0]({
        lengthComputable: r,
        total: t,
        loaded: i
    }), e[1]]
}
  , Wg = t => (...e) => I.asap( () => t(...e))
  , SC = xt.hasStandardBrowserEnv ? ( (t, e) => r => (r = new URL(r,xt.origin),
t.protocol === r.protocol && t.host === r.host && (e || t.port === r.port)))(new URL(xt.origin), xt.navigator && /(msie|trident)/i.test(xt.navigator.userAgent)) : () => !0
  , bC = xt.hasStandardBrowserEnv ? {
    write(t, e, r, i, a, u) {
        const c = [t + "=" + encodeURIComponent(e)];
        I.isNumber(r) && c.push("expires=" + new Date(r).toGMTString()),
        I.isString(i) && c.push("path=" + i),
        I.isString(a) && c.push("domain=" + a),
        u === !0 && c.push("secure"),
        document.cookie = c.join("; ")
    },
    read(t) {
        const e = document.cookie.match(new RegExp("(^|;\\s*)(" + t + ")=([^;]*)"));
        return e ? decodeURIComponent(e[3]) : null
    },
    remove(t) {
        this.write(t, "", Date.now() - 864e5)
    }
} : {
    write() {},
    read() {
        return null
    },
    remove() {}
};
function kC(t) {
    return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(t)
}
function EC(t, e) {
    return e ? t.replace(/\/?\/$/, "") + "/" + e.replace(/^\/+/, "") : t
}
function rw(t, e, r) {
    let i = !kC(e);
    return t && (i || r == !1) ? EC(t, e) : e
}
const Kg = t => t instanceof Lt ? {
    ...t
} : t;
function is(t, e) {
    e = e || {};
    const r = {};
    function i(m, g, y, x) {
        return I.isPlainObject(m) && I.isPlainObject(g) ? I.merge.call({
            caseless: x
        }, m, g) : I.isPlainObject(g) ? I.merge({}, g) : I.isArray(g) ? g.slice() : g
    }
    function a(m, g, y, x) {
        if (I.isUndefined(g)) {
            if (!I.isUndefined(m))
                return i(void 0, m, y, x)
        } else
            return i(m, g, y, x)
    }
    function u(m, g) {
        if (!I.isUndefined(g))
            return i(void 0, g)
    }
    function c(m, g) {
        if (I.isUndefined(g)) {
            if (!I.isUndefined(m))
                return i(void 0, m)
        } else
            return i(void 0, g)
    }
    function f(m, g, y) {
        if (y in e)
            return i(m, g);
        if (y in t)
            return i(void 0, m)
    }
    const h = {
        url: u,
        method: u,
        data: u,
        baseURL: c,
        transformRequest: c,
        transformResponse: c,
        paramsSerializer: c,
        timeout: c,
        timeoutMessage: c,
        withCredentials: c,
        withXSRFToken: c,
        adapter: c,
        responseType: c,
        xsrfCookieName: c,
        xsrfHeaderName: c,
        onUploadProgress: c,
        onDownloadProgress: c,
        decompress: c,
        maxContentLength: c,
        maxBodyLength: c,
        beforeRedirect: c,
        transport: c,
        httpAgent: c,
        httpsAgent: c,
        cancelToken: c,
        socketPath: c,
        responseEncoding: c,
        validateStatus: f,
        headers: (m, g, y) => a(Kg(m), Kg(g), y, !0)
    };
    return I.forEach(Object.keys({
        ...t,
        ...e
    }), function(g) {
        const y = h[g] || a
          , x = y(t[g], e[g], g);
        I.isUndefined(x) && y !== f || (r[g] = x)
    }),
    r
}
const sw = t => {
    const e = is({}, t);
    let {data: r, withXSRFToken: i, xsrfHeaderName: a, xsrfCookieName: u, headers: c, auth: f} = e;
    if (e.headers = c = Lt.from(c),
    e.url = Jv(rw(e.baseURL, e.url, e.allowAbsoluteUrls), t.params, t.paramsSerializer),
    f && c.set("Authorization", "Basic " + btoa((f.username || "") + ":" + (f.password ? unescape(encodeURIComponent(f.password)) : ""))),
    I.isFormData(r)) {
        if (xt.hasStandardBrowserEnv || xt.hasStandardBrowserWebWorkerEnv)
            c.setContentType(void 0);
        else if (I.isFunction(r.getHeaders)) {
            const h = r.getHeaders()
              , m = ["content-type", "content-length"];
            Object.entries(h).forEach( ([g,y]) => {
                m.includes(g.toLowerCase()) && c.set(g, y)
            }
            )
        }
    }
    if (xt.hasStandardBrowserEnv && (i && I.isFunction(i) && (i = i(e)),
    i || i !== !1 && SC(e.url))) {
        const h = a && u && bC.read(u);
        h && c.set(a, h)
    }
    return e
}
  , TC = typeof XMLHttpRequest < "u"
  , CC = TC && function(t) {
    return new Promise(function(r, i) {
        const a = sw(t);
        let u = a.data;
        const c = Lt.from(a.headers).normalize();
        let {responseType: f, onUploadProgress: h, onDownloadProgress: m} = a, g, y, x, E, S;
        function b() {
            E && E(),
            S && S(),
            a.cancelToken && a.cancelToken.unsubscribe(g),
            a.signal && a.signal.removeEventListener("abort", g)
        }
        let k = new XMLHttpRequest;
        k.open(a.method.toUpperCase(), a.url, !0),
        k.timeout = a.timeout;
        function P() {
            if (!k)
                return;
            const j = Lt.from("getAllResponseHeaders"in k && k.getAllResponseHeaders())
              , B = {
                data: !f || f === "text" || f === "json" ? k.responseText : k.response,
                status: k.status,
                statusText: k.statusText,
                headers: j,
                config: t,
                request: k
            };
            nw(function(Q) {
                r(Q),
                b()
            }, function(Q) {
                i(Q),
                b()
            }, B),
            k = null
        }
        "onloadend"in k ? k.onloadend = P : k.onreadystatechange = function() {
            !k || k.readyState !== 4 || k.status === 0 && !(k.responseURL && k.responseURL.indexOf("file:") === 0) || setTimeout(P)
        }
        ,
        k.onabort = function() {
            k && (i(new ye("Request aborted",ye.ECONNABORTED,t,k)),
            k = null)
        }
        ,
        k.onerror = function(N) {
            const B = N && N.message ? N.message : "Network Error"
              , K = new ye(B,ye.ERR_NETWORK,t,k);
            K.event = N || null,
            i(K),
            k = null
        }
        ,
        k.ontimeout = function() {
            let N = a.timeout ? "timeout of " + a.timeout + "ms exceeded" : "timeout exceeded";
            const B = a.transitional || Zv;
            a.timeoutErrorMessage && (N = a.timeoutErrorMessage),
            i(new ye(N,B.clarifyTimeoutError ? ye.ETIMEDOUT : ye.ECONNABORTED,t,k)),
            k = null
        }
        ,
        u === void 0 && c.setContentType(null),
        "setRequestHeader"in k && I.forEach(c.toJSON(), function(N, B) {
            k.setRequestHeader(B, N)
        }),
        I.isUndefined(a.withCredentials) || (k.withCredentials = !!a.withCredentials),
        f && f !== "json" && (k.responseType = a.responseType),
        m && ([x,S] = kl(m, !0),
        k.addEventListener("progress", x)),
        h && k.upload && ([y,E] = kl(h),
        k.upload.addEventListener("progress", y),
        k.upload.addEventListener("loadend", E)),
        (a.cancelToken || a.signal) && (g = j => {
            k && (i(!j || j.type ? new ai(null,t,k) : j),
            k.abort(),
            k = null)
        }
        ,
        a.cancelToken && a.cancelToken.subscribe(g),
        a.signal && (a.signal.aborted ? g() : a.signal.addEventListener("abort", g)));
        const F = vC(a.url);
        if (F && xt.protocols.indexOf(F) === -1) {
            i(new ye("Unsupported protocol " + F + ":",ye.ERR_BAD_REQUEST,t));
            return
        }
        k.send(u || null)
    }
    )
}
  , PC = (t, e) => {
    const {length: r} = t = t ? t.filter(Boolean) : [];
    if (e || r) {
        let i = new AbortController, a;
        const u = function(m) {
            if (!a) {
                a = !0,
                f();
                const g = m instanceof Error ? m : this.reason;
                i.abort(g instanceof ye ? g : new ai(g instanceof Error ? g.message : g))
            }
        };
        let c = e && setTimeout( () => {
            c = null,
            u(new ye(`timeout ${e} of ms exceeded`,ye.ETIMEDOUT))
        }
        , e);
        const f = () => {
            t && (c && clearTimeout(c),
            c = null,
            t.forEach(m => {
                m.unsubscribe ? m.unsubscribe(u) : m.removeEventListener("abort", u)
            }
            ),
            t = null)
        }
        ;
        t.forEach(m => m.addEventListener("abort", u));
        const {signal: h} = i;
        return h.unsubscribe = () => I.asap(f),
        h
    }
}
  , _C = function*(t, e) {
    let r = t.byteLength;
    if (r < e) {
        yield t;
        return
    }
    let i = 0, a;
    for (; i < r; )
        a = i + e,
        yield t.slice(i, a),
        i = a
}
  , AC = async function*(t, e) {
    for await(const r of RC(t))
        yield*_C(r, e)
}
  , RC = async function*(t) {
    if (t[Symbol.asyncIterator]) {
        yield*t;
        return
    }
    const e = t.getReader();
    try {
        for (; ; ) {
            const {done: r, value: i} = await e.read();
            if (r)
                break;
            yield i
        }
    } finally {
        await e.cancel()
    }
}
  , Qg = (t, e, r, i) => {
    const a = AC(t, e);
    let u = 0, c, f = h => {
        c || (c = !0,
        i && i(h))
    }
    ;
    return new ReadableStream({
        async pull(h) {
            try {
                const {done: m, value: g} = await a.next();
                if (m) {
                    f(),
                    h.close();
                    return
                }
                let y = g.byteLength;
                if (r) {
                    let x = u += y;
                    r(x)
                }
                h.enqueue(new Uint8Array(g))
            } catch (m) {
                throw f(m),
                m
            }
        },
        cancel(h) {
            return f(h),
            a.return()
        }
    },{
        highWaterMark: 2
    })
}
  , Gg = 64 * 1024
  , {isFunction: Ja} = I
  , NC = ( ({Request: t, Response: e}) => ({
    Request: t,
    Response: e
}))(I.global)
  , {ReadableStream: Xg, TextEncoder: Yg} = I.global
  , Jg = (t, ...e) => {
    try {
        return !!t(...e)
    } catch {
        return !1
    }
}
  , OC = t => {
    t = I.merge.call({
        skipUndefined: !0
    }, NC, t);
    const {fetch: e, Request: r, Response: i} = t
      , a = e ? Ja(e) : typeof fetch == "function"
      , u = Ja(r)
      , c = Ja(i);
    if (!a)
        return !1;
    const f = a && Ja(Xg)
      , h = a && (typeof Yg == "function" ? (S => b => S.encode(b))(new Yg) : async S => new Uint8Array(await new r(S).arrayBuffer()))
      , m = u && f && Jg( () => {
        let S = !1;
        const b = new r(xt.origin,{
            body: new Xg,
            method: "POST",
            get duplex() {
                return S = !0,
                "half"
            }
        }).headers.has("Content-Type");
        return S && !b
    }
    )
      , g = c && f && Jg( () => I.isReadableStream(new i("").body))
      , y = {
        stream: g && (S => S.body)
    };
    a && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach(S => {
        !y[S] && (y[S] = (b, k) => {
            let P = b && b[S];
            if (P)
                return P.call(b);
            throw new ye(`Response type '${S}' is not supported`,ye.ERR_NOT_SUPPORT,k)
        }
        )
    }
    );
    const x = async S => {
        if (S == null)
            return 0;
        if (I.isBlob(S))
            return S.size;
        if (I.isSpecCompliantForm(S))
            return (await new r(xt.origin,{
                method: "POST",
                body: S
            }).arrayBuffer()).byteLength;
        if (I.isArrayBufferView(S) || I.isArrayBuffer(S))
            return S.byteLength;
        if (I.isURLSearchParams(S) && (S = S + ""),
        I.isString(S))
            return (await h(S)).byteLength
    }
      , E = async (S, b) => {
        const k = I.toFiniteNumber(S.getContentLength());
        return k ?? x(b)
    }
    ;
    return async S => {
        let {url: b, method: k, data: P, signal: F, cancelToken: j, timeout: N, onDownloadProgress: B, onUploadProgress: K, responseType: Q, headers: U, withCredentials: he="same-origin", fetchOptions: ee} = sw(S)
          , be = e || fetch;
        Q = Q ? (Q + "").toLowerCase() : "text";
        let Re = PC([F, j && j.toAbortSignal()], N)
          , Oe = null;
        const De = Re && Re.unsubscribe && ( () => {
            Re.unsubscribe()
        }
        );
        let Ge;
        try {
            if (K && m && k !== "get" && k !== "head" && (Ge = await E(U, P)) !== 0) {
                let R = new r(b,{
                    method: "POST",
                    body: P,
                    duplex: "half"
                }), z;
                if (I.isFormData(P) && (z = R.headers.get("content-type")) && U.setContentType(z),
                R.body) {
                    const [ae,le] = qg(Ge, kl(Wg(K)));
                    P = Qg(R.body, Gg, ae, le)
                }
            }
            I.isString(he) || (he = he ? "include" : "omit");
            const Se = u && "credentials"in r.prototype
              , pe = {
                ...ee,
                signal: Re,
                method: k.toUpperCase(),
                headers: U.normalize().toJSON(),
                body: P,
                duplex: "half",
                credentials: Se ? he : void 0
            };
            Oe = u && new r(b,pe);
            let V = await (u ? be(Oe, ee) : be(b, pe));
            const oe = g && (Q === "stream" || Q === "response");
            if (g && (B || oe && De)) {
                const R = {};
                ["status", "statusText", "headers"].forEach(ve => {
                    R[ve] = V[ve]
                }
                );
                const z = I.toFiniteNumber(V.headers.get("content-length"))
                  , [ae,le] = B && qg(z, kl(Wg(B), !0)) || [];
                V = new i(Qg(V.body, Gg, ae, () => {
                    le && le(),
                    De && De()
                }
                ),R)
            }
            Q = Q || "text";
            let G = await y[I.findKey(y, Q) || "text"](V, S);
            return !oe && De && De(),
            await new Promise( (R, z) => {
                nw(R, z, {
                    data: G,
                    headers: Lt.from(V.headers),
                    status: V.status,
                    statusText: V.statusText,
                    config: S,
                    request: Oe
                })
            }
            )
        } catch (Se) {
            throw De && De(),
            Se && Se.name === "TypeError" && /Load failed|fetch/i.test(Se.message) ? Object.assign(new ye("Network Error",ye.ERR_NETWORK,S,Oe), {
                cause: Se.cause || Se
            }) : ye.from(Se, Se && Se.code, S, Oe)
        }
    }
}
  , jC = new Map
  , iw = t => {
    let e = t ? t.env : {};
    const {fetch: r, Request: i, Response: a} = e
      , u = [i, a, r];
    let c = u.length, f = c, h, m, g = jC;
    for (; f--; )
        h = u[f],
        m = g.get(h),
        m === void 0 && g.set(h, m = f ? new Map : OC(e)),
        g = m;
    return m
}
;
iw();
const zd = {
    http: XT,
    xhr: CC,
    fetch: {
        get: iw
    }
};
I.forEach(zd, (t, e) => {
    if (t) {
        try {
            Object.defineProperty(t, "name", {
                value: e
            })
        } catch {}
        Object.defineProperty(t, "adapterName", {
            value: e
        })
    }
}
);
const Zg = t => `- ${t}`
  , MC = t => I.isFunction(t) || t === null || t === !1
  , ow = {
    getAdapter: (t, e) => {
        t = I.isArray(t) ? t : [t];
        const {length: r} = t;
        let i, a;
        const u = {};
        for (let c = 0; c < r; c++) {
            i = t[c];
            let f;
            if (a = i,
            !MC(i) && (a = zd[(f = String(i)).toLowerCase()],
            a === void 0))
                throw new ye(`Unknown adapter '${f}'`);
            if (a && (I.isFunction(a) || (a = a.get(e))))
                break;
            u[f || "#" + c] = a
        }
        if (!a) {
            const c = Object.entries(u).map( ([h,m]) => `adapter ${h} ` + (m === !1 ? "is not supported by the environment" : "is not available in the build"));
            let f = r ? c.length > 1 ? `since :
` + c.map(Zg).join(`
`) : " " + Zg(c[0]) : "as no adapter specified";
            throw new ye("There is no suitable adapter to dispatch the request " + f,"ERR_NOT_SUPPORT")
        }
        return a
    }
    ,
    adapters: zd
};
function Zc(t) {
    if (t.cancelToken && t.cancelToken.throwIfRequested(),
    t.signal && t.signal.aborted)
        throw new ai(null,t)
}
function ey(t) {
    return Zc(t),
    t.headers = Lt.from(t.headers),
    t.data = Jc.call(t, t.transformRequest),
    ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1),
    ow.getAdapter(t.adapter || Oo.adapter, t)(t).then(function(i) {
        return Zc(t),
        i.data = Jc.call(t, t.transformResponse, i),
        i.headers = Lt.from(i.headers),
        i
    }, function(i) {
        return tw(i) || (Zc(t),
        i && i.response && (i.response.data = Jc.call(t, t.transformResponse, i.response),
        i.response.headers = Lt.from(i.response.headers))),
        Promise.reject(i)
    })
}
const aw = "1.12.2"
  , Vl = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach( (t, e) => {
    Vl[t] = function(i) {
        return typeof i === t || "a" + (e < 1 ? "n " : " ") + t
    }
}
);
const ty = {};
Vl.transitional = function(e, r, i) {
    function a(u, c) {
        return "[Axios v" + aw + "] Transitional option '" + u + "'" + c + (i ? ". " + i : "")
    }
    return (u, c, f) => {
        if (e === !1)
            throw new ye(a(c, " has been removed" + (r ? " in " + r : "")),ye.ERR_DEPRECATED);
        return r && !ty[c] && (ty[c] = !0,
        console.warn(a(c, " has been deprecated since v" + r + " and will be removed in the near future"))),
        e ? e(u, c, f) : !0
    }
}
;
Vl.spelling = function(e) {
    return (r, i) => (console.warn(`${i} is likely a misspelling of ${e}`),
    !0)
}
;
function LC(t, e, r) {
    if (typeof t != "object")
        throw new ye("options must be an object",ye.ERR_BAD_OPTION_VALUE);
    const i = Object.keys(t);
    let a = i.length;
    for (; a-- > 0; ) {
        const u = i[a]
          , c = e[u];
        if (c) {
            const f = t[u]
              , h = f === void 0 || c(f, u, t);
            if (h !== !0)
                throw new ye("option " + u + " must be " + h,ye.ERR_BAD_OPTION_VALUE);
            continue
        }
        if (r !== !0)
            throw new ye("Unknown option " + u,ye.ERR_BAD_OPTION)
    }
}
const cl = {
    assertOptions: LC,
    validators: Vl
}
  , vn = cl.validators;
let ns = class {
    constructor(e) {
        this.defaults = e || {},
        this.interceptors = {
            request: new $g,
            response: new $g
        }
    }
    async request(e, r) {
        try {
            return await this._request(e, r)
        } catch (i) {
            if (i instanceof Error) {
                let a = {};
                Error.captureStackTrace ? Error.captureStackTrace(a) : a = new Error;
                const u = a.stack ? a.stack.replace(/^.+\n/, "") : "";
                try {
                    i.stack ? u && !String(i.stack).endsWith(u.replace(/^.+\n.+\n/, "")) && (i.stack += `
` + u) : i.stack = u
                } catch {}
            }
            throw i
        }
    }
    _request(e, r) {
        typeof e == "string" ? (r = r || {},
        r.url = e) : r = e || {},
        r = is(this.defaults, r);
        const {transitional: i, paramsSerializer: a, headers: u} = r;
        i !== void 0 && cl.assertOptions(i, {
            silentJSONParsing: vn.transitional(vn.boolean),
            forcedJSONParsing: vn.transitional(vn.boolean),
            clarifyTimeoutError: vn.transitional(vn.boolean)
        }, !1),
        a != null && (I.isFunction(a) ? r.paramsSerializer = {
            serialize: a
        } : cl.assertOptions(a, {
            encode: vn.function,
            serialize: vn.function
        }, !0)),
        r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0),
        cl.assertOptions(r, {
            baseUrl: vn.spelling("baseURL"),
            withXsrfToken: vn.spelling("withXSRFToken")
        }, !0),
        r.method = (r.method || this.defaults.method || "get").toLowerCase();
        let c = u && I.merge(u.common, u[r.method]);
        u && I.forEach(["delete", "get", "head", "post", "put", "patch", "common"], S => {
            delete u[S]
        }
        ),
        r.headers = Lt.concat(c, u);
        const f = [];
        let h = !0;
        this.interceptors.request.forEach(function(b) {
            typeof b.runWhen == "function" && b.runWhen(r) === !1 || (h = h && b.synchronous,
            f.unshift(b.fulfilled, b.rejected))
        });
        const m = [];
        this.interceptors.response.forEach(function(b) {
            m.push(b.fulfilled, b.rejected)
        });
        let g, y = 0, x;
        if (!h) {
            const S = [ey.bind(this), void 0];
            for (S.unshift(...f),
            S.push(...m),
            x = S.length,
            g = Promise.resolve(r); y < x; )
                g = g.then(S[y++], S[y++]);
            return g
        }
        x = f.length;
        let E = r;
        for (; y < x; ) {
            const S = f[y++]
              , b = f[y++];
            try {
                E = S(E)
            } catch (k) {
                b.call(this, k);
                break
            }
        }
        try {
            g = ey.call(this, E)
        } catch (S) {
            return Promise.reject(S)
        }
        for (y = 0,
        x = m.length; y < x; )
            g = g.then(m[y++], m[y++]);
        return g
    }
    getUri(e) {
        e = is(this.defaults, e);
        const r = rw(e.baseURL, e.url, e.allowAbsoluteUrls);
        return Jv(r, e.params, e.paramsSerializer)
    }
}
;
I.forEach(["delete", "get", "head", "options"], function(e) {
    ns.prototype[e] = function(r, i) {
        return this.request(is(i || {}, {
            method: e,
            url: r,
            data: (i || {}).data
        }))
    }
});
I.forEach(["post", "put", "patch"], function(e) {
    function r(i) {
        return function(u, c, f) {
            return this.request(is(f || {}, {
                method: e,
                headers: i ? {
                    "Content-Type": "multipart/form-data"
                } : {},
                url: u,
                data: c
            }))
        }
    }
    ns.prototype[e] = r(),
    ns.prototype[e + "Form"] = r(!0)
});
let DC = class lw {
    constructor(e) {
        if (typeof e != "function")
            throw new TypeError("executor must be a function.");
        let r;
        this.promise = new Promise(function(u) {
            r = u
        }
        );
        const i = this;
        this.promise.then(a => {
            if (!i._listeners)
                return;
            let u = i._listeners.length;
            for (; u-- > 0; )
                i._listeners[u](a);
            i._listeners = null
        }
        ),
        this.promise.then = a => {
            let u;
            const c = new Promise(f => {
                i.subscribe(f),
                u = f
            }
            ).then(a);
            return c.cancel = function() {
                i.unsubscribe(u)
            }
            ,
            c
        }
        ,
        e(function(u, c, f) {
            i.reason || (i.reason = new ai(u,c,f),
            r(i.reason))
        })
    }
    throwIfRequested() {
        if (this.reason)
            throw this.reason
    }
    subscribe(e) {
        if (this.reason) {
            e(this.reason);
            return
        }
        this._listeners ? this._listeners.push(e) : this._listeners = [e]
    }
    unsubscribe(e) {
        if (!this._listeners)
            return;
        const r = this._listeners.indexOf(e);
        r !== -1 && this._listeners.splice(r, 1)
    }
    toAbortSignal() {
        const e = new AbortController
          , r = i => {
            e.abort(i)
        }
        ;
        return this.subscribe(r),
        e.signal.unsubscribe = () => this.unsubscribe(r),
        e.signal
    }
    static source() {
        let e;
        return {
            token: new lw(function(a) {
                e = a
            }
            ),
            cancel: e
        }
    }
}
;
function FC(t) {
    return function(r) {
        return t.apply(null, r)
    }
}
function IC(t) {
    return I.isObject(t) && t.isAxiosError === !0
}
const $d = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    PayloadTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    UnprocessableEntity: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511
};
Object.entries($d).forEach( ([t,e]) => {
    $d[e] = t
}
);
function uw(t) {
    const e = new ns(t)
      , r = Bv(ns.prototype.request, e);
    return I.extend(r, ns.prototype, e, {
        allOwnKeys: !0
    }),
    I.extend(r, e, null, {
        allOwnKeys: !0
    }),
    r.create = function(a) {
        return uw(is(t, a))
    }
    ,
    r
}
const Ze = uw(Oo);
Ze.Axios = ns;
Ze.CanceledError = ai;
Ze.CancelToken = DC;
Ze.isCancel = tw;
Ze.VERSION = aw;
Ze.toFormData = Il;
Ze.AxiosError = ye;
Ze.Cancel = Ze.CanceledError;
Ze.all = function(e) {
    return Promise.all(e)
}
;
Ze.spread = FC;
Ze.isAxiosError = IC;
Ze.mergeConfig = is;
Ze.AxiosHeaders = Lt;
Ze.formToJSON = t => ew(I.isHTMLForm(t) ? new FormData(t) : t);
Ze.getAdapter = ow.getAdapter;
Ze.HttpStatusCode = $d;
Ze.default = Ze;
const {Axios: xO, AxiosError: SO, CanceledError: bO, isCancel: kO, CancelToken: EO, VERSION: TO, all: CO, Cancel: PO, isAxiosError: _O, spread: AO, toFormData: RO, AxiosHeaders: NO, HttpStatusCode: OO, formToJSON: jO, getAdapter: MO, mergeConfig: LO} = Ze
  , VC = typeof window > "u"
  , ny = !VC && window.self !== window.top
  , ed = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
  , ft = [];
for (let t = 0; t < 256; ++t)
    ft.push((t + 256).toString(16).slice(1));
function BC(t, e=0) {
    return (ft[t[e + 0]] + ft[t[e + 1]] + ft[t[e + 2]] + ft[t[e + 3]] + "-" + ft[t[e + 4]] + ft[t[e + 5]] + "-" + ft[t[e + 6]] + ft[t[e + 7]] + "-" + ft[t[e + 8]] + ft[t[e + 9]] + "-" + ft[t[e + 10]] + ft[t[e + 11]] + ft[t[e + 12]] + ft[t[e + 13]] + ft[t[e + 14]] + ft[t[e + 15]]).toLowerCase()
}
let td;
const UC = new Uint8Array(16);
function zC() {
    if (!td) {
        if (typeof crypto > "u" || !crypto.getRandomValues)
            throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
        td = crypto.getRandomValues.bind(crypto)
    }
    return td(UC)
}
const $C = typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto)
  , ry = {
    randomUUID: $C
};
function HC(t, e, r) {
    var a;
    t = t || {};
    const i = t.random ?? ((a = t.rng) == null ? void 0 : a.call(t)) ?? zC();
    if (i.length < 16)
        throw new Error("Random bytes length must be >= 16");
    return i[6] = i[6] & 15 | 64,
    i[8] = i[8] & 63 | 128,
    BC(i)
}
function qC(t, e, r) {
    return ry.randomUUID && !t ? ry.randomUUID() : HC(t)
}
class WC extends Error {
    constructor(e, r, i, a, u) {
        super(e),
        this.name = "Base44Error",
        this.status = r,
        this.code = i,
        this.data = a,
        this.originalError = u
    }
    toJSON() {
        return {
            name: this.name,
            message: this.message,
            status: this.status,
            code: this.code,
            data: this.data
        }
    }
}
function no({baseURL: t, headers: e={}, token: r, interceptResponses: i=!0, onError: a}) {
    const u = Ze.create({
        baseURL: t,
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            ...e
        }
    });
    return r && (u.defaults.headers.common.Authorization = `Bearer ${r}`),
    u.interceptors.request.use(c => {
        typeof window < "u" && c.headers.set("X-Origin-URL", window.location.href);
        const f = qC();
        if (c.requestId = f,
        ny)
            try {
                window.parent.postMessage({
                    type: "api-request-start",
                    requestId: f,
                    data: {
                        url: t + c.url,
                        method: c.method,
                        body: c.data instanceof FormData ? "[FormData object]" : c.data
                    }
                }, "*")
            } catch {}
        return c
    }
    ),
    i && u.interceptors.response.use(c => {
        var f;
        const h = (f = c.config) === null || f === void 0 ? void 0 : f.requestId;
        try {
            ny && h && window.parent.postMessage({
                type: "api-request-end",
                requestId: h,
                data: {
                    statusCode: c.status,
                    response: c.data
                }
            }, "*")
        } catch {}
        return c.data
    }
    , c => {
        var f, h, m, g, y, x, E, S;
        const b = ((h = (f = c.response) === null || f === void 0 ? void 0 : f.data) === null || h === void 0 ? void 0 : h.message) || ((g = (m = c.response) === null || m === void 0 ? void 0 : m.data) === null || g === void 0 ? void 0 : g.detail) || c.message
          , k = new WC(b,(y = c.response) === null || y === void 0 ? void 0 : y.status,(E = (x = c.response) === null || x === void 0 ? void 0 : x.data) === null || E === void 0 ? void 0 : E.code,(S = c.response) === null || S === void 0 ? void 0 : S.data,c);
        return a == null || a(k),
        Promise.reject(k)
    }
    ),
    u
}
function sy(t) {
    const {axios: e, appId: r, getSocket: i} = t;
    return new Proxy({},{
        get(a, u) {
            if (!(typeof u != "string" || u === "then" || u.startsWith("_")))
                return QC(e, r, u, i)
        }
    })
}
function KC(t) {
    var e;
    try {
        const r = JSON.parse(t);
        return {
            type: r.type,
            data: r.data,
            id: r.id || ((e = r.data) === null || e === void 0 ? void 0 : e.id),
            timestamp: r.timestamp || new Date().toISOString()
        }
    } catch (r) {
        return console.warn("[Base44 SDK] Failed to parse realtime message:", r),
        null
    }
}
function QC(t, e, r, i) {
    const a = `/apps/${e}/entities/${r}`;
    return {
        async list(u, c, f, h) {
            const m = {};
            return u && (m.sort = u),
            c && (m.limit = c),
            f && (m.skip = f),
            h && (m.fields = Array.isArray(h) ? h.join(",") : h),
            t.get(a, {
                params: m
            })
        },
        async filter(u, c, f, h, m) {
            const g = {
                q: JSON.stringify(u)
            };
            return c && (g.sort = c),
            f && (g.limit = f),
            h && (g.skip = h),
            m && (g.fields = Array.isArray(m) ? m.join(",") : m),
            t.get(a, {
                params: g
            })
        },
        async get(u) {
            return t.get(`${a}/${u}`)
        },
        async create(u) {
            return t.post(a, u)
        },
        async update(u, c) {
            return t.put(`${a}/${u}`, c)
        },
        async delete(u) {
            return t.delete(`${a}/${u}`)
        },
        async deleteMany(u) {
            return t.delete(a, {
                data: u
            })
        },
        async bulkCreate(u) {
            return t.post(`${a}/bulk`, u)
        },
        async importEntities(u) {
            const c = new FormData;
            return c.append("file", u, u.name),
            t.post(`${a}/import`, c, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })
        },
        subscribe(u) {
            const c = `entities:${e}:${r}`;
            return i().subscribeToRoom(c, {
                update_model: m => {
                    const g = KC(m.data);
                    if (g)
                        try {
                            u(g)
                        } catch (y) {
                            console.error("[Base44 SDK] Subscription callback error:", y)
                        }
                }
            })
        }
    }
}
function GC(t, e) {
    return {
        async call(r, i, a) {
            if (!(r != null && r.trim()))
                throw new Error("Integration slug is required and cannot be empty");
            if (!(i != null && i.trim()))
                throw new Error("Operation ID is required and cannot be empty");
            const {pathParams: u, queryParams: c, ...f} = a ?? {}
              , h = {
                ...f,
                ...u && {
                    path_params: u
                },
                ...c && {
                    query_params: c
                }
            };
            return await t.post(`/apps/${e}/integrations/custom/${r}/${i}`, h)
        }
    }
}
function iy(t, e) {
    const r = GC(t, e);
    return new Proxy({},{
        get(i, a) {
            if (!(typeof a != "string" || a === "then" || a.startsWith("_")))
                return a === "custom" ? r : new Proxy({},{
                    get(u, c) {
                        if (!(typeof c != "string" || c === "then" || c.startsWith("_")))
                            return async f => {
                                if (typeof f == "string")
                                    throw new Error(`Integration ${c} must receive an object with named parameters, received: ${f}`);
                                let h, m;
                                return f instanceof FormData || f && Object.values(f).some(g => g instanceof File) ? (h = new FormData,
                                Object.keys(f).forEach(g => {
                                    f[g]instanceof File ? h.append(g, f[g], f[g].name) : typeof f[g] == "object" && f[g] !== null ? h.append(g, JSON.stringify(f[g])) : h.append(g, f[g])
                                }
                                ),
                                m = "multipart/form-data") : (h = f,
                                m = "application/json"),
                                a === "Core" ? t.post(`/apps/${e}/integration-endpoints/Core/${c}`, h || f, {
                                    headers: {
                                        "Content-Type": m
                                    }
                                }) : t.post(`/apps/${e}/integration-endpoints/installable/${a}/integration-endpoints/${c}`, h || f, {
                                    headers: {
                                        "Content-Type": m
                                    }
                                })
                            }
                    }
                })
        }
    })
}
function XC(t, e, r, i) {
    return {
        async me() {
            return t.get(`/apps/${r}/entities/User/me`)
        },
        async updateMe(a) {
            return t.put(`/apps/${r}/entities/User/me`, a)
        },
        redirectToLogin(a) {
            var u;
            if (typeof window > "u")
                throw new Error("Login method can only be used in a browser environment");
            const c = a ? new URL(a,window.location.origin).toString() : window.location.href
              , f = `${(u = i.appBaseUrl) !== null && u !== void 0 ? u : ""}/login?from_url=${encodeURIComponent(c)}`;
            window.location.href = f
        },
        loginWithProvider(a, u="/") {
            const c = new URL(u,window.location.origin).toString()
              , f = a === "google" ? "" : `/${a}`
              , h = `${i.serverUrl}/api/apps/auth${f}/login?app_id=${r}&from_url=${encodeURIComponent(c)}`;
            window.location.href = h
        },
        logout(a) {
            if (delete t.defaults.headers.common.Authorization,
            typeof window < "u" && window.localStorage)
                try {
                    window.localStorage.removeItem("base44_access_token"),
                    window.localStorage.removeItem("token")
                } catch (u) {
                    console.error("Failed to remove token from localStorage:", u)
                }
            typeof window < "u" && (a ? window.location.href = a : window.location.reload())
        },
        setToken(a, u=!0) {
            if (a && (t.defaults.headers.common.Authorization = `Bearer ${a}`,
            e.defaults.headers.common.Authorization = `Bearer ${a}`,
            u && typeof window < "u" && window.localStorage))
                try {
                    window.localStorage.setItem("base44_access_token", a),
                    window.localStorage.setItem("token", a)
                } catch (c) {
                    console.error("Failed to save token to localStorage:", c)
                }
        },
        async loginViaEmailPassword(a, u, c) {
            var f;
            try {
                const h = await t.post(`/apps/${r}/auth/login`, {
                    email: a,
                    password: u,
                    ...c && {
                        turnstile_token: c
                    }
                })
                  , {access_token: m, user: g} = h;
                return m && this.setToken(m),
                {
                    access_token: m,
                    user: g
                }
            } catch (h) {
                throw ((f = h.response) === null || f === void 0 ? void 0 : f.status) === 401 && await this.logout(),
                h
            }
        },
        async isAuthenticated() {
            try {
                return await this.me(),
                !0
            } catch {
                return !1
            }
        },
        inviteUser(a, u) {
            return t.post(`/apps/${r}/users/invite-user`, {
                user_email: a,
                role: u
            })
        },
        register(a) {
            return t.post(`/apps/${r}/auth/register`, a)
        },
        verifyOtp({email: a, otpCode: u}) {
            return t.post(`/apps/${r}/auth/verify-otp`, {
                email: a,
                otp_code: u
            })
        },
        resendOtp(a) {
            return t.post(`/apps/${r}/auth/resend-otp`, {
                email: a
            })
        },
        resetPasswordRequest(a) {
            return t.post(`/apps/${r}/auth/reset-password-request`, {
                email: a
            })
        },
        resetPassword({resetToken: a, newPassword: u}) {
            return t.post(`/apps/${r}/auth/reset-password`, {
                reset_token: a,
                new_password: u
            })
        },
        changePassword({userId: a, currentPassword: u, newPassword: c}) {
            return t.post(`/apps/${r}/auth/change-password`, {
                user_id: a,
                current_password: u,
                new_password: c
            })
        }
    }
}
function YC(t, e, r) {
    return {
        async getAccessToken(i) {
            const a = `/apps/${e}/auth/sso/accesstoken/${i}`
              , u = {};
            return r && (u["on-behalf-of"] = `Bearer ${r}`),
            t.get(a, {
                headers: u
            })
        }
    }
}
function JC(t, e) {
    return {
        async getAccessToken(r) {
            if (!r || typeof r != "string")
                throw new Error("Integration type is required and must be a string");
            return (await t.get(`/apps/${e}/external-auth/tokens/${r}`)).access_token
        }
    }
}
function Tf(t={}) {
    const {storageKey: e="base44_access_token", paramName: r="access_token", saveToStorage: i=!0, removeFromUrl: a=!0} = t;
    let u = null;
    if (typeof window < "u" && window.location)
        try {
            const c = new URLSearchParams(window.location.search);
            if (u = c.get(r),
            u) {
                if (i && ZC(u, {
                    storageKey: e
                }),
                a) {
                    c.delete(r);
                    const f = `${window.location.pathname}${c.toString() ? `?${c.toString()}` : ""}${window.location.hash}`;
                    window.history.replaceState({}, document.title, f)
                }
                return u
            }
        } catch (c) {
            console.error("Error retrieving token from URL:", c)
        }
    if (typeof window < "u" && window.localStorage)
        try {
            return u = window.localStorage.getItem(e),
            u
        } catch (c) {
            console.error("Error retrieving token from local storage:", c)
        }
    return null
}
function ZC(t, e) {
    const {storageKey: r="base44_access_token"} = e;
    if (typeof window > "u" || !window.localStorage || !t)
        return !1;
    try {
        return window.localStorage.setItem(r, t),
        window.localStorage.setItem("token", t),
        !0
    } catch (i) {
        return console.error("Error saving token to local storage:", i),
        !1
    }
}
function oy(t, e) {
    return {
        async invoke(r, i) {
            if (typeof i == "string")
                throw new Error(`Function ${r} must receive an object with named parameters, received: ${i}`);
            let a, u;
            return i instanceof FormData || i && Object.values(i).some(c => c instanceof File) ? (a = new FormData,
            Object.keys(i).forEach(c => {
                i[c]instanceof File ? a.append(c, i[c], i[c].name) : typeof i[c] == "object" && i[c] !== null ? a.append(c, JSON.stringify(i[c])) : a.append(c, i[c])
            }
            ),
            u = "multipart/form-data") : (a = i,
            u = "application/json"),
            t.post(`/apps/${e}/functions/${r}`, a || i, {
                headers: {
                    "Content-Type": u
                }
            })
        }
    }
}
function ay({axios: t, getSocket: e, appId: r, serverUrl: i, token: a}) {
    const u = `/apps/${r}/agents`
      , c = {}
      , f = () => t.get(`${u}/conversations`)
      , h = S => t.get(`${u}/conversations/${S}`);
    return {
        getConversations: f,
        getConversation: h,
        listConversations: S => t.get(`${u}/conversations`, {
            params: S
        }),
        createConversation: S => t.post(`${u}/conversations`, S),
        addMessage: async (S, b) => t.post(`${u}/conversations/v2/${S.id}/messages`, b),
        subscribeToConversation: (S, b) => {
            const k = `/agent-conversations/${S}`
              , P = e()
              , F = h(S).then(j => (c[S] = j,
            j));
            return P.subscribeToRoom(k, {
                connect: () => {}
                ,
                update_model: async ({data: j}) => {
                    const N = JSON.parse(j);
                    if (N._message) {
                        await F;
                        const B = N._message
                          , K = c[S];
                        if (K) {
                            const Q = K.messages || []
                              , U = Q.findIndex(ee => ee.id === B.id)
                              , he = U !== -1 ? Q.map( (ee, be) => be === U ? B : ee) : [...Q, B];
                            c[S] = {
                                ...K,
                                messages: he
                            },
                            b == null || b(c[S])
                        }
                    }
                }
            })
        }
        ,
        getWhatsAppConnectURL: S => {
            const b = `${i}/api/apps/${r}/agents/${encodeURIComponent(S)}/whatsapp`
              , k = a ?? Tf();
            return k ? `${b}?token=${k}` : b
        }
    }
}
function ly(t, e) {
    const r = `/app-logs/${e}`;
    return {
        async logUserInApp(i) {
            await t.post(`${r}/log-user-in-app/${i}`)
        },
        async fetchLogs(i={}) {
            return await t.get(r, {
                params: i
            })
        },
        async getStats(i={}) {
            return await t.get(`${r}/stats`, {
                params: i
            })
        }
    }
}
function eP(t, e) {
    return {
        async inviteUser(r, i) {
            if (i !== "user" && i !== "admin")
                throw new Error(`Invalid role: "${i}". Role must be either "user" or "admin".`);
            return await t.post(`/apps/${e}/runtime/users/invite-user`, {
                user_email: r,
                role: i
            })
        }
    }
}
const Cn = Object.create(null);
Cn.open = "0";
Cn.close = "1";
Cn.ping = "2";
Cn.pong = "3";
Cn.message = "4";
Cn.upgrade = "5";
Cn.noop = "6";
const dl = Object.create(null);
Object.keys(Cn).forEach(t => {
    dl[Cn[t]] = t
}
);
const Hd = {
    type: "error",
    data: "parser error"
}
  , cw = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]"
  , dw = typeof ArrayBuffer == "function"
  , fw = t => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(t) : t && t.buffer instanceof ArrayBuffer
  , Cf = ({type: t, data: e}, r, i) => cw && e instanceof Blob ? r ? i(e) : uy(e, i) : dw && (e instanceof ArrayBuffer || fw(e)) ? r ? i(e) : uy(new Blob([e]), i) : i(Cn[t] + (e || ""))
  , uy = (t, e) => {
    const r = new FileReader;
    return r.onload = function() {
        const i = r.result.split(",")[1];
        e("b" + (i || ""))
    }
    ,
    r.readAsDataURL(t)
}
;
function cy(t) {
    return t instanceof Uint8Array ? t : t instanceof ArrayBuffer ? new Uint8Array(t) : new Uint8Array(t.buffer,t.byteOffset,t.byteLength)
}
let nd;
function tP(t, e) {
    if (cw && t.data instanceof Blob)
        return t.data.arrayBuffer().then(cy).then(e);
    if (dw && (t.data instanceof ArrayBuffer || fw(t.data)))
        return e(cy(t.data));
    Cf(t, !1, r => {
        nd || (nd = new TextEncoder),
        e(nd.encode(r))
    }
    )
}
const dy = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
  , ro = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let t = 0; t < dy.length; t++)
    ro[dy.charCodeAt(t)] = t;
const nP = t => {
    let e = t.length * .75, r = t.length, i, a = 0, u, c, f, h;
    t[t.length - 1] === "=" && (e--,
    t[t.length - 2] === "=" && e--);
    const m = new ArrayBuffer(e)
      , g = new Uint8Array(m);
    for (i = 0; i < r; i += 4)
        u = ro[t.charCodeAt(i)],
        c = ro[t.charCodeAt(i + 1)],
        f = ro[t.charCodeAt(i + 2)],
        h = ro[t.charCodeAt(i + 3)],
        g[a++] = u << 2 | c >> 4,
        g[a++] = (c & 15) << 4 | f >> 2,
        g[a++] = (f & 3) << 6 | h & 63;
    return m
}
  , rP = typeof ArrayBuffer == "function"
  , Pf = (t, e) => {
    if (typeof t != "string")
        return {
            type: "message",
            data: hw(t, e)
        };
    const r = t.charAt(0);
    return r === "b" ? {
        type: "message",
        data: sP(t.substring(1), e)
    } : dl[r] ? t.length > 1 ? {
        type: dl[r],
        data: t.substring(1)
    } : {
        type: dl[r]
    } : Hd
}
  , sP = (t, e) => {
    if (rP) {
        const r = nP(t);
        return hw(r, e)
    } else
        return {
            base64: !0,
            data: t
        }
}
  , hw = (t, e) => {
    switch (e) {
    case "blob":
        return t instanceof Blob ? t : new Blob([t]);
    case "arraybuffer":
    default:
        return t instanceof ArrayBuffer ? t : t.buffer
    }
}
  , pw = ""
  , iP = (t, e) => {
    const r = t.length
      , i = new Array(r);
    let a = 0;
    t.forEach( (u, c) => {
        Cf(u, !1, f => {
            i[c] = f,
            ++a === r && e(i.join(pw))
        }
        )
    }
    )
}
  , oP = (t, e) => {
    const r = t.split(pw)
      , i = [];
    for (let a = 0; a < r.length; a++) {
        const u = Pf(r[a], e);
        if (i.push(u),
        u.type === "error")
            break
    }
    return i
}
;
function aP() {
    return new TransformStream({
        transform(t, e) {
            tP(t, r => {
                const i = r.length;
                let a;
                if (i < 126)
                    a = new Uint8Array(1),
                    new DataView(a.buffer).setUint8(0, i);
                else if (i < 65536) {
                    a = new Uint8Array(3);
                    const u = new DataView(a.buffer);
                    u.setUint8(0, 126),
                    u.setUint16(1, i)
                } else {
                    a = new Uint8Array(9);
                    const u = new DataView(a.buffer);
                    u.setUint8(0, 127),
                    u.setBigUint64(1, BigInt(i))
                }
                t.data && typeof t.data != "string" && (a[0] |= 128),
                e.enqueue(a),
                e.enqueue(r)
            }
            )
        }
    })
}
let rd;
function Za(t) {
    return t.reduce( (e, r) => e + r.length, 0)
}
function el(t, e) {
    if (t[0].length === e)
        return t.shift();
    const r = new Uint8Array(e);
    let i = 0;
    for (let a = 0; a < e; a++)
        r[a] = t[0][i++],
        i === t[0].length && (t.shift(),
        i = 0);
    return t.length && i < t[0].length && (t[0] = t[0].slice(i)),
    r
}
function lP(t, e) {
    rd || (rd = new TextDecoder);
    const r = [];
    let i = 0
      , a = -1
      , u = !1;
    return new TransformStream({
        transform(c, f) {
            for (r.push(c); ; ) {
                if (i === 0) {
                    if (Za(r) < 1)
                        break;
                    const h = el(r, 1);
                    u = (h[0] & 128) === 128,
                    a = h[0] & 127,
                    a < 126 ? i = 3 : a === 126 ? i = 1 : i = 2
                } else if (i === 1) {
                    if (Za(r) < 2)
                        break;
                    const h = el(r, 2);
                    a = new DataView(h.buffer,h.byteOffset,h.length).getUint16(0),
                    i = 3
                } else if (i === 2) {
                    if (Za(r) < 8)
                        break;
                    const h = el(r, 8)
                      , m = new DataView(h.buffer,h.byteOffset,h.length)
                      , g = m.getUint32(0);
                    if (g > Math.pow(2, 21) - 1) {
                        f.enqueue(Hd);
                        break
                    }
                    a = g * Math.pow(2, 32) + m.getUint32(4),
                    i = 3
                } else {
                    if (Za(r) < a)
                        break;
                    const h = el(r, a);
                    f.enqueue(Pf(u ? h : rd.decode(h), e)),
                    i = 0
                }
                if (a === 0 || a > t) {
                    f.enqueue(Hd);
                    break
                }
            }
        }
    })
}
const mw = 4;
function tt(t) {
    if (t)
        return uP(t)
}
function uP(t) {
    for (var e in tt.prototype)
        t[e] = tt.prototype[e];
    return t
}
tt.prototype.on = tt.prototype.addEventListener = function(t, e) {
    return this._callbacks = this._callbacks || {},
    (this._callbacks["$" + t] = this._callbacks["$" + t] || []).push(e),
    this
}
;
tt.prototype.once = function(t, e) {
    function r() {
        this.off(t, r),
        e.apply(this, arguments)
    }
    return r.fn = e,
    this.on(t, r),
    this
}
;
tt.prototype.off = tt.prototype.removeListener = tt.prototype.removeAllListeners = tt.prototype.removeEventListener = function(t, e) {
    if (this._callbacks = this._callbacks || {},
    arguments.length == 0)
        return this._callbacks = {},
        this;
    var r = this._callbacks["$" + t];
    if (!r)
        return this;
    if (arguments.length == 1)
        return delete this._callbacks["$" + t],
        this;
    for (var i, a = 0; a < r.length; a++)
        if (i = r[a],
        i === e || i.fn === e) {
            r.splice(a, 1);
            break
        }
    return r.length === 0 && delete this._callbacks["$" + t],
    this
}
;
tt.prototype.emit = function(t) {
    this._callbacks = this._callbacks || {};
    for (var e = new Array(arguments.length - 1), r = this._callbacks["$" + t], i = 1; i < arguments.length; i++)
        e[i - 1] = arguments[i];
    if (r) {
        r = r.slice(0);
        for (var i = 0, a = r.length; i < a; ++i)
            r[i].apply(this, e)
    }
    return this
}
;
tt.prototype.emitReserved = tt.prototype.emit;
tt.prototype.listeners = function(t) {
    return this._callbacks = this._callbacks || {},
    this._callbacks["$" + t] || []
}
;
tt.prototype.hasListeners = function(t) {
    return !!this.listeners(t).length
}
;
const Bl = typeof Promise == "function" && typeof Promise.resolve == "function" ? e => Promise.resolve().then(e) : (e, r) => r(e, 0)
  , Zt = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")()
  , cP = "arraybuffer";
function gw(t, ...e) {
    return e.reduce( (r, i) => (t.hasOwnProperty(i) && (r[i] = t[i]),
    r), {})
}
const dP = Zt.setTimeout
  , fP = Zt.clearTimeout;
function Ul(t, e) {
    e.useNativeTimers ? (t.setTimeoutFn = dP.bind(Zt),
    t.clearTimeoutFn = fP.bind(Zt)) : (t.setTimeoutFn = Zt.setTimeout.bind(Zt),
    t.clearTimeoutFn = Zt.clearTimeout.bind(Zt))
}
const hP = 1.33;
function pP(t) {
    return typeof t == "string" ? mP(t) : Math.ceil((t.byteLength || t.size) * hP)
}
function mP(t) {
    let e = 0
      , r = 0;
    for (let i = 0, a = t.length; i < a; i++)
        e = t.charCodeAt(i),
        e < 128 ? r += 1 : e < 2048 ? r += 2 : e < 55296 || e >= 57344 ? r += 3 : (i++,
        r += 4);
    return r
}
function yw() {
    return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5)
}
function gP(t) {
    let e = "";
    for (let r in t)
        t.hasOwnProperty(r) && (e.length && (e += "&"),
        e += encodeURIComponent(r) + "=" + encodeURIComponent(t[r]));
    return e
}
function yP(t) {
    let e = {}
      , r = t.split("&");
    for (let i = 0, a = r.length; i < a; i++) {
        let u = r[i].split("=");
        e[decodeURIComponent(u[0])] = decodeURIComponent(u[1])
    }
    return e
}
class vP extends Error {
    constructor(e, r, i) {
        super(e),
        this.description = r,
        this.context = i,
        this.type = "TransportError"
    }
}
class _f extends tt {
    constructor(e) {
        super(),
        this.writable = !1,
        Ul(this, e),
        this.opts = e,
        this.query = e.query,
        this.socket = e.socket,
        this.supportsBinary = !e.forceBase64
    }
    onError(e, r, i) {
        return super.emitReserved("error", new vP(e,r,i)),
        this
    }
    open() {
        return this.readyState = "opening",
        this.doOpen(),
        this
    }
    close() {
        return (this.readyState === "opening" || this.readyState === "open") && (this.doClose(),
        this.onClose()),
        this
    }
    send(e) {
        this.readyState === "open" && this.write(e)
    }
    onOpen() {
        this.readyState = "open",
        this.writable = !0,
        super.emitReserved("open")
    }
    onData(e) {
        const r = Pf(e, this.socket.binaryType);
        this.onPacket(r)
    }
    onPacket(e) {
        super.emitReserved("packet", e)
    }
    onClose(e) {
        this.readyState = "closed",
        super.emitReserved("close", e)
    }
    pause(e) {}
    createUri(e, r={}) {
        return e + "://" + this._hostname() + this._port() + this.opts.path + this._query(r)
    }
    _hostname() {
        const e = this.opts.hostname;
        return e.indexOf(":") === -1 ? e : "[" + e + "]"
    }
    _port() {
        return this.opts.port && (this.opts.secure && +(this.opts.port !== 443) || !this.opts.secure && Number(this.opts.port) !== 80) ? ":" + this.opts.port : ""
    }
    _query(e) {
        const r = gP(e);
        return r.length ? "?" + r : ""
    }
}
class wP extends _f {
    constructor() {
        super(...arguments),
        this._polling = !1
    }
    get name() {
        return "polling"
    }
    doOpen() {
        this._poll()
    }
    pause(e) {
        this.readyState = "pausing";
        const r = () => {
            this.readyState = "paused",
            e()
        }
        ;
        if (this._polling || !this.writable) {
            let i = 0;
            this._polling && (i++,
            this.once("pollComplete", function() {
                --i || r()
            })),
            this.writable || (i++,
            this.once("drain", function() {
                --i || r()
            }))
        } else
            r()
    }
    _poll() {
        this._polling = !0,
        this.doPoll(),
        this.emitReserved("poll")
    }
    onData(e) {
        const r = i => {
            if (this.readyState === "opening" && i.type === "open" && this.onOpen(),
            i.type === "close")
                return this.onClose({
                    description: "transport closed by the server"
                }),
                !1;
            this.onPacket(i)
        }
        ;
        oP(e, this.socket.binaryType).forEach(r),
        this.readyState !== "closed" && (this._polling = !1,
        this.emitReserved("pollComplete"),
        this.readyState === "open" && this._poll())
    }
    doClose() {
        const e = () => {
            this.write([{
                type: "close"
            }])
        }
        ;
        this.readyState === "open" ? e() : this.once("open", e)
    }
    write(e) {
        this.writable = !1,
        iP(e, r => {
            this.doWrite(r, () => {
                this.writable = !0,
                this.emitReserved("drain")
            }
            )
        }
        )
    }
    uri() {
        const e = this.opts.secure ? "https" : "http"
          , r = this.query || {};
        return this.opts.timestampRequests !== !1 && (r[this.opts.timestampParam] = yw()),
        !this.supportsBinary && !r.sid && (r.b64 = 1),
        this.createUri(e, r)
    }
}
let vw = !1;
try {
    vw = typeof XMLHttpRequest < "u" && "withCredentials"in new XMLHttpRequest
} catch {}
const xP = vw;
function SP() {}
class bP extends wP {
    constructor(e) {
        if (super(e),
        typeof location < "u") {
            const r = location.protocol === "https:";
            let i = location.port;
            i || (i = r ? "443" : "80"),
            this.xd = typeof location < "u" && e.hostname !== location.hostname || i !== e.port
        }
    }
    doWrite(e, r) {
        const i = this.request({
            method: "POST",
            data: e
        });
        i.on("success", r),
        i.on("error", (a, u) => {
            this.onError("xhr post error", a, u)
        }
        )
    }
    doPoll() {
        const e = this.request();
        e.on("data", this.onData.bind(this)),
        e.on("error", (r, i) => {
            this.onError("xhr poll error", r, i)
        }
        ),
        this.pollXhr = e
    }
}
class bn extends tt {
    constructor(e, r, i) {
        super(),
        this.createRequest = e,
        Ul(this, i),
        this._opts = i,
        this._method = i.method || "GET",
        this._uri = r,
        this._data = i.data !== void 0 ? i.data : null,
        this._create()
    }
    _create() {
        var e;
        const r = gw(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
        r.xdomain = !!this._opts.xd;
        const i = this._xhr = this.createRequest(r);
        try {
            i.open(this._method, this._uri, !0);
            try {
                if (this._opts.extraHeaders) {
                    i.setDisableHeaderCheck && i.setDisableHeaderCheck(!0);
                    for (let a in this._opts.extraHeaders)
                        this._opts.extraHeaders.hasOwnProperty(a) && i.setRequestHeader(a, this._opts.extraHeaders[a])
                }
            } catch {}
            if (this._method === "POST")
                try {
                    i.setRequestHeader("Content-type", "text/plain;charset=UTF-8")
                } catch {}
            try {
                i.setRequestHeader("Accept", "*/*")
            } catch {}
            (e = this._opts.cookieJar) === null || e === void 0 || e.addCookies(i),
            "withCredentials"in i && (i.withCredentials = this._opts.withCredentials),
            this._opts.requestTimeout && (i.timeout = this._opts.requestTimeout),
            i.onreadystatechange = () => {
                var a;
                i.readyState === 3 && ((a = this._opts.cookieJar) === null || a === void 0 || a.parseCookies(i.getResponseHeader("set-cookie"))),
                i.readyState === 4 && (i.status === 200 || i.status === 1223 ? this._onLoad() : this.setTimeoutFn( () => {
                    this._onError(typeof i.status == "number" ? i.status : 0)
                }
                , 0))
            }
            ,
            i.send(this._data)
        } catch (a) {
            this.setTimeoutFn( () => {
                this._onError(a)
            }
            , 0);
            return
        }
        typeof document < "u" && (this._index = bn.requestsCount++,
        bn.requests[this._index] = this)
    }
    _onError(e) {
        this.emitReserved("error", e, this._xhr),
        this._cleanup(!0)
    }
    _cleanup(e) {
        if (!(typeof this._xhr > "u" || this._xhr === null)) {
            if (this._xhr.onreadystatechange = SP,
            e)
                try {
                    this._xhr.abort()
                } catch {}
            typeof document < "u" && delete bn.requests[this._index],
            this._xhr = null
        }
    }
    _onLoad() {
        const e = this._xhr.responseText;
        e !== null && (this.emitReserved("data", e),
        this.emitReserved("success"),
        this._cleanup())
    }
    abort() {
        this._cleanup()
    }
}
bn.requestsCount = 0;
bn.requests = {};
if (typeof document < "u") {
    if (typeof attachEvent == "function")
        attachEvent("onunload", fy);
    else if (typeof addEventListener == "function") {
        const t = "onpagehide"in Zt ? "pagehide" : "unload";
        addEventListener(t, fy, !1)
    }
}
function fy() {
    for (let t in bn.requests)
        bn.requests.hasOwnProperty(t) && bn.requests[t].abort()
}
const kP = (function() {
    const t = ww({
        xdomain: !1
    });
    return t && t.responseType !== null
}
)();
class EP extends bP {
    constructor(e) {
        super(e);
        const r = e && e.forceBase64;
        this.supportsBinary = kP && !r
    }
    request(e={}) {
        return Object.assign(e, {
            xd: this.xd
        }, this.opts),
        new bn(ww,this.uri(),e)
    }
}
function ww(t) {
    const e = t.xdomain;
    try {
        if (typeof XMLHttpRequest < "u" && (!e || xP))
            return new XMLHttpRequest
    } catch {}
    if (!e)
        try {
            return new Zt[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")
        } catch {}
}
const xw = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class TP extends _f {
    get name() {
        return "websocket"
    }
    doOpen() {
        const e = this.uri()
          , r = this.opts.protocols
          , i = xw ? {} : gw(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
        this.opts.extraHeaders && (i.headers = this.opts.extraHeaders);
        try {
            this.ws = this.createSocket(e, r, i)
        } catch (a) {
            return this.emitReserved("error", a)
        }
        this.ws.binaryType = this.socket.binaryType,
        this.addEventListeners()
    }
    addEventListeners() {
        this.ws.onopen = () => {
            this.opts.autoUnref && this.ws._socket.unref(),
            this.onOpen()
        }
        ,
        this.ws.onclose = e => this.onClose({
            description: "websocket connection closed",
            context: e
        }),
        this.ws.onmessage = e => this.onData(e.data),
        this.ws.onerror = e => this.onError("websocket error", e)
    }
    write(e) {
        this.writable = !1;
        for (let r = 0; r < e.length; r++) {
            const i = e[r]
              , a = r === e.length - 1;
            Cf(i, this.supportsBinary, u => {
                try {
                    this.doWrite(i, u)
                } catch {}
                a && Bl( () => {
                    this.writable = !0,
                    this.emitReserved("drain")
                }
                , this.setTimeoutFn)
            }
            )
        }
    }
    doClose() {
        typeof this.ws < "u" && (this.ws.onerror = () => {}
        ,
        this.ws.close(),
        this.ws = null)
    }
    uri() {
        const e = this.opts.secure ? "wss" : "ws"
          , r = this.query || {};
        return this.opts.timestampRequests && (r[this.opts.timestampParam] = yw()),
        this.supportsBinary || (r.b64 = 1),
        this.createUri(e, r)
    }
}
const sd = Zt.WebSocket || Zt.MozWebSocket;
class CP extends TP {
    createSocket(e, r, i) {
        return xw ? new sd(e,r,i) : r ? new sd(e,r) : new sd(e)
    }
    doWrite(e, r) {
        this.ws.send(r)
    }
}
class PP extends _f {
    get name() {
        return "webtransport"
    }
    doOpen() {
        try {
            this._transport = new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])
        } catch (e) {
            return this.emitReserved("error", e)
        }
        this._transport.closed.then( () => {
            this.onClose()
        }
        ).catch(e => {
            this.onError("webtransport error", e)
        }
        ),
        this._transport.ready.then( () => {
            this._transport.createBidirectionalStream().then(e => {
                const r = lP(Number.MAX_SAFE_INTEGER, this.socket.binaryType)
                  , i = e.readable.pipeThrough(r).getReader()
                  , a = aP();
                a.readable.pipeTo(e.writable),
                this._writer = a.writable.getWriter();
                const u = () => {
                    i.read().then( ({done: f, value: h}) => {
                        f || (this.onPacket(h),
                        u())
                    }
                    ).catch(f => {}
                    )
                }
                ;
                u();
                const c = {
                    type: "open"
                };
                this.query.sid && (c.data = `{"sid":"${this.query.sid}"}`),
                this._writer.write(c).then( () => this.onOpen())
            }
            )
        }
        )
    }
    write(e) {
        this.writable = !1;
        for (let r = 0; r < e.length; r++) {
            const i = e[r]
              , a = r === e.length - 1;
            this._writer.write(i).then( () => {
                a && Bl( () => {
                    this.writable = !0,
                    this.emitReserved("drain")
                }
                , this.setTimeoutFn)
            }
            )
        }
    }
    doClose() {
        var e;
        (e = this._transport) === null || e === void 0 || e.close()
    }
}
const _P = {
    websocket: CP,
    webtransport: PP,
    polling: EP
}
  , AP = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/
  , RP = ["source", "protocol", "authority", "userInfo", "user", "password", "host", "port", "relative", "path", "directory", "file", "query", "anchor"];
function qd(t) {
    if (t.length > 8e3)
        throw "URI too long";
    const e = t
      , r = t.indexOf("[")
      , i = t.indexOf("]");
    r != -1 && i != -1 && (t = t.substring(0, r) + t.substring(r, i).replace(/:/g, ";") + t.substring(i, t.length));
    let a = AP.exec(t || "")
      , u = {}
      , c = 14;
    for (; c--; )
        u[RP[c]] = a[c] || "";
    return r != -1 && i != -1 && (u.source = e,
    u.host = u.host.substring(1, u.host.length - 1).replace(/;/g, ":"),
    u.authority = u.authority.replace("[", "").replace("]", "").replace(/;/g, ":"),
    u.ipv6uri = !0),
    u.pathNames = NP(u, u.path),
    u.queryKey = OP(u, u.query),
    u
}
function NP(t, e) {
    const r = /\/{2,9}/g
      , i = e.replace(r, "/").split("/");
    return (e.slice(0, 1) == "/" || e.length === 0) && i.splice(0, 1),
    e.slice(-1) == "/" && i.splice(i.length - 1, 1),
    i
}
function OP(t, e) {
    const r = {};
    return e.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(i, a, u) {
        a && (r[a] = u)
    }),
    r
}
const Wd = typeof addEventListener == "function" && typeof removeEventListener == "function"
  , fl = [];
Wd && addEventListener("offline", () => {
    fl.forEach(t => t())
}
, !1);
class br extends tt {
    constructor(e, r) {
        if (super(),
        this.binaryType = cP,
        this.writeBuffer = [],
        this._prevBufferLen = 0,
        this._pingInterval = -1,
        this._pingTimeout = -1,
        this._maxPayload = -1,
        this._pingTimeoutTime = 1 / 0,
        e && typeof e == "object" && (r = e,
        e = null),
        e) {
            const i = qd(e);
            r.hostname = i.host,
            r.secure = i.protocol === "https" || i.protocol === "wss",
            r.port = i.port,
            i.query && (r.query = i.query)
        } else
            r.host && (r.hostname = qd(r.host).host);
        Ul(this, r),
        this.secure = r.secure != null ? r.secure : typeof location < "u" && location.protocol === "https:",
        r.hostname && !r.port && (r.port = this.secure ? "443" : "80"),
        this.hostname = r.hostname || (typeof location < "u" ? location.hostname : "localhost"),
        this.port = r.port || (typeof location < "u" && location.port ? location.port : this.secure ? "443" : "80"),
        this.transports = [],
        this._transportsByName = {},
        r.transports.forEach(i => {
            const a = i.prototype.name;
            this.transports.push(a),
            this._transportsByName[a] = i
        }
        ),
        this.opts = Object.assign({
            path: "/engine.io",
            agent: !1,
            withCredentials: !1,
            upgrade: !0,
            timestampParam: "t",
            rememberUpgrade: !1,
            addTrailingSlash: !0,
            rejectUnauthorized: !0,
            perMessageDeflate: {
                threshold: 1024
            },
            transportOptions: {},
            closeOnBeforeunload: !1
        }, r),
        this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""),
        typeof this.opts.query == "string" && (this.opts.query = yP(this.opts.query)),
        Wd && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
            this.transport && (this.transport.removeAllListeners(),
            this.transport.close())
        }
        ,
        addEventListener("beforeunload", this._beforeunloadEventListener, !1)),
        this.hostname !== "localhost" && (this._offlineEventListener = () => {
            this._onClose("transport close", {
                description: "network connection lost"
            })
        }
        ,
        fl.push(this._offlineEventListener))),
        this.opts.withCredentials && (this._cookieJar = void 0),
        this._open()
    }
    createTransport(e) {
        const r = Object.assign({}, this.opts.query);
        r.EIO = mw,
        r.transport = e,
        this.id && (r.sid = this.id);
        const i = Object.assign({}, this.opts, {
            query: r,
            socket: this,
            hostname: this.hostname,
            secure: this.secure,
            port: this.port
        }, this.opts.transportOptions[e]);
        return new this._transportsByName[e](i)
    }
    _open() {
        if (this.transports.length === 0) {
            this.setTimeoutFn( () => {
                this.emitReserved("error", "No transports available")
            }
            , 0);
            return
        }
        const e = this.opts.rememberUpgrade && br.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
        this.readyState = "opening";
        const r = this.createTransport(e);
        r.open(),
        this.setTransport(r)
    }
    setTransport(e) {
        this.transport && this.transport.removeAllListeners(),
        this.transport = e,
        e.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", r => this._onClose("transport close", r))
    }
    onOpen() {
        this.readyState = "open",
        br.priorWebsocketSuccess = this.transport.name === "websocket",
        this.emitReserved("open"),
        this.flush()
    }
    _onPacket(e) {
        if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing")
            switch (this.emitReserved("packet", e),
            this.emitReserved("heartbeat"),
            e.type) {
            case "open":
                this.onHandshake(JSON.parse(e.data));
                break;
            case "ping":
                this._sendPacket("pong"),
                this.emitReserved("ping"),
                this.emitReserved("pong"),
                this._resetPingTimeout();
                break;
            case "error":
                const r = new Error("server error");
                r.code = e.data,
                this._onError(r);
                break;
            case "message":
                this.emitReserved("data", e.data),
                this.emitReserved("message", e.data);
                break
            }
    }
    onHandshake(e) {
        this.emitReserved("handshake", e),
        this.id = e.sid,
        this.transport.query.sid = e.sid,
        this._pingInterval = e.pingInterval,
        this._pingTimeout = e.pingTimeout,
        this._maxPayload = e.maxPayload,
        this.onOpen(),
        this.readyState !== "closed" && this._resetPingTimeout()
    }
    _resetPingTimeout() {
        this.clearTimeoutFn(this._pingTimeoutTimer);
        const e = this._pingInterval + this._pingTimeout;
        this._pingTimeoutTime = Date.now() + e,
        this._pingTimeoutTimer = this.setTimeoutFn( () => {
            this._onClose("ping timeout")
        }
        , e),
        this.opts.autoUnref && this._pingTimeoutTimer.unref()
    }
    _onDrain() {
        this.writeBuffer.splice(0, this._prevBufferLen),
        this._prevBufferLen = 0,
        this.writeBuffer.length === 0 ? this.emitReserved("drain") : this.flush()
    }
    flush() {
        if (this.readyState !== "closed" && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
            const e = this._getWritablePackets();
            this.transport.send(e),
            this._prevBufferLen = e.length,
            this.emitReserved("flush")
        }
    }
    _getWritablePackets() {
        if (!(this._maxPayload && this.transport.name === "polling" && this.writeBuffer.length > 1))
            return this.writeBuffer;
        let r = 1;
        for (let i = 0; i < this.writeBuffer.length; i++) {
            const a = this.writeBuffer[i].data;
            if (a && (r += pP(a)),
            i > 0 && r > this._maxPayload)
                return this.writeBuffer.slice(0, i);
            r += 2
        }
        return this.writeBuffer
    }
    _hasPingExpired() {
        if (!this._pingTimeoutTime)
            return !0;
        const e = Date.now() > this._pingTimeoutTime;
        return e && (this._pingTimeoutTime = 0,
        Bl( () => {
            this._onClose("ping timeout")
        }
        , this.setTimeoutFn)),
        e
    }
    write(e, r, i) {
        return this._sendPacket("message", e, r, i),
        this
    }
    send(e, r, i) {
        return this._sendPacket("message", e, r, i),
        this
    }
    _sendPacket(e, r, i, a) {
        if (typeof r == "function" && (a = r,
        r = void 0),
        typeof i == "function" && (a = i,
        i = null),
        this.readyState === "closing" || this.readyState === "closed")
            return;
        i = i || {},
        i.compress = i.compress !== !1;
        const u = {
            type: e,
            data: r,
            options: i
        };
        this.emitReserved("packetCreate", u),
        this.writeBuffer.push(u),
        a && this.once("flush", a),
        this.flush()
    }
    close() {
        const e = () => {
            this._onClose("forced close"),
            this.transport.close()
        }
          , r = () => {
            this.off("upgrade", r),
            this.off("upgradeError", r),
            e()
        }
          , i = () => {
            this.once("upgrade", r),
            this.once("upgradeError", r)
        }
        ;
        return (this.readyState === "opening" || this.readyState === "open") && (this.readyState = "closing",
        this.writeBuffer.length ? this.once("drain", () => {
            this.upgrading ? i() : e()
        }
        ) : this.upgrading ? i() : e()),
        this
    }
    _onError(e) {
        if (br.priorWebsocketSuccess = !1,
        this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening")
            return this.transports.shift(),
            this._open();
        this.emitReserved("error", e),
        this._onClose("transport error", e)
    }
    _onClose(e, r) {
        if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing") {
            if (this.clearTimeoutFn(this._pingTimeoutTimer),
            this.transport.removeAllListeners("close"),
            this.transport.close(),
            this.transport.removeAllListeners(),
            Wd && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, !1),
            this._offlineEventListener)) {
                const i = fl.indexOf(this._offlineEventListener);
                i !== -1 && fl.splice(i, 1)
            }
            this.readyState = "closed",
            this.id = null,
            this.emitReserved("close", e, r),
            this.writeBuffer = [],
            this._prevBufferLen = 0
        }
    }
}
br.protocol = mw;
class jP extends br {
    constructor() {
        super(...arguments),
        this._upgrades = []
    }
    onOpen() {
        if (super.onOpen(),
        this.readyState === "open" && this.opts.upgrade)
            for (let e = 0; e < this._upgrades.length; e++)
                this._probe(this._upgrades[e])
    }
    _probe(e) {
        let r = this.createTransport(e)
          , i = !1;
        br.priorWebsocketSuccess = !1;
        const a = () => {
            i || (r.send([{
                type: "ping",
                data: "probe"
            }]),
            r.once("packet", y => {
                if (!i)
                    if (y.type === "pong" && y.data === "probe") {
                        if (this.upgrading = !0,
                        this.emitReserved("upgrading", r),
                        !r)
                            return;
                        br.priorWebsocketSuccess = r.name === "websocket",
                        this.transport.pause( () => {
                            i || this.readyState !== "closed" && (g(),
                            this.setTransport(r),
                            r.send([{
                                type: "upgrade"
                            }]),
                            this.emitReserved("upgrade", r),
                            r = null,
                            this.upgrading = !1,
                            this.flush())
                        }
                        )
                    } else {
                        const x = new Error("probe error");
                        x.transport = r.name,
                        this.emitReserved("upgradeError", x)
                    }
            }
            ))
        }
        ;
        function u() {
            i || (i = !0,
            g(),
            r.close(),
            r = null)
        }
        const c = y => {
            const x = new Error("probe error: " + y);
            x.transport = r.name,
            u(),
            this.emitReserved("upgradeError", x)
        }
        ;
        function f() {
            c("transport closed")
        }
        function h() {
            c("socket closed")
        }
        function m(y) {
            r && y.name !== r.name && u()
        }
        const g = () => {
            r.removeListener("open", a),
            r.removeListener("error", c),
            r.removeListener("close", f),
            this.off("close", h),
            this.off("upgrading", m)
        }
        ;
        r.once("open", a),
        r.once("error", c),
        r.once("close", f),
        this.once("close", h),
        this.once("upgrading", m),
        this._upgrades.indexOf("webtransport") !== -1 && e !== "webtransport" ? this.setTimeoutFn( () => {
            i || r.open()
        }
        , 200) : r.open()
    }
    onHandshake(e) {
        this._upgrades = this._filterUpgrades(e.upgrades),
        super.onHandshake(e)
    }
    _filterUpgrades(e) {
        const r = [];
        for (let i = 0; i < e.length; i++)
            ~this.transports.indexOf(e[i]) && r.push(e[i]);
        return r
    }
}
let MP = class extends jP {
    constructor(e, r={}) {
        const i = typeof e == "object" ? e : r;
        (!i.transports || i.transports && typeof i.transports[0] == "string") && (i.transports = (i.transports || ["polling", "websocket", "webtransport"]).map(a => _P[a]).filter(a => !!a)),
        super(e, i)
    }
}
;
function LP(t, e="", r) {
    let i = t;
    r = r || typeof location < "u" && location,
    t == null && (t = r.protocol + "//" + r.host),
    typeof t == "string" && (t.charAt(0) === "/" && (t.charAt(1) === "/" ? t = r.protocol + t : t = r.host + t),
    /^(https?|wss?):\/\//.test(t) || (typeof r < "u" ? t = r.protocol + "//" + t : t = "https://" + t),
    i = qd(t)),
    i.port || (/^(http|ws)$/.test(i.protocol) ? i.port = "80" : /^(http|ws)s$/.test(i.protocol) && (i.port = "443")),
    i.path = i.path || "/";
    const u = i.host.indexOf(":") !== -1 ? "[" + i.host + "]" : i.host;
    return i.id = i.protocol + "://" + u + ":" + i.port + e,
    i.href = i.protocol + "://" + u + (r && r.port === i.port ? "" : ":" + i.port),
    i
}
const DP = typeof ArrayBuffer == "function"
  , FP = t => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(t) : t.buffer instanceof ArrayBuffer
  , Sw = Object.prototype.toString
  , IP = typeof Blob == "function" || typeof Blob < "u" && Sw.call(Blob) === "[object BlobConstructor]"
  , VP = typeof File == "function" || typeof File < "u" && Sw.call(File) === "[object FileConstructor]";
function Af(t) {
    return DP && (t instanceof ArrayBuffer || FP(t)) || IP && t instanceof Blob || VP && t instanceof File
}
function hl(t, e) {
    if (!t || typeof t != "object")
        return !1;
    if (Array.isArray(t)) {
        for (let r = 0, i = t.length; r < i; r++)
            if (hl(t[r]))
                return !0;
        return !1
    }
    if (Af(t))
        return !0;
    if (t.toJSON && typeof t.toJSON == "function" && arguments.length === 1)
        return hl(t.toJSON(), !0);
    for (const r in t)
        if (Object.prototype.hasOwnProperty.call(t, r) && hl(t[r]))
            return !0;
    return !1
}
function BP(t) {
    const e = []
      , r = t.data
      , i = t;
    return i.data = Kd(r, e),
    i.attachments = e.length,
    {
        packet: i,
        buffers: e
    }
}
function Kd(t, e) {
    if (!t)
        return t;
    if (Af(t)) {
        const r = {
            _placeholder: !0,
            num: e.length
        };
        return e.push(t),
        r
    } else if (Array.isArray(t)) {
        const r = new Array(t.length);
        for (let i = 0; i < t.length; i++)
            r[i] = Kd(t[i], e);
        return r
    } else if (typeof t == "object" && !(t instanceof Date)) {
        const r = {};
        for (const i in t)
            Object.prototype.hasOwnProperty.call(t, i) && (r[i] = Kd(t[i], e));
        return r
    }
    return t
}
function UP(t, e) {
    return t.data = Qd(t.data, e),
    delete t.attachments,
    t
}
function Qd(t, e) {
    if (!t)
        return t;
    if (t && t._placeholder === !0) {
        if (typeof t.num == "number" && t.num >= 0 && t.num < e.length)
            return e[t.num];
        throw new Error("illegal attachments")
    } else if (Array.isArray(t))
        for (let r = 0; r < t.length; r++)
            t[r] = Qd(t[r], e);
    else if (typeof t == "object")
        for (const r in t)
            Object.prototype.hasOwnProperty.call(t, r) && (t[r] = Qd(t[r], e));
    return t
}
const zP = ["connect", "connect_error", "disconnect", "disconnecting", "newListener", "removeListener"]
  , $P = 5;
var Ce;
(function(t) {
    t[t.CONNECT = 0] = "CONNECT",
    t[t.DISCONNECT = 1] = "DISCONNECT",
    t[t.EVENT = 2] = "EVENT",
    t[t.ACK = 3] = "ACK",
    t[t.CONNECT_ERROR = 4] = "CONNECT_ERROR",
    t[t.BINARY_EVENT = 5] = "BINARY_EVENT",
    t[t.BINARY_ACK = 6] = "BINARY_ACK"
}
)(Ce || (Ce = {}));
class HP {
    constructor(e) {
        this.replacer = e
    }
    encode(e) {
        return (e.type === Ce.EVENT || e.type === Ce.ACK) && hl(e) ? this.encodeAsBinary({
            type: e.type === Ce.EVENT ? Ce.BINARY_EVENT : Ce.BINARY_ACK,
            nsp: e.nsp,
            data: e.data,
            id: e.id
        }) : [this.encodeAsString(e)]
    }
    encodeAsString(e) {
        let r = "" + e.type;
        return (e.type === Ce.BINARY_EVENT || e.type === Ce.BINARY_ACK) && (r += e.attachments + "-"),
        e.nsp && e.nsp !== "/" && (r += e.nsp + ","),
        e.id != null && (r += e.id),
        e.data != null && (r += JSON.stringify(e.data, this.replacer)),
        r
    }
    encodeAsBinary(e) {
        const r = BP(e)
          , i = this.encodeAsString(r.packet)
          , a = r.buffers;
        return a.unshift(i),
        a
    }
}
function hy(t) {
    return Object.prototype.toString.call(t) === "[object Object]"
}
class Rf extends tt {
    constructor(e) {
        super(),
        this.reviver = e
    }
    add(e) {
        let r;
        if (typeof e == "string") {
            if (this.reconstructor)
                throw new Error("got plaintext data when reconstructing a packet");
            r = this.decodeString(e);
            const i = r.type === Ce.BINARY_EVENT;
            i || r.type === Ce.BINARY_ACK ? (r.type = i ? Ce.EVENT : Ce.ACK,
            this.reconstructor = new qP(r),
            r.attachments === 0 && super.emitReserved("decoded", r)) : super.emitReserved("decoded", r)
        } else if (Af(e) || e.base64)
            if (this.reconstructor)
                r = this.reconstructor.takeBinaryData(e),
                r && (this.reconstructor = null,
                super.emitReserved("decoded", r));
            else
                throw new Error("got binary data when not reconstructing a packet");
        else
            throw new Error("Unknown type: " + e)
    }
    decodeString(e) {
        let r = 0;
        const i = {
            type: Number(e.charAt(0))
        };
        if (Ce[i.type] === void 0)
            throw new Error("unknown packet type " + i.type);
        if (i.type === Ce.BINARY_EVENT || i.type === Ce.BINARY_ACK) {
            const u = r + 1;
            for (; e.charAt(++r) !== "-" && r != e.length; )
                ;
            const c = e.substring(u, r);
            if (c != Number(c) || e.charAt(r) !== "-")
                throw new Error("Illegal attachments");
            i.attachments = Number(c)
        }
        if (e.charAt(r + 1) === "/") {
            const u = r + 1;
            for (; ++r && !(e.charAt(r) === "," || r === e.length); )
                ;
            i.nsp = e.substring(u, r)
        } else
            i.nsp = "/";
        const a = e.charAt(r + 1);
        if (a !== "" && Number(a) == a) {
            const u = r + 1;
            for (; ++r; ) {
                const c = e.charAt(r);
                if (c == null || Number(c) != c) {
                    --r;
                    break
                }
                if (r === e.length)
                    break
            }
            i.id = Number(e.substring(u, r + 1))
        }
        if (e.charAt(++r)) {
            const u = this.tryParse(e.substr(r));
            if (Rf.isPayloadValid(i.type, u))
                i.data = u;
            else
                throw new Error("invalid payload")
        }
        return i
    }
    tryParse(e) {
        try {
            return JSON.parse(e, this.reviver)
        } catch {
            return !1
        }
    }
    static isPayloadValid(e, r) {
        switch (e) {
        case Ce.CONNECT:
            return hy(r);
        case Ce.DISCONNECT:
            return r === void 0;
        case Ce.CONNECT_ERROR:
            return typeof r == "string" || hy(r);
        case Ce.EVENT:
        case Ce.BINARY_EVENT:
            return Array.isArray(r) && (typeof r[0] == "number" || typeof r[0] == "string" && zP.indexOf(r[0]) === -1);
        case Ce.ACK:
        case Ce.BINARY_ACK:
            return Array.isArray(r)
        }
    }
    destroy() {
        this.reconstructor && (this.reconstructor.finishedReconstruction(),
        this.reconstructor = null)
    }
}
class qP {
    constructor(e) {
        this.packet = e,
        this.buffers = [],
        this.reconPack = e
    }
    takeBinaryData(e) {
        if (this.buffers.push(e),
        this.buffers.length === this.reconPack.attachments) {
            const r = UP(this.reconPack, this.buffers);
            return this.finishedReconstruction(),
            r
        }
        return null
    }
    finishedReconstruction() {
        this.reconPack = null,
        this.buffers = []
    }
}
const WP = Object.freeze(Object.defineProperty({
    __proto__: null,
    Decoder: Rf,
    Encoder: HP,
    get PacketType() {
        return Ce
    },
    protocol: $P
}, Symbol.toStringTag, {
    value: "Module"
}));
function dn(t, e, r) {
    return t.on(e, r),
    function() {
        t.off(e, r)
    }
}
const KP = Object.freeze({
    connect: 1,
    connect_error: 1,
    disconnect: 1,
    disconnecting: 1,
    newListener: 1,
    removeListener: 1
});
class bw extends tt {
    constructor(e, r, i) {
        super(),
        this.connected = !1,
        this.recovered = !1,
        this.receiveBuffer = [],
        this.sendBuffer = [],
        this._queue = [],
        this._queueSeq = 0,
        this.ids = 0,
        this.acks = {},
        this.flags = {},
        this.io = e,
        this.nsp = r,
        i && i.auth && (this.auth = i.auth),
        this._opts = Object.assign({}, i),
        this.io._autoConnect && this.open()
    }
    get disconnected() {
        return !this.connected
    }
    subEvents() {
        if (this.subs)
            return;
        const e = this.io;
        this.subs = [dn(e, "open", this.onopen.bind(this)), dn(e, "packet", this.onpacket.bind(this)), dn(e, "error", this.onerror.bind(this)), dn(e, "close", this.onclose.bind(this))]
    }
    get active() {
        return !!this.subs
    }
    connect() {
        return this.connected ? this : (this.subEvents(),
        this.io._reconnecting || this.io.open(),
        this.io._readyState === "open" && this.onopen(),
        this)
    }
    open() {
        return this.connect()
    }
    send(...e) {
        return e.unshift("message"),
        this.emit.apply(this, e),
        this
    }
    emit(e, ...r) {
        var i, a, u;
        if (KP.hasOwnProperty(e))
            throw new Error('"' + e.toString() + '" is a reserved event name');
        if (r.unshift(e),
        this._opts.retries && !this.flags.fromQueue && !this.flags.volatile)
            return this._addToQueue(r),
            this;
        const c = {
            type: Ce.EVENT,
            data: r
        };
        if (c.options = {},
        c.options.compress = this.flags.compress !== !1,
        typeof r[r.length - 1] == "function") {
            const g = this.ids++
              , y = r.pop();
            this._registerAckCallback(g, y),
            c.id = g
        }
        const f = (a = (i = this.io.engine) === null || i === void 0 ? void 0 : i.transport) === null || a === void 0 ? void 0 : a.writable
          , h = this.connected && !(!((u = this.io.engine) === null || u === void 0) && u._hasPingExpired());
        return this.flags.volatile && !f || (h ? (this.notifyOutgoingListeners(c),
        this.packet(c)) : this.sendBuffer.push(c)),
        this.flags = {},
        this
    }
    _registerAckCallback(e, r) {
        var i;
        const a = (i = this.flags.timeout) !== null && i !== void 0 ? i : this._opts.ackTimeout;
        if (a === void 0) {
            this.acks[e] = r;
            return
        }
        const u = this.io.setTimeoutFn( () => {
            delete this.acks[e];
            for (let f = 0; f < this.sendBuffer.length; f++)
                this.sendBuffer[f].id === e && this.sendBuffer.splice(f, 1);
            r.call(this, new Error("operation has timed out"))
        }
        , a)
          , c = (...f) => {
            this.io.clearTimeoutFn(u),
            r.apply(this, f)
        }
        ;
        c.withError = !0,
        this.acks[e] = c
    }
    emitWithAck(e, ...r) {
        return new Promise( (i, a) => {
            const u = (c, f) => c ? a(c) : i(f);
            u.withError = !0,
            r.push(u),
            this.emit(e, ...r)
        }
        )
    }
    _addToQueue(e) {
        let r;
        typeof e[e.length - 1] == "function" && (r = e.pop());
        const i = {
            id: this._queueSeq++,
            tryCount: 0,
            pending: !1,
            args: e,
            flags: Object.assign({
                fromQueue: !0
            }, this.flags)
        };
        e.push( (a, ...u) => i !== this._queue[0] ? void 0 : (a !== null ? i.tryCount > this._opts.retries && (this._queue.shift(),
        r && r(a)) : (this._queue.shift(),
        r && r(null, ...u)),
        i.pending = !1,
        this._drainQueue())),
        this._queue.push(i),
        this._drainQueue()
    }
    _drainQueue(e=!1) {
        if (!this.connected || this._queue.length === 0)
            return;
        const r = this._queue[0];
        r.pending && !e || (r.pending = !0,
        r.tryCount++,
        this.flags = r.flags,
        this.emit.apply(this, r.args))
    }
    packet(e) {
        e.nsp = this.nsp,
        this.io._packet(e)
    }
    onopen() {
        typeof this.auth == "function" ? this.auth(e => {
            this._sendConnectPacket(e)
        }
        ) : this._sendConnectPacket(this.auth)
    }
    _sendConnectPacket(e) {
        this.packet({
            type: Ce.CONNECT,
            data: this._pid ? Object.assign({
                pid: this._pid,
                offset: this._lastOffset
            }, e) : e
        })
    }
    onerror(e) {
        this.connected || this.emitReserved("connect_error", e)
    }
    onclose(e, r) {
        this.connected = !1,
        delete this.id,
        this.emitReserved("disconnect", e, r),
        this._clearAcks()
    }
    _clearAcks() {
        Object.keys(this.acks).forEach(e => {
            if (!this.sendBuffer.some(i => String(i.id) === e)) {
                const i = this.acks[e];
                delete this.acks[e],
                i.withError && i.call(this, new Error("socket has been disconnected"))
            }
        }
        )
    }
    onpacket(e) {
        if (e.nsp === this.nsp)
            switch (e.type) {
            case Ce.CONNECT:
                e.data && e.data.sid ? this.onconnect(e.data.sid, e.data.pid) : this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
                break;
            case Ce.EVENT:
            case Ce.BINARY_EVENT:
                this.onevent(e);
                break;
            case Ce.ACK:
            case Ce.BINARY_ACK:
                this.onack(e);
                break;
            case Ce.DISCONNECT:
                this.ondisconnect();
                break;
            case Ce.CONNECT_ERROR:
                this.destroy();
                const i = new Error(e.data.message);
                i.data = e.data.data,
                this.emitReserved("connect_error", i);
                break
            }
    }
    onevent(e) {
        const r = e.data || [];
        e.id != null && r.push(this.ack(e.id)),
        this.connected ? this.emitEvent(r) : this.receiveBuffer.push(Object.freeze(r))
    }
    emitEvent(e) {
        if (this._anyListeners && this._anyListeners.length) {
            const r = this._anyListeners.slice();
            for (const i of r)
                i.apply(this, e)
        }
        super.emit.apply(this, e),
        this._pid && e.length && typeof e[e.length - 1] == "string" && (this._lastOffset = e[e.length - 1])
    }
    ack(e) {
        const r = this;
        let i = !1;
        return function(...a) {
            i || (i = !0,
            r.packet({
                type: Ce.ACK,
                id: e,
                data: a
            }))
        }
    }
    onack(e) {
        const r = this.acks[e.id];
        typeof r == "function" && (delete this.acks[e.id],
        r.withError && e.data.unshift(null),
        r.apply(this, e.data))
    }
    onconnect(e, r) {
        this.id = e,
        this.recovered = r && this._pid === r,
        this._pid = r,
        this.connected = !0,
        this.emitBuffered(),
        this.emitReserved("connect"),
        this._drainQueue(!0)
    }
    emitBuffered() {
        this.receiveBuffer.forEach(e => this.emitEvent(e)),
        this.receiveBuffer = [],
        this.sendBuffer.forEach(e => {
            this.notifyOutgoingListeners(e),
            this.packet(e)
        }
        ),
        this.sendBuffer = []
    }
    ondisconnect() {
        this.destroy(),
        this.onclose("io server disconnect")
    }
    destroy() {
        this.subs && (this.subs.forEach(e => e()),
        this.subs = void 0),
        this.io._destroy(this)
    }
    disconnect() {
        return this.connected && this.packet({
            type: Ce.DISCONNECT
        }),
        this.destroy(),
        this.connected && this.onclose("io client disconnect"),
        this
    }
    close() {
        return this.disconnect()
    }
    compress(e) {
        return this.flags.compress = e,
        this
    }
    get volatile() {
        return this.flags.volatile = !0,
        this
    }
    timeout(e) {
        return this.flags.timeout = e,
        this
    }
    onAny(e) {
        return this._anyListeners = this._anyListeners || [],
        this._anyListeners.push(e),
        this
    }
    prependAny(e) {
        return this._anyListeners = this._anyListeners || [],
        this._anyListeners.unshift(e),
        this
    }
    offAny(e) {
        if (!this._anyListeners)
            return this;
        if (e) {
            const r = this._anyListeners;
            for (let i = 0; i < r.length; i++)
                if (e === r[i])
                    return r.splice(i, 1),
                    this
        } else
            this._anyListeners = [];
        return this
    }
    listenersAny() {
        return this._anyListeners || []
    }
    onAnyOutgoing(e) {
        return this._anyOutgoingListeners = this._anyOutgoingListeners || [],
        this._anyOutgoingListeners.push(e),
        this
    }
    prependAnyOutgoing(e) {
        return this._anyOutgoingListeners = this._anyOutgoingListeners || [],
        this._anyOutgoingListeners.unshift(e),
        this
    }
    offAnyOutgoing(e) {
        if (!this._anyOutgoingListeners)
            return this;
        if (e) {
            const r = this._anyOutgoingListeners;
            for (let i = 0; i < r.length; i++)
                if (e === r[i])
                    return r.splice(i, 1),
                    this
        } else
            this._anyOutgoingListeners = [];
        return this
    }
    listenersAnyOutgoing() {
        return this._anyOutgoingListeners || []
    }
    notifyOutgoingListeners(e) {
        if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
            const r = this._anyOutgoingListeners.slice();
            for (const i of r)
                i.apply(this, e.data)
        }
    }
}
function li(t) {
    t = t || {},
    this.ms = t.min || 100,
    this.max = t.max || 1e4,
    this.factor = t.factor || 2,
    this.jitter = t.jitter > 0 && t.jitter <= 1 ? t.jitter : 0,
    this.attempts = 0
}
li.prototype.duration = function() {
    var t = this.ms * Math.pow(this.factor, this.attempts++);
    if (this.jitter) {
        var e = Math.random()
          , r = Math.floor(e * this.jitter * t);
        t = (Math.floor(e * 10) & 1) == 0 ? t - r : t + r
    }
    return Math.min(t, this.max) | 0
}
;
li.prototype.reset = function() {
    this.attempts = 0
}
;
li.prototype.setMin = function(t) {
    this.ms = t
}
;
li.prototype.setMax = function(t) {
    this.max = t
}
;
li.prototype.setJitter = function(t) {
    this.jitter = t
}
;
class Gd extends tt {
    constructor(e, r) {
        var i;
        super(),
        this.nsps = {},
        this.subs = [],
        e && typeof e == "object" && (r = e,
        e = void 0),
        r = r || {},
        r.path = r.path || "/socket.io",
        this.opts = r,
        Ul(this, r),
        this.reconnection(r.reconnection !== !1),
        this.reconnectionAttempts(r.reconnectionAttempts || 1 / 0),
        this.reconnectionDelay(r.reconnectionDelay || 1e3),
        this.reconnectionDelayMax(r.reconnectionDelayMax || 5e3),
        this.randomizationFactor((i = r.randomizationFactor) !== null && i !== void 0 ? i : .5),
        this.backoff = new li({
            min: this.reconnectionDelay(),
            max: this.reconnectionDelayMax(),
            jitter: this.randomizationFactor()
        }),
        this.timeout(r.timeout == null ? 2e4 : r.timeout),
        this._readyState = "closed",
        this.uri = e;
        const a = r.parser || WP;
        this.encoder = new a.Encoder,
        this.decoder = new a.Decoder,
        this._autoConnect = r.autoConnect !== !1,
        this._autoConnect && this.open()
    }
    reconnection(e) {
        return arguments.length ? (this._reconnection = !!e,
        e || (this.skipReconnect = !0),
        this) : this._reconnection
    }
    reconnectionAttempts(e) {
        return e === void 0 ? this._reconnectionAttempts : (this._reconnectionAttempts = e,
        this)
    }
    reconnectionDelay(e) {
        var r;
        return e === void 0 ? this._reconnectionDelay : (this._reconnectionDelay = e,
        (r = this.backoff) === null || r === void 0 || r.setMin(e),
        this)
    }
    randomizationFactor(e) {
        var r;
        return e === void 0 ? this._randomizationFactor : (this._randomizationFactor = e,
        (r = this.backoff) === null || r === void 0 || r.setJitter(e),
        this)
    }
    reconnectionDelayMax(e) {
        var r;
        return e === void 0 ? this._reconnectionDelayMax : (this._reconnectionDelayMax = e,
        (r = this.backoff) === null || r === void 0 || r.setMax(e),
        this)
    }
    timeout(e) {
        return arguments.length ? (this._timeout = e,
        this) : this._timeout
    }
    maybeReconnectOnOpen() {
        !this._reconnecting && this._reconnection && this.backoff.attempts === 0 && this.reconnect()
    }
    open(e) {
        if (~this._readyState.indexOf("open"))
            return this;
        this.engine = new MP(this.uri,this.opts);
        const r = this.engine
          , i = this;
        this._readyState = "opening",
        this.skipReconnect = !1;
        const a = dn(r, "open", function() {
            i.onopen(),
            e && e()
        })
          , u = f => {
            this.cleanup(),
            this._readyState = "closed",
            this.emitReserved("error", f),
            e ? e(f) : this.maybeReconnectOnOpen()
        }
          , c = dn(r, "error", u);
        if (this._timeout !== !1) {
            const f = this._timeout
              , h = this.setTimeoutFn( () => {
                a(),
                u(new Error("timeout")),
                r.close()
            }
            , f);
            this.opts.autoUnref && h.unref(),
            this.subs.push( () => {
                this.clearTimeoutFn(h)
            }
            )
        }
        return this.subs.push(a),
        this.subs.push(c),
        this
    }
    connect(e) {
        return this.open(e)
    }
    onopen() {
        this.cleanup(),
        this._readyState = "open",
        this.emitReserved("open");
        const e = this.engine;
        this.subs.push(dn(e, "ping", this.onping.bind(this)), dn(e, "data", this.ondata.bind(this)), dn(e, "error", this.onerror.bind(this)), dn(e, "close", this.onclose.bind(this)), dn(this.decoder, "decoded", this.ondecoded.bind(this)))
    }
    onping() {
        this.emitReserved("ping")
    }
    ondata(e) {
        try {
            this.decoder.add(e)
        } catch (r) {
            this.onclose("parse error", r)
        }
    }
    ondecoded(e) {
        Bl( () => {
            this.emitReserved("packet", e)
        }
        , this.setTimeoutFn)
    }
    onerror(e) {
        this.emitReserved("error", e)
    }
    socket(e, r) {
        let i = this.nsps[e];
        return i ? this._autoConnect && !i.active && i.connect() : (i = new bw(this,e,r),
        this.nsps[e] = i),
        i
    }
    _destroy(e) {
        const r = Object.keys(this.nsps);
        for (const i of r)
            if (this.nsps[i].active)
                return;
        this._close()
    }
    _packet(e) {
        const r = this.encoder.encode(e);
        for (let i = 0; i < r.length; i++)
            this.engine.write(r[i], e.options)
    }
    cleanup() {
        this.subs.forEach(e => e()),
        this.subs.length = 0,
        this.decoder.destroy()
    }
    _close() {
        this.skipReconnect = !0,
        this._reconnecting = !1,
        this.onclose("forced close")
    }
    disconnect() {
        return this._close()
    }
    onclose(e, r) {
        var i;
        this.cleanup(),
        (i = this.engine) === null || i === void 0 || i.close(),
        this.backoff.reset(),
        this._readyState = "closed",
        this.emitReserved("close", e, r),
        this._reconnection && !this.skipReconnect && this.reconnect()
    }
    reconnect() {
        if (this._reconnecting || this.skipReconnect)
            return this;
        const e = this;
        if (this.backoff.attempts >= this._reconnectionAttempts)
            this.backoff.reset(),
            this.emitReserved("reconnect_failed"),
            this._reconnecting = !1;
        else {
            const r = this.backoff.duration();
            this._reconnecting = !0;
            const i = this.setTimeoutFn( () => {
                e.skipReconnect || (this.emitReserved("reconnect_attempt", e.backoff.attempts),
                !e.skipReconnect && e.open(a => {
                    a ? (e._reconnecting = !1,
                    e.reconnect(),
                    this.emitReserved("reconnect_error", a)) : e.onreconnect()
                }
                ))
            }
            , r);
            this.opts.autoUnref && i.unref(),
            this.subs.push( () => {
                this.clearTimeoutFn(i)
            }
            )
        }
    }
    onreconnect() {
        const e = this.backoff.attempts;
        this._reconnecting = !1,
        this.backoff.reset(),
        this.emitReserved("reconnect", e)
    }
}
const Ji = {};
function pl(t, e) {
    typeof t == "object" && (e = t,
    t = void 0),
    e = e || {};
    const r = LP(t, e.path || "/socket.io")
      , i = r.source
      , a = r.id
      , u = r.path
      , c = Ji[a] && u in Ji[a].nsps
      , f = e.forceNew || e["force new connection"] || e.multiplex === !1 || c;
    let h;
    return f ? h = new Gd(i,e) : (Ji[a] || (Ji[a] = new Gd(i,e)),
    h = Ji[a]),
    r.query && !e.query && (e.query = r.queryKey),
    h.socket(r.path, e)
}
Object.assign(pl, {
    Manager: Gd,
    Socket: bw,
    io: pl,
    connect: pl
});
function py(t, e) {
    var r;
    const i = pl(t.serverUrl, {
        path: t.mountPath,
        transports: t.transports,
        query: {
            app_id: t.appId,
            token: (r = t.token) !== null && r !== void 0 ? r : Tf()
        }
    });
    return i.on("connect", async () => {
        var a;
        return console.log("connect", i.id),
        (a = e.connect) === null || a === void 0 ? void 0 : a.call(e)
    }
    ),
    i.on("update_model", async a => {
        var u;
        return (u = e.update_model) === null || u === void 0 ? void 0 : u.call(e, a)
    }
    ),
    i.on("error", async a => {
        var u;
        return (u = e.error) === null || u === void 0 ? void 0 : u.call(e, a)
    }
    ),
    i.on("connect_error", async a => {
        var u;
        return console.error("connect_error", a),
        (u = e.error) === null || u === void 0 ? void 0 : u.call(e, a)
    }
    ),
    i
}
function QP({config: t}) {
    let e = {
        ...t
    };
    const r = {}
      , i = {
        connect: async () => {
            const E = [];
            Object.keys(r).forEach(S => {
                h(S);
                const b = y(S);
                b == null || b.forEach( ({connect: k}) => {
                    const P = async () => k == null ? void 0 : k();
                    E.push(P())
                }
                )
            }
            ),
            await Promise.all(E)
        }
        ,
        update_model: async E => {
            const b = y(E.room).map(k => {
                var P;
                return (P = k.update_model) === null || P === void 0 ? void 0 : P.call(k, E)
            }
            );
            await Promise.all(b)
        }
        ,
        error: async E => {
            console.error("error", E);
            const S = Object.values(r).flat().map(b => {
                var k;
                return (k = b.error) === null || k === void 0 ? void 0 : k.call(b, E)
            }
            );
            await Promise.all(S)
        }
    };
    let a = py(t, i);
    function u() {
        c()
    }
    function c() {
        a && a.disconnect()
    }
    function f(E) {
        u(),
        e = {
            ...e,
            ...E
        },
        a = py(e, i)
    }
    function h(E) {
        a.emit("join", E)
    }
    function m(E) {
        a.emit("leave", E)
    }
    async function g(E, S) {
        var b;
        const k = JSON.stringify(S);
        return (b = i.update_model) === null || b === void 0 ? void 0 : b.call(i, {
            room: E,
            data: k
        })
    }
    function y(E) {
        return r[E]
    }
    return {
        socket: a,
        subscribeToRoom: (E, S) => (r[E] || (h(E),
        r[E] = []),
        r[E].push(S),
        () => {
            var b, k;
            r[E] = (k = (b = r[E]) === null || b === void 0 ? void 0 : b.filter(P => P !== S)) !== null && k !== void 0 ? k : [],
            r[E].length === 0 && m(E)
        }
        ),
        updateConfig: f,
        updateModel: g,
        disconnect: c
    }
}
const Zi = typeof window < "u" ? window : {
    base44SharedInstances: {}
};
function GP(t, e) {
    return Zi.base44SharedInstances || (Zi.base44SharedInstances = {}),
    Zi.base44SharedInstances[t] || (Zi.base44SharedInstances[t] = {
        instance: e()
    }),
    Zi.base44SharedInstances[t].instance
}
const XP = "__user_heartbeat_event__"
  , YP = "__initialization_event__"
  , JP = "__session_duration_event__"
  , my = "analytics-enable"
  , gy = "base44_analytics_session_id"
  , ZP = {
    enabled: !0,
    maxQueueSize: 1e3,
    throttleTime: 1e3,
    batchSize: 30,
    heartBeatInterval: 60 * 1e3
}
  , e2 = "analytics"
  , Le = GP(e2, () => ({
    requestsQueue: [],
    isProcessing: !1,
    isHeartBeatProcessing: !1,
    wasInitializationTracked: !1,
    sessionContext: null,
    sessionStartTime: null,
    config: {
        ...ZP,
        ...l2()
    }
}))
  , t2 = ({axiosClient: t, serverUrl: e, appId: r, userAuthModule: i}) => {
    var a;
    const {maxQueueSize: u, throttleTime: c, batchSize: f} = Le.config;
    if (!(!((a = Le.config) === null || a === void 0) && a.enabled))
        return {
            track: () => {}
            ,
            cleanup: () => {}
        };
    let h;
    const m = `${e}/api/apps/${r}/analytics/track/batch`
      , g = async j => {
        await t.request({
            method: "POST",
            url: `/apps/${r}/analytics/track/batch`,
            data: {
                events: j
            }
        })
    }
      , y = j => {
        try {
            const N = JSON.stringify({
                events: j
            })
              , B = new Blob([N],{
                type: "application/json"
            });
            return typeof navigator > "u" || N.length > 6e4 || !navigator.sendBeacon(m, B)
        } catch {
            return !1
        }
    }
      , x = async (j, N={}) => {
        if (j.length === 0)
            return;
        const B = await a2(i)
          , K = j.map(o2(B));
        try {
            (!N.isBeacon || !y(K)) && await g(K)
        } catch {}
    }
      , E = () => {
        vy(x, {
            throttleTime: c,
            batchSize: f
        })
    }
      , S = j => {
        if (Le.requestsQueue.length >= u)
            return;
        const N = i2();
        Le.requestsQueue.push({
            ...j,
            ...N
        }),
        E()
    }
      , b = () => {
        vy(x, {
            throttleTime: c,
            batchSize: f
        }),
        h = wy(S),
        r2()
    }
      , k = () => {
        yy(),
        h == null || h(),
        s2(S);
        const j = Le.requestsQueue.splice(0);
        x(j, {
            isBeacon: !0
        })
    }
      , P = () => {
        typeof window > "u" || (document.visibilityState === "hidden" ? k() : document.visibilityState === "visible" && b())
    }
      , F = () => {
        yy(),
        h == null || h(),
        typeof window < "u" && window.removeEventListener("visibilitychange", P)
    }
    ;
    return E(),
    h = wy(S),
    n2(S),
    typeof window < "u" && window.addEventListener("visibilitychange", P),
    {
        track: S,
        cleanup: F
    }
}
;
function yy() {
    Le.isProcessing = !1
}
async function vy(t, e) {
    if (Le.isProcessing)
        return;
    Le.isProcessing = !0;
    const {throttleTime: r=1e3, batchSize: i=30} = e ?? {};
    for (; Le.isProcessing && Le.requestsQueue.length > 0; ) {
        const a = Le.requestsQueue.splice(0, i);
        a.length && await t(a),
        await new Promise(u => setTimeout(u, r))
    }
    Le.isProcessing = !1
}
function wy(t) {
    var e;
    if (Le.isHeartBeatProcessing || ((e = Le.config.heartBeatInterval) !== null && e !== void 0 ? e : 0) < 10)
        return () => {}
        ;
    Le.isHeartBeatProcessing = !0;
    const r = setInterval( () => {
        t({
            eventName: XP
        })
    }
    , Le.config.heartBeatInterval);
    return () => {
        clearInterval(r),
        Le.isHeartBeatProcessing = !1
    }
}
function n2(t) {
    typeof window > "u" || Le.wasInitializationTracked || (Le.wasInitializationTracked = !0,
    t({
        eventName: YP,
        properties: {
            referrer: document == null ? void 0 : document.referrer
        }
    }))
}
function r2() {
    typeof window > "u" || Le.sessionStartTime !== null || (Le.sessionStartTime = new Date().toISOString())
}
function s2(t) {
    if (typeof window > "u" || Le.sessionStartTime === null)
        return;
    const e = new Date().getTime() - new Date(Le.sessionStartTime).getTime();
    Le.sessionStartTime = null,
    t({
        eventName: JP,
        properties: {
            sessionDuration: e
        }
    })
}
function i2() {
    return {
        timestamp: new Date().toISOString(),
        pageUrl: typeof window < "u" ? window.location.pathname : null
    }
}
function o2(t) {
    return e => ({
        event_name: e.eventName,
        properties: e.properties,
        timestamp: e.timestamp,
        page_url: e.pageUrl,
        ...t
    })
}
let id = null;
async function a2(t) {
    if (!Le.sessionContext) {
        if (!id) {
            const e = u2();
            id = t.me().then(r => ({
                user_id: r.id,
                session_id: e
            })).catch( () => ({
                user_id: null,
                session_id: e
            }))
        }
        Le.sessionContext = await id
    }
    return Le.sessionContext
}
function l2() {
    if (typeof window > "u")
        return;
    const e = new URLSearchParams(window.location.search).get(my);
    if (e == null || !e.length)
        return;
    const r = new URLSearchParams(window.location.search);
    r.delete(my);
    const i = window.location.pathname + (r.toString() ? "?" + r.toString() : "");
    return window.history.replaceState({}, "", i),
    {
        enabled: e === "true"
    }
}
function u2() {
    if (typeof window > "u")
        return ed();
    try {
        const t = localStorage.getItem(gy);
        if (!t) {
            const e = ed();
            return localStorage.setItem(gy, e),
            e
        }
        return t
    } catch {
        return ed()
    }
}
function c2(t) {
    const {serverUrl: e="https://base44.app", appId: r, token: i, serviceToken: a, requiresAuth: u=!1, appBaseUrl: c, options: f, functionsVersion: h, headers: m} = t
      , g = {
        serverUrl: e,
        mountPath: "/ws-user-apps/socket.io/",
        transports: ["websocket"],
        appId: r,
        token: i
    };
    let y = null;
    const x = () => (y || (y = QP({
        config: g
    })),
    y)
      , E = {
        ...m,
        "X-App-Id": String(r)
    }
      , S = h ? {
        ...E,
        "Base44-Functions-Version": h
    } : E
      , b = no({
        baseURL: `${e}/api`,
        headers: E,
        token: i,
        onError: f == null ? void 0 : f.onError
    })
      , k = no({
        baseURL: `${e}/api`,
        headers: S,
        token: i,
        interceptResponses: !1,
        onError: f == null ? void 0 : f.onError
    })
      , P = no({
        baseURL: `${e}/api`,
        headers: E,
        token: a,
        onError: f == null ? void 0 : f.onError
    })
      , F = no({
        baseURL: `${e}/api`,
        headers: S,
        token: a,
        interceptResponses: !1
    })
      , j = XC(b, k, r, {
        appBaseUrl: c,
        serverUrl: e
    })
      , N = {
        entities: sy({
            axios: b,
            appId: r,
            getSocket: x
        }),
        integrations: iy(b, r),
        auth: j,
        functions: oy(k, r),
        agents: ay({
            axios: b,
            getSocket: x,
            appId: r,
            serverUrl: e,
            token: i
        }),
        appLogs: ly(b, r),
        users: eP(b, r),
        analytics: t2({
            axiosClient: b,
            serverUrl: e,
            appId: r,
            userAuthModule: j
        }),
        cleanup: () => {
            N.analytics.cleanup(),
            y && y.disconnect()
        }
    }
      , B = {
        entities: sy({
            axios: P,
            appId: r,
            getSocket: x
        }),
        integrations: iy(P, r),
        sso: YC(P, r, i),
        connectors: JC(P, r),
        functions: oy(F, r),
        agents: ay({
            axios: P,
            getSocket: x,
            appId: r,
            serverUrl: e,
            token: i
        }),
        appLogs: ly(P, r),
        cleanup: () => {
            y && y.disconnect()
        }
    };
    if (typeof window < "u") {
        const Q = i || Tf();
        Q && N.auth.setToken(Q)
    }
    return u && typeof window < "u" && setTimeout(async () => {
        try {
            await N.auth.isAuthenticated() || N.auth.redirectToLogin(window.location.href)
        } catch (Q) {
            console.error("Authentication check failed:", Q),
            N.auth.redirectToLogin(window.location.href)
        }
    }
    , 0),
    {
        ...N,
        setToken(Q) {
            N.auth.setToken(Q),
            y && y.updateConfig({
                token: Q
            }),
            g.token = Q
        },
        getConfig() {
            return {
                serverUrl: e,
                appId: r,
                requiresAuth: u
            }
        },
        get asServiceRole() {
            if (!a)
                throw new Error("Service token is required to use asServiceRole. Please provide a serviceToken when creating the client.");
            return B
        }
    }
}
const kw = typeof window > "u"
  , d2 = kw ? {
    localStorage: new Map
} : window
  , uo = d2.localStorage
  , f2 = t => t.replace(/([A-Z])/g, "_$1").toLowerCase()
  , js = (t, {defaultValue: e=void 0, removeFromUrl: r=!1}={}) => {
    if (kw)
        return e;
    const i = `base44_${f2(t)}`
      , a = new URLSearchParams(window.location.search)
      , u = a.get(t);
    if (r) {
        a.delete(t);
        const f = `${window.location.pathname}${a.toString() ? `?${a.toString()}` : ""}${window.location.hash}`;
        window.history.replaceState({}, document.title, f)
    }
    if (u)
        return uo.setItem(i, u),
        u;
    if (e)
        return uo.setItem(i, e),
        e;
    const c = uo.getItem(i);
    return c || null
}
  , h2 = () => (js("clear_access_token") === "true" && (uo.removeItem("base44_access_token"),
uo.removeItem("token")),
{
    appId: js("app_id", {
        defaultValue: "69753a16b454348fdca562c6"
    }),
    token: js("access_token", {
        removeFromUrl: !0
    }),
    fromUrl: js("from_url", {
        defaultValue: window.location.href
    }),
    functionsVersion: js("functions_version", {
        defaultValue: "prod"
    }),
    appBaseUrl: js("app_base_url", {
        defaultValue: void 0
    })
})
  , so = {
    ...h2()
}
  , {appId: p2, token: m2, functionsVersion: g2, appBaseUrl: y2} = so
  , Ms = c2({
    appId: p2,
    token: m2,
    functionsVersion: g2,
    serverUrl: "",
    requiresAuth: !1,
    appBaseUrl: y2
})
  , Ew = O.createContext()
  , v2 = ({children: t}) => {
    const [e,r] = O.useState(null)
      , [i,a] = O.useState(!1)
      , [u,c] = O.useState(!0)
      , [f,h] = O.useState(!0)
      , [m,g] = O.useState(null)
      , [y,x] = O.useState(null);
    O.useEffect( () => {
        E()
    }
    , []);
    const E = async () => {
        var P, F;
        try {
            h(!0),
            g(null);
            const j = no({
                baseURL: "/api/apps/public",
                headers: {
                    "X-App-Id": so.appId
                },
                token: so.token,
                interceptResponses: !0
            });
            try {
                const N = await j.get(`/prod/public-settings/by-id/${so.appId}`);
                x(N),
                so.token ? await S() : (c(!1),
                a(!1)),
                h(!1)
            } catch (N) {
                if (console.error("App state check failed:", N),
                N.status === 403 && ((F = (P = N.data) == null ? void 0 : P.extra_data) != null && F.reason)) {
                    const B = N.data.extra_data.reason;
                    g(B === "auth_required" ? {
                        type: "auth_required",
                        message: "Authentication required"
                    } : B === "user_not_registered" ? {
                        type: "user_not_registered",
                        message: "User not registered for this app"
                    } : {
                        type: B,
                        message: N.message
                    })
                } else
                    g({
                        type: "unknown",
                        message: N.message || "Failed to load app"
                    });
                h(!1),
                c(!1)
            }
        } catch (j) {
            console.error("Unexpected error:", j),
            g({
                type: "unknown",
                message: j.message || "An unexpected error occurred"
            }),
            h(!1),
            c(!1)
        }
    }
      , S = async () => {
        try {
            c(!0);
            const P = await Ms.auth.me();
            r(P),
            a(!0),
            c(!1)
        } catch (P) {
            console.error("User auth check failed:", P),
            c(!1),
            a(!1),
            (P.status === 401 || P.status === 403) && g({
                type: "auth_required",
                message: "Authentication required"
            })
        }
    }
      , b = (P=!0) => {
        r(null),
        a(!1),
        P ? Ms.auth.logout(window.location.href) : Ms.auth.logout()
    }
      , k = () => {
        Ms.auth.redirectToLogin(window.location.href)
    }
    ;
    return w.jsx(Ew.Provider, {
        value: {
            user: e,
            isAuthenticated: i,
            isLoadingAuth: u,
            isLoadingPublicSettings: f,
            authError: m,
            appPublicSettings: y,
            logout: b,
            navigateToLogin: k,
            checkAppState: E
        },
        children: t
    })
}
  , Tw = () => {
    const t = O.useContext(Ew);
    if (!t)
        throw new Error("useAuth must be used within an AuthProvider");
    return t
}
  , zl = O.createContext(null);
function Nf(t) {
    const e = O.useRef(null);
    return e.current === null && (e.current = t()),
    e.current
}
const Of = O.createContext({
    transformPagePoint: t => t,
    isStatic: !1,
    reducedMotion: "never"
});
class w2 extends O.Component {
    getSnapshotBeforeUpdate(e) {
        const r = this.props.childRef.current;
        if (r && e.isPresent && !this.props.isPresent) {
            const i = this.props.sizeRef.current;
            i.height = r.offsetHeight || 0,
            i.width = r.offsetWidth || 0,
            i.top = r.offsetTop,
            i.left = r.offsetLeft
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}
function x2({children: t, isPresent: e}) {
    const r = O.useId()
      , i = O.useRef(null)
      , a = O.useRef({
        width: 0,
        height: 0,
        top: 0,
        left: 0
    })
      , {nonce: u} = O.useContext(Of);
    return O.useInsertionEffect( () => {
        const {width: c, height: f, top: h, left: m} = a.current;
        if (e || !i.current || !c || !f)
            return;
        i.current.dataset.motionPopId = r;
        const g = document.createElement("style");
        return u && (g.nonce = u),
        document.head.appendChild(g),
        g.sheet && g.sheet.insertRule(`
          [data-motion-pop-id="${r}"] {
            position: absolute !important;
            width: ${c}px !important;
            height: ${f}px !important;
            top: ${h}px !important;
            left: ${m}px !important;
          }
        `),
        () => {
            document.head.removeChild(g)
        }
    }
    , [e]),
    w.jsx(w2, {
        isPresent: e,
        childRef: i,
        sizeRef: a,
        children: O.cloneElement(t, {
            ref: i
        })
    })
}
const S2 = ({children: t, initial: e, isPresent: r, onExitComplete: i, custom: a, presenceAffectsLayout: u, mode: c}) => {
    const f = Nf(b2)
      , h = O.useId()
      , m = O.useCallback(y => {
        f.set(y, !0);
        for (const x of f.values())
            if (!x)
                return;
        i && i()
    }
    , [f, i])
      , g = O.useMemo( () => ({
        id: h,
        initial: e,
        isPresent: r,
        custom: a,
        onExitComplete: m,
        register: y => (f.set(y, !1),
        () => f.delete(y))
    }), u ? [Math.random(), m] : [r, m]);
    return O.useMemo( () => {
        f.forEach( (y, x) => f.set(x, !1))
    }
    , [r]),
    O.useEffect( () => {
        !r && !f.size && i && i()
    }
    , [r]),
    c === "popLayout" && (t = w.jsx(x2, {
        isPresent: r,
        children: t
    })),
    w.jsx(zl.Provider, {
        value: g,
        children: t
    })
}
;
function b2() {
    return new Map
}
const jf = O.createContext({})
  , Ut = t => t;
let Cw = Ut;
function Mf(t) {
    let e;
    return () => (e === void 0 && (e = t()),
    e)
}
const ti = (t, e, r) => {
    const i = e - t;
    return i === 0 ? 1 : (r - t) / i
}
  , Bn = t => t * 1e3
  , Un = t => t / 1e3
  , tl = t => t.key || "";
function xy(t) {
    const e = [];
    return O.Children.forEach(t, r => {
        O.isValidElement(r) && e.push(r)
    }
    ),
    e
}
const Lf = typeof window < "u"
  , Pw = Lf ? O.useLayoutEffect : O.useEffect
  , kn = ({children: t, exitBeforeEnter: e, custom: r, initial: i=!0, onExitComplete: a, presenceAffectsLayout: u=!0, mode: c="sync"}) => {
    const f = O.useMemo( () => xy(t), [t])
      , h = f.map(tl)
      , m = O.useRef(!0)
      , g = O.useRef(f)
      , y = Nf( () => new Map)
      , [x,E] = O.useState(f)
      , [S,b] = O.useState(f);
    Pw( () => {
        m.current = !1,
        g.current = f;
        for (let F = 0; F < S.length; F++) {
            const j = tl(S[F]);
            h.includes(j) ? y.delete(j) : y.get(j) !== !0 && y.set(j, !1)
        }
    }
    , [S, h.length, h.join("-")]);
    const k = [];
    if (f !== x) {
        let F = [...f];
        for (let j = 0; j < S.length; j++) {
            const N = S[j]
              , B = tl(N);
            h.includes(B) || (F.splice(j, 0, N),
            k.push(N))
        }
        c === "wait" && k.length && (F = k),
        b(xy(F)),
        E(f);
        return
    }
    const {forceRender: P} = O.useContext(jf);
    return w.jsx(w.Fragment, {
        children: S.map(F => {
            const j = tl(F)
              , N = f === S || h.includes(j)
              , B = () => {
                if (y.has(j))
                    y.set(j, !0);
                else
                    return;
                let K = !0;
                y.forEach(Q => {
                    Q || (K = !1)
                }
                ),
                K && (P == null || P(),
                b(g.current),
                a && a())
            }
            ;
            return w.jsx(S2, {
                isPresent: N,
                initial: !m.current || i ? void 0 : !1,
                custom: N ? void 0 : r,
                presenceAffectsLayout: u,
                mode: c,
                onExitComplete: N ? void 0 : B,
                children: F
            }, j)
        }
        )
    })
}
  , k2 = {
    useManualTiming: !1
};
function E2(t) {
    let e = new Set
      , r = new Set
      , i = !1
      , a = !1;
    const u = new WeakSet;
    let c = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    };
    function f(m) {
        u.has(m) && (h.schedule(m),
        t()),
        m(c)
    }
    const h = {
        schedule: (m, g=!1, y=!1) => {
            const E = y && i ? e : r;
            return g && u.add(m),
            E.has(m) || E.add(m),
            m
        }
        ,
        cancel: m => {
            r.delete(m),
            u.delete(m)
        }
        ,
        process: m => {
            if (c = m,
            i) {
                a = !0;
                return
            }
            i = !0,
            [e,r] = [r, e],
            e.forEach(f),
            e.clear(),
            i = !1,
            a && (a = !1,
            h.process(m))
        }
    };
    return h
}
const nl = ["read", "resolveKeyframes", "update", "preRender", "render", "postRender"]
  , T2 = 40;
function _w(t, e) {
    let r = !1
      , i = !0;
    const a = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , u = () => r = !0
      , c = nl.reduce( (P, F) => (P[F] = E2(u),
    P), {})
      , {read: f, resolveKeyframes: h, update: m, preRender: g, render: y, postRender: x} = c
      , E = () => {
        const P = performance.now();
        r = !1,
        a.delta = i ? 1e3 / 60 : Math.max(Math.min(P - a.timestamp, T2), 1),
        a.timestamp = P,
        a.isProcessing = !0,
        f.process(a),
        h.process(a),
        m.process(a),
        g.process(a),
        y.process(a),
        x.process(a),
        a.isProcessing = !1,
        r && e && (i = !1,
        t(E))
    }
      , S = () => {
        r = !0,
        i = !0,
        a.isProcessing || t(E)
    }
    ;
    return {
        schedule: nl.reduce( (P, F) => {
            const j = c[F];
            return P[F] = (N, B=!1, K=!1) => (r || S(),
            j.schedule(N, B, K)),
            P
        }
        , {}),
        cancel: P => {
            for (let F = 0; F < nl.length; F++)
                c[nl[F]].cancel(P)
        }
        ,
        state: a,
        steps: c
    }
}
const {schedule: Be, cancel: kr, state: ht, steps: od} = _w(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Ut, !0)
  , Aw = O.createContext({
    strict: !1
})
  , Sy = {
    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
}
  , ni = {};
for (const t in Sy)
    ni[t] = {
        isEnabled: e => Sy[t].some(r => !!e[r])
    };
function C2(t) {
    for (const e in t)
        ni[e] = {
            ...ni[e],
            ...t[e]
        }
}
const P2 = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);
function El(t) {
    return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || P2.has(t)
}
let Rw = t => !El(t);
function _2(t) {
    t && (Rw = e => e.startsWith("on") ? !El(e) : t(e))
}
try {
    _2(require("@emotion/is-prop-valid").default)
} catch {}
function A2(t, e, r) {
    const i = {};
    for (const a in t)
        a === "values" && typeof t.values == "object" || (Rw(a) || r === !0 && El(a) || !e && !El(a) || t.draggable && a.startsWith("onDrag")) && (i[a] = t[a]);
    return i
}
function R2(t) {
    if (typeof Proxy > "u")
        return t;
    const e = new Map
      , r = (...i) => t(...i);
    return new Proxy(r,{
        get: (i, a) => a === "create" ? t : (e.has(a) || e.set(a, t(a)),
        e.get(a))
    })
}
const $l = O.createContext({});
function yo(t) {
    return typeof t == "string" || Array.isArray(t)
}
function Hl(t) {
    return t !== null && typeof t == "object" && typeof t.start == "function"
}
const Df = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"]
  , Ff = ["initial", ...Df];
function ql(t) {
    return Hl(t.animate) || Ff.some(e => yo(t[e]))
}
function Nw(t) {
    return !!(ql(t) || t.variants)
}
function N2(t, e) {
    if (ql(t)) {
        const {initial: r, animate: i} = t;
        return {
            initial: r === !1 || yo(r) ? r : void 0,
            animate: yo(i) ? i : void 0
        }
    }
    return t.inherit !== !1 ? e : {}
}
function O2(t) {
    const {initial: e, animate: r} = N2(t, O.useContext($l));
    return O.useMemo( () => ({
        initial: e,
        animate: r
    }), [by(e), by(r)])
}
function by(t) {
    return Array.isArray(t) ? t.join(" ") : t
}
const j2 = Symbol.for("motionComponentSymbol");
function Ls(t) {
    return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current")
}
function M2(t, e, r) {
    return O.useCallback(i => {
        i && t.mount && t.mount(i),
        e && (i ? e.mount(i) : e.unmount()),
        r && (typeof r == "function" ? r(i) : Ls(r) && (r.current = i))
    }
    , [e])
}
const If = t => t.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase()
  , L2 = "framerAppearId"
  , Ow = "data-" + If(L2)
  , {schedule: Vf} = _w(queueMicrotask, !1)
  , jw = O.createContext({});
function D2(t, e, r, i, a) {
    var u, c;
    const {visualElement: f} = O.useContext($l)
      , h = O.useContext(Aw)
      , m = O.useContext(zl)
      , g = O.useContext(Of).reducedMotion
      , y = O.useRef(null);
    i = i || h.renderer,
    !y.current && i && (y.current = i(t, {
        visualState: e,
        parent: f,
        props: r,
        presenceContext: m,
        blockInitialAnimation: m ? m.initial === !1 : !1,
        reducedMotionConfig: g
    }));
    const x = y.current
      , E = O.useContext(jw);
    x && !x.projection && a && (x.type === "html" || x.type === "svg") && F2(y.current, r, a, E);
    const S = O.useRef(!1);
    O.useInsertionEffect( () => {
        x && S.current && x.update(r, m)
    }
    );
    const b = r[Ow]
      , k = O.useRef(!!b && !(!((u = window.MotionHandoffIsComplete) === null || u === void 0) && u.call(window, b)) && ((c = window.MotionHasOptimisedAnimation) === null || c === void 0 ? void 0 : c.call(window, b)));
    return Pw( () => {
        x && (S.current = !0,
        window.MotionIsMounted = !0,
        x.updateFeatures(),
        Vf.render(x.render),
        k.current && x.animationState && x.animationState.animateChanges())
    }
    ),
    O.useEffect( () => {
        x && (!k.current && x.animationState && x.animationState.animateChanges(),
        k.current && (queueMicrotask( () => {
            var P;
            (P = window.MotionHandoffMarkAsComplete) === null || P === void 0 || P.call(window, b)
        }
        ),
        k.current = !1))
    }
    ),
    x
}
function F2(t, e, r, i) {
    const {layoutId: a, layout: u, drag: c, dragConstraints: f, layoutScroll: h, layoutRoot: m} = e;
    t.projection = new r(t.latestValues,e["data-framer-portal-id"] ? void 0 : Mw(t.parent)),
    t.projection.setOptions({
        layoutId: a,
        layout: u,
        alwaysMeasureLayout: !!c || f && Ls(f),
        visualElement: t,
        animationType: typeof u == "string" ? u : "both",
        initialPromotionConfig: i,
        layoutScroll: h,
        layoutRoot: m
    })
}
function Mw(t) {
    if (t)
        return t.options.allowProjection !== !1 ? t.projection : Mw(t.parent)
}
function I2({preloadedFeatures: t, createVisualElement: e, useRender: r, useVisualState: i, Component: a}) {
    var u, c;
    t && C2(t);
    function f(m, g) {
        let y;
        const x = {
            ...O.useContext(Of),
            ...m,
            layoutId: V2(m)
        }
          , {isStatic: E} = x
          , S = O2(m)
          , b = i(m, E);
        if (!E && Lf) {
            B2();
            const k = U2(x);
            y = k.MeasureLayout,
            S.visualElement = D2(a, b, x, e, k.ProjectionNode)
        }
        return w.jsxs($l.Provider, {
            value: S,
            children: [y && S.visualElement ? w.jsx(y, {
                visualElement: S.visualElement,
                ...x
            }) : null, r(a, m, M2(b, S.visualElement, g), b, E, S.visualElement)]
        })
    }
    f.displayName = `motion.${typeof a == "string" ? a : `create(${(c = (u = a.displayName) !== null && u !== void 0 ? u : a.name) !== null && c !== void 0 ? c : ""})`}`;
    const h = O.forwardRef(f);
    return h[j2] = a,
    h
}
function V2({layoutId: t}) {
    const e = O.useContext(jf).id;
    return e && t !== void 0 ? e + "-" + t : t
}
function B2(t, e) {
    O.useContext(Aw).strict
}
function U2(t) {
    const {drag: e, layout: r} = ni;
    if (!e && !r)
        return {};
    const i = {
        ...e,
        ...r
    };
    return {
        MeasureLayout: e != null && e.isEnabled(t) || r != null && r.isEnabled(t) ? i.MeasureLayout : void 0,
        ProjectionNode: i.ProjectionNode
    }
}
const z2 = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function Bf(t) {
    return typeof t != "string" || t.includes("-") ? !1 : !!(z2.indexOf(t) > -1 || /[A-Z]/u.test(t))
}
function Lw(t, {style: e, vars: r}, i, a) {
    Object.assign(t.style, e, a && a.getProjectionStyles(i));
    for (const u in r)
        t.style.setProperty(u, r[u])
}
const Dw = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);
function Fw(t, e, r, i) {
    Lw(t, e, void 0, i);
    for (const a in e.attrs)
        t.setAttribute(Dw.has(a) ? a : If(a), e.attrs[a])
}
const St = t => !!(t && t.getVelocity)
  , Tl = {};
function $2(t) {
    Object.assign(Tl, t)
}
const jo = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"]
  , os = new Set(jo);
function Iw(t, {layout: e, layoutId: r}) {
    return os.has(t) || t.startsWith("origin") || (e || r !== void 0) && (!!Tl[t] || t === "opacity")
}
function Uf(t, e, r) {
    var i;
    const {style: a} = t
      , u = {};
    for (const c in a)
        (St(a[c]) || e.style && St(e.style[c]) || Iw(c, t) || ((i = r == null ? void 0 : r.getValue(c)) === null || i === void 0 ? void 0 : i.liveStyle) !== void 0) && (u[c] = a[c]);
    return u
}
function Vw(t, e, r) {
    const i = Uf(t, e, r);
    for (const a in t)
        if (St(t[a]) || St(e[a])) {
            const u = jo.indexOf(a) !== -1 ? "attr" + a.charAt(0).toUpperCase() + a.substring(1) : a;
            i[u] = t[a]
        }
    return i
}
function ky(t) {
    const e = [{}, {}];
    return t == null || t.values.forEach( (r, i) => {
        e[0][i] = r.get(),
        e[1][i] = r.getVelocity()
    }
    ),
    e
}
function zf(t, e, r, i) {
    if (typeof e == "function") {
        const [a,u] = ky(i);
        e = e(r !== void 0 ? r : t.custom, a, u)
    }
    if (typeof e == "string" && (e = t.variants && t.variants[e]),
    typeof e == "function") {
        const [a,u] = ky(i);
        e = e(r !== void 0 ? r : t.custom, a, u)
    }
    return e
}
const Xd = t => Array.isArray(t)
  , H2 = t => !!(t && typeof t == "object" && t.mix && t.toValue)
  , q2 = t => Xd(t) ? t[t.length - 1] || 0 : t;
function ml(t) {
    const e = St(t) ? t.get() : t;
    return H2(e) ? e.toValue() : e
}
function W2({scrapeMotionValuesFromProps: t, createRenderState: e, onMount: r}, i, a, u) {
    const c = {
        latestValues: K2(i, a, u, t),
        renderState: e()
    };
    return r && (c.mount = f => r(i, f, c)),
    c
}
const Bw = t => (e, r) => {
    const i = O.useContext($l)
      , a = O.useContext(zl)
      , u = () => W2(t, e, i, a);
    return r ? u() : Nf(u)
}
;
function K2(t, e, r, i) {
    const a = {}
      , u = i(t, {});
    for (const x in u)
        a[x] = ml(u[x]);
    let {initial: c, animate: f} = t;
    const h = ql(t)
      , m = Nw(t);
    e && m && !h && t.inherit !== !1 && (c === void 0 && (c = e.initial),
    f === void 0 && (f = e.animate));
    let g = r ? r.initial === !1 : !1;
    g = g || c === !1;
    const y = g ? f : c;
    if (y && typeof y != "boolean" && !Hl(y)) {
        const x = Array.isArray(y) ? y : [y];
        for (let E = 0; E < x.length; E++) {
            const S = zf(t, x[E]);
            if (S) {
                const {transitionEnd: b, transition: k, ...P} = S;
                for (const F in P) {
                    let j = P[F];
                    if (Array.isArray(j)) {
                        const N = g ? j.length - 1 : 0;
                        j = j[N]
                    }
                    j !== null && (a[F] = j)
                }
                for (const F in b)
                    a[F] = b[F]
            }
        }
    }
    return a
}
const $f = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
})
  , Uw = () => ({
    ...$f(),
    attrs: {}
})
  , zw = (t, e) => e && typeof t == "number" ? e.transform(t) : t
  , zn = (t, e, r) => r > e ? e : r < t ? t : r
  , ui = {
    test: t => typeof t == "number",
    parse: parseFloat,
    transform: t => t
}
  , vo = {
    ...ui,
    transform: t => zn(0, 1, t)
}
  , rl = {
    ...ui,
    default: 1
}
  , Mo = t => ({
    test: e => typeof e == "string" && e.endsWith(t) && e.split(" ").length === 1,
    parse: parseFloat,
    transform: e => `${e}${t}`
})
  , dr = Mo("deg")
  , En = Mo("%")
  , fe = Mo("px")
  , Q2 = Mo("vh")
  , G2 = Mo("vw")
  , Ey = {
    ...En,
    parse: t => En.parse(t) / 100,
    transform: t => En.transform(t * 100)
}
  , X2 = {
    borderWidth: fe,
    borderTopWidth: fe,
    borderRightWidth: fe,
    borderBottomWidth: fe,
    borderLeftWidth: fe,
    borderRadius: fe,
    radius: fe,
    borderTopLeftRadius: fe,
    borderTopRightRadius: fe,
    borderBottomRightRadius: fe,
    borderBottomLeftRadius: fe,
    width: fe,
    maxWidth: fe,
    height: fe,
    maxHeight: fe,
    top: fe,
    right: fe,
    bottom: fe,
    left: fe,
    padding: fe,
    paddingTop: fe,
    paddingRight: fe,
    paddingBottom: fe,
    paddingLeft: fe,
    margin: fe,
    marginTop: fe,
    marginRight: fe,
    marginBottom: fe,
    marginLeft: fe,
    backgroundPositionX: fe,
    backgroundPositionY: fe
}
  , Y2 = {
    rotate: dr,
    rotateX: dr,
    rotateY: dr,
    rotateZ: dr,
    scale: rl,
    scaleX: rl,
    scaleY: rl,
    scaleZ: rl,
    skew: dr,
    skewX: dr,
    skewY: dr,
    distance: fe,
    translateX: fe,
    translateY: fe,
    translateZ: fe,
    x: fe,
    y: fe,
    z: fe,
    perspective: fe,
    transformPerspective: fe,
    opacity: vo,
    originX: Ey,
    originY: Ey,
    originZ: fe
}
  , Ty = {
    ...ui,
    transform: Math.round
}
  , Hf = {
    ...X2,
    ...Y2,
    zIndex: Ty,
    size: fe,
    fillOpacity: vo,
    strokeOpacity: vo,
    numOctaves: Ty
}
  , J2 = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
}
  , Z2 = jo.length;
function e_(t, e, r) {
    let i = ""
      , a = !0;
    for (let u = 0; u < Z2; u++) {
        const c = jo[u]
          , f = t[c];
        if (f === void 0)
            continue;
        let h = !0;
        if (typeof f == "number" ? h = f === (c.startsWith("scale") ? 1 : 0) : h = parseFloat(f) === 0,
        !h || r) {
            const m = zw(f, Hf[c]);
            if (!h) {
                a = !1;
                const g = J2[c] || c;
                i += `${g}(${m}) `
            }
            r && (e[c] = m)
        }
    }
    return i = i.trim(),
    r ? i = r(e, a ? "" : i) : a && (i = "none"),
    i
}
const $w = t => e => typeof e == "string" && e.startsWith(t)
  , Hw = $w("--")
  , t_ = $w("var(--")
  , qf = t => t_(t) ? n_.test(t.split("/*")[0].trim()) : !1
  , n_ = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Wf(t, e, r) {
    const {style: i, vars: a, transformOrigin: u} = t;
    let c = !1
      , f = !1;
    for (const h in e) {
        const m = e[h];
        if (os.has(h)) {
            c = !0;
            continue
        } else if (Hw(h)) {
            a[h] = m;
            continue
        } else {
            const g = zw(m, Hf[h]);
            h.startsWith("origin") ? (f = !0,
            u[h] = g) : i[h] = g
        }
    }
    if (e.transform || (c || r ? i.transform = e_(e, t.transform, r) : i.transform && (i.transform = "none")),
    f) {
        const {originX: h="50%", originY: m="50%", originZ: g=0} = u;
        i.transformOrigin = `${h} ${m} ${g}`
    }
}
function Cy(t, e, r) {
    return typeof t == "string" ? t : fe.transform(e + r * t)
}
function r_(t, e, r) {
    const i = Cy(e, t.x, t.width)
      , a = Cy(r, t.y, t.height);
    return `${i} ${a}`
}
const s_ = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
}
  , i_ = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
function o_(t, e, r=1, i=0, a=!0) {
    t.pathLength = 1;
    const u = a ? s_ : i_;
    t[u.offset] = fe.transform(-i);
    const c = fe.transform(e)
      , f = fe.transform(r);
    t[u.array] = `${c} ${f}`
}
function Kf(t, {attrX: e, attrY: r, attrScale: i, originX: a, originY: u, pathLength: c, pathSpacing: f=1, pathOffset: h=0, ...m}, g, y) {
    if (Wf(t, m, y),
    g) {
        t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
        return
    }
    t.attrs = t.style,
    t.style = {};
    const {attrs: x, style: E, dimensions: S} = t;
    x.transform && (S && (E.transform = x.transform),
    delete x.transform),
    S && (a !== void 0 || u !== void 0 || E.transform) && (E.transformOrigin = r_(S, a !== void 0 ? a : .5, u !== void 0 ? u : .5)),
    e !== void 0 && (x.x = e),
    r !== void 0 && (x.y = r),
    i !== void 0 && (x.scale = i),
    c !== void 0 && o_(x, c, f, h, !1)
}
const Qf = t => typeof t == "string" && t.toLowerCase() === "svg"
  , a_ = {
    useVisualState: Bw({
        scrapeMotionValuesFromProps: Vw,
        createRenderState: Uw,
        onMount: (t, e, {renderState: r, latestValues: i}) => {
            Be.read( () => {
                try {
                    r.dimensions = typeof e.getBBox == "function" ? e.getBBox() : e.getBoundingClientRect()
                } catch {
                    r.dimensions = {
                        x: 0,
                        y: 0,
                        width: 0,
                        height: 0
                    }
                }
            }
            ),
            Be.render( () => {
                Kf(r, i, Qf(e.tagName), t.transformTemplate),
                Fw(e, r)
            }
            )
        }
    })
}
  , l_ = {
    useVisualState: Bw({
        scrapeMotionValuesFromProps: Uf,
        createRenderState: $f
    })
};
function qw(t, e, r) {
    for (const i in e)
        !St(e[i]) && !Iw(i, r) && (t[i] = e[i])
}
function u_({transformTemplate: t}, e) {
    return O.useMemo( () => {
        const r = $f();
        return Wf(r, e, t),
        Object.assign({}, r.vars, r.style)
    }
    , [e])
}
function c_(t, e) {
    const r = t.style || {}
      , i = {};
    return qw(i, r, t),
    Object.assign(i, u_(t, e)),
    i
}
function d_(t, e) {
    const r = {}
      , i = c_(t, e);
    return t.drag && t.dragListener !== !1 && (r.draggable = !1,
    i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none",
    i.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`),
    t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (r.tabIndex = 0),
    r.style = i,
    r
}
function f_(t, e, r, i) {
    const a = O.useMemo( () => {
        const u = Uw();
        return Kf(u, e, Qf(i), t.transformTemplate),
        {
            ...u.attrs,
            style: {
                ...u.style
            }
        }
    }
    , [e]);
    if (t.style) {
        const u = {};
        qw(u, t.style, t),
        a.style = {
            ...u,
            ...a.style
        }
    }
    return a
}
function h_(t=!1) {
    return (r, i, a, {latestValues: u}, c) => {
        const h = (Bf(r) ? f_ : d_)(i, u, c, r)
          , m = A2(i, typeof r == "string", t)
          , g = r !== O.Fragment ? {
            ...m,
            ...h,
            ref: a
        } : {}
          , {children: y} = i
          , x = O.useMemo( () => St(y) ? y.get() : y, [y]);
        return O.createElement(r, {
            ...g,
            children: x
        })
    }
}
function p_(t, e) {
    return function(i, {forwardMotionProps: a}={
        forwardMotionProps: !1
    }) {
        const c = {
            ...Bf(i) ? a_ : l_,
            preloadedFeatures: t,
            useRender: h_(a),
            createVisualElement: e,
            Component: i
        };
        return I2(c)
    }
}
function Ww(t, e) {
    if (!Array.isArray(e))
        return !1;
    const r = e.length;
    if (r !== t.length)
        return !1;
    for (let i = 0; i < r; i++)
        if (e[i] !== t[i])
            return !1;
    return !0
}
function Wl(t, e, r) {
    const i = t.getProps();
    return zf(i, e, r !== void 0 ? r : i.custom, t)
}
const m_ = Mf( () => window.ScrollTimeline !== void 0);
class g_ {
    constructor(e) {
        this.stop = () => this.runAll("stop"),
        this.animations = e.filter(Boolean)
    }
    get finished() {
        return Promise.all(this.animations.map(e => "finished"in e ? e.finished : e))
    }
    getAll(e) {
        return this.animations[0][e]
    }
    setAll(e, r) {
        for (let i = 0; i < this.animations.length; i++)
            this.animations[i][e] = r
    }
    attachTimeline(e, r) {
        const i = this.animations.map(a => {
            if (m_() && a.attachTimeline)
                return a.attachTimeline(e);
            if (typeof r == "function")
                return r(a)
        }
        );
        return () => {
            i.forEach( (a, u) => {
                a && a(),
                this.animations[u].stop()
            }
            )
        }
    }
    get time() {
        return this.getAll("time")
    }
    set time(e) {
        this.setAll("time", e)
    }
    get speed() {
        return this.getAll("speed")
    }
    set speed(e) {
        this.setAll("speed", e)
    }
    get startTime() {
        return this.getAll("startTime")
    }
    get duration() {
        let e = 0;
        for (let r = 0; r < this.animations.length; r++)
            e = Math.max(e, this.animations[r].duration);
        return e
    }
    runAll(e) {
        this.animations.forEach(r => r[e]())
    }
    flatten() {
        this.runAll("flatten")
    }
    play() {
        this.runAll("play")
    }
    pause() {
        this.runAll("pause")
    }
    cancel() {
        this.runAll("cancel")
    }
    complete() {
        this.runAll("complete")
    }
}
class y_ extends g_ {
    then(e, r) {
        return Promise.all(this.animations).then(e).catch(r)
    }
}
function Gf(t, e) {
    return t ? t[e] || t.default || t : void 0
}
const Yd = 2e4;
function Kw(t) {
    let e = 0;
    const r = 50;
    let i = t.next(e);
    for (; !i.done && e < Yd; )
        e += r,
        i = t.next(e);
    return e >= Yd ? 1 / 0 : e
}
function Xf(t) {
    return typeof t == "function"
}
function Py(t, e) {
    t.timeline = e,
    t.onfinish = null
}
const Yf = t => Array.isArray(t) && typeof t[0] == "number"
  , v_ = {
    linearEasing: void 0
};
function w_(t, e) {
    const r = Mf(t);
    return () => {
        var i;
        return (i = v_[e]) !== null && i !== void 0 ? i : r()
    }
}
const Cl = w_( () => {
    try {
        document.createElement("div").animate({
            opacity: 0
        }, {
            easing: "linear(0, 1)"
        })
    } catch {
        return !1
    }
    return !0
}
, "linearEasing")
  , Qw = (t, e, r=10) => {
    let i = "";
    const a = Math.max(Math.round(e / r), 2);
    for (let u = 0; u < a; u++)
        i += t(ti(0, a - 1, u)) + ", ";
    return `linear(${i.substring(0, i.length - 2)})`
}
;
function Gw(t) {
    return !!(typeof t == "function" && Cl() || !t || typeof t == "string" && (t in Jd || Cl()) || Yf(t) || Array.isArray(t) && t.every(Gw))
}
const io = ([t,e,r,i]) => `cubic-bezier(${t}, ${e}, ${r}, ${i})`
  , Jd = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: io([0, .65, .55, 1]),
    circOut: io([.55, 0, 1, .45]),
    backIn: io([.31, .01, .66, -.59]),
    backOut: io([.33, 1.53, .69, .99])
};
function Xw(t, e) {
    if (t)
        return typeof t == "function" && Cl() ? Qw(t, e) : Yf(t) ? io(t) : Array.isArray(t) ? t.map(r => Xw(r, e) || Jd.easeOut) : Jd[t]
}
const ln = {
    x: !1,
    y: !1
};
function Yw() {
    return ln.x || ln.y
}
function x_(t, e, r) {
    var i;
    if (t instanceof Element)
        return [t];
    if (typeof t == "string") {
        let a = document;
        const u = (i = void 0) !== null && i !== void 0 ? i : a.querySelectorAll(t);
        return u ? Array.from(u) : []
    }
    return Array.from(t)
}
function Jw(t, e) {
    const r = x_(t)
      , i = new AbortController
      , a = {
        passive: !0,
        ...e,
        signal: i.signal
    };
    return [r, a, () => i.abort()]
}
function _y(t) {
    return e => {
        e.pointerType === "touch" || Yw() || t(e)
    }
}
function S_(t, e, r={}) {
    const [i,a,u] = Jw(t, r)
      , c = _y(f => {
        const {target: h} = f
          , m = e(f);
        if (typeof m != "function" || !h)
            return;
        const g = _y(y => {
            m(y),
            h.removeEventListener("pointerleave", g)
        }
        );
        h.addEventListener("pointerleave", g, a)
    }
    );
    return i.forEach(f => {
        f.addEventListener("pointerenter", c, a)
    }
    ),
    u
}
const Zw = (t, e) => e ? t === e ? !0 : Zw(t, e.parentElement) : !1
  , Jf = t => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1
  , b_ = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function k_(t) {
    return b_.has(t.tagName) || t.tabIndex !== -1
}
const oo = new WeakSet;
function Ay(t) {
    return e => {
        e.key === "Enter" && t(e)
    }
}
function ad(t, e) {
    t.dispatchEvent(new PointerEvent("pointer" + e,{
        isPrimary: !0,
        bubbles: !0
    }))
}
const E_ = (t, e) => {
    const r = t.currentTarget;
    if (!r)
        return;
    const i = Ay( () => {
        if (oo.has(r))
            return;
        ad(r, "down");
        const a = Ay( () => {
            ad(r, "up")
        }
        )
          , u = () => ad(r, "cancel");
        r.addEventListener("keyup", a, e),
        r.addEventListener("blur", u, e)
    }
    );
    r.addEventListener("keydown", i, e),
    r.addEventListener("blur", () => r.removeEventListener("keydown", i), e)
}
;
function Ry(t) {
    return Jf(t) && !Yw()
}
function T_(t, e, r={}) {
    const [i,a,u] = Jw(t, r)
      , c = f => {
        const h = f.currentTarget;
        if (!Ry(f) || oo.has(h))
            return;
        oo.add(h);
        const m = e(f)
          , g = (E, S) => {
            window.removeEventListener("pointerup", y),
            window.removeEventListener("pointercancel", x),
            !(!Ry(E) || !oo.has(h)) && (oo.delete(h),
            typeof m == "function" && m(E, {
                success: S
            }))
        }
          , y = E => {
            g(E, r.useGlobalTarget || Zw(h, E.target))
        }
          , x = E => {
            g(E, !1)
        }
        ;
        window.addEventListener("pointerup", y, a),
        window.addEventListener("pointercancel", x, a)
    }
    ;
    return i.forEach(f => {
        !k_(f) && f.getAttribute("tabindex") === null && (f.tabIndex = 0),
        (r.useGlobalTarget ? window : f).addEventListener("pointerdown", c, a),
        f.addEventListener("focus", m => E_(m, a), a)
    }
    ),
    u
}
function C_(t) {
    return t === "x" || t === "y" ? ln[t] ? null : (ln[t] = !0,
    () => {
        ln[t] = !1
    }
    ) : ln.x || ln.y ? null : (ln.x = ln.y = !0,
    () => {
        ln.x = ln.y = !1
    }
    )
}
let gl;
function P_() {
    gl = void 0
}
const Tn = {
    now: () => (gl === void 0 && Tn.set(ht.isProcessing || k2.useManualTiming ? ht.timestamp : performance.now()),
    gl),
    set: t => {
        gl = t,
        queueMicrotask(P_)
    }
};
function Zf(t, e) {
    t.indexOf(e) === -1 && t.push(e)
}
function eh(t, e) {
    const r = t.indexOf(e);
    r > -1 && t.splice(r, 1)
}
class th {
    constructor() {
        this.subscriptions = []
    }
    add(e) {
        return Zf(this.subscriptions, e),
        () => eh(this.subscriptions, e)
    }
    notify(e, r, i) {
        const a = this.subscriptions.length;
        if (a)
            if (a === 1)
                this.subscriptions[0](e, r, i);
            else
                for (let u = 0; u < a; u++) {
                    const c = this.subscriptions[u];
                    c && c(e, r, i)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
function ex(t, e) {
    return e ? t * (1e3 / e) : 0
}
const Ny = 30
  , __ = t => !isNaN(parseFloat(t));
class A_ {
    constructor(e, r={}) {
        this.version = "11.16.4",
        this.canTrackVelocity = null,
        this.events = {},
        this.updateAndNotify = (i, a=!0) => {
            const u = Tn.now();
            this.updatedAt !== u && this.setPrevFrameValue(),
            this.prev = this.current,
            this.setCurrent(i),
            this.current !== this.prev && this.events.change && this.events.change.notify(this.current),
            a && this.events.renderRequest && this.events.renderRequest.notify(this.current)
        }
        ,
        this.hasAnimated = !1,
        this.setCurrent(e),
        this.owner = r.owner
    }
    setCurrent(e) {
        this.current = e,
        this.updatedAt = Tn.now(),
        this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = __(this.current))
    }
    setPrevFrameValue(e=this.current) {
        this.prevFrameValue = e,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(e) {
        return this.on("change", e)
    }
    on(e, r) {
        this.events[e] || (this.events[e] = new th);
        const i = this.events[e].add(r);
        return e === "change" ? () => {
            i(),
            Be.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : i
    }
    clearListeners() {
        for (const e in this.events)
            this.events[e].clear()
    }
    attach(e, r) {
        this.passiveEffect = e,
        this.stopPassiveEffect = r
    }
    set(e, r=!0) {
        !r || !this.passiveEffect ? this.updateAndNotify(e, r) : this.passiveEffect(e, this.updateAndNotify)
    }
    setWithVelocity(e, r, i) {
        this.set(r),
        this.prev = void 0,
        this.prevFrameValue = e,
        this.prevUpdatedAt = this.updatedAt - i
    }
    jump(e, r=!0) {
        this.updateAndNotify(e),
        this.prev = e,
        this.prevUpdatedAt = this.prevFrameValue = void 0,
        r && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const e = Tn.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Ny)
            return 0;
        const r = Math.min(this.updatedAt - this.prevUpdatedAt, Ny);
        return ex(parseFloat(this.current) - parseFloat(this.prevFrameValue), r)
    }
    start(e) {
        return this.stop(),
        new Promise(r => {
            this.hasAnimated = !0,
            this.animation = e(r),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
function wo(t, e) {
    return new A_(t,e)
}
function R_(t, e, r) {
    t.hasValue(e) ? t.getValue(e).set(r) : t.addValue(e, wo(r))
}
function N_(t, e) {
    const r = Wl(t, e);
    let {transitionEnd: i={}, transition: a={}, ...u} = r || {};
    u = {
        ...u,
        ...i
    };
    for (const c in u) {
        const f = q2(u[c]);
        R_(t, c, f)
    }
}
function O_(t) {
    return !!(St(t) && t.add)
}
function Zd(t, e) {
    const r = t.getValue("willChange");
    if (O_(r))
        return r.add(e)
}
function tx(t) {
    return t.props[Ow]
}
const nx = (t, e, r) => (((1 - 3 * r + 3 * e) * t + (3 * r - 6 * e)) * t + 3 * e) * t
  , j_ = 1e-7
  , M_ = 12;
function L_(t, e, r, i, a) {
    let u, c, f = 0;
    do
        c = e + (r - e) / 2,
        u = nx(c, i, a) - t,
        u > 0 ? r = c : e = c;
    while (Math.abs(u) > j_ && ++f < M_);
    return c
}
function Lo(t, e, r, i) {
    if (t === e && r === i)
        return Ut;
    const a = u => L_(u, 0, 1, t, r);
    return u => u === 0 || u === 1 ? u : nx(a(u), e, i)
}
const rx = t => e => e <= .5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2
  , sx = t => e => 1 - t(1 - e)
  , ix = Lo(.33, 1.53, .69, .99)
  , nh = sx(ix)
  , ox = rx(nh)
  , ax = t => (t *= 2) < 1 ? .5 * nh(t) : .5 * (2 - Math.pow(2, -10 * (t - 1)))
  , rh = t => 1 - Math.sin(Math.acos(t))
  , lx = sx(rh)
  , ux = rx(rh)
  , cx = t => /^0[^.\s]+$/u.test(t);
function D_(t) {
    return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || cx(t) : !0
}
const dx = t => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t)
  , F_ = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function I_(t) {
    const e = F_.exec(t);
    if (!e)
        return [, ];
    const [,r,i,a] = e;
    return [`--${r ?? i}`, a]
}
function fx(t, e, r=1) {
    const [i,a] = I_(t);
    if (!i)
        return;
    const u = window.getComputedStyle(e).getPropertyValue(i);
    if (u) {
        const c = u.trim();
        return dx(c) ? parseFloat(c) : c
    }
    return qf(a) ? fx(a, e, r + 1) : a
}
const V_ = new Set(["width", "height", "top", "left", "right", "bottom", "x", "y", "translateX", "translateY"])
  , Oy = t => t === ui || t === fe
  , jy = (t, e) => parseFloat(t.split(", ")[e])
  , My = (t, e) => (r, {transform: i}) => {
    if (i === "none" || !i)
        return 0;
    const a = i.match(/^matrix3d\((.+)\)$/u);
    if (a)
        return jy(a[1], e);
    {
        const u = i.match(/^matrix\((.+)\)$/u);
        return u ? jy(u[1], t) : 0
    }
}
  , B_ = new Set(["x", "y", "z"])
  , U_ = jo.filter(t => !B_.has(t));
function z_(t) {
    const e = [];
    return U_.forEach(r => {
        const i = t.getValue(r);
        i !== void 0 && (e.push([r, i.get()]),
        i.set(r.startsWith("scale") ? 1 : 0))
    }
    ),
    e
}
const ri = {
    width: ({x: t}, {paddingLeft: e="0", paddingRight: r="0"}) => t.max - t.min - parseFloat(e) - parseFloat(r),
    height: ({y: t}, {paddingTop: e="0", paddingBottom: r="0"}) => t.max - t.min - parseFloat(e) - parseFloat(r),
    top: (t, {top: e}) => parseFloat(e),
    left: (t, {left: e}) => parseFloat(e),
    bottom: ({y: t}, {top: e}) => parseFloat(e) + (t.max - t.min),
    right: ({x: t}, {left: e}) => parseFloat(e) + (t.max - t.min),
    x: My(4, 13),
    y: My(5, 14)
};
ri.translateX = ri.x;
ri.translateY = ri.y;
const hx = t => e => e.test(t)
  , $_ = {
    test: t => t === "auto",
    parse: t => t
}
  , px = [ui, fe, En, dr, G2, Q2, $_]
  , Ly = t => px.find(hx(t))
  , rs = new Set;
let ef = !1
  , tf = !1;
function mx() {
    if (tf) {
        const t = Array.from(rs).filter(i => i.needsMeasurement)
          , e = new Set(t.map(i => i.element))
          , r = new Map;
        e.forEach(i => {
            const a = z_(i);
            a.length && (r.set(i, a),
            i.render())
        }
        ),
        t.forEach(i => i.measureInitialState()),
        e.forEach(i => {
            i.render();
            const a = r.get(i);
            a && a.forEach( ([u,c]) => {
                var f;
                (f = i.getValue(u)) === null || f === void 0 || f.set(c)
            }
            )
        }
        ),
        t.forEach(i => i.measureEndState()),
        t.forEach(i => {
            i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY)
        }
        )
    }
    tf = !1,
    ef = !1,
    rs.forEach(t => t.complete()),
    rs.clear()
}
function gx() {
    rs.forEach(t => {
        t.readKeyframes(),
        t.needsMeasurement && (tf = !0)
    }
    )
}
function H_() {
    gx(),
    mx()
}
class sh {
    constructor(e, r, i, a, u, c=!1) {
        this.isComplete = !1,
        this.isAsync = !1,
        this.needsMeasurement = !1,
        this.isScheduled = !1,
        this.unresolvedKeyframes = [...e],
        this.onComplete = r,
        this.name = i,
        this.motionValue = a,
        this.element = u,
        this.isAsync = c
    }
    scheduleResolve() {
        this.isScheduled = !0,
        this.isAsync ? (rs.add(this),
        ef || (ef = !0,
        Be.read(gx),
        Be.resolveKeyframes(mx))) : (this.readKeyframes(),
        this.complete())
    }
    readKeyframes() {
        const {unresolvedKeyframes: e, name: r, element: i, motionValue: a} = this;
        for (let u = 0; u < e.length; u++)
            if (e[u] === null)
                if (u === 0) {
                    const c = a == null ? void 0 : a.get()
                      , f = e[e.length - 1];
                    if (c !== void 0)
                        e[0] = c;
                    else if (i && r) {
                        const h = i.readValue(r, f);
                        h != null && (e[0] = h)
                    }
                    e[0] === void 0 && (e[0] = f),
                    a && c === void 0 && a.set(e[0])
                } else
                    e[u] = e[u - 1]
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete() {
        this.isComplete = !0,
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe),
        rs.delete(this)
    }
    cancel() {
        this.isComplete || (this.isScheduled = !1,
        rs.delete(this))
    }
    resume() {
        this.isComplete || this.scheduleResolve()
    }
}
const co = t => Math.round(t * 1e5) / 1e5
  , ih = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function q_(t) {
    return t == null
}
const W_ = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , oh = (t, e) => r => !!(typeof r == "string" && W_.test(r) && r.startsWith(t) || e && !q_(r) && Object.prototype.hasOwnProperty.call(r, e))
  , yx = (t, e, r) => i => {
    if (typeof i != "string")
        return i;
    const [a,u,c,f] = i.match(ih);
    return {
        [t]: parseFloat(a),
        [e]: parseFloat(u),
        [r]: parseFloat(c),
        alpha: f !== void 0 ? parseFloat(f) : 1
    }
}
  , K_ = t => zn(0, 255, t)
  , ld = {
    ...ui,
    transform: t => Math.round(K_(t))
}
  , Wr = {
    test: oh("rgb", "red"),
    parse: yx("red", "green", "blue"),
    transform: ({red: t, green: e, blue: r, alpha: i=1}) => "rgba(" + ld.transform(t) + ", " + ld.transform(e) + ", " + ld.transform(r) + ", " + co(vo.transform(i)) + ")"
};
function Q_(t) {
    let e = ""
      , r = ""
      , i = ""
      , a = "";
    return t.length > 5 ? (e = t.substring(1, 3),
    r = t.substring(3, 5),
    i = t.substring(5, 7),
    a = t.substring(7, 9)) : (e = t.substring(1, 2),
    r = t.substring(2, 3),
    i = t.substring(3, 4),
    a = t.substring(4, 5),
    e += e,
    r += r,
    i += i,
    a += a),
    {
        red: parseInt(e, 16),
        green: parseInt(r, 16),
        blue: parseInt(i, 16),
        alpha: a ? parseInt(a, 16) / 255 : 1
    }
}
const nf = {
    test: oh("#"),
    parse: Q_,
    transform: Wr.transform
}
  , Ds = {
    test: oh("hsl", "hue"),
    parse: yx("hue", "saturation", "lightness"),
    transform: ({hue: t, saturation: e, lightness: r, alpha: i=1}) => "hsla(" + Math.round(t) + ", " + En.transform(co(e)) + ", " + En.transform(co(r)) + ", " + co(vo.transform(i)) + ")"
}
  , wt = {
    test: t => Wr.test(t) || nf.test(t) || Ds.test(t),
    parse: t => Wr.test(t) ? Wr.parse(t) : Ds.test(t) ? Ds.parse(t) : nf.parse(t),
    transform: t => typeof t == "string" ? t : t.hasOwnProperty("red") ? Wr.transform(t) : Ds.transform(t)
}
  , G_ = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function X_(t) {
    var e, r;
    return isNaN(t) && typeof t == "string" && (((e = t.match(ih)) === null || e === void 0 ? void 0 : e.length) || 0) + (((r = t.match(G_)) === null || r === void 0 ? void 0 : r.length) || 0) > 0
}
const vx = "number"
  , wx = "color"
  , Y_ = "var"
  , J_ = "var("
  , Dy = "${}"
  , Z_ = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function xo(t) {
    const e = t.toString()
      , r = []
      , i = {
        color: [],
        number: [],
        var: []
    }
      , a = [];
    let u = 0;
    const f = e.replace(Z_, h => (wt.test(h) ? (i.color.push(u),
    a.push(wx),
    r.push(wt.parse(h))) : h.startsWith(J_) ? (i.var.push(u),
    a.push(Y_),
    r.push(h)) : (i.number.push(u),
    a.push(vx),
    r.push(parseFloat(h))),
    ++u,
    Dy)).split(Dy);
    return {
        values: r,
        split: f,
        indexes: i,
        types: a
    }
}
function xx(t) {
    return xo(t).values
}
function Sx(t) {
    const {split: e, types: r} = xo(t)
      , i = e.length;
    return a => {
        let u = "";
        for (let c = 0; c < i; c++)
            if (u += e[c],
            a[c] !== void 0) {
                const f = r[c];
                f === vx ? u += co(a[c]) : f === wx ? u += wt.transform(a[c]) : u += a[c]
            }
        return u
    }
}
const eA = t => typeof t == "number" ? 0 : t;
function tA(t) {
    const e = xx(t);
    return Sx(t)(e.map(eA))
}
const Er = {
    test: X_,
    parse: xx,
    createTransformer: Sx,
    getAnimatableNone: tA
}
  , nA = new Set(["brightness", "contrast", "saturate", "opacity"]);
function rA(t) {
    const [e,r] = t.slice(0, -1).split("(");
    if (e === "drop-shadow")
        return t;
    const [i] = r.match(ih) || [];
    if (!i)
        return t;
    const a = r.replace(i, "");
    let u = nA.has(e) ? 1 : 0;
    return i !== r && (u *= 100),
    e + "(" + u + a + ")"
}
const sA = /\b([a-z-]*)\(.*?\)/gu
  , rf = {
    ...Er,
    getAnimatableNone: t => {
        const e = t.match(sA);
        return e ? e.map(rA).join(" ") : t
    }
}
  , iA = {
    ...Hf,
    color: wt,
    backgroundColor: wt,
    outlineColor: wt,
    fill: wt,
    stroke: wt,
    borderColor: wt,
    borderTopColor: wt,
    borderRightColor: wt,
    borderBottomColor: wt,
    borderLeftColor: wt,
    filter: rf,
    WebkitFilter: rf
}
  , ah = t => iA[t];
function bx(t, e) {
    let r = ah(t);
    return r !== rf && (r = Er),
    r.getAnimatableNone ? r.getAnimatableNone(e) : void 0
}
const oA = new Set(["auto", "none", "0"]);
function aA(t, e, r) {
    let i = 0, a;
    for (; i < t.length && !a; ) {
        const u = t[i];
        typeof u == "string" && !oA.has(u) && xo(u).values.length && (a = t[i]),
        i++
    }
    if (a && r)
        for (const u of e)
            t[u] = bx(r, a)
}
class kx extends sh {
    constructor(e, r, i, a, u) {
        super(e, r, i, a, u, !0)
    }
    readKeyframes() {
        const {unresolvedKeyframes: e, element: r, name: i} = this;
        if (!r || !r.current)
            return;
        super.readKeyframes();
        for (let h = 0; h < e.length; h++) {
            let m = e[h];
            if (typeof m == "string" && (m = m.trim(),
            qf(m))) {
                const g = fx(m, r.current);
                g !== void 0 && (e[h] = g),
                h === e.length - 1 && (this.finalKeyframe = m)
            }
        }
        if (this.resolveNoneKeyframes(),
        !V_.has(i) || e.length !== 2)
            return;
        const [a,u] = e
          , c = Ly(a)
          , f = Ly(u);
        if (c !== f)
            if (Oy(c) && Oy(f))
                for (let h = 0; h < e.length; h++) {
                    const m = e[h];
                    typeof m == "string" && (e[h] = parseFloat(m))
                }
            else
                this.needsMeasurement = !0
    }
    resolveNoneKeyframes() {
        const {unresolvedKeyframes: e, name: r} = this
          , i = [];
        for (let a = 0; a < e.length; a++)
            D_(e[a]) && i.push(a);
        i.length && aA(e, i, r)
    }
    measureInitialState() {
        const {element: e, unresolvedKeyframes: r, name: i} = this;
        if (!e || !e.current)
            return;
        i === "height" && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = ri[i](e.measureViewportBox(), window.getComputedStyle(e.current)),
        r[0] = this.measuredOrigin;
        const a = r[r.length - 1];
        a !== void 0 && e.getValue(i, a).jump(a, !1)
    }
    measureEndState() {
        var e;
        const {element: r, name: i, unresolvedKeyframes: a} = this;
        if (!r || !r.current)
            return;
        const u = r.getValue(i);
        u && u.jump(this.measuredOrigin, !1);
        const c = a.length - 1
          , f = a[c];
        a[c] = ri[i](r.measureViewportBox(), window.getComputedStyle(r.current)),
        f !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = f),
        !((e = this.removedTransforms) === null || e === void 0) && e.length && this.removedTransforms.forEach( ([h,m]) => {
            r.getValue(h).set(m)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
const Fy = (t, e) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && (Er.test(t) || t === "0") && !t.startsWith("url("));
function lA(t) {
    const e = t[0];
    if (t.length === 1)
        return !0;
    for (let r = 0; r < t.length; r++)
        if (t[r] !== e)
            return !0
}
function uA(t, e, r, i) {
    const a = t[0];
    if (a === null)
        return !1;
    if (e === "display" || e === "visibility")
        return !0;
    const u = t[t.length - 1]
      , c = Fy(a, e)
      , f = Fy(u, e);
    return !c || !f ? !1 : lA(t) || (r === "spring" || Xf(r)) && i
}
const cA = t => t !== null;
function Kl(t, {repeat: e, repeatType: r="loop"}, i) {
    const a = t.filter(cA)
      , u = e && r !== "loop" && e % 2 === 1 ? 0 : a.length - 1;
    return !u || i === void 0 ? a[u] : i
}
const dA = 40;
class Ex {
    constructor({autoplay: e=!0, delay: r=0, type: i="keyframes", repeat: a=0, repeatDelay: u=0, repeatType: c="loop", ...f}) {
        this.isStopped = !1,
        this.hasAttemptedResolve = !1,
        this.createdAt = Tn.now(),
        this.options = {
            autoplay: e,
            delay: r,
            type: i,
            repeat: a,
            repeatDelay: u,
            repeatType: c,
            ...f
        },
        this.updateFinishedPromise()
    }
    calcStartTime() {
        return this.resolvedAt ? this.resolvedAt - this.createdAt > dA ? this.resolvedAt : this.createdAt : this.createdAt
    }
    get resolved() {
        return !this._resolved && !this.hasAttemptedResolve && H_(),
        this._resolved
    }
    onKeyframesResolved(e, r) {
        this.resolvedAt = Tn.now(),
        this.hasAttemptedResolve = !0;
        const {name: i, type: a, velocity: u, delay: c, onComplete: f, onUpdate: h, isGenerator: m} = this.options;
        if (!m && !uA(e, i, a, u))
            if (c)
                this.options.duration = 0;
            else {
                h == null || h(Kl(e, this.options, r)),
                f == null || f(),
                this.resolveFinishedPromise();
                return
            }
        const g = this.initPlayback(e, r);
        g !== !1 && (this._resolved = {
            keyframes: e,
            finalKeyframe: r,
            ...g
        },
        this.onPostResolved())
    }
    onPostResolved() {}
    then(e, r) {
        return this.currentFinishedPromise.then(e, r)
    }
    flatten() {
        this.options.type = "keyframes",
        this.options.ease = "linear"
    }
    updateFinishedPromise() {
        this.currentFinishedPromise = new Promise(e => {
            this.resolveFinishedPromise = e
        }
        )
    }
}
const qe = (t, e, r) => t + (e - t) * r;
function ud(t, e, r) {
    return r < 0 && (r += 1),
    r > 1 && (r -= 1),
    r < 1 / 6 ? t + (e - t) * 6 * r : r < 1 / 2 ? e : r < 2 / 3 ? t + (e - t) * (2 / 3 - r) * 6 : t
}
function fA({hue: t, saturation: e, lightness: r, alpha: i}) {
    t /= 360,
    e /= 100,
    r /= 100;
    let a = 0
      , u = 0
      , c = 0;
    if (!e)
        a = u = c = r;
    else {
        const f = r < .5 ? r * (1 + e) : r + e - r * e
          , h = 2 * r - f;
        a = ud(h, f, t + 1 / 3),
        u = ud(h, f, t),
        c = ud(h, f, t - 1 / 3)
    }
    return {
        red: Math.round(a * 255),
        green: Math.round(u * 255),
        blue: Math.round(c * 255),
        alpha: i
    }
}
function Pl(t, e) {
    return r => r > 0 ? e : t
}
const cd = (t, e, r) => {
    const i = t * t
      , a = r * (e * e - i) + i;
    return a < 0 ? 0 : Math.sqrt(a)
}
  , hA = [nf, Wr, Ds]
  , pA = t => hA.find(e => e.test(t));
function Iy(t) {
    const e = pA(t);
    if (!e)
        return !1;
    let r = e.parse(t);
    return e === Ds && (r = fA(r)),
    r
}
const Vy = (t, e) => {
    const r = Iy(t)
      , i = Iy(e);
    if (!r || !i)
        return Pl(t, e);
    const a = {
        ...r
    };
    return u => (a.red = cd(r.red, i.red, u),
    a.green = cd(r.green, i.green, u),
    a.blue = cd(r.blue, i.blue, u),
    a.alpha = qe(r.alpha, i.alpha, u),
    Wr.transform(a))
}
  , mA = (t, e) => r => e(t(r))
  , Do = (...t) => t.reduce(mA)
  , sf = new Set(["none", "hidden"]);
function gA(t, e) {
    return sf.has(t) ? r => r <= 0 ? t : e : r => r >= 1 ? e : t
}
function yA(t, e) {
    return r => qe(t, e, r)
}
function lh(t) {
    return typeof t == "number" ? yA : typeof t == "string" ? qf(t) ? Pl : wt.test(t) ? Vy : xA : Array.isArray(t) ? Tx : typeof t == "object" ? wt.test(t) ? Vy : vA : Pl
}
function Tx(t, e) {
    const r = [...t]
      , i = r.length
      , a = t.map( (u, c) => lh(u)(u, e[c]));
    return u => {
        for (let c = 0; c < i; c++)
            r[c] = a[c](u);
        return r
    }
}
function vA(t, e) {
    const r = {
        ...t,
        ...e
    }
      , i = {};
    for (const a in r)
        t[a] !== void 0 && e[a] !== void 0 && (i[a] = lh(t[a])(t[a], e[a]));
    return a => {
        for (const u in i)
            r[u] = i[u](a);
        return r
    }
}
function wA(t, e) {
    var r;
    const i = []
      , a = {
        color: 0,
        var: 0,
        number: 0
    };
    for (let u = 0; u < e.values.length; u++) {
        const c = e.types[u]
          , f = t.indexes[c][a[c]]
          , h = (r = t.values[f]) !== null && r !== void 0 ? r : 0;
        i[u] = h,
        a[c]++
    }
    return i
}
const xA = (t, e) => {
    const r = Er.createTransformer(e)
      , i = xo(t)
      , a = xo(e);
    return i.indexes.var.length === a.indexes.var.length && i.indexes.color.length === a.indexes.color.length && i.indexes.number.length >= a.indexes.number.length ? sf.has(t) && !a.values.length || sf.has(e) && !i.values.length ? gA(t, e) : Do(Tx(wA(i, a), a.values), r) : Pl(t, e)
}
;
function Cx(t, e, r) {
    return typeof t == "number" && typeof e == "number" && typeof r == "number" ? qe(t, e, r) : lh(t)(t, e)
}
const SA = 5;
function Px(t, e, r) {
    const i = Math.max(e - SA, 0);
    return ex(r - t(i), e - i)
}
const Qe = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
}
  , dd = .001;
function bA({duration: t=Qe.duration, bounce: e=Qe.bounce, velocity: r=Qe.velocity, mass: i=Qe.mass}) {
    let a, u, c = 1 - e;
    c = zn(Qe.minDamping, Qe.maxDamping, c),
    t = zn(Qe.minDuration, Qe.maxDuration, Un(t)),
    c < 1 ? (a = m => {
        const g = m * c
          , y = g * t
          , x = g - r
          , E = of(m, c)
          , S = Math.exp(-y);
        return dd - x / E * S
    }
    ,
    u = m => {
        const y = m * c * t
          , x = y * r + r
          , E = Math.pow(c, 2) * Math.pow(m, 2) * t
          , S = Math.exp(-y)
          , b = of(Math.pow(m, 2), c);
        return (-a(m) + dd > 0 ? -1 : 1) * ((x - E) * S) / b
    }
    ) : (a = m => {
        const g = Math.exp(-m * t)
          , y = (m - r) * t + 1;
        return -dd + g * y
    }
    ,
    u = m => {
        const g = Math.exp(-m * t)
          , y = (r - m) * (t * t);
        return g * y
    }
    );
    const f = 5 / t
      , h = EA(a, u, f);
    if (t = Bn(t),
    isNaN(h))
        return {
            stiffness: Qe.stiffness,
            damping: Qe.damping,
            duration: t
        };
    {
        const m = Math.pow(h, 2) * i;
        return {
            stiffness: m,
            damping: c * 2 * Math.sqrt(i * m),
            duration: t
        }
    }
}
const kA = 12;
function EA(t, e, r) {
    let i = r;
    for (let a = 1; a < kA; a++)
        i = i - t(i) / e(i);
    return i
}
function of(t, e) {
    return t * Math.sqrt(1 - e * e)
}
const TA = ["duration", "bounce"]
  , CA = ["stiffness", "damping", "mass"];
function By(t, e) {
    return e.some(r => t[r] !== void 0)
}
function PA(t) {
    let e = {
        velocity: Qe.velocity,
        stiffness: Qe.stiffness,
        damping: Qe.damping,
        mass: Qe.mass,
        isResolvedFromDuration: !1,
        ...t
    };
    if (!By(t, CA) && By(t, TA))
        if (t.visualDuration) {
            const r = t.visualDuration
              , i = 2 * Math.PI / (r * 1.2)
              , a = i * i
              , u = 2 * zn(.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(a);
            e = {
                ...e,
                mass: Qe.mass,
                stiffness: a,
                damping: u
            }
        } else {
            const r = bA(t);
            e = {
                ...e,
                ...r,
                mass: Qe.mass
            },
            e.isResolvedFromDuration = !0
        }
    return e
}
function _x(t=Qe.visualDuration, e=Qe.bounce) {
    const r = typeof t != "object" ? {
        visualDuration: t,
        keyframes: [0, 1],
        bounce: e
    } : t;
    let {restSpeed: i, restDelta: a} = r;
    const u = r.keyframes[0]
      , c = r.keyframes[r.keyframes.length - 1]
      , f = {
        done: !1,
        value: u
    }
      , {stiffness: h, damping: m, mass: g, duration: y, velocity: x, isResolvedFromDuration: E} = PA({
        ...r,
        velocity: -Un(r.velocity || 0)
    })
      , S = x || 0
      , b = m / (2 * Math.sqrt(h * g))
      , k = c - u
      , P = Un(Math.sqrt(h / g))
      , F = Math.abs(k) < 5;
    i || (i = F ? Qe.restSpeed.granular : Qe.restSpeed.default),
    a || (a = F ? Qe.restDelta.granular : Qe.restDelta.default);
    let j;
    if (b < 1) {
        const B = of(P, b);
        j = K => {
            const Q = Math.exp(-b * P * K);
            return c - Q * ((S + b * P * k) / B * Math.sin(B * K) + k * Math.cos(B * K))
        }
    } else if (b === 1)
        j = B => c - Math.exp(-P * B) * (k + (S + P * k) * B);
    else {
        const B = P * Math.sqrt(b * b - 1);
        j = K => {
            const Q = Math.exp(-b * P * K)
              , U = Math.min(B * K, 300);
            return c - Q * ((S + b * P * k) * Math.sinh(U) + B * k * Math.cosh(U)) / B
        }
    }
    const N = {
        calculatedDuration: E && y || null,
        next: B => {
            const K = j(B);
            if (E)
                f.done = B >= y;
            else {
                let Q = 0;
                b < 1 && (Q = B === 0 ? Bn(S) : Px(j, B, K));
                const U = Math.abs(Q) <= i
                  , he = Math.abs(c - K) <= a;
                f.done = U && he
            }
            return f.value = f.done ? c : K,
            f
        }
        ,
        toString: () => {
            const B = Math.min(Kw(N), Yd)
              , K = Qw(Q => N.next(B * Q).value, B, 30);
            return B + "ms " + K
        }
    };
    return N
}
function Uy({keyframes: t, velocity: e=0, power: r=.8, timeConstant: i=325, bounceDamping: a=10, bounceStiffness: u=500, modifyTarget: c, min: f, max: h, restDelta: m=.5, restSpeed: g}) {
    const y = t[0]
      , x = {
        done: !1,
        value: y
    }
      , E = U => f !== void 0 && U < f || h !== void 0 && U > h
      , S = U => f === void 0 ? h : h === void 0 || Math.abs(f - U) < Math.abs(h - U) ? f : h;
    let b = r * e;
    const k = y + b
      , P = c === void 0 ? k : c(k);
    P !== k && (b = P - y);
    const F = U => -b * Math.exp(-U / i)
      , j = U => P + F(U)
      , N = U => {
        const he = F(U)
          , ee = j(U);
        x.done = Math.abs(he) <= m,
        x.value = x.done ? P : ee
    }
    ;
    let B, K;
    const Q = U => {
        E(x.value) && (B = U,
        K = _x({
            keyframes: [x.value, S(x.value)],
            velocity: Px(j, U, x.value),
            damping: a,
            stiffness: u,
            restDelta: m,
            restSpeed: g
        }))
    }
    ;
    return Q(0),
    {
        calculatedDuration: null,
        next: U => {
            let he = !1;
            return !K && B === void 0 && (he = !0,
            N(U),
            Q(U)),
            B !== void 0 && U >= B ? K.next(U - B) : (!he && N(U),
            x)
        }
    }
}
const _A = Lo(.42, 0, 1, 1)
  , AA = Lo(0, 0, .58, 1)
  , Ax = Lo(.42, 0, .58, 1)
  , RA = t => Array.isArray(t) && typeof t[0] != "number"
  , NA = {
    linear: Ut,
    easeIn: _A,
    easeInOut: Ax,
    easeOut: AA,
    circIn: rh,
    circInOut: ux,
    circOut: lx,
    backIn: nh,
    backInOut: ox,
    backOut: ix,
    anticipate: ax
}
  , zy = t => {
    if (Yf(t)) {
        Cw(t.length === 4);
        const [e,r,i,a] = t;
        return Lo(e, r, i, a)
    } else if (typeof t == "string")
        return NA[t];
    return t
}
;
function OA(t, e, r) {
    const i = []
      , a = r || Cx
      , u = t.length - 1;
    for (let c = 0; c < u; c++) {
        let f = a(t[c], t[c + 1]);
        if (e) {
            const h = Array.isArray(e) ? e[c] || Ut : e;
            f = Do(h, f)
        }
        i.push(f)
    }
    return i
}
function jA(t, e, {clamp: r=!0, ease: i, mixer: a}={}) {
    const u = t.length;
    if (Cw(u === e.length),
    u === 1)
        return () => e[0];
    if (u === 2 && t[0] === t[1])
        return () => e[1];
    t[0] > t[u - 1] && (t = [...t].reverse(),
    e = [...e].reverse());
    const c = OA(e, i, a)
      , f = c.length
      , h = m => {
        let g = 0;
        if (f > 1)
            for (; g < t.length - 2 && !(m < t[g + 1]); g++)
                ;
        const y = ti(t[g], t[g + 1], m);
        return c[g](y)
    }
    ;
    return r ? m => h(zn(t[0], t[u - 1], m)) : h
}
function MA(t, e) {
    const r = t[t.length - 1];
    for (let i = 1; i <= e; i++) {
        const a = ti(0, e, i);
        t.push(qe(r, 1, a))
    }
}
function LA(t) {
    const e = [0];
    return MA(e, t.length - 1),
    e
}
function DA(t, e) {
    return t.map(r => r * e)
}
function FA(t, e) {
    return t.map( () => e || Ax).splice(0, t.length - 1)
}
function _l({duration: t=300, keyframes: e, times: r, ease: i="easeInOut"}) {
    const a = RA(i) ? i.map(zy) : zy(i)
      , u = {
        done: !1,
        value: e[0]
    }
      , c = DA(r && r.length === e.length ? r : LA(e), t)
      , f = jA(c, e, {
        ease: Array.isArray(a) ? a : FA(e, a)
    });
    return {
        calculatedDuration: t,
        next: h => (u.value = f(h),
        u.done = h >= t,
        u)
    }
}
const IA = t => {
    const e = ({timestamp: r}) => t(r);
    return {
        start: () => Be.update(e, !0),
        stop: () => kr(e),
        now: () => ht.isProcessing ? ht.timestamp : Tn.now()
    }
}
  , VA = {
    decay: Uy,
    inertia: Uy,
    tween: _l,
    keyframes: _l,
    spring: _x
}
  , BA = t => t / 100;
class uh extends Ex {
    constructor(e) {
        super(e),
        this.holdTime = null,
        this.cancelTime = null,
        this.currentTime = 0,
        this.playbackSpeed = 1,
        this.pendingPlayState = "running",
        this.startTime = null,
        this.state = "idle",
        this.stop = () => {
            if (this.resolver.cancel(),
            this.isStopped = !0,
            this.state === "idle")
                return;
            this.teardown();
            const {onStop: h} = this.options;
            h && h()
        }
        ;
        const {name: r, motionValue: i, element: a, keyframes: u} = this.options
          , c = (a == null ? void 0 : a.KeyframeResolver) || sh
          , f = (h, m) => this.onKeyframesResolved(h, m);
        this.resolver = new c(u,f,r,i,a),
        this.resolver.scheduleResolve()
    }
    flatten() {
        super.flatten(),
        this._resolved && Object.assign(this._resolved, this.initPlayback(this._resolved.keyframes))
    }
    initPlayback(e) {
        const {type: r="keyframes", repeat: i=0, repeatDelay: a=0, repeatType: u, velocity: c=0} = this.options
          , f = Xf(r) ? r : VA[r] || _l;
        let h, m;
        f !== _l && typeof e[0] != "number" && (h = Do(BA, Cx(e[0], e[1])),
        e = [0, 100]);
        const g = f({
            ...this.options,
            keyframes: e
        });
        u === "mirror" && (m = f({
            ...this.options,
            keyframes: [...e].reverse(),
            velocity: -c
        })),
        g.calculatedDuration === null && (g.calculatedDuration = Kw(g));
        const {calculatedDuration: y} = g
          , x = y + a
          , E = x * (i + 1) - a;
        return {
            generator: g,
            mirroredGenerator: m,
            mapPercentToKeyframes: h,
            calculatedDuration: y,
            resolvedDuration: x,
            totalDuration: E
        }
    }
    onPostResolved() {
        const {autoplay: e=!0} = this.options;
        this.play(),
        this.pendingPlayState === "paused" || !e ? this.pause() : this.state = this.pendingPlayState
    }
    tick(e, r=!1) {
        const {resolved: i} = this;
        if (!i) {
            const {keyframes: U} = this.options;
            return {
                done: !0,
                value: U[U.length - 1]
            }
        }
        const {finalKeyframe: a, generator: u, mirroredGenerator: c, mapPercentToKeyframes: f, keyframes: h, calculatedDuration: m, totalDuration: g, resolvedDuration: y} = i;
        if (this.startTime === null)
            return u.next(0);
        const {delay: x, repeat: E, repeatType: S, repeatDelay: b, onUpdate: k} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - g / this.speed, this.startTime)),
        r ? this.currentTime = e : this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = Math.round(e - this.startTime) * this.speed;
        const P = this.currentTime - x * (this.speed >= 0 ? 1 : -1)
          , F = this.speed >= 0 ? P < 0 : P > g;
        this.currentTime = Math.max(P, 0),
        this.state === "finished" && this.holdTime === null && (this.currentTime = g);
        let j = this.currentTime
          , N = u;
        if (E) {
            const U = Math.min(this.currentTime, g) / y;
            let he = Math.floor(U)
              , ee = U % 1;
            !ee && U >= 1 && (ee = 1),
            ee === 1 && he--,
            he = Math.min(he, E + 1),
            !!(he % 2) && (S === "reverse" ? (ee = 1 - ee,
            b && (ee -= b / y)) : S === "mirror" && (N = c)),
            j = zn(0, 1, ee) * y
        }
        const B = F ? {
            done: !1,
            value: h[0]
        } : N.next(j);
        f && (B.value = f(B.value));
        let {done: K} = B;
        !F && m !== null && (K = this.speed >= 0 ? this.currentTime >= g : this.currentTime <= 0);
        const Q = this.holdTime === null && (this.state === "finished" || this.state === "running" && K);
        return Q && a !== void 0 && (B.value = Kl(h, this.options, a)),
        k && k(B.value),
        Q && this.finish(),
        B
    }
    get duration() {
        const {resolved: e} = this;
        return e ? Un(e.calculatedDuration) : 0
    }
    get time() {
        return Un(this.currentTime)
    }
    set time(e) {
        e = Bn(e),
        this.currentTime = e,
        this.holdTime !== null || this.speed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.speed)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(e) {
        const r = this.playbackSpeed !== e;
        this.playbackSpeed = e,
        r && (this.time = Un(this.currentTime))
    }
    play() {
        if (this.resolver.isScheduled || this.resolver.resume(),
        !this._resolved) {
            this.pendingPlayState = "running";
            return
        }
        if (this.isStopped)
            return;
        const {driver: e=IA, onPlay: r, startTime: i} = this.options;
        this.driver || (this.driver = e(u => this.tick(u))),
        r && r();
        const a = this.driver.now();
        this.holdTime !== null ? this.startTime = a - this.holdTime : this.startTime ? this.state === "finished" && (this.startTime = a) : this.startTime = i ?? this.calcStartTime(),
        this.state === "finished" && this.updateFinishedPromise(),
        this.cancelTime = this.startTime,
        this.holdTime = null,
        this.state = "running",
        this.driver.start()
    }
    pause() {
        var e;
        if (!this._resolved) {
            this.pendingPlayState = "paused";
            return
        }
        this.state = "paused",
        this.holdTime = (e = this.currentTime) !== null && e !== void 0 ? e : 0
    }
    complete() {
        this.state !== "running" && this.play(),
        this.pendingPlayState = this.state = "finished",
        this.holdTime = null
    }
    finish() {
        this.teardown(),
        this.state = "finished";
        const {onComplete: e} = this.options;
        e && e()
    }
    cancel() {
        this.cancelTime !== null && this.tick(this.cancelTime),
        this.teardown(),
        this.updateFinishedPromise()
    }
    teardown() {
        this.state = "idle",
        this.stopDriver(),
        this.resolveFinishedPromise(),
        this.updateFinishedPromise(),
        this.startTime = this.cancelTime = null,
        this.resolver.cancel()
    }
    stopDriver() {
        this.driver && (this.driver.stop(),
        this.driver = void 0)
    }
    sample(e) {
        return this.startTime = 0,
        this.tick(e, !0)
    }
}
const UA = new Set(["opacity", "clipPath", "filter", "transform"]);
function zA(t, e, r, {delay: i=0, duration: a=300, repeat: u=0, repeatType: c="loop", ease: f="easeInOut", times: h}={}) {
    const m = {
        [e]: r
    };
    h && (m.offset = h);
    const g = Xw(f, a);
    return Array.isArray(g) && (m.easing = g),
    t.animate(m, {
        delay: i,
        duration: a,
        easing: Array.isArray(g) ? "linear" : g,
        fill: "both",
        iterations: u + 1,
        direction: c === "reverse" ? "alternate" : "normal"
    })
}
const $A = Mf( () => Object.hasOwnProperty.call(Element.prototype, "animate"))
  , Al = 10
  , HA = 2e4;
function qA(t) {
    return Xf(t.type) || t.type === "spring" || !Gw(t.ease)
}
function WA(t, e) {
    const r = new uh({
        ...e,
        keyframes: t,
        repeat: 0,
        delay: 0,
        isGenerator: !0
    });
    let i = {
        done: !1,
        value: t[0]
    };
    const a = [];
    let u = 0;
    for (; !i.done && u < HA; )
        i = r.sample(u),
        a.push(i.value),
        u += Al;
    return {
        times: void 0,
        keyframes: a,
        duration: u - Al,
        ease: "linear"
    }
}
const Rx = {
    anticipate: ax,
    backInOut: ox,
    circInOut: ux
};
function KA(t) {
    return t in Rx
}
class $y extends Ex {
    constructor(e) {
        super(e);
        const {name: r, motionValue: i, element: a, keyframes: u} = this.options;
        this.resolver = new kx(u, (c, f) => this.onKeyframesResolved(c, f),r,i,a),
        this.resolver.scheduleResolve()
    }
    initPlayback(e, r) {
        var i;
        let {duration: a=300, times: u, ease: c, type: f, motionValue: h, name: m, startTime: g} = this.options;
        if (!(!((i = h.owner) === null || i === void 0) && i.current))
            return !1;
        if (typeof c == "string" && Cl() && KA(c) && (c = Rx[c]),
        qA(this.options)) {
            const {onComplete: x, onUpdate: E, motionValue: S, element: b, ...k} = this.options
              , P = WA(e, k);
            e = P.keyframes,
            e.length === 1 && (e[1] = e[0]),
            a = P.duration,
            u = P.times,
            c = P.ease,
            f = "keyframes"
        }
        const y = zA(h.owner.current, m, e, {
            ...this.options,
            duration: a,
            times: u,
            ease: c
        });
        return y.startTime = g ?? this.calcStartTime(),
        this.pendingTimeline ? (Py(y, this.pendingTimeline),
        this.pendingTimeline = void 0) : y.onfinish = () => {
            const {onComplete: x} = this.options;
            h.set(Kl(e, this.options, r)),
            x && x(),
            this.cancel(),
            this.resolveFinishedPromise()
        }
        ,
        {
            animation: y,
            duration: a,
            times: u,
            type: f,
            ease: c,
            keyframes: e
        }
    }
    get duration() {
        const {resolved: e} = this;
        if (!e)
            return 0;
        const {duration: r} = e;
        return Un(r)
    }
    get time() {
        const {resolved: e} = this;
        if (!e)
            return 0;
        const {animation: r} = e;
        return Un(r.currentTime || 0)
    }
    set time(e) {
        const {resolved: r} = this;
        if (!r)
            return;
        const {animation: i} = r;
        i.currentTime = Bn(e)
    }
    get speed() {
        const {resolved: e} = this;
        if (!e)
            return 1;
        const {animation: r} = e;
        return r.playbackRate
    }
    set speed(e) {
        const {resolved: r} = this;
        if (!r)
            return;
        const {animation: i} = r;
        i.playbackRate = e
    }
    get state() {
        const {resolved: e} = this;
        if (!e)
            return "idle";
        const {animation: r} = e;
        return r.playState
    }
    get startTime() {
        const {resolved: e} = this;
        if (!e)
            return null;
        const {animation: r} = e;
        return r.startTime
    }
    attachTimeline(e) {
        if (!this._resolved)
            this.pendingTimeline = e;
        else {
            const {resolved: r} = this;
            if (!r)
                return Ut;
            const {animation: i} = r;
            Py(i, e)
        }
        return Ut
    }
    play() {
        if (this.isStopped)
            return;
        const {resolved: e} = this;
        if (!e)
            return;
        const {animation: r} = e;
        r.playState === "finished" && this.updateFinishedPromise(),
        r.play()
    }
    pause() {
        const {resolved: e} = this;
        if (!e)
            return;
        const {animation: r} = e;
        r.pause()
    }
    stop() {
        if (this.resolver.cancel(),
        this.isStopped = !0,
        this.state === "idle")
            return;
        this.resolveFinishedPromise(),
        this.updateFinishedPromise();
        const {resolved: e} = this;
        if (!e)
            return;
        const {animation: r, keyframes: i, duration: a, type: u, ease: c, times: f} = e;
        if (r.playState === "idle" || r.playState === "finished")
            return;
        if (this.time) {
            const {motionValue: m, onUpdate: g, onComplete: y, element: x, ...E} = this.options
              , S = new uh({
                ...E,
                keyframes: i,
                duration: a,
                type: u,
                ease: c,
                times: f,
                isGenerator: !0
            })
              , b = Bn(this.time);
            m.setWithVelocity(S.sample(b - Al).value, S.sample(b).value, Al)
        }
        const {onStop: h} = this.options;
        h && h(),
        this.cancel()
    }
    complete() {
        const {resolved: e} = this;
        e && e.animation.finish()
    }
    cancel() {
        const {resolved: e} = this;
        e && e.animation.cancel()
    }
    static supports(e) {
        const {motionValue: r, name: i, repeatDelay: a, repeatType: u, damping: c, type: f} = e;
        return $A() && i && UA.has(i) && r && r.owner && r.owner.current instanceof HTMLElement && !r.owner.getProps().onUpdate && !a && u !== "mirror" && c !== 0 && f !== "inertia"
    }
}
const QA = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , GA = t => ({
    type: "spring",
    stiffness: 550,
    damping: t === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , XA = {
    type: "keyframes",
    duration: .8
}
  , YA = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , JA = (t, {keyframes: e}) => e.length > 2 ? XA : os.has(t) ? t.startsWith("scale") ? GA(e[1]) : QA : YA;
function ZA({when: t, delay: e, delayChildren: r, staggerChildren: i, staggerDirection: a, repeat: u, repeatType: c, repeatDelay: f, from: h, elapsed: m, ...g}) {
    return !!Object.keys(g).length
}
const ch = (t, e, r, i={}, a, u) => c => {
    const f = Gf(i, t) || {}
      , h = f.delay || i.delay || 0;
    let {elapsed: m=0} = i;
    m = m - Bn(h);
    let g = {
        keyframes: Array.isArray(r) ? r : [null, r],
        ease: "easeOut",
        velocity: e.getVelocity(),
        ...f,
        delay: -m,
        onUpdate: x => {
            e.set(x),
            f.onUpdate && f.onUpdate(x)
        }
        ,
        onComplete: () => {
            c(),
            f.onComplete && f.onComplete()
        }
        ,
        name: t,
        motionValue: e,
        element: u ? void 0 : a
    };
    ZA(f) || (g = {
        ...g,
        ...JA(t, g)
    }),
    g.duration && (g.duration = Bn(g.duration)),
    g.repeatDelay && (g.repeatDelay = Bn(g.repeatDelay)),
    g.from !== void 0 && (g.keyframes[0] = g.from);
    let y = !1;
    if ((g.type === !1 || g.duration === 0 && !g.repeatDelay) && (g.duration = 0,
    g.delay === 0 && (y = !0)),
    y && !u && e.get() !== void 0) {
        const x = Kl(g.keyframes, f);
        if (x !== void 0)
            return Be.update( () => {
                g.onUpdate(x),
                g.onComplete()
            }
            ),
            new y_([])
    }
    return !u && $y.supports(g) ? new $y(g) : new uh(g)
}
;
function eR({protectedKeys: t, needsAnimating: e}, r) {
    const i = t.hasOwnProperty(r) && e[r] !== !0;
    return e[r] = !1,
    i
}
function Nx(t, e, {delay: r=0, transitionOverride: i, type: a}={}) {
    var u;
    let {transition: c=t.getDefaultTransition(), transitionEnd: f, ...h} = e;
    i && (c = i);
    const m = []
      , g = a && t.animationState && t.animationState.getState()[a];
    for (const y in h) {
        const x = t.getValue(y, (u = t.latestValues[y]) !== null && u !== void 0 ? u : null)
          , E = h[y];
        if (E === void 0 || g && eR(g, y))
            continue;
        const S = {
            delay: r,
            ...Gf(c || {}, y)
        };
        let b = !1;
        if (window.MotionHandoffAnimation) {
            const P = tx(t);
            if (P) {
                const F = window.MotionHandoffAnimation(P, y, Be);
                F !== null && (S.startTime = F,
                b = !0)
            }
        }
        Zd(t, y),
        x.start(ch(y, x, E, t.shouldReduceMotion && os.has(y) ? {
            type: !1
        } : S, t, b));
        const k = x.animation;
        k && m.push(k)
    }
    return f && Promise.all(m).then( () => {
        Be.update( () => {
            f && N_(t, f)
        }
        )
    }
    ),
    m
}
function af(t, e, r={}) {
    var i;
    const a = Wl(t, e, r.type === "exit" ? (i = t.presenceContext) === null || i === void 0 ? void 0 : i.custom : void 0);
    let {transition: u=t.getDefaultTransition() || {}} = a || {};
    r.transitionOverride && (u = r.transitionOverride);
    const c = a ? () => Promise.all(Nx(t, a, r)) : () => Promise.resolve()
      , f = t.variantChildren && t.variantChildren.size ? (m=0) => {
        const {delayChildren: g=0, staggerChildren: y, staggerDirection: x} = u;
        return tR(t, e, g + m, y, x, r)
    }
    : () => Promise.resolve()
      , {when: h} = u;
    if (h) {
        const [m,g] = h === "beforeChildren" ? [c, f] : [f, c];
        return m().then( () => g())
    } else
        return Promise.all([c(), f(r.delay)])
}
function tR(t, e, r=0, i=0, a=1, u) {
    const c = []
      , f = (t.variantChildren.size - 1) * i
      , h = a === 1 ? (m=0) => m * i : (m=0) => f - m * i;
    return Array.from(t.variantChildren).sort(nR).forEach( (m, g) => {
        m.notify("AnimationStart", e),
        c.push(af(m, e, {
            ...u,
            delay: r + h(g)
        }).then( () => m.notify("AnimationComplete", e)))
    }
    ),
    Promise.all(c)
}
function nR(t, e) {
    return t.sortNodePosition(e)
}
function rR(t, e, r={}) {
    t.notify("AnimationStart", e);
    let i;
    if (Array.isArray(e)) {
        const a = e.map(u => af(t, u, r));
        i = Promise.all(a)
    } else if (typeof e == "string")
        i = af(t, e, r);
    else {
        const a = typeof e == "function" ? Wl(t, e, r.custom) : e;
        i = Promise.all(Nx(t, a, r))
    }
    return i.then( () => {
        t.notify("AnimationComplete", e)
    }
    )
}
const sR = Ff.length;
function Ox(t) {
    if (!t)
        return;
    if (!t.isControllingVariants) {
        const r = t.parent ? Ox(t.parent) || {} : {};
        return t.props.initial !== void 0 && (r.initial = t.props.initial),
        r
    }
    const e = {};
    for (let r = 0; r < sR; r++) {
        const i = Ff[r]
          , a = t.props[i];
        (yo(a) || a === !1) && (e[i] = a)
    }
    return e
}
const iR = [...Df].reverse()
  , oR = Df.length;
function aR(t) {
    return e => Promise.all(e.map( ({animation: r, options: i}) => rR(t, r, i)))
}
function lR(t) {
    let e = aR(t)
      , r = Hy()
      , i = !0;
    const a = h => (m, g) => {
        var y;
        const x = Wl(t, g, h === "exit" ? (y = t.presenceContext) === null || y === void 0 ? void 0 : y.custom : void 0);
        if (x) {
            const {transition: E, transitionEnd: S, ...b} = x;
            m = {
                ...m,
                ...b,
                ...S
            }
        }
        return m
    }
    ;
    function u(h) {
        e = h(t)
    }
    function c(h) {
        const {props: m} = t
          , g = Ox(t.parent) || {}
          , y = []
          , x = new Set;
        let E = {}
          , S = 1 / 0;
        for (let k = 0; k < oR; k++) {
            const P = iR[k]
              , F = r[P]
              , j = m[P] !== void 0 ? m[P] : g[P]
              , N = yo(j)
              , B = P === h ? F.isActive : null;
            B === !1 && (S = k);
            let K = j === g[P] && j !== m[P] && N;
            if (K && i && t.manuallyAnimateOnMount && (K = !1),
            F.protectedKeys = {
                ...E
            },
            !F.isActive && B === null || !j && !F.prevProp || Hl(j) || typeof j == "boolean")
                continue;
            const Q = uR(F.prevProp, j);
            let U = Q || P === h && F.isActive && !K && N || k > S && N
              , he = !1;
            const ee = Array.isArray(j) ? j : [j];
            let be = ee.reduce(a(P), {});
            B === !1 && (be = {});
            const {prevResolvedValues: Re={}} = F
              , Oe = {
                ...Re,
                ...be
            }
              , De = pe => {
                U = !0,
                x.has(pe) && (he = !0,
                x.delete(pe)),
                F.needsAnimating[pe] = !0;
                const V = t.getValue(pe);
                V && (V.liveStyle = !1)
            }
            ;
            for (const pe in Oe) {
                const V = be[pe]
                  , oe = Re[pe];
                if (E.hasOwnProperty(pe))
                    continue;
                let G = !1;
                Xd(V) && Xd(oe) ? G = !Ww(V, oe) : G = V !== oe,
                G ? V != null ? De(pe) : x.add(pe) : V !== void 0 && x.has(pe) ? De(pe) : F.protectedKeys[pe] = !0
            }
            F.prevProp = j,
            F.prevResolvedValues = be,
            F.isActive && (E = {
                ...E,
                ...be
            }),
            i && t.blockInitialAnimation && (U = !1),
            U && (!(K && Q) || he) && y.push(...ee.map(pe => ({
                animation: pe,
                options: {
                    type: P
                }
            })))
        }
        if (x.size) {
            const k = {};
            x.forEach(P => {
                const F = t.getBaseTarget(P)
                  , j = t.getValue(P);
                j && (j.liveStyle = !0),
                k[P] = F ?? null
            }
            ),
            y.push({
                animation: k
            })
        }
        let b = !!y.length;
        return i && (m.initial === !1 || m.initial === m.animate) && !t.manuallyAnimateOnMount && (b = !1),
        i = !1,
        b ? e(y) : Promise.resolve()
    }
    function f(h, m) {
        var g;
        if (r[h].isActive === m)
            return Promise.resolve();
        (g = t.variantChildren) === null || g === void 0 || g.forEach(x => {
            var E;
            return (E = x.animationState) === null || E === void 0 ? void 0 : E.setActive(h, m)
        }
        ),
        r[h].isActive = m;
        const y = c(h);
        for (const x in r)
            r[x].protectedKeys = {};
        return y
    }
    return {
        animateChanges: c,
        setActive: f,
        setAnimateFunction: u,
        getState: () => r,
        reset: () => {
            r = Hy(),
            i = !0
        }
    }
}
function uR(t, e) {
    return typeof e == "string" ? e !== t : Array.isArray(e) ? !Ww(e, t) : !1
}
function Ur(t=!1) {
    return {
        isActive: t,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function Hy() {
    return {
        animate: Ur(!0),
        whileInView: Ur(),
        whileHover: Ur(),
        whileTap: Ur(),
        whileDrag: Ur(),
        whileFocus: Ur(),
        exit: Ur()
    }
}
class Tr {
    constructor(e) {
        this.isMounted = !1,
        this.node = e
    }
    update() {}
}
class cR extends Tr {
    constructor(e) {
        super(e),
        e.animationState || (e.animationState = lR(e))
    }
    updateAnimationControlsSubscription() {
        const {animate: e} = this.node.getProps();
        Hl(e) && (this.unmountControls = e.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {animate: e} = this.node.getProps()
          , {animate: r} = this.node.prevProps || {};
        e !== r && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var e;
        this.node.animationState.reset(),
        (e = this.unmountControls) === null || e === void 0 || e.call(this)
    }
}
let dR = 0;
class fR extends Tr {
    constructor() {
        super(...arguments),
        this.id = dR++
    }
    update() {
        if (!this.node.presenceContext)
            return;
        const {isPresent: e, onExitComplete: r} = this.node.presenceContext
          , {isPresent: i} = this.node.prevPresenceContext || {};
        if (!this.node.animationState || e === i)
            return;
        const a = this.node.animationState.setActive("exit", !e);
        r && !e && a.then( () => r(this.id))
    }
    mount() {
        const {register: e} = this.node.presenceContext || {};
        e && (this.unmount = e(this.id))
    }
    unmount() {}
}
const hR = {
    animation: {
        Feature: cR
    },
    exit: {
        Feature: fR
    }
};
function So(t, e, r, i={
    passive: !0
}) {
    return t.addEventListener(e, r, i),
    () => t.removeEventListener(e, r)
}
function Fo(t) {
    return {
        point: {
            x: t.pageX,
            y: t.pageY
        }
    }
}
const pR = t => e => Jf(e) && t(e, Fo(e));
function fo(t, e, r, i) {
    return So(t, e, pR(r), i)
}
const qy = (t, e) => Math.abs(t - e);
function mR(t, e) {
    const r = qy(t.x, e.x)
      , i = qy(t.y, e.y);
    return Math.sqrt(r ** 2 + i ** 2)
}
class jx {
    constructor(e, r, {transformPagePoint: i, contextWindow: a, dragSnapToOrigin: u=!1}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const y = hd(this.lastMoveEventInfo, this.history)
              , x = this.startEvent !== null
              , E = mR(y.offset, {
                x: 0,
                y: 0
            }) >= 3;
            if (!x && !E)
                return;
            const {point: S} = y
              , {timestamp: b} = ht;
            this.history.push({
                ...S,
                timestamp: b
            });
            const {onStart: k, onMove: P} = this.handlers;
            x || (k && k(this.lastMoveEvent, y),
            this.startEvent = this.lastMoveEvent),
            P && P(this.lastMoveEvent, y)
        }
        ,
        this.handlePointerMove = (y, x) => {
            this.lastMoveEvent = y,
            this.lastMoveEventInfo = fd(x, this.transformPagePoint),
            Be.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (y, x) => {
            this.end();
            const {onEnd: E, onSessionEnd: S, resumeAnimation: b} = this.handlers;
            if (this.dragSnapToOrigin && b && b(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const k = hd(y.type === "pointercancel" ? this.lastMoveEventInfo : fd(x, this.transformPagePoint), this.history);
            this.startEvent && E && E(y, k),
            S && S(y, k)
        }
        ,
        !Jf(e))
            return;
        this.dragSnapToOrigin = u,
        this.handlers = r,
        this.transformPagePoint = i,
        this.contextWindow = a || window;
        const c = Fo(e)
          , f = fd(c, this.transformPagePoint)
          , {point: h} = f
          , {timestamp: m} = ht;
        this.history = [{
            ...h,
            timestamp: m
        }];
        const {onSessionStart: g} = r;
        g && g(e, hd(f, this.history)),
        this.removeListeners = Do(fo(this.contextWindow, "pointermove", this.handlePointerMove), fo(this.contextWindow, "pointerup", this.handlePointerUp), fo(this.contextWindow, "pointercancel", this.handlePointerUp))
    }
    updateHandlers(e) {
        this.handlers = e
    }
    end() {
        this.removeListeners && this.removeListeners(),
        kr(this.updatePoint)
    }
}
function fd(t, e) {
    return e ? {
        point: e(t.point)
    } : t
}
function Wy(t, e) {
    return {
        x: t.x - e.x,
        y: t.y - e.y
    }
}
function hd({point: t}, e) {
    return {
        point: t,
        delta: Wy(t, Mx(e)),
        offset: Wy(t, gR(e)),
        velocity: yR(e, .1)
    }
}
function gR(t) {
    return t[0]
}
function Mx(t) {
    return t[t.length - 1]
}
function yR(t, e) {
    if (t.length < 2)
        return {
            x: 0,
            y: 0
        };
    let r = t.length - 1
      , i = null;
    const a = Mx(t);
    for (; r >= 0 && (i = t[r],
    !(a.timestamp - i.timestamp > Bn(e))); )
        r--;
    if (!i)
        return {
            x: 0,
            y: 0
        };
    const u = Un(a.timestamp - i.timestamp);
    if (u === 0)
        return {
            x: 0,
            y: 0
        };
    const c = {
        x: (a.x - i.x) / u,
        y: (a.y - i.y) / u
    };
    return c.x === 1 / 0 && (c.x = 0),
    c.y === 1 / 0 && (c.y = 0),
    c
}
const Lx = 1e-4
  , vR = 1 - Lx
  , wR = 1 + Lx
  , Dx = .01
  , xR = 0 - Dx
  , SR = 0 + Dx;
function zt(t) {
    return t.max - t.min
}
function bR(t, e, r) {
    return Math.abs(t - e) <= r
}
function Ky(t, e, r, i=.5) {
    t.origin = i,
    t.originPoint = qe(e.min, e.max, t.origin),
    t.scale = zt(r) / zt(e),
    t.translate = qe(r.min, r.max, t.origin) - t.originPoint,
    (t.scale >= vR && t.scale <= wR || isNaN(t.scale)) && (t.scale = 1),
    (t.translate >= xR && t.translate <= SR || isNaN(t.translate)) && (t.translate = 0)
}
function ho(t, e, r, i) {
    Ky(t.x, e.x, r.x, i ? i.originX : void 0),
    Ky(t.y, e.y, r.y, i ? i.originY : void 0)
}
function Qy(t, e, r) {
    t.min = r.min + e.min,
    t.max = t.min + zt(e)
}
function kR(t, e, r) {
    Qy(t.x, e.x, r.x),
    Qy(t.y, e.y, r.y)
}
function Gy(t, e, r) {
    t.min = e.min - r.min,
    t.max = t.min + zt(e)
}
function po(t, e, r) {
    Gy(t.x, e.x, r.x),
    Gy(t.y, e.y, r.y)
}
function ER(t, {min: e, max: r}, i) {
    return e !== void 0 && t < e ? t = i ? qe(e, t, i.min) : Math.max(t, e) : r !== void 0 && t > r && (t = i ? qe(r, t, i.max) : Math.min(t, r)),
    t
}
function Xy(t, e, r) {
    return {
        min: e !== void 0 ? t.min + e : void 0,
        max: r !== void 0 ? t.max + r - (t.max - t.min) : void 0
    }
}
function TR(t, {top: e, left: r, bottom: i, right: a}) {
    return {
        x: Xy(t.x, r, a),
        y: Xy(t.y, e, i)
    }
}
function Yy(t, e) {
    let r = e.min - t.min
      , i = e.max - t.max;
    return e.max - e.min < t.max - t.min && ([r,i] = [i, r]),
    {
        min: r,
        max: i
    }
}
function CR(t, e) {
    return {
        x: Yy(t.x, e.x),
        y: Yy(t.y, e.y)
    }
}
function PR(t, e) {
    let r = .5;
    const i = zt(t)
      , a = zt(e);
    return a > i ? r = ti(e.min, e.max - i, t.min) : i > a && (r = ti(t.min, t.max - a, e.min)),
    zn(0, 1, r)
}
function _R(t, e) {
    const r = {};
    return e.min !== void 0 && (r.min = e.min - t.min),
    e.max !== void 0 && (r.max = e.max - t.min),
    r
}
const lf = .35;
function AR(t=lf) {
    return t === !1 ? t = 0 : t === !0 && (t = lf),
    {
        x: Jy(t, "left", "right"),
        y: Jy(t, "top", "bottom")
    }
}
function Jy(t, e, r) {
    return {
        min: Zy(t, e),
        max: Zy(t, r)
    }
}
function Zy(t, e) {
    return typeof t == "number" ? t : t[e] || 0
}
const e0 = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , Fs = () => ({
    x: e0(),
    y: e0()
})
  , t0 = () => ({
    min: 0,
    max: 0
})
  , Je = () => ({
    x: t0(),
    y: t0()
});
function Xt(t) {
    return [t("x"), t("y")]
}
function Fx({top: t, left: e, right: r, bottom: i}) {
    return {
        x: {
            min: e,
            max: r
        },
        y: {
            min: t,
            max: i
        }
    }
}
function RR({x: t, y: e}) {
    return {
        top: e.min,
        right: t.max,
        bottom: e.max,
        left: t.min
    }
}
function NR(t, e) {
    if (!e)
        return t;
    const r = e({
        x: t.left,
        y: t.top
    })
      , i = e({
        x: t.right,
        y: t.bottom
    });
    return {
        top: r.y,
        left: r.x,
        bottom: i.y,
        right: i.x
    }
}
function pd(t) {
    return t === void 0 || t === 1
}
function uf({scale: t, scaleX: e, scaleY: r}) {
    return !pd(t) || !pd(e) || !pd(r)
}
function zr(t) {
    return uf(t) || Ix(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY
}
function Ix(t) {
    return n0(t.x) || n0(t.y)
}
function n0(t) {
    return t && t !== "0%"
}
function Rl(t, e, r) {
    const i = t - r
      , a = e * i;
    return r + a
}
function r0(t, e, r, i, a) {
    return a !== void 0 && (t = Rl(t, a, i)),
    Rl(t, r, i) + e
}
function cf(t, e=0, r=1, i, a) {
    t.min = r0(t.min, e, r, i, a),
    t.max = r0(t.max, e, r, i, a)
}
function Vx(t, {x: e, y: r}) {
    cf(t.x, e.translate, e.scale, e.originPoint),
    cf(t.y, r.translate, r.scale, r.originPoint)
}
const s0 = .999999999999
  , i0 = 1.0000000000001;
function OR(t, e, r, i=!1) {
    const a = r.length;
    if (!a)
        return;
    e.x = e.y = 1;
    let u, c;
    for (let f = 0; f < a; f++) {
        u = r[f],
        c = u.projectionDelta;
        const {visualElement: h} = u.options;
        h && h.props.style && h.props.style.display === "contents" || (i && u.options.layoutScroll && u.scroll && u !== u.root && Vs(t, {
            x: -u.scroll.offset.x,
            y: -u.scroll.offset.y
        }),
        c && (e.x *= c.x.scale,
        e.y *= c.y.scale,
        Vx(t, c)),
        i && zr(u.latestValues) && Vs(t, u.latestValues))
    }
    e.x < i0 && e.x > s0 && (e.x = 1),
    e.y < i0 && e.y > s0 && (e.y = 1)
}
function Is(t, e) {
    t.min = t.min + e,
    t.max = t.max + e
}
function o0(t, e, r, i, a=.5) {
    const u = qe(t.min, t.max, a);
    cf(t, e, r, u, i)
}
function Vs(t, e) {
    o0(t.x, e.x, e.scaleX, e.scale, e.originX),
    o0(t.y, e.y, e.scaleY, e.scale, e.originY)
}
function Bx(t, e) {
    return Fx(NR(t.getBoundingClientRect(), e))
}
function jR(t, e, r) {
    const i = Bx(t, r)
      , {scroll: a} = e;
    return a && (Is(i.x, a.offset.x),
    Is(i.y, a.offset.y)),
    i
}
const Ux = ({current: t}) => t ? t.ownerDocument.defaultView : null
  , MR = new WeakMap;
class LR {
    constructor(e) {
        this.openDragLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = Je(),
        this.visualElement = e
    }
    start(e, {snapToCursor: r=!1}={}) {
        const {presenceContext: i} = this.visualElement;
        if (i && i.isPresent === !1)
            return;
        const a = g => {
            const {dragSnapToOrigin: y} = this.getProps();
            y ? this.pauseAnimation() : this.stopAnimation(),
            r && this.snapToCursor(Fo(g).point)
        }
          , u = (g, y) => {
            const {drag: x, dragPropagation: E, onDragStart: S} = this.getProps();
            if (x && !E && (this.openDragLock && this.openDragLock(),
            this.openDragLock = C_(x),
            !this.openDragLock))
                return;
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            Xt(k => {
                let P = this.getAxisMotionValue(k).get() || 0;
                if (En.test(P)) {
                    const {projection: F} = this.visualElement;
                    if (F && F.layout) {
                        const j = F.layout.layoutBox[k];
                        j && (P = zt(j) * (parseFloat(P) / 100))
                    }
                }
                this.originPoint[k] = P
            }
            ),
            S && Be.postRender( () => S(g, y)),
            Zd(this.visualElement, "transform");
            const {animationState: b} = this.visualElement;
            b && b.setActive("whileDrag", !0)
        }
          , c = (g, y) => {
            const {dragPropagation: x, dragDirectionLock: E, onDirectionLock: S, onDrag: b} = this.getProps();
            if (!x && !this.openDragLock)
                return;
            const {offset: k} = y;
            if (E && this.currentDirection === null) {
                this.currentDirection = DR(k),
                this.currentDirection !== null && S && S(this.currentDirection);
                return
            }
            this.updateAxis("x", y.point, k),
            this.updateAxis("y", y.point, k),
            this.visualElement.render(),
            b && b(g, y)
        }
          , f = (g, y) => this.stop(g, y)
          , h = () => Xt(g => {
            var y;
            return this.getAnimationState(g) === "paused" && ((y = this.getAxisMotionValue(g).animation) === null || y === void 0 ? void 0 : y.play())
        }
        )
          , {dragSnapToOrigin: m} = this.getProps();
        this.panSession = new jx(e,{
            onSessionStart: a,
            onStart: u,
            onMove: c,
            onSessionEnd: f,
            resumeAnimation: h
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: m,
            contextWindow: Ux(this.visualElement)
        })
    }
    stop(e, r) {
        const i = this.isDragging;
        if (this.cancel(),
        !i)
            return;
        const {velocity: a} = r;
        this.startAnimation(a);
        const {onDragEnd: u} = this.getProps();
        u && Be.postRender( () => u(e, r))
    }
    cancel() {
        this.isDragging = !1;
        const {projection: e, animationState: r} = this.visualElement;
        e && (e.isAnimationBlocked = !1),
        this.panSession && this.panSession.end(),
        this.panSession = void 0;
        const {dragPropagation: i} = this.getProps();
        !i && this.openDragLock && (this.openDragLock(),
        this.openDragLock = null),
        r && r.setActive("whileDrag", !1)
    }
    updateAxis(e, r, i) {
        const {drag: a} = this.getProps();
        if (!i || !sl(e, a, this.currentDirection))
            return;
        const u = this.getAxisMotionValue(e);
        let c = this.originPoint[e] + i[e];
        this.constraints && this.constraints[e] && (c = ER(c, this.constraints[e], this.elastic[e])),
        u.set(c)
    }
    resolveConstraints() {
        var e;
        const {dragConstraints: r, dragElastic: i} = this.getProps()
          , a = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (e = this.visualElement.projection) === null || e === void 0 ? void 0 : e.layout
          , u = this.constraints;
        r && Ls(r) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : r && a ? this.constraints = TR(a.layoutBox, r) : this.constraints = !1,
        this.elastic = AR(i),
        u !== this.constraints && a && this.constraints && !this.hasMutatedConstraints && Xt(c => {
            this.constraints !== !1 && this.getAxisMotionValue(c) && (this.constraints[c] = _R(a.layoutBox[c], this.constraints[c]))
        }
        )
    }
    resolveRefConstraints() {
        const {dragConstraints: e, onMeasureDragConstraints: r} = this.getProps();
        if (!e || !Ls(e))
            return !1;
        const i = e.current
          , {projection: a} = this.visualElement;
        if (!a || !a.layout)
            return !1;
        const u = jR(i, a.root, this.visualElement.getTransformPagePoint());
        let c = CR(a.layout.layoutBox, u);
        if (r) {
            const f = r(RR(c));
            this.hasMutatedConstraints = !!f,
            f && (c = Fx(f))
        }
        return c
    }
    startAnimation(e) {
        const {drag: r, dragMomentum: i, dragElastic: a, dragTransition: u, dragSnapToOrigin: c, onDragTransitionEnd: f} = this.getProps()
          , h = this.constraints || {}
          , m = Xt(g => {
            if (!sl(g, r, this.currentDirection))
                return;
            let y = h && h[g] || {};
            c && (y = {
                min: 0,
                max: 0
            });
            const x = a ? 200 : 1e6
              , E = a ? 40 : 1e7
              , S = {
                type: "inertia",
                velocity: i ? e[g] : 0,
                bounceStiffness: x,
                bounceDamping: E,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...u,
                ...y
            };
            return this.startAxisValueAnimation(g, S)
        }
        );
        return Promise.all(m).then(f)
    }
    startAxisValueAnimation(e, r) {
        const i = this.getAxisMotionValue(e);
        return Zd(this.visualElement, e),
        i.start(ch(e, i, 0, r, this.visualElement, !1))
    }
    stopAnimation() {
        Xt(e => this.getAxisMotionValue(e).stop())
    }
    pauseAnimation() {
        Xt(e => {
            var r;
            return (r = this.getAxisMotionValue(e).animation) === null || r === void 0 ? void 0 : r.pause()
        }
        )
    }
    getAnimationState(e) {
        var r;
        return (r = this.getAxisMotionValue(e).animation) === null || r === void 0 ? void 0 : r.state
    }
    getAxisMotionValue(e) {
        const r = `_drag${e.toUpperCase()}`
          , i = this.visualElement.getProps()
          , a = i[r];
        return a || this.visualElement.getValue(e, (i.initial ? i.initial[e] : void 0) || 0)
    }
    snapToCursor(e) {
        Xt(r => {
            const {drag: i} = this.getProps();
            if (!sl(r, i, this.currentDirection))
                return;
            const {projection: a} = this.visualElement
              , u = this.getAxisMotionValue(r);
            if (a && a.layout) {
                const {min: c, max: f} = a.layout.layoutBox[r];
                u.set(e[r] - qe(c, f, .5))
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        const {drag: e, dragConstraints: r} = this.getProps()
          , {projection: i} = this.visualElement;
        if (!Ls(r) || !i || !this.constraints)
            return;
        this.stopAnimation();
        const a = {
            x: 0,
            y: 0
        };
        Xt(c => {
            const f = this.getAxisMotionValue(c);
            if (f && this.constraints !== !1) {
                const h = f.get();
                a[c] = PR({
                    min: h,
                    max: h
                }, this.constraints[c])
            }
        }
        );
        const {transformTemplate: u} = this.visualElement.getProps();
        this.visualElement.current.style.transform = u ? u({}, "") : "none",
        i.root && i.root.updateScroll(),
        i.updateLayout(),
        this.resolveConstraints(),
        Xt(c => {
            if (!sl(c, e, null))
                return;
            const f = this.getAxisMotionValue(c)
              , {min: h, max: m} = this.constraints[c];
            f.set(qe(h, m, a[c]))
        }
        )
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        MR.set(this.visualElement, this);
        const e = this.visualElement.current
          , r = fo(e, "pointerdown", h => {
            const {drag: m, dragListener: g=!0} = this.getProps();
            m && g && this.start(h)
        }
        )
          , i = () => {
            const {dragConstraints: h} = this.getProps();
            Ls(h) && h.current && (this.constraints = this.resolveRefConstraints())
        }
          , {projection: a} = this.visualElement
          , u = a.addEventListener("measure", i);
        a && !a.layout && (a.root && a.root.updateScroll(),
        a.updateLayout()),
        Be.read(i);
        const c = So(window, "resize", () => this.scalePositionWithinConstraints())
          , f = a.addEventListener("didUpdate", ( ({delta: h, hasLayoutChanged: m}) => {
            this.isDragging && m && (Xt(g => {
                const y = this.getAxisMotionValue(g);
                y && (this.originPoint[g] += h[g].translate,
                y.set(y.get() + h[g].translate))
            }
            ),
            this.visualElement.render())
        }
        ));
        return () => {
            c(),
            r(),
            u(),
            f && f()
        }
    }
    getProps() {
        const e = this.visualElement.getProps()
          , {drag: r=!1, dragDirectionLock: i=!1, dragPropagation: a=!1, dragConstraints: u=!1, dragElastic: c=lf, dragMomentum: f=!0} = e;
        return {
            ...e,
            drag: r,
            dragDirectionLock: i,
            dragPropagation: a,
            dragConstraints: u,
            dragElastic: c,
            dragMomentum: f
        }
    }
}
function sl(t, e, r) {
    return (e === !0 || e === t) && (r === null || r === t)
}
function DR(t, e=10) {
    let r = null;
    return Math.abs(t.y) > e ? r = "y" : Math.abs(t.x) > e && (r = "x"),
    r
}
class FR extends Tr {
    constructor(e) {
        super(e),
        this.removeGroupControls = Ut,
        this.removeListeners = Ut,
        this.controls = new LR(e)
    }
    mount() {
        const {dragControls: e} = this.node.getProps();
        e && (this.removeGroupControls = e.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || Ut
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners()
    }
}
const a0 = t => (e, r) => {
    t && Be.postRender( () => t(e, r))
}
;
class IR extends Tr {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = Ut
    }
    onPointerDown(e) {
        this.session = new jx(e,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: Ux(this.node)
        })
    }
    createPanHandlers() {
        const {onPanSessionStart: e, onPanStart: r, onPan: i, onPanEnd: a} = this.node.getProps();
        return {
            onSessionStart: a0(e),
            onStart: a0(r),
            onMove: i,
            onEnd: (u, c) => {
                delete this.session,
                a && Be.postRender( () => a(u, c))
            }
        }
    }
    mount() {
        this.removePointerDownListener = fo(this.node.current, "pointerdown", e => this.onPointerDown(e))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
function VR() {
    const t = O.useContext(zl);
    if (t === null)
        return [!0, null];
    const {isPresent: e, onExitComplete: r, register: i} = t
      , a = O.useId();
    O.useEffect( () => i(a), []);
    const u = O.useCallback( () => r && r(a), [a, r]);
    return !e && r ? [!1, u] : [!0]
}
const yl = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
};
function l0(t, e) {
    return e.max === e.min ? 0 : t / (e.max - e.min) * 100
}
const eo = {
    correct: (t, e) => {
        if (!e.target)
            return t;
        if (typeof t == "string")
            if (fe.test(t))
                t = parseFloat(t);
            else
                return t;
        const r = l0(t, e.target.x)
          , i = l0(t, e.target.y);
        return `${r}% ${i}%`
    }
}
  , BR = {
    correct: (t, {treeScale: e, projectionDelta: r}) => {
        const i = t
          , a = Er.parse(t);
        if (a.length > 5)
            return i;
        const u = Er.createTransformer(t)
          , c = typeof a[0] != "number" ? 1 : 0
          , f = r.x.scale * e.x
          , h = r.y.scale * e.y;
        a[0 + c] /= f,
        a[1 + c] /= h;
        const m = qe(f, h, .5);
        return typeof a[2 + c] == "number" && (a[2 + c] /= m),
        typeof a[3 + c] == "number" && (a[3 + c] /= m),
        u(a)
    }
};
class UR extends O.Component {
    componentDidMount() {
        const {visualElement: e, layoutGroup: r, switchLayoutGroup: i, layoutId: a} = this.props
          , {projection: u} = e;
        $2(zR),
        u && (r.group && r.group.add(u),
        i && i.register && a && i.register(u),
        u.root.didUpdate(),
        u.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }
        ),
        u.setOptions({
            ...u.options,
            onExitComplete: () => this.safeToRemove()
        })),
        yl.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(e) {
        const {layoutDependency: r, visualElement: i, drag: a, isPresent: u} = this.props
          , c = i.projection;
        return c && (c.isPresent = u,
        a || e.layoutDependency !== r || r === void 0 ? c.willUpdate() : this.safeToRemove(),
        e.isPresent !== u && (u ? c.promote() : c.relegate() || Be.postRender( () => {
            const f = c.getStack();
            (!f || !f.members.length) && this.safeToRemove()
        }
        ))),
        null
    }
    componentDidUpdate() {
        const {projection: e} = this.props.visualElement;
        e && (e.root.didUpdate(),
        Vf.postRender( () => {
            !e.currentAnimation && e.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        const {visualElement: e, layoutGroup: r, switchLayoutGroup: i} = this.props
          , {projection: a} = e;
        a && (a.scheduleCheckAfterUnmount(),
        r && r.group && r.group.remove(a),
        i && i.deregister && i.deregister(a))
    }
    safeToRemove() {
        const {safeToRemove: e} = this.props;
        e && e()
    }
    render() {
        return null
    }
}
function zx(t) {
    const [e,r] = VR()
      , i = O.useContext(jf);
    return w.jsx(UR, {
        ...t,
        layoutGroup: i,
        switchLayoutGroup: O.useContext(jw),
        isPresent: e,
        safeToRemove: r
    })
}
const zR = {
    borderRadius: {
        ...eo,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: eo,
    borderTopRightRadius: eo,
    borderBottomLeftRadius: eo,
    borderBottomRightRadius: eo,
    boxShadow: BR
};
function $R(t, e, r) {
    const i = St(t) ? t : wo(t);
    return i.start(ch("", i, e, r)),
    i.animation
}
function HR(t) {
    return t instanceof SVGElement && t.tagName !== "svg"
}
const qR = (t, e) => t.depth - e.depth;
class WR {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(e) {
        Zf(this.children, e),
        this.isDirty = !0
    }
    remove(e) {
        eh(this.children, e),
        this.isDirty = !0
    }
    forEach(e) {
        this.isDirty && this.children.sort(qR),
        this.isDirty = !1,
        this.children.forEach(e)
    }
}
function KR(t, e) {
    const r = Tn.now()
      , i = ({timestamp: a}) => {
        const u = a - r;
        u >= e && (kr(i),
        t(u - e))
    }
    ;
    return Be.read(i, !0),
    () => kr(i)
}
const $x = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"]
  , QR = $x.length
  , u0 = t => typeof t == "string" ? parseFloat(t) : t
  , c0 = t => typeof t == "number" || fe.test(t);
function GR(t, e, r, i, a, u) {
    a ? (t.opacity = qe(0, r.opacity !== void 0 ? r.opacity : 1, XR(i)),
    t.opacityExit = qe(e.opacity !== void 0 ? e.opacity : 1, 0, YR(i))) : u && (t.opacity = qe(e.opacity !== void 0 ? e.opacity : 1, r.opacity !== void 0 ? r.opacity : 1, i));
    for (let c = 0; c < QR; c++) {
        const f = `border${$x[c]}Radius`;
        let h = d0(e, f)
          , m = d0(r, f);
        if (h === void 0 && m === void 0)
            continue;
        h || (h = 0),
        m || (m = 0),
        h === 0 || m === 0 || c0(h) === c0(m) ? (t[f] = Math.max(qe(u0(h), u0(m), i), 0),
        (En.test(m) || En.test(h)) && (t[f] += "%")) : t[f] = m
    }
    (e.rotate || r.rotate) && (t.rotate = qe(e.rotate || 0, r.rotate || 0, i))
}
function d0(t, e) {
    return t[e] !== void 0 ? t[e] : t.borderRadius
}
const XR = Hx(0, .5, lx)
  , YR = Hx(.5, .95, Ut);
function Hx(t, e, r) {
    return i => i < t ? 0 : i > e ? 1 : r(ti(t, e, i))
}
function f0(t, e) {
    t.min = e.min,
    t.max = e.max
}
function Gt(t, e) {
    f0(t.x, e.x),
    f0(t.y, e.y)
}
function h0(t, e) {
    t.translate = e.translate,
    t.scale = e.scale,
    t.originPoint = e.originPoint,
    t.origin = e.origin
}
function p0(t, e, r, i, a) {
    return t -= e,
    t = Rl(t, 1 / r, i),
    a !== void 0 && (t = Rl(t, 1 / a, i)),
    t
}
function JR(t, e=0, r=1, i=.5, a, u=t, c=t) {
    if (En.test(e) && (e = parseFloat(e),
    e = qe(c.min, c.max, e / 100) - c.min),
    typeof e != "number")
        return;
    let f = qe(u.min, u.max, i);
    t === u && (f -= e),
    t.min = p0(t.min, e, r, f, a),
    t.max = p0(t.max, e, r, f, a)
}
function m0(t, e, [r,i,a], u, c) {
    JR(t, e[r], e[i], e[a], e.scale, u, c)
}
const ZR = ["x", "scaleX", "originX"]
  , eN = ["y", "scaleY", "originY"];
function g0(t, e, r, i) {
    m0(t.x, e, ZR, r ? r.x : void 0, i ? i.x : void 0),
    m0(t.y, e, eN, r ? r.y : void 0, i ? i.y : void 0)
}
function y0(t) {
    return t.translate === 0 && t.scale === 1
}
function qx(t) {
    return y0(t.x) && y0(t.y)
}
function v0(t, e) {
    return t.min === e.min && t.max === e.max
}
function tN(t, e) {
    return v0(t.x, e.x) && v0(t.y, e.y)
}
function w0(t, e) {
    return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max)
}
function Wx(t, e) {
    return w0(t.x, e.x) && w0(t.y, e.y)
}
function x0(t) {
    return zt(t.x) / zt(t.y)
}
function S0(t, e) {
    return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint
}
class nN {
    constructor() {
        this.members = []
    }
    add(e) {
        Zf(this.members, e),
        e.scheduleRender()
    }
    remove(e) {
        if (eh(this.members, e),
        e === this.prevLead && (this.prevLead = void 0),
        e === this.lead) {
            const r = this.members[this.members.length - 1];
            r && this.promote(r)
        }
    }
    relegate(e) {
        const r = this.members.findIndex(a => e === a);
        if (r === 0)
            return !1;
        let i;
        for (let a = r; a >= 0; a--) {
            const u = this.members[a];
            if (u.isPresent !== !1) {
                i = u;
                break
            }
        }
        return i ? (this.promote(i),
        !0) : !1
    }
    promote(e, r) {
        const i = this.lead;
        if (e !== i && (this.prevLead = i,
        this.lead = e,
        e.show(),
        i)) {
            i.instance && i.scheduleRender(),
            e.scheduleRender(),
            e.resumeFrom = i,
            r && (e.resumeFrom.preserveOpacity = !0),
            i.snapshot && (e.snapshot = i.snapshot,
            e.snapshot.latestValues = i.animationValues || i.latestValues),
            e.root && e.root.isUpdating && (e.isLayoutDirty = !0);
            const {crossfade: a} = e.options;
            a === !1 && i.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(e => {
            const {options: r, resumingFrom: i} = e;
            r.onExitComplete && r.onExitComplete(),
            i && i.options.onExitComplete && i.options.onExitComplete()
        }
        )
    }
    scheduleRender() {
        this.members.forEach(e => {
            e.instance && e.scheduleRender(!1)
        }
        )
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}
function rN(t, e, r) {
    let i = "";
    const a = t.x.translate / e.x
      , u = t.y.translate / e.y
      , c = (r == null ? void 0 : r.z) || 0;
    if ((a || u || c) && (i = `translate3d(${a}px, ${u}px, ${c}px) `),
    (e.x !== 1 || e.y !== 1) && (i += `scale(${1 / e.x}, ${1 / e.y}) `),
    r) {
        const {transformPerspective: m, rotate: g, rotateX: y, rotateY: x, skewX: E, skewY: S} = r;
        m && (i = `perspective(${m}px) ${i}`),
        g && (i += `rotate(${g}deg) `),
        y && (i += `rotateX(${y}deg) `),
        x && (i += `rotateY(${x}deg) `),
        E && (i += `skewX(${E}deg) `),
        S && (i += `skewY(${S}deg) `)
    }
    const f = t.x.scale * e.x
      , h = t.y.scale * e.y;
    return (f !== 1 || h !== 1) && (i += `scale(${f}, ${h})`),
    i || "none"
}
const $r = {
    type: "projectionFrame",
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0
}
  , ao = typeof window < "u" && window.MotionDebug !== void 0
  , md = ["", "X", "Y", "Z"]
  , sN = {
    visibility: "hidden"
}
  , b0 = 1e3;
let iN = 0;
function gd(t, e, r, i) {
    const {latestValues: a} = e;
    a[t] && (r[t] = a[t],
    e.setStaticValue(t, 0),
    i && (i[t] = 0))
}
function Kx(t) {
    if (t.hasCheckedOptimisedAppear = !0,
    t.root === t)
        return;
    const {visualElement: e} = t.options;
    if (!e)
        return;
    const r = tx(e);
    if (window.MotionHasOptimisedAnimation(r, "transform")) {
        const {layout: a, layoutId: u} = t.options;
        window.MotionCancelOptimisedAnimation(r, "transform", Be, !(a || u))
    }
    const {parent: i} = t;
    i && !i.hasCheckedOptimisedAppear && Kx(i)
}
function Qx({attachResizeListener: t, defaultParent: e, measureScroll: r, checkIsScrollRoot: i, resetTransform: a}) {
    return class {
        constructor(c={}, f=e == null ? void 0 : e()) {
            this.id = iN++,
            this.animationId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.hasCheckedOptimisedAppear = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.updateScheduled = !1,
            this.scheduleUpdate = () => this.update(),
            this.projectionUpdateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                this.projectionUpdateScheduled = !1,
                ao && ($r.totalNodes = $r.resolvedTargetDeltas = $r.recalculatedProjection = 0),
                this.nodes.forEach(lN),
                this.nodes.forEach(hN),
                this.nodes.forEach(pN),
                this.nodes.forEach(uN),
                ao && window.MotionDebug.record($r)
            }
            ,
            this.resolvedRelativeTargetAt = 0,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = c,
            this.root = f ? f.root || f : this,
            this.path = f ? [...f.path, f] : [],
            this.parent = f,
            this.depth = f ? f.depth + 1 : 0;
            for (let h = 0; h < this.path.length; h++)
                this.path[h].shouldResetTransform = !0;
            this.root === this && (this.nodes = new WR)
        }
        addEventListener(c, f) {
            return this.eventHandlers.has(c) || this.eventHandlers.set(c, new th),
            this.eventHandlers.get(c).add(f)
        }
        notifyListeners(c, ...f) {
            const h = this.eventHandlers.get(c);
            h && h.notify(...f)
        }
        hasListeners(c) {
            return this.eventHandlers.has(c)
        }
        mount(c, f=this.root.hasTreeAnimated) {
            if (this.instance)
                return;
            this.isSVG = HR(c),
            this.instance = c;
            const {layoutId: h, layout: m, visualElement: g} = this.options;
            if (g && !g.current && g.mount(c),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            f && (m || h) && (this.isLayoutDirty = !0),
            t) {
                let y;
                const x = () => this.root.updateBlockedByResize = !1;
                t(c, () => {
                    this.root.updateBlockedByResize = !0,
                    y && y(),
                    y = KR(x, 250),
                    yl.hasAnimatedSinceResize && (yl.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(E0))
                }
                )
            }
            h && this.root.registerSharedNode(h, this),
            this.options.animate !== !1 && g && (h || m) && this.addEventListener("didUpdate", ({delta: y, hasLayoutChanged: x, hasRelativeTargetChanged: E, layout: S}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                const b = this.options.transition || g.getDefaultTransition() || wN
                  , {onLayoutAnimationStart: k, onLayoutAnimationComplete: P} = g.getProps()
                  , F = !this.targetLayout || !Wx(this.targetLayout, S) || E
                  , j = !x && E;
                if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || j || x && (F || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0),
                    this.setAnimationOrigin(y, j);
                    const N = {
                        ...Gf(b, "layout"),
                        onPlay: k,
                        onComplete: P
                    };
                    (g.shouldReduceMotion || this.options.layoutRoot) && (N.delay = 0,
                    N.type = !1),
                    this.startAnimation(N)
                } else
                    x || E0(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = S
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            const c = this.getStack();
            c && c.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            kr(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(mN),
            this.animationId++)
        }
        getTransformTemplate() {
            const {visualElement: c} = this.options;
            return c && c.getProps().transformTemplate
        }
        willUpdate(c=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Kx(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let g = 0; g < this.path.length; g++) {
                const y = this.path[g];
                y.shouldResetTransform = !0,
                y.updateScroll("snapshot"),
                y.options.layoutRoot && y.willUpdate(!1)
            }
            const {layoutId: f, layout: h} = this.options;
            if (f === void 0 && !h)
                return;
            const m = this.getTransformTemplate();
            this.prevTransformTemplateValue = m ? m(this.latestValues, "") : void 0,
            this.updateSnapshot(),
            c && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(k0);
                return
            }
            this.isUpdating || this.nodes.forEach(dN),
            this.isUpdating = !1,
            this.nodes.forEach(fN),
            this.nodes.forEach(oN),
            this.nodes.forEach(aN),
            this.clearAllSnapshots();
            const f = Tn.now();
            ht.delta = zn(0, 1e3 / 60, f - ht.timestamp),
            ht.timestamp = f,
            ht.isProcessing = !0,
            od.update.process(ht),
            od.preRender.process(ht),
            od.render.process(ht),
            ht.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            Vf.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(cN),
            this.sharedNodes.forEach(gN)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            Be.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            Be.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure())
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let h = 0; h < this.path.length; h++)
                    this.path[h].updateScroll();
            const c = this.layout;
            this.layout = this.measure(!1),
            this.layoutCorrected = Je(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners("measure", this.layout.layoutBox);
            const {visualElement: f} = this.options;
            f && f.notify("LayoutMeasure", this.layout.layoutBox, c ? c.layoutBox : void 0)
        }
        updateScroll(c="measure") {
            let f = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === c && (f = !1),
            f) {
                const h = i(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: c,
                    isRoot: h,
                    offset: r(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : h
                }
            }
        }
        resetTransform() {
            if (!a)
                return;
            const c = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout
              , f = this.projectionDelta && !qx(this.projectionDelta)
              , h = this.getTransformTemplate()
              , m = h ? h(this.latestValues, "") : void 0
              , g = m !== this.prevTransformTemplateValue;
            c && (f || zr(this.latestValues) || g) && (a(this.instance, m),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(c=!0) {
            const f = this.measurePageBox();
            let h = this.removeElementScroll(f);
            return c && (h = this.removeTransform(h)),
            xN(h),
            {
                animationId: this.root.animationId,
                measuredBox: f,
                layoutBox: h,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            var c;
            const {visualElement: f} = this.options;
            if (!f)
                return Je();
            const h = f.measureViewportBox();
            if (!(((c = this.scroll) === null || c === void 0 ? void 0 : c.wasRoot) || this.path.some(SN))) {
                const {scroll: g} = this.root;
                g && (Is(h.x, g.offset.x),
                Is(h.y, g.offset.y))
            }
            return h
        }
        removeElementScroll(c) {
            var f;
            const h = Je();
            if (Gt(h, c),
            !((f = this.scroll) === null || f === void 0) && f.wasRoot)
                return h;
            for (let m = 0; m < this.path.length; m++) {
                const g = this.path[m]
                  , {scroll: y, options: x} = g;
                g !== this.root && y && x.layoutScroll && (y.wasRoot && Gt(h, c),
                Is(h.x, y.offset.x),
                Is(h.y, y.offset.y))
            }
            return h
        }
        applyTransform(c, f=!1) {
            const h = Je();
            Gt(h, c);
            for (let m = 0; m < this.path.length; m++) {
                const g = this.path[m];
                !f && g.options.layoutScroll && g.scroll && g !== g.root && Vs(h, {
                    x: -g.scroll.offset.x,
                    y: -g.scroll.offset.y
                }),
                zr(g.latestValues) && Vs(h, g.latestValues)
            }
            return zr(this.latestValues) && Vs(h, this.latestValues),
            h
        }
        removeTransform(c) {
            const f = Je();
            Gt(f, c);
            for (let h = 0; h < this.path.length; h++) {
                const m = this.path[h];
                if (!m.instance || !zr(m.latestValues))
                    continue;
                uf(m.latestValues) && m.updateSnapshot();
                const g = Je()
                  , y = m.measurePageBox();
                Gt(g, y),
                g0(f, m.latestValues, m.snapshot ? m.snapshot.layoutBox : void 0, g)
            }
            return zr(this.latestValues) && g0(f, this.latestValues),
            f
        }
        setTargetDelta(c) {
            this.targetDelta = c,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(c) {
            this.options = {
                ...this.options,
                ...c,
                crossfade: c.crossfade !== void 0 ? c.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ht.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(c=!1) {
            var f;
            const h = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = h.isProjectionDirty),
            this.isTransformDirty || (this.isTransformDirty = h.isTransformDirty),
            this.isSharedProjectionDirty || (this.isSharedProjectionDirty = h.isSharedProjectionDirty);
            const m = !!this.resumingFrom || this !== h;
            if (!(c || m && this.isSharedProjectionDirty || this.isProjectionDirty || !((f = this.parent) === null || f === void 0) && f.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
                return;
            const {layout: y, layoutId: x} = this.options;
            if (!(!this.layout || !(y || x))) {
                if (this.resolvedRelativeTargetAt = ht.timestamp,
                !this.targetDelta && !this.relativeTarget) {
                    const E = this.getClosestProjectingParent();
                    E && E.layout && this.animationProgress !== 1 ? (this.relativeParent = E,
                    this.forceRelativeParentToResolveTarget(),
                    this.relativeTarget = Je(),
                    this.relativeTargetOrigin = Je(),
                    po(this.relativeTargetOrigin, this.layout.layoutBox, E.layout.layoutBox),
                    Gt(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                }
                if (!(!this.relativeTarget && !this.targetDelta)) {
                    if (this.target || (this.target = Je(),
                    this.targetWithTransforms = Je()),
                    this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
                    kR(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Gt(this.target, this.layout.layoutBox),
                    Vx(this.target, this.targetDelta)) : Gt(this.target, this.layout.layoutBox),
                    this.attemptToResolveRelativeTarget) {
                        this.attemptToResolveRelativeTarget = !1;
                        const E = this.getClosestProjectingParent();
                        E && !!E.resumingFrom == !!this.resumingFrom && !E.options.layoutScroll && E.target && this.animationProgress !== 1 ? (this.relativeParent = E,
                        this.forceRelativeParentToResolveTarget(),
                        this.relativeTarget = Je(),
                        this.relativeTargetOrigin = Je(),
                        po(this.relativeTargetOrigin, this.target, E.target),
                        Gt(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                    }
                    ao && $r.resolvedTargetDeltas++
                }
            }
        }
        getClosestProjectingParent() {
            if (!(!this.parent || uf(this.parent.latestValues) || Ix(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        calcProjection() {
            var c;
            const f = this.getLead()
              , h = !!this.resumingFrom || this !== f;
            let m = !0;
            if ((this.isProjectionDirty || !((c = this.parent) === null || c === void 0) && c.isProjectionDirty) && (m = !1),
            h && (this.isSharedProjectionDirty || this.isTransformDirty) && (m = !1),
            this.resolvedRelativeTargetAt === ht.timestamp && (m = !1),
            m)
                return;
            const {layout: g, layoutId: y} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(g || y))
                return;
            Gt(this.layoutCorrected, this.layout.layoutBox);
            const x = this.treeScale.x
              , E = this.treeScale.y;
            OR(this.layoutCorrected, this.treeScale, this.path, h),
            f.layout && !f.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (f.target = f.layout.layoutBox,
            f.targetWithTransforms = Je());
            const {target: S} = f;
            if (!S) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (h0(this.prevProjectionDelta.x, this.projectionDelta.x),
            h0(this.prevProjectionDelta.y, this.projectionDelta.y)),
            ho(this.projectionDelta, this.layoutCorrected, S, this.latestValues),
            (this.treeScale.x !== x || this.treeScale.y !== E || !S0(this.projectionDelta.x, this.prevProjectionDelta.x) || !S0(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", S)),
            ao && $r.recalculatedProjection++
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(c=!0) {
            var f;
            if ((f = this.options.visualElement) === null || f === void 0 || f.scheduleRender(),
            c) {
                const h = this.getStack();
                h && h.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = Fs(),
            this.projectionDelta = Fs(),
            this.projectionDeltaWithTransform = Fs()
        }
        setAnimationOrigin(c, f=!1) {
            const h = this.snapshot
              , m = h ? h.latestValues : {}
              , g = {
                ...this.latestValues
            }
              , y = Fs();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !f;
            const x = Je()
              , E = h ? h.source : void 0
              , S = this.layout ? this.layout.source : void 0
              , b = E !== S
              , k = this.getStack()
              , P = !k || k.members.length <= 1
              , F = !!(b && !P && this.options.crossfade === !0 && !this.path.some(vN));
            this.animationProgress = 0;
            let j;
            this.mixTargetDelta = N => {
                const B = N / 1e3;
                T0(y.x, c.x, B),
                T0(y.y, c.y, B),
                this.setTargetDelta(y),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (po(x, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                yN(this.relativeTarget, this.relativeTargetOrigin, x, B),
                j && tN(this.relativeTarget, j) && (this.isProjectionDirty = !1),
                j || (j = Je()),
                Gt(j, this.relativeTarget)),
                b && (this.animationValues = g,
                GR(g, m, this.latestValues, B, F, P)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = B
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(c) {
            this.notifyListeners("animationStart"),
            this.currentAnimation && this.currentAnimation.stop(),
            this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(),
            this.pendingAnimation && (kr(this.pendingAnimation),
            this.pendingAnimation = void 0),
            this.pendingAnimation = Be.update( () => {
                yl.hasAnimatedSinceResize = !0,
                this.currentAnimation = $R(0, b0, {
                    ...c,
                    onUpdate: f => {
                        this.mixTargetDelta(f),
                        c.onUpdate && c.onUpdate(f)
                    }
                    ,
                    onComplete: () => {
                        c.onComplete && c.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            const c = this.getStack();
            c && c.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(b0),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            const c = this.getLead();
            let {targetWithTransforms: f, target: h, layout: m, latestValues: g} = c;
            if (!(!f || !h || !m)) {
                if (this !== c && this.layout && m && Gx(this.options.animationType, this.layout.layoutBox, m.layoutBox)) {
                    h = this.target || Je();
                    const y = zt(this.layout.layoutBox.x);
                    h.x.min = c.target.x.min,
                    h.x.max = h.x.min + y;
                    const x = zt(this.layout.layoutBox.y);
                    h.y.min = c.target.y.min,
                    h.y.max = h.y.min + x
                }
                Gt(f, h),
                Vs(f, g),
                ho(this.projectionDeltaWithTransform, this.layoutCorrected, f, g)
            }
        }
        registerSharedNode(c, f) {
            this.sharedNodes.has(c) || this.sharedNodes.set(c, new nN),
            this.sharedNodes.get(c).add(f);
            const m = f.options.initialPromotionConfig;
            f.promote({
                transition: m ? m.transition : void 0,
                preserveFollowOpacity: m && m.shouldPreserveFollowOpacity ? m.shouldPreserveFollowOpacity(f) : void 0
            })
        }
        isLead() {
            const c = this.getStack();
            return c ? c.lead === this : !0
        }
        getLead() {
            var c;
            const {layoutId: f} = this.options;
            return f ? ((c = this.getStack()) === null || c === void 0 ? void 0 : c.lead) || this : this
        }
        getPrevLead() {
            var c;
            const {layoutId: f} = this.options;
            return f ? (c = this.getStack()) === null || c === void 0 ? void 0 : c.prevLead : void 0
        }
        getStack() {
            const {layoutId: c} = this.options;
            if (c)
                return this.root.sharedNodes.get(c)
        }
        promote({needsReset: c, transition: f, preserveFollowOpacity: h}={}) {
            const m = this.getStack();
            m && m.promote(this, h),
            c && (this.projectionDelta = void 0,
            this.needsReset = !0),
            f && this.setOptions({
                transition: f
            })
        }
        relegate() {
            const c = this.getStack();
            return c ? c.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {visualElement: c} = this.options;
            if (!c)
                return;
            let f = !1;
            const {latestValues: h} = c;
            if ((h.z || h.rotate || h.rotateX || h.rotateY || h.rotateZ || h.skewX || h.skewY) && (f = !0),
            !f)
                return;
            const m = {};
            h.z && gd("z", c, m, this.animationValues);
            for (let g = 0; g < md.length; g++)
                gd(`rotate${md[g]}`, c, m, this.animationValues),
                gd(`skew${md[g]}`, c, m, this.animationValues);
            c.render();
            for (const g in m)
                c.setStaticValue(g, m[g]),
                this.animationValues && (this.animationValues[g] = m[g]);
            c.scheduleRender()
        }
        getProjectionStyles(c) {
            var f, h;
            if (!this.instance || this.isSVG)
                return;
            if (!this.isVisible)
                return sN;
            const m = {
                visibility: ""
            }
              , g = this.getTransformTemplate();
            if (this.needsReset)
                return this.needsReset = !1,
                m.opacity = "",
                m.pointerEvents = ml(c == null ? void 0 : c.pointerEvents) || "",
                m.transform = g ? g(this.latestValues, "") : "none",
                m;
            const y = this.getLead();
            if (!this.projectionDelta || !this.layout || !y.target) {
                const b = {};
                return this.options.layoutId && (b.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1,
                b.pointerEvents = ml(c == null ? void 0 : c.pointerEvents) || ""),
                this.hasProjected && !zr(this.latestValues) && (b.transform = g ? g({}, "") : "none",
                this.hasProjected = !1),
                b
            }
            const x = y.animationValues || y.latestValues;
            this.applyTransformsToTarget(),
            m.transform = rN(this.projectionDeltaWithTransform, this.treeScale, x),
            g && (m.transform = g(x, m.transform));
            const {x: E, y: S} = this.projectionDelta;
            m.transformOrigin = `${E.origin * 100}% ${S.origin * 100}% 0`,
            y.animationValues ? m.opacity = y === this ? (h = (f = x.opacity) !== null && f !== void 0 ? f : this.latestValues.opacity) !== null && h !== void 0 ? h : 1 : this.preserveOpacity ? this.latestValues.opacity : x.opacityExit : m.opacity = y === this ? x.opacity !== void 0 ? x.opacity : "" : x.opacityExit !== void 0 ? x.opacityExit : 0;
            for (const b in Tl) {
                if (x[b] === void 0)
                    continue;
                const {correct: k, applyTo: P} = Tl[b]
                  , F = m.transform === "none" ? x[b] : k(x[b], y);
                if (P) {
                    const j = P.length;
                    for (let N = 0; N < j; N++)
                        m[P[N]] = F
                } else
                    m[b] = F
            }
            return this.options.layoutId && (m.pointerEvents = y === this ? ml(c == null ? void 0 : c.pointerEvents) || "" : "none"),
            m
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(c => {
                var f;
                return (f = c.currentAnimation) === null || f === void 0 ? void 0 : f.stop()
            }
            ),
            this.root.nodes.forEach(k0),
            this.root.sharedNodes.clear()
        }
    }
}
function oN(t) {
    t.updateLayout()
}
function aN(t) {
    var e;
    const r = ((e = t.resumeFrom) === null || e === void 0 ? void 0 : e.snapshot) || t.snapshot;
    if (t.isLead() && t.layout && r && t.hasListeners("didUpdate")) {
        const {layoutBox: i, measuredBox: a} = t.layout
          , {animationType: u} = t.options
          , c = r.source !== t.layout.source;
        u === "size" ? Xt(y => {
            const x = c ? r.measuredBox[y] : r.layoutBox[y]
              , E = zt(x);
            x.min = i[y].min,
            x.max = x.min + E
        }
        ) : Gx(u, r.layoutBox, i) && Xt(y => {
            const x = c ? r.measuredBox[y] : r.layoutBox[y]
              , E = zt(i[y]);
            x.max = x.min + E,
            t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0,
            t.relativeTarget[y].max = t.relativeTarget[y].min + E)
        }
        );
        const f = Fs();
        ho(f, i, r.layoutBox);
        const h = Fs();
        c ? ho(h, t.applyTransform(a, !0), r.measuredBox) : ho(h, i, r.layoutBox);
        const m = !qx(f);
        let g = !1;
        if (!t.resumeFrom) {
            const y = t.getClosestProjectingParent();
            if (y && !y.resumeFrom) {
                const {snapshot: x, layout: E} = y;
                if (x && E) {
                    const S = Je();
                    po(S, r.layoutBox, x.layoutBox);
                    const b = Je();
                    po(b, i, E.layoutBox),
                    Wx(S, b) || (g = !0),
                    y.options.layoutRoot && (t.relativeTarget = b,
                    t.relativeTargetOrigin = S,
                    t.relativeParent = y)
                }
            }
        }
        t.notifyListeners("didUpdate", {
            layout: i,
            snapshot: r,
            delta: h,
            layoutDelta: f,
            hasLayoutChanged: m,
            hasRelativeTargetChanged: g
        })
    } else if (t.isLead()) {
        const {onExitComplete: i} = t.options;
        i && i()
    }
    t.options.transition = void 0
}
function lN(t) {
    ao && $r.totalNodes++,
    t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty),
    t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)),
    t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty))
}
function uN(t) {
    t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1
}
function cN(t) {
    t.clearSnapshot()
}
function k0(t) {
    t.clearMeasurements()
}
function dN(t) {
    t.isLayoutDirty = !1
}
function fN(t) {
    const {visualElement: e} = t.options;
    e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"),
    t.resetTransform()
}
function E0(t) {
    t.finishAnimation(),
    t.targetDelta = t.relativeTarget = t.target = void 0,
    t.isProjectionDirty = !0
}
function hN(t) {
    t.resolveTargetDelta()
}
function pN(t) {
    t.calcProjection()
}
function mN(t) {
    t.resetSkewAndRotation()
}
function gN(t) {
    t.removeLeadSnapshot()
}
function T0(t, e, r) {
    t.translate = qe(e.translate, 0, r),
    t.scale = qe(e.scale, 1, r),
    t.origin = e.origin,
    t.originPoint = e.originPoint
}
function C0(t, e, r, i) {
    t.min = qe(e.min, r.min, i),
    t.max = qe(e.max, r.max, i)
}
function yN(t, e, r, i) {
    C0(t.x, e.x, r.x, i),
    C0(t.y, e.y, r.y, i)
}
function vN(t) {
    return t.animationValues && t.animationValues.opacityExit !== void 0
}
const wN = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , P0 = t => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t)
  , _0 = P0("applewebkit/") && !P0("chrome/") ? Math.round : Ut;
function A0(t) {
    t.min = _0(t.min),
    t.max = _0(t.max)
}
function xN(t) {
    A0(t.x),
    A0(t.y)
}
function Gx(t, e, r) {
    return t === "position" || t === "preserve-aspect" && !bR(x0(e), x0(r), .2)
}
function SN(t) {
    var e;
    return t !== t.root && ((e = t.scroll) === null || e === void 0 ? void 0 : e.wasRoot)
}
const bN = Qx({
    attachResizeListener: (t, e) => So(t, "resize", e),
    measureScroll: () => ({
        x: document.documentElement.scrollLeft || document.body.scrollLeft,
        y: document.documentElement.scrollTop || document.body.scrollTop
    }),
    checkIsScrollRoot: () => !0
})
  , yd = {
    current: void 0
}
  , Xx = Qx({
    measureScroll: t => ({
        x: t.scrollLeft,
        y: t.scrollTop
    }),
    defaultParent: () => {
        if (!yd.current) {
            const t = new bN({});
            t.mount(window),
            t.setOptions({
                layoutScroll: !0
            }),
            yd.current = t
        }
        return yd.current
    }
    ,
    resetTransform: (t, e) => {
        t.style.transform = e !== void 0 ? e : "none"
    }
    ,
    checkIsScrollRoot: t => window.getComputedStyle(t).position === "fixed"
})
  , kN = {
    pan: {
        Feature: IR
    },
    drag: {
        Feature: FR,
        ProjectionNode: Xx,
        MeasureLayout: zx
    }
};
function R0(t, e, r) {
    const {props: i} = t;
    t.animationState && i.whileHover && t.animationState.setActive("whileHover", r === "Start");
    const a = "onHover" + r
      , u = i[a];
    u && Be.postRender( () => u(e, Fo(e)))
}
class EN extends Tr {
    mount() {
        const {current: e} = this.node;
        e && (this.unmount = S_(e, r => (R0(this.node, r, "Start"),
        i => R0(this.node, i, "End"))))
    }
    unmount() {}
}
class TN extends Tr {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let e = !1;
        try {
            e = this.node.current.matches(":focus-visible")
        } catch {
            e = !0
        }
        !e || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = Do(So(this.node.current, "focus", () => this.onFocus()), So(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
function N0(t, e, r) {
    const {props: i} = t;
    t.animationState && i.whileTap && t.animationState.setActive("whileTap", r === "Start");
    const a = "onTap" + (r === "End" ? "" : r)
      , u = i[a];
    u && Be.postRender( () => u(e, Fo(e)))
}
class CN extends Tr {
    mount() {
        const {current: e} = this.node;
        e && (this.unmount = T_(e, r => (N0(this.node, r, "Start"),
        (i, {success: a}) => N0(this.node, i, a ? "End" : "Cancel")), {
            useGlobalTarget: this.node.props.globalTapTarget
        }))
    }
    unmount() {}
}
const df = new WeakMap
  , vd = new WeakMap
  , PN = t => {
    const e = df.get(t.target);
    e && e(t)
}
  , _N = t => {
    t.forEach(PN)
}
;
function AN({root: t, ...e}) {
    const r = t || document;
    vd.has(r) || vd.set(r, {});
    const i = vd.get(r)
      , a = JSON.stringify(e);
    return i[a] || (i[a] = new IntersectionObserver(_N,{
        root: t,
        ...e
    })),
    i[a]
}
function RN(t, e, r) {
    const i = AN(e);
    return df.set(t, r),
    i.observe(t),
    () => {
        df.delete(t),
        i.unobserve(t)
    }
}
const NN = {
    some: 0,
    all: 1
};
class ON extends Tr {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {viewport: e={}} = this.node.getProps()
          , {root: r, margin: i, amount: a="some", once: u} = e
          , c = {
            root: r ? r.current : void 0,
            rootMargin: i,
            threshold: typeof a == "number" ? a : NN[a]
        }
          , f = h => {
            const {isIntersecting: m} = h;
            if (this.isInView === m || (this.isInView = m,
            u && !m && this.hasEnteredView))
                return;
            m && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive("whileInView", m);
            const {onViewportEnter: g, onViewportLeave: y} = this.node.getProps()
              , x = m ? g : y;
            x && x(h)
        }
        ;
        return RN(this.node.current, c, f)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u")
            return;
        const {props: e, prevProps: r} = this.node;
        ["amount", "margin", "root"].some(jN(e, r)) && this.startObserver()
    }
    unmount() {}
}
function jN({viewport: t={}}, {viewport: e={}}={}) {
    return r => t[r] !== e[r]
}
const MN = {
    inView: {
        Feature: ON
    },
    tap: {
        Feature: CN
    },
    focus: {
        Feature: TN
    },
    hover: {
        Feature: EN
    }
}
  , LN = {
    layout: {
        ProjectionNode: Xx,
        MeasureLayout: zx
    }
}
  , ff = {
    current: null
}
  , Yx = {
    current: !1
};
function DN() {
    if (Yx.current = !0,
    !!Lf)
        if (window.matchMedia) {
            const t = window.matchMedia("(prefers-reduced-motion)")
              , e = () => ff.current = t.matches;
            t.addListener(e),
            e()
        } else
            ff.current = !1
}
function FN(t, e, r) {
    for (const i in e) {
        const a = e[i]
          , u = r[i];
        if (St(a))
            t.addValue(i, a);
        else if (St(u))
            t.addValue(i, wo(a, {
                owner: t
            }));
        else if (u !== a)
            if (t.hasValue(i)) {
                const c = t.getValue(i);
                c.liveStyle === !0 ? c.jump(a) : c.hasAnimated || c.set(a)
            } else {
                const c = t.getStaticValue(i);
                t.addValue(i, wo(c !== void 0 ? c : a, {
                    owner: t
                }))
            }
    }
    for (const i in r)
        e[i] === void 0 && t.removeValue(i);
    return e
}
const O0 = new WeakMap
  , IN = [...px, wt, Er]
  , VN = t => IN.find(hx(t))
  , j0 = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
class BN {
    scrapeMotionValuesFromProps(e, r, i) {
        return {}
    }
    constructor({parent: e, props: r, presenceContext: i, reducedMotionConfig: a, blockInitialAnimation: u, visualState: c}, f={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.values = new Map,
        this.KeyframeResolver = sh,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify("Update", this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.renderScheduledAt = 0,
        this.scheduleRender = () => {
            const x = Tn.now();
            this.renderScheduledAt < x && (this.renderScheduledAt = x,
            Be.render(this.render, !1, !0))
        }
        ;
        const {latestValues: h, renderState: m} = c;
        this.latestValues = h,
        this.baseTarget = {
            ...h
        },
        this.initialValues = r.initial ? {
            ...h
        } : {},
        this.renderState = m,
        this.parent = e,
        this.props = r,
        this.presenceContext = i,
        this.depth = e ? e.depth + 1 : 0,
        this.reducedMotionConfig = a,
        this.options = f,
        this.blockInitialAnimation = !!u,
        this.isControllingVariants = ql(r),
        this.isVariantNode = Nw(r),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(e && e.current);
        const {willChange: g, ...y} = this.scrapeMotionValuesFromProps(r, {}, this);
        for (const x in y) {
            const E = y[x];
            h[x] !== void 0 && St(E) && E.set(h[x], !1)
        }
    }
    mount(e) {
        this.current = e,
        O0.set(e, this),
        this.projection && !this.projection.instance && this.projection.mount(e),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (r, i) => this.bindToMotionValue(i, r)),
        Yx.current || DN(),
        this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : ff.current,
        this.parent && this.parent.children.add(this),
        this.update(this.props, this.presenceContext)
    }
    unmount() {
        O0.delete(this.current),
        this.projection && this.projection.unmount(),
        kr(this.notifyUpdate),
        kr(this.render),
        this.valueSubscriptions.forEach(e => e()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent && this.parent.children.delete(this);
        for (const e in this.events)
            this.events[e].clear();
        for (const e in this.features) {
            const r = this.features[e];
            r && (r.unmount(),
            r.isMounted = !1)
        }
        this.current = null
    }
    bindToMotionValue(e, r) {
        this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)();
        const i = os.has(e)
          , a = r.on("change", f => {
            this.latestValues[e] = f,
            this.props.onUpdate && Be.preRender(this.notifyUpdate),
            i && this.projection && (this.projection.isTransformDirty = !0)
        }
        )
          , u = r.on("renderRequest", this.scheduleRender);
        let c;
        window.MotionCheckAppearSync && (c = window.MotionCheckAppearSync(this, e, r)),
        this.valueSubscriptions.set(e, () => {
            a(),
            u(),
            c && c(),
            r.owner && r.stop()
        }
        )
    }
    sortNodePosition(e) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current)
    }
    updateFeatures() {
        let e = "animation";
        for (e in ni) {
            const r = ni[e];
            if (!r)
                continue;
            const {isEnabled: i, Feature: a} = r;
            if (!this.features[e] && a && i(this.props) && (this.features[e] = new a(this)),
            this.features[e]) {
                const u = this.features[e];
                u.isMounted ? u.update() : (u.mount(),
                u.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Je()
    }
    getStaticValue(e) {
        return this.latestValues[e]
    }
    setStaticValue(e, r) {
        this.latestValues[e] = r
    }
    update(e, r) {
        (e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = e,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = r;
        for (let i = 0; i < j0.length; i++) {
            const a = j0[i];
            this.propEventSubscriptions[a] && (this.propEventSubscriptions[a](),
            delete this.propEventSubscriptions[a]);
            const u = "on" + a
              , c = e[u];
            c && (this.propEventSubscriptions[a] = this.on(a, c))
        }
        this.prevMotionValues = FN(this, this.scrapeMotionValuesFromProps(e, this.prevProps, this), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(e) {
        return this.props.variants ? this.props.variants[e] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(e) {
        const r = this.getClosestVariantNode();
        if (r)
            return r.variantChildren && r.variantChildren.add(e),
            () => r.variantChildren.delete(e)
    }
    addValue(e, r) {
        const i = this.values.get(e);
        r !== i && (i && this.removeValue(e),
        this.bindToMotionValue(e, r),
        this.values.set(e, r),
        this.latestValues[e] = r.get())
    }
    removeValue(e) {
        this.values.delete(e);
        const r = this.valueSubscriptions.get(e);
        r && (r(),
        this.valueSubscriptions.delete(e)),
        delete this.latestValues[e],
        this.removeValueFromRenderState(e, this.renderState)
    }
    hasValue(e) {
        return this.values.has(e)
    }
    getValue(e, r) {
        if (this.props.values && this.props.values[e])
            return this.props.values[e];
        let i = this.values.get(e);
        return i === void 0 && r !== void 0 && (i = wo(r === null ? void 0 : r, {
            owner: this
        }),
        this.addValue(e, i)),
        i
    }
    readValue(e, r) {
        var i;
        let a = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : (i = this.getBaseTargetFromProps(this.props, e)) !== null && i !== void 0 ? i : this.readValueFromInstance(this.current, e, this.options);
        return a != null && (typeof a == "string" && (dx(a) || cx(a)) ? a = parseFloat(a) : !VN(a) && Er.test(r) && (a = bx(e, r)),
        this.setBaseTarget(e, St(a) ? a.get() : a)),
        St(a) ? a.get() : a
    }
    setBaseTarget(e, r) {
        this.baseTarget[e] = r
    }
    getBaseTarget(e) {
        var r;
        const {initial: i} = this.props;
        let a;
        if (typeof i == "string" || typeof i == "object") {
            const c = zf(this.props, i, (r = this.presenceContext) === null || r === void 0 ? void 0 : r.custom);
            c && (a = c[e])
        }
        if (i && a !== void 0)
            return a;
        const u = this.getBaseTargetFromProps(this.props, e);
        return u !== void 0 && !St(u) ? u : this.initialValues[e] !== void 0 && a === void 0 ? void 0 : this.baseTarget[e]
    }
    on(e, r) {
        return this.events[e] || (this.events[e] = new th),
        this.events[e].add(r)
    }
    notify(e, ...r) {
        this.events[e] && this.events[e].notify(...r)
    }
}
class Jx extends BN {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = kx
    }
    sortInstanceNodePosition(e, r) {
        return e.compareDocumentPosition(r) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(e, r) {
        return e.style ? e.style[r] : void 0
    }
    removeValueFromRenderState(e, {vars: r, style: i}) {
        delete r[e],
        delete i[e]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        const {children: e} = this.props;
        St(e) && (this.childSubscription = e.on("change", r => {
            this.current && (this.current.textContent = `${r}`)
        }
        ))
    }
}
function UN(t) {
    return window.getComputedStyle(t)
}
class zN extends Jx {
    constructor() {
        super(...arguments),
        this.type = "html",
        this.renderInstance = Lw
    }
    readValueFromInstance(e, r) {
        if (os.has(r)) {
            const i = ah(r);
            return i && i.default || 0
        } else {
            const i = UN(e)
              , a = (Hw(r) ? i.getPropertyValue(r) : i[r]) || 0;
            return typeof a == "string" ? a.trim() : a
        }
    }
    measureInstanceViewportBox(e, {transformPagePoint: r}) {
        return Bx(e, r)
    }
    build(e, r, i) {
        Wf(e, r, i.transformTemplate)
    }
    scrapeMotionValuesFromProps(e, r, i) {
        return Uf(e, r, i)
    }
}
class $N extends Jx {
    constructor() {
        super(...arguments),
        this.type = "svg",
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = Je
    }
    getBaseTargetFromProps(e, r) {
        return e[r]
    }
    readValueFromInstance(e, r) {
        if (os.has(r)) {
            const i = ah(r);
            return i && i.default || 0
        }
        return r = Dw.has(r) ? r : If(r),
        e.getAttribute(r)
    }
    scrapeMotionValuesFromProps(e, r, i) {
        return Vw(e, r, i)
    }
    build(e, r, i) {
        Kf(e, r, this.isSVGTag, i.transformTemplate)
    }
    renderInstance(e, r, i, a) {
        Fw(e, r, i, a)
    }
    mount(e) {
        this.isSVGTag = Qf(e.tagName),
        super.mount(e)
    }
}
const HN = (t, e) => Bf(t) ? new $N(e) : new zN(e,{
    allowProjection: t !== O.Fragment
})
  , qN = p_({
    ...hR,
    ...MN,
    ...kN,
    ...LN
}, HN)
  , Z = R2(qN);
function M0() {
    const [t,e] = O.useState(!1)
      , [r,i] = O.useState("")
      , [a,u] = O.useState(null)
      , [c,f] = O.useState("")
      , [h,m] = O.useState(!1)
      , [g,y] = O.useState(0)
      , [x,E] = O.useState("")
      , [S,b] = O.useState(!1)
      , k = [60, 120, 240]
      , P = () => {
        e(!0),
        i("Otimizando rota de conexão..."),
        setTimeout( () => {
            i("Estabilizando pacotes de dados..."),
            setTimeout( () => {
                i("✅ Ping otimizado com sucesso!")
            }
            , 2e3)
        }
        , 2e3)
    }
      , F = N => {
        u(N),
        f("Liberando recursos gráficos..."),
        setTimeout( () => {
            f("Ajustando renderização para máximo desempenho..."),
            setTimeout( () => {
                f(`✅ ${N} FPS ativado com sucesso!`)
            }
            , 1500)
        }
        , 1500)
    }
      , j = () => {
        m(!0),
        b(!1),
        y(0);
        const N = ["Limpando cache do sistema...", "Removendo processos em segundo plano...", "Liberando memória RAM...", "Ajustando prioridade do Free Fire..."];
        let B = 0;
        const K = setInterval( () => {
            B < N.length ? (E(N[B]),
            y((B + 1) * 25),
            B++) : (clearInterval(K),
            m(!1),
            b(!0),
            E(""))
        }
        , 1200)
    }
    ;
    return w.jsxs("div", {
        className: "space-y-6",
        children: [w.jsxs(Z.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            className: "bg-black rounded-2xl border border-gray-800 p-5",
            style: {
                boxShadow: "0 0 30px rgba(0, 0, 0, 0.5)"
            },
            children: [w.jsxs("div", {
                className: "flex items-center gap-3 mb-4",
                children: [w.jsx("div", {
                    className: "w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center",
                    children: w.jsx(Zb, {
                        className: "w-5 h-5 text-orange-500"
                    })
                }), w.jsxs("div", {
                    children: [w.jsx("h3", {
                        className: "text-white font-semibold",
                        children: "Melhorar Ping"
                    }), w.jsx("p", {
                        className: "text-gray-500 text-sm",
                        children: "Reduza a latência da conexão"
                    })]
                })]
            }), w.jsx(kn, {
                mode: "wait",
                children: r && w.jsx(Z.p, {
                    initial: {
                        opacity: 0,
                        height: 0
                    },
                    animate: {
                        opacity: 1,
                        height: "auto"
                    },
                    exit: {
                        opacity: 0,
                        height: 0
                    },
                    className: `text-sm mb-4 ${r.includes("✅") ? "text-green-500" : "text-orange-400"}`,
                    children: r
                })
            }), w.jsx(Z.button, {
                whileHover: {
                    scale: 1.02
                },
                whileTap: {
                    scale: .98
                },
                onClick: P,
                disabled: t && !r.includes("✅"),
                className: "w-full py-3 rounded-xl font-bold text-black transition-all disabled:opacity-50",
                style: {
                    background: "linear-gradient(135deg, #FF6B00 0%, #FF8C00 100%)",
                    boxShadow: "0 0 20px rgba(255, 107, 0, 0.3)"
                },
                children: t && !r.includes("✅") ? w.jsxs("span", {
                    className: "flex items-center justify-center gap-2",
                    children: [w.jsx(yg, {
                        className: "w-4 h-4 animate-spin"
                    }), "OTIMIZANDO..."]
                }) : "ATIVAR"
            })]
        }), w.jsxs(Z.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                delay: .1
            },
            className: "bg-black rounded-2xl border border-gray-800 p-5",
            style: {
                boxShadow: "0 0 30px rgba(0, 0, 0, 0.5)"
            },
            children: [w.jsxs("div", {
                className: "flex items-center gap-3 mb-4",
                children: [w.jsx("div", {
                    className: "w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center",
                    children: w.jsx(Mb, {
                        className: "w-5 h-5 text-orange-500"
                    })
                }), w.jsxs("div", {
                    children: [w.jsx("h3", {
                        className: "text-white font-semibold",
                        children: "Aumentar FPS"
                    }), w.jsx("p", {
                        className: "text-gray-500 text-sm",
                        children: "Selecione a taxa de quadros"
                    })]
                })]
            }), w.jsx("div", {
                className: "grid grid-cols-3 gap-3 mb-4",
                children: k.map(N => w.jsxs(Z.button, {
                    whileHover: {
                        scale: 1.05
                    },
                    whileTap: {
                        scale: .95
                    },
                    onClick: () => F(N),
                    className: `py-4 rounded-xl font-bold transition-all ${a === N ? "text-orange-500 border-2 border-orange-500 bg-black" : "text-gray-400 border border-gray-700 bg-black"}`,
                    style: a === N ? {
                        boxShadow: "0 0 20px rgba(255, 107, 0, 0.3)"
                    } : {},
                    children: [N, " FPS"]
                }, N))
            }), w.jsx(kn, {
                mode: "wait",
                children: c && w.jsx(Z.p, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    className: `text-sm ${c.includes("✅") ? "text-green-500" : "text-orange-400"}`,
                    children: c
                })
            })]
        }), w.jsxs(Z.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                delay: .2
            },
            className: "bg-black rounded-2xl border border-gray-800 p-5",
            style: {
                boxShadow: "0 0 30px rgba(0, 0, 0, 0.5)"
            },
            children: [w.jsxs("div", {
                className: "flex items-center gap-3 mb-4",
                children: [w.jsx("div", {
                    className: "w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center",
                    children: w.jsx(Ib, {
                        className: "w-5 h-5 text-orange-500"
                    })
                }), w.jsxs("div", {
                    children: [w.jsx("h3", {
                        className: "text-white font-semibold",
                        children: "Otimização do Jogo"
                    }), w.jsx("p", {
                        className: "text-gray-500 text-sm",
                        children: "Limpeza completa do sistema"
                    })]
                })]
            }), h && w.jsxs("div", {
                className: "mb-4",
                children: [w.jsx("div", {
                    className: "h-2 bg-gray-800 rounded-full overflow-hidden mb-2",
                    children: w.jsx(Z.div, {
                        initial: {
                            width: 0
                        },
                        animate: {
                            width: `${g}%`
                        },
                        className: "h-full bg-gradient-to-r from-orange-500 to-orange-400",
                        style: {
                            boxShadow: "0 0 10px rgba(255, 107, 0, 0.5)"
                        }
                    })
                }), w.jsx("p", {
                    className: "text-orange-400 text-sm",
                    children: x
                })]
            }), S && w.jsxs(Z.div, {
                initial: {
                    opacity: 0,
                    scale: .9
                },
                animate: {
                    opacity: 1,
                    scale: 1
                },
                className: "flex items-center gap-2 mb-4 p-3 bg-green-500/10 rounded-xl border border-green-500/30",
                children: [w.jsx(vl, {
                    className: "w-5 h-5 text-green-500"
                }), w.jsx("span", {
                    className: "text-green-500 font-medium",
                    children: "CELULAR OTIMIZADO COM SUCESSO"
                })]
            }), w.jsx(Z.button, {
                whileHover: {
                    scale: 1.02
                },
                whileTap: {
                    scale: .98
                },
                onClick: j,
                disabled: h,
                className: "w-full py-4 rounded-xl font-bold text-black transition-all disabled:opacity-50",
                style: {
                    background: "linear-gradient(135deg, #FF6B00 0%, #FF8C00 100%)",
                    boxShadow: "0 0 20px rgba(255, 107, 0, 0.3)"
                },
                children: h ? w.jsxs("span", {
                    className: "flex items-center justify-center gap-2",
                    children: [w.jsx(yg, {
                        className: "w-5 h-5 animate-spin"
                    }), "OTIMIZANDO..."]
                }) : "OTIMIZAR AGORA"
            })]
        })]
    })
}
const WN = [{
    id: "calibrate",
    icon: bb,
    title: "Calibrar Sensibilidade",
    description: "Ative para ter a mira perfeita"
}, {
    id: "recoil",
    icon: Bb,
    title: "Reduzir Recuo",
    description: "Estabiliza a arma para disparos precisos"
}, {
    id: "precision",
    icon: Nl,
    title: "Aumentar Precisão",
    description: "Diminui a dispersão dos tiros em 50%"
}, {
    id: "inputlag",
    icon: Wb,
    title: "Retirar Input Lag",
    description: "Melhora o tempo de resposta do toque"
}];
function KN() {
    const [t,e] = O.useState({})
      , [r,i] = O.useState(null)
      , [a,u] = O.useState(!1)
      , [c,f] = O.useState(0)
      , [h,m] = O.useState("")
      , [g,y] = O.useState(!1)
      , x = S => {
        i(S),
        navigator.vibrate && navigator.vibrate(50),
        setTimeout( () => {
            e(b => ({
                ...b,
                [S]: !b[S]
            })),
            i(null)
        }
        , 300)
    }
      , E = S => {
        S.preventDefault(),
        S.stopPropagation(),
        u(!0),
        f(0),
        y(!1);
        const b = [{
            progress: 33,
            status: "Aplicando ajustes de sensi…",
            duration: 1200
        }, {
            progress: 66,
            status: "Finalizando otimização…",
            duration: 1200
        }, {
            progress: 100,
            status: "Preparando para iniciar partida…",
            duration: 1e3
        }];
        let k = 0;
        const P = () => {
            if (k < b.length) {
                const F = b[k];
                m(F.status),
                f(F.progress),
                k++,
                setTimeout(P, F.duration)
            } else
                u(!1),
                y(!0)
        }
        ;
        P()
    }
    ;
    return w.jsxs("div", {
        className: "space-y-4",
        children: [WN.map( (S, b) => {
            const k = S.icon
              , P = t[S.id]
              , F = r === S.id;
            return w.jsxs(Z.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    delay: b * .1
                },
                className: `bg-black rounded-2xl border p-5 transition-all duration-300 ${P ? "border-orange-500/50" : "border-gray-800"}`,
                style: P ? {
                    boxShadow: "0 0 30px rgba(255, 107, 0, 0.15)"
                } : {
                    boxShadow: "0 0 30px rgba(0, 0, 0, 0.5)"
                },
                children: [w.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [w.jsxs("div", {
                        className: "flex items-center gap-4",
                        children: [w.jsx("div", {
                            className: `w-12 h-12 rounded-xl flex items-center justify-center transition-all ${P ? "bg-orange-500/20" : "bg-gray-800/50"}`,
                            children: w.jsx(k, {
                                className: `w-6 h-6 transition-colors ${P ? "text-orange-500" : "text-gray-500"}`
                            })
                        }), w.jsxs("div", {
                            children: [w.jsx("h3", {
                                className: `font-semibold transition-colors ${P ? "text-orange-500" : "text-white"}`,
                                children: S.title
                            }), w.jsx("p", {
                                className: "text-gray-500 text-sm",
                                children: S.description
                            })]
                        })]
                    }), w.jsx(Z.button, {
                        whileTap: {
                            scale: .9
                        },
                        onClick: () => x(S.id),
                        className: `relative w-14 h-8 rounded-full transition-all ${P ? "bg-orange-500" : "bg-gray-700"}`,
                        style: P ? {
                            boxShadow: "0 0 15px rgba(255, 107, 0, 0.5)"
                        } : {},
                        children: w.jsx(Z.div, {
                            animate: {
                                x: P ? 24 : 4
                            },
                            transition: {
                                type: "spring",
                                stiffness: 500,
                                damping: 30
                            },
                            className: "absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg"
                        })
                    })]
                }), w.jsx(kn, {
                    children: F && w.jsx(Z.div, {
                        initial: {
                            opacity: 0,
                            scale: .8
                        },
                        animate: {
                            opacity: 1,
                            scale: 1
                        },
                        exit: {
                            opacity: 0,
                            scale: .8
                        },
                        className: "mt-4 flex items-center justify-center",
                        children: w.jsxs(Z.div, {
                            animate: {
                                scale: [1, 1.2, 1]
                            },
                            transition: {
                                duration: .3
                            },
                            className: "text-orange-500",
                            children: ["✔️ ", P ? "Desativando..." : "Ativando..."]
                        })
                    })
                }), P && !F && w.jsx(Z.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    className: "mt-3 p-2 bg-green-500/10 rounded-lg border border-green-500/30",
                    children: w.jsx("p", {
                        className: "text-green-500 text-sm text-center",
                        children: "✅ Ativado com sucesso!"
                    })
                })]
            }, S.id)
        }
        ), w.jsx(Z.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                delay: .4
            },
            className: "pt-4",
            children: a ? w.jsxs("div", {
                className: "bg-black rounded-2xl border border-orange-500/30 p-6",
                children: [w.jsx("div", {
                    className: "mb-4",
                    children: w.jsx("div", {
                        className: "h-3 bg-gray-800 rounded-full overflow-hidden",
                        children: w.jsx(Z.div, {
                            initial: {
                                width: 0
                            },
                            animate: {
                                width: `${c}%`
                            },
                            transition: {
                                duration: .5
                            },
                            className: "h-full bg-gradient-to-r from-orange-500 to-orange-400",
                            style: {
                                boxShadow: "0 0 15px rgba(255, 107, 0, 0.6)"
                            }
                        })
                    })
                }), w.jsx("p", {
                    className: "text-orange-400 text-center font-medium",
                    children: h
                })]
            }) : w.jsxs(Z.button, {
                type: "button",
                whileHover: {
                    scale: 1.02
                },
                whileTap: {
                    scale: .98
                },
                onClick: E,
                disabled: g,
                className: "w-full py-5 rounded-2xl font-bold text-black text-lg flex items-center justify-center gap-3 disabled:opacity-50",
                style: {
                    background: "linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #FF6B00 100%)",
                    boxShadow: "0 0 40px rgba(255, 107, 0, 0.4), 0 10px 30px rgba(255, 107, 0, 0.3)"
                },
                children: [w.jsx(ev, {
                    className: "w-6 h-6"
                }), "APLICAR AJUSTES"]
            })
        }), w.jsx(kn, {
            children: g && w.jsxs("div", {
                className: "fixed inset-0 z-[9999]",
                children: [w.jsx(Z.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    className: "absolute inset-0 bg-black/90 backdrop-blur-sm",
                    onClick: () => y(!1)
                }), w.jsx(Z.div, {
                    initial: {
                        opacity: 0,
                        scale: .8,
                        y: 50
                    },
                    animate: {
                        opacity: 1,
                        scale: 1,
                        y: 0
                    },
                    exit: {
                        opacity: 0,
                        scale: .8,
                        y: 50
                    },
                    transition: {
                        type: "spring",
                        duration: .5
                    },
                    className: "absolute inset-0 flex items-center justify-center p-6 pointer-events-none",
                    children: w.jsxs("div", {
                        className: "bg-black border-2 border-orange-500/50 rounded-3xl p-8 max-w-sm w-full relative pointer-events-auto",
                        style: {
                            boxShadow: "0 0 60px rgba(255, 107, 0, 0.4)"
                        },
                        children: [w.jsx("button", {
                            onClick: () => y(!1),
                            className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors",
                            children: w.jsx(rv, {
                                className: "w-4 h-4 text-gray-400"
                            })
                        }), w.jsx(Z.div, {
                            initial: {
                                scale: 0
                            },
                            animate: {
                                scale: 1
                            },
                            transition: {
                                delay: .1,
                                type: "spring",
                                stiffness: 200
                            },
                            className: "w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6",
                            style: {
                                boxShadow: "0 0 40px rgba(34, 197, 94, 0.3)"
                            },
                            children: w.jsx(vl, {
                                className: "w-12 h-12 text-green-500"
                            })
                        }), w.jsx(Z.h2, {
                            initial: {
                                opacity: 0,
                                y: 10
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .2
                            },
                            className: "text-3xl font-black text-green-500 text-center mb-3",
                            children: "✅ CONCLUÍDO!"
                        }), w.jsx(Z.p, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            transition: {
                                delay: .3
                            },
                            className: "text-gray-400 text-center",
                            children: "Configuração pronta. Agora é só abrir o Free Fire e jogar!"
                        }), w.jsx("div", {
                            className: "space-y-3 mt-6",
                            children: w.jsx(Z.button, {
                                initial: {
                                    opacity: 0,
                                    y: 10
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: .4
                                },
                                whileHover: {
                                    scale: 1.05
                                },
                                whileTap: {
                                    scale: .95
                                },
                                onClick: () => y(!1),
                                className: "w-full py-3 rounded-xl font-bold text-black",
                                style: {
                                    background: "linear-gradient(135deg, #FF6B00 0%, #FF8C00 100%)",
                                    boxShadow: "0 0 25px rgba(255, 107, 0, 0.4)"
                                },
                                children: "🟧 OK (FECHAR)"
                            })
                        })]
                    })
                })]
            })
        })]
    })
}
const QN = ["Nobru", "Fazin", "Two9", "Marechal", "Freitas", "Blackn444", "Xauan", "Mandela", "Bak", "Ldzinn", "Apelapato", "Manomax", "Phzin", "Deusa"]
  , GN = ["Geral", "Red Dot", "Mira 2x", "Mira 4x", "AWM / Sniper", "Olhadinha"];
function XN() {
    const [t,e] = O.useState(null)
      , [r,i] = O.useState(null)
      , [a,u] = O.useState(!1)
      , c = () => {
        const h = {};
        return GN.forEach(m => {
            h[m] = Math.floor(Math.random() * 101) + 100
        }
        ),
        h
    }
      , f = () => {
        t && (u(!0),
        i(null),
        setTimeout( () => {
            i(c()),
            u(!1)
        }
        , 1500))
    }
    ;
    return w.jsxs("div", {
        className: "space-y-6",
        children: [w.jsxs("div", {
            children: [w.jsxs("h3", {
                className: "text-white font-semibold mb-3 flex items-center gap-2",
                children: [w.jsx(Gb, {
                    className: "w-5 h-5 text-orange-500"
                }), "Selecione um Jogador"]
            }), w.jsx("div", {
                className: "grid grid-cols-2 gap-3",
                children: QN.map( (h, m) => w.jsx(Z.button, {
                    initial: {
                        opacity: 0,
                        scale: .9
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    transition: {
                        delay: m * .03
                    },
                    whileTap: {
                        scale: .95
                    },
                    onClick: () => e(h),
                    className: `p-4 rounded-xl font-medium transition-all ${t === h ? "text-orange-500 border-2 border-orange-500 bg-black" : "text-gray-300 border border-gray-700 bg-black"}`,
                    style: t === h ? {
                        boxShadow: "0 0 25px rgba(255, 107, 0, 0.3)"
                    } : {},
                    children: h
                }, h))
            })]
        }), w.jsx(kn, {
            children: t && w.jsx(Z.div, {
                initial: {
                    opacity: 0,
                    y: -10
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                exit: {
                    opacity: 0,
                    y: -10
                },
                className: "bg-orange-500/10 border border-orange-500/30 rounded-xl p-4",
                children: w.jsxs("p", {
                    className: "text-orange-400 text-sm text-center",
                    children: ["Sensi recomendada baseada no estilo de jogo de ", w.jsx("span", {
                        className: "font-bold",
                        children: t
                    })]
                })
            })
        }), w.jsxs(Z.button, {
            whileHover: {
                scale: 1.02
            },
            whileTap: {
                scale: .98
            },
            onClick: f,
            disabled: !t || a,
            className: "w-full py-4 rounded-xl font-bold text-black flex items-center justify-center gap-2 disabled:opacity-50 transition-all",
            style: {
                background: "linear-gradient(135deg, #FF6B00 0%, #FF8C00 100%)",
                boxShadow: "0 0 25px rgba(255, 107, 0, 0.4)"
            },
            children: [w.jsx(Nl, {
                className: "w-5 h-5"
            }), a ? "GERANDO..." : "GERAR SENSI"]
        }), w.jsx(kn, {
            children: a && w.jsx(Z.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                exit: {
                    opacity: 0
                },
                className: "flex justify-center py-8",
                children: w.jsx(Z.div, {
                    animate: {
                        rotate: 360
                    },
                    transition: {
                        duration: 1,
                        repeat: 1 / 0,
                        ease: "linear"
                    },
                    className: "w-12 h-12 rounded-full border-4 border-orange-500/30 border-t-orange-500"
                })
            })
        }), w.jsx(kn, {
            children: r && !a && w.jsxs(Z.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                exit: {
                    opacity: 0,
                    y: 20
                },
                className: "bg-black rounded-2xl border border-gray-800 overflow-hidden",
                style: {
                    boxShadow: "0 0 30px rgba(0, 0, 0, 0.5)"
                },
                children: [w.jsx("div", {
                    className: "bg-gradient-to-r from-orange-500/20 to-transparent p-4 border-b border-gray-800",
                    children: w.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [w.jsx(wl, {
                            className: "w-5 h-5 text-orange-500"
                        }), w.jsxs("h3", {
                            className: "text-white font-semibold",
                            children: ["Sensibilidade de ", t]
                        })]
                    })
                }), w.jsx("div", {
                    className: "p-4 space-y-3",
                    children: Object.entries(r).map( ([h,m], g) => w.jsxs(Z.div, {
                        initial: {
                            opacity: 0,
                            x: -20
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        transition: {
                            delay: g * .1
                        },
                        className: "flex items-center justify-between p-3 bg-gray-900/50 rounded-xl",
                        children: [w.jsx("span", {
                            className: "text-gray-400",
                            children: h
                        }), w.jsx("span", {
                            className: "text-orange-500 font-bold text-lg",
                            children: m
                        })]
                    }, h))
                })]
            })
        }), !t && w.jsx("p", {
            className: "text-gray-600 text-sm text-center",
            children: "Selecione um jogador para gerar a sensibilidade"
        })]
    })
}
const YN = [{
    name: "Fazin",
    percentage: "95%",
    medal: "gold"
}, {
    name: "Two9",
    percentage: "92%",
    medal: "silver"
}, {
    name: "Marechal",
    percentage: "81%",
    medal: "bronze"
}]
  , JN = [{
    name: "Fazin",
    platform: "Mobile",
    medal: "gold"
}, {
    name: "Two9",
    platform: "Emulador",
    medal: "silver"
}]
  , ZN = [{
    name: "Auxilio Fazin",
    recommended: !1
}, {
    name: "Pack Fazin Sensi",
    recommended: !1
}, {
    name: "Fazin Sensi",
    recommended: !0
}]
  , eO = t => {
    switch (t) {
    case "gold":
        return "text-yellow-500";
    case "silver":
        return "text-gray-400";
    case "bronze":
        return "text-amber-600";
    default:
        return "text-gray-500"
    }
}
  , L0 = (t, e) => {
    const r = eO(t);
    return e === 0 ? w.jsx(Z0, {
        className: `w-5 h-5 ${r}`
    }) : w.jsx(Ob, {
        className: `w-5 h-5 ${r}`
    })
}
;
function tO() {
    return w.jsxs("div", {
        className: "space-y-6",
        children: [w.jsxs("div", {
            className: "text-center mb-6",
            children: [w.jsxs("h2", {
                className: "text-2xl font-bold text-white flex items-center justify-center gap-2",
                children: [w.jsx(nv, {
                    className: "w-7 h-7 text-orange-500"
                }), "RANKING"]
            }), w.jsx("p", {
                className: "text-gray-500 text-sm mt-1",
                children: "Lista oficial da Garena"
            })]
        }), w.jsxs(Z.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            className: "bg-black rounded-2xl border border-gray-800 overflow-hidden",
            style: {
                boxShadow: "0 0 30px rgba(0, 0, 0, 0.5)"
            },
            children: [w.jsxs("div", {
                className: "p-4 border-b border-gray-800 flex items-center gap-2",
                children: [w.jsx(Nl, {
                    className: "w-5 h-5 text-orange-500"
                }), w.jsx("h3", {
                    className: "text-white font-semibold",
                    children: "🥇 Melhor Sensi"
                })]
            }), w.jsx("div", {
                className: "p-4 space-y-3",
                children: YN.map( (t, e) => w.jsxs(Z.div, {
                    initial: {
                        opacity: 0,
                        x: -20
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    transition: {
                        delay: e * .1
                    },
                    className: "flex items-center justify-between p-3 bg-gray-900/50 rounded-xl",
                    children: [w.jsxs("div", {
                        className: "flex items-center gap-3",
                        children: [L0(t.medal, e), w.jsx("span", {
                            className: "text-white font-medium",
                            children: t.name
                        })]
                    }), w.jsxs("span", {
                        className: "text-orange-500 font-bold",
                        children: [t.percentage, " capa"]
                    })]
                }, t.name))
            })]
        }), w.jsxs(Z.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                delay: .1
            },
            className: "bg-black rounded-2xl border border-gray-800 overflow-hidden",
            style: {
                boxShadow: "0 0 30px rgba(0, 0, 0, 0.5)"
            },
            children: [w.jsxs("div", {
                className: "p-4 border-b border-gray-800 flex items-center gap-2",
                children: [w.jsx(ev, {
                    className: "w-5 h-5 text-orange-500"
                }), w.jsx("h3", {
                    className: "text-white font-semibold",
                    children: "🎮 Melhor Jogador"
                })]
            }), w.jsx("div", {
                className: "p-4 space-y-3",
                children: JN.map( (t, e) => w.jsxs(Z.div, {
                    initial: {
                        opacity: 0,
                        x: -20
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    transition: {
                        delay: .1 + e * .1
                    },
                    className: "flex items-center justify-between p-3 bg-gray-900/50 rounded-xl",
                    children: [w.jsxs("div", {
                        className: "flex items-center gap-3",
                        children: [L0(t.medal, e), w.jsx("span", {
                            className: "text-white font-medium",
                            children: t.name
                        })]
                    }), w.jsx("span", {
                        className: "text-gray-400 text-sm",
                        children: t.platform
                    })]
                }, t.name))
            })]
        }), w.jsxs(Z.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                delay: .2
            },
            className: "bg-black rounded-2xl border border-gray-800 overflow-hidden",
            style: {
                boxShadow: "0 0 30px rgba(0, 0, 0, 0.5)"
            },
            children: [w.jsxs("div", {
                className: "p-4 border-b border-gray-800 flex items-center gap-2",
                children: [w.jsx(Db, {
                    className: "w-5 h-5 text-orange-500"
                }), w.jsx("h3", {
                    className: "text-white font-semibold",
                    children: "📦 Top Pack de Sensi"
                })]
            }), w.jsx("div", {
                className: "p-4 space-y-3",
                children: ZN.map( (t, e) => w.jsxs(Z.div, {
                    initial: {
                        opacity: 0,
                        x: -20
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    transition: {
                        delay: .2 + e * .1
                    },
                    className: `flex items-center justify-between p-4 rounded-xl transition-all ${t.recommended ? "bg-orange-500/10 border border-orange-500/50" : "bg-gray-900/50"}`,
                    style: t.recommended ? {
                        boxShadow: "0 0 25px rgba(255, 107, 0, 0.2)"
                    } : {},
                    children: [w.jsx("div", {
                        className: "flex items-center gap-3",
                        children: w.jsx("span", {
                            className: `font-medium ${t.recommended ? "text-orange-500" : "text-white"}`,
                            children: t.name
                        })
                    }), t.recommended && w.jsxs("div", {
                        className: "flex items-center gap-1 px-3 py-1 bg-orange-500 rounded-full",
                        children: [w.jsx($b, {
                            className: "w-3 h-3 text-black"
                        }), w.jsx("span", {
                            className: "text-xs font-bold text-black",
                            children: "RECOMENDADO"
                        })]
                    })]
                }, t.name))
            })]
        })]
    })
}
const nO = ["Geral", "Red Dot", "Mira 2x", "Mira 4x", "AWM / Sniper", "Olhadinha"];
function rO() {
    const [t,e] = O.useState(!1)
      , [r,i] = O.useState(!1)
      , [a,u] = O.useState(null)
      , [c,f] = O.useState(!1)
      , h = t && r
      , m = x => {
        const E = `instagram://user?username=${x}`
          , S = `https://www.instagram.com/fazinntj1/${x}`
          , b = document.createElement("iframe");
        b.style.display = "none",
        b.src = E,
        document.body.appendChild(b),
        setTimeout( () => {
            document.body.removeChild(b),
            window.open(S, "_blank")
        }
        , 500),
        x === "tobiiclark" ? e(!0) : x === "fazinntj" && i(!0)
    }
      , g = () => {
        const x = {};
        return nO.forEach(E => {
            x[E] = Math.floor(Math.random() * 101) + 100
        }
        ),
        x
    }
      , y = () => {
        f(!0),
        u(null),
        setTimeout( () => {
            u(g()),
            f(!1)
        }
        , 2e3)
    }
    ;
    return w.jsxs("div", {
        className: "space-y-6",
        children: [w.jsxs(Z.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            className: `bg-black rounded-2xl border overflow-hidden transition-all ${h ? "border-orange-500/50" : "border-gray-800"}`,
            style: h ? {
                boxShadow: "0 0 40px rgba(255, 107, 0, 0.2)"
            } : {
                boxShadow: "0 0 30px rgba(0, 0, 0, 0.5)"
            },
            children: [w.jsxs("div", {
                className: `p-6 text-center border-b ${h ? "border-orange-500/30 bg-orange-500/5" : "border-gray-800"}`,
                children: [w.jsx(Z.div, {
                    animate: h ? {
                        scale: [1, 1.2, 1]
                    } : {},
                    transition: {
                        duration: .5
                    },
                    className: "inline-block mb-3",
                    children: h ? w.jsx("div", {
                        className: "w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto",
                        style: {
                            boxShadow: "0 0 30px rgba(255, 107, 0, 0.3)"
                        },
                        children: w.jsx(Ab, {
                            className: "w-8 h-8 text-orange-500"
                        })
                    }) : w.jsx("div", {
                        className: "w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mx-auto",
                        children: w.jsx(tv, {
                            className: "w-8 h-8 text-gray-500"
                        })
                    })
                }), w.jsx("h2", {
                    className: `text-xl font-bold ${h ? "text-orange-500" : "text-white"}`,
                    children: h ? "SENSI ESPECIAL LIBERADA" : "🔒 SENSI ESPECIAL BLOQUEADA"
                }), !h && w.jsx("p", {
                    className: "text-gray-500 text-sm mt-2",
                    children: "Siga os perfis oficiais para liberar a sensi exclusiva."
                })]
            }), w.jsxs("div", {
                className: "p-4 space-y-3",
                children: [w.jsxs("h3", {
                    className: "text-white font-medium text-sm mb-3 flex items-center gap-2",
                    children: [w.jsx(Bs, {
                        className: "w-4 h-4 text-orange-500"
                    }), "🔓 Desbloqueio"]
                }), w.jsx(Z.button, {
                    whileHover: {
                        scale: 1.02
                    },
                    whileTap: {
                        scale: .98
                    },
                    onClick: () => m("tobiiclark"),
                    disabled: t,
                    className: `w-full py-4 rounded-xl font-medium flex items-center justify-center gap-3 transition-all ${t ? "bg-green-500/10 border border-green-500/50 text-green-500" : "bg-gradient-to-r from-purple-600 to-pink-600 text-white"}`,
                    children: t ? w.jsxs(w.Fragment, {
                        children: [w.jsx(vl, {
                            className: "w-5 h-5"
                        }), "Seguindo @tobiiclark"]
                    }) : w.jsxs(w.Fragment, {
                        children: [w.jsx(Bs, {
                            className: "w-5 h-5"
                        }), "SEGUIR @tobiiclark", w.jsx(wd, {
                            className: "w-4 h-4"
                        })]
                    })
                }), w.jsx(Z.button, {
                    whileHover: {
                        scale: 1.02
                    },
                    whileTap: {
                        scale: .98
                    },
                    onClick: () => m("fanta.sens1"),
                    disabled: r,
                    className: `w-full py-4 rounded-xl font-medium flex items-center justify-center gap-3 transition-all ${r ? "bg-green-500/10 border border-green-500/50 text-green-500" : "bg-gradient-to-r from-purple-600 to-pink-600 text-white"}`,
                    children: r ? w.jsxs(w.Fragment, {
                        children: [w.jsx(vl, {
                            className: "w-5 h-5"
                        }), "Seguindo @fanta.sens1"]
                    }) : w.jsxs(w.Fragment, {
                        children: [w.jsx(Bs, {
                            className: "w-5 h-5"
                        }), "SEGUIR @fanta.sens1", w.jsx(wd, {
                            className: "w-4 h-4"
                        })]
                    })
                })]
            })]
        }), w.jsx(kn, {
            children: h && w.jsx(Z.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                exit: {
                    opacity: 0,
                    y: -20
                },
                children: w.jsxs(Z.button, {
                    whileHover: {
                        scale: 1.02
                    },
                    whileTap: {
                        scale: .98
                    },
                    onClick: y,
                    disabled: c,
                    className: "w-full py-5 rounded-2xl font-bold text-black flex items-center justify-center gap-2 disabled:opacity-50",
                    style: {
                        background: "linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #FF6B00 100%)",
                        boxShadow: "0 0 40px rgba(255, 107, 0, 0.5)"
                    },
                    children: [w.jsx(wl, {
                        className: "w-5 h-5"
                    }), c ? "GERANDO..." : "GERAR SENSI ESPECIAL"]
                })
            })
        }), w.jsx(kn, {
            children: c && w.jsx(Z.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                exit: {
                    opacity: 0
                },
                className: "flex justify-center py-8",
                children: w.jsx(Z.div, {
                    animate: {
                        rotate: 360
                    },
                    transition: {
                        duration: 1,
                        repeat: 1 / 0,
                        ease: "linear"
                    },
                    className: "w-12 h-12 rounded-full border-4 border-orange-500/30 border-t-orange-500"
                })
            })
        }), w.jsx(kn, {
            children: a && !c && w.jsxs(Z.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                exit: {
                    opacity: 0,
                    y: -20
                },
                className: "bg-black rounded-2xl border border-orange-500/50 overflow-hidden",
                style: {
                    boxShadow: "0 0 40px rgba(255, 107, 0, 0.2)"
                },
                children: [w.jsx("div", {
                    className: "bg-gradient-to-r from-orange-500/20 to-transparent p-4 border-b border-orange-500/30",
                    children: w.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [w.jsx(wl, {
                            className: "w-5 h-5 text-orange-500"
                        }), w.jsx("h3", {
                            className: "text-orange-500 font-bold",
                            children: "✨ SENSI ESPECIAL EXCLUSIVA"
                        })]
                    })
                }), w.jsx("div", {
                    className: "p-4 space-y-3",
                    children: Object.entries(a).map( ([x,E], S) => w.jsxs(Z.div, {
                        initial: {
                            opacity: 0,
                            x: -20
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        transition: {
                            delay: S * .1
                        },
                        className: "flex items-center justify-between p-3 bg-gray-900/50 rounded-xl border border-orange-500/20",
                        children: [w.jsx("span", {
                            className: "text-gray-400",
                            children: x
                        }), w.jsx("span", {
                            className: "text-orange-500 font-bold text-lg",
                            children: E
                        })]
                    }, x))
                })]
            })
        })]
    })
}
const sO = [{
    name: "Fantasma",
    username: "fantasmaip",
    title: "Melhor Mobile",
    icon: Z0
}, {
    name: "Fanta Sensi",
    username: "fanta.sens1",
    title: "Org Oficial",
    icon: Yb
}];
function iO() {
    const t = e => {
        const r = `instagram://user?username=${e}`
          , i = `https://www.instagram.com/tobiiclark/${e}`
          , a = document.createElement("iframe");
        a.style.display = "none",
        a.src = r,
        document.body.appendChild(a),
        setTimeout( () => {
            document.body.removeChild(a),
            window.open(i, "_blank")
        }
        , 500)
    }
    ;
    return w.jsxs("div", {
        className: "space-y-6",
        children: [w.jsxs("div", {
            className: "text-center mb-6",
            children: [w.jsx("div", {
                className: "w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 flex items-center justify-center mx-auto mb-4",
                style: {
                    boxShadow: "0 0 30px rgba(219, 39, 119, 0.4)"
                },
                children: w.jsx(Bs, {
                    className: "w-8 h-8 text-white"
                })
            }), w.jsx("h2", {
                className: "text-2xl font-bold text-white",
                children: "INSTAGRAM OFICIAL"
            }), w.jsx("p", {
                className: "text-gray-500 text-sm mt-1",
                children: "Siga os perfis oficiais"
            })]
        }), w.jsx("div", {
            className: "space-y-4",
            children: sO.map( (e, r) => {
                const i = e.icon;
                return w.jsx(Z.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        delay: r * .1
                    },
                    className: "bg-black rounded-2xl border border-gray-800 overflow-hidden",
                    style: {
                        boxShadow: "0 0 30px rgba(0, 0, 0, 0.5)"
                    },
                    children: w.jsxs("div", {
                        className: "p-5",
                        children: [w.jsxs("div", {
                            className: "flex items-center gap-4 mb-4",
                            children: [w.jsx("div", {
                                className: "w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 flex items-center justify-center",
                                style: {
                                    boxShadow: "0 0 20px rgba(219, 39, 119, 0.3)"
                                },
                                children: w.jsx(i, {
                                    className: "w-7 h-7 text-white"
                                })
                            }), w.jsxs("div", {
                                children: [w.jsx("h3", {
                                    className: "text-white font-bold text-lg",
                                    children: e.name
                                }), w.jsx("p", {
                                    className: "text-gray-500 text-sm",
                                    children: e.title
                                }), w.jsxs("p", {
                                    className: "text-orange-500 text-sm",
                                    children: ["@", e.username]
                                })]
                            })]
                        }), w.jsxs(Z.button, {
                            whileHover: {
                                scale: 1.02
                            },
                            whileTap: {
                                scale: .98
                            },
                            onClick: () => t(e.username),
                            className: "w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-3",
                            style: {
                                background: "linear-gradient(135deg, #833AB4 0%, #FD1D1D 50%, #F77737 100%)",
                                boxShadow: "0 0 25px rgba(219, 39, 119, 0.3)"
                            },
                            children: [w.jsx(Bs, {
                                className: "w-5 h-5"
                            }), "SEGUIR NO INSTAGRAM", w.jsx(wd, {
                                className: "w-4 h-4"
                            })]
                        })]
                    })
                }, e.username)
            }
            )
        }), w.jsx(Z.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            transition: {
                delay: .3
            },
            className: "bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 text-center",
            children: w.jsx("p", {
                className: "text-orange-400 text-sm",
                children: "💡 Siga os perfis oficiais para ficar por dentro das novidades e atualizações exclusivas!"
            })
        })]
    })
}
const oO = [{
    id: "performance",
    label: "Performance",
    icon: sv
}, {
    id: "aim",
    label: "Melhorar a Mira",
    icon: Nl
}, {
    id: "generator",
    label: "Gerador de Sensi",
    icon: wl
}, {
    id: "ranking",
    label: "Ranking",
    icon: nv
}, {
    id: "special",
    label: "Sensi Especial",
    icon: tv
}, {
    id: "instagram",
    label: "Instagram",
    icon: Bs
}];
function aO() {
    const [t,e] = O.useState("performance")
      , r = () => {
        switch (t) {
        case "performance":
            return w.jsx(M0, {});
        case "aim":
            return w.jsx(KN, {});
        case "generator":
            return w.jsx(XN, {});
        case "ranking":
            return w.jsx(tO, {});
        case "special":
            return w.jsx(rO, {});
        case "instagram":
            return w.jsx(iO, {});
        default:
            return w.jsx(M0, {})
        }
    }
    ;
    return w.jsxs("div", {
        className: "min-h-screen bg-black",
        children: [w.jsxs("div", {
            className: "sticky top-0 z-50 bg-black/95 backdrop-blur-xl border-b border-orange-500/20",
            children: [w.jsx("div", {
                className: "px-4 py-3",
                children: w.jsx("h1", {
                    className: "text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 text-center",
                    children: "FAZIN SENSI"
                })
            }), w.jsx("div", {
                className: "overflow-x-auto scrollbar-hide",
                children: w.jsx("div", {
                    className: "flex px-2 pb-3 gap-2 min-w-max",
                    children: oO.map(i => {
                        const a = i.icon
                          , u = t === i.id;
                        return w.jsxs(Z.button, {
                            onClick: () => e(i.id),
                            whileTap: {
                                scale: .95
                            },
                            className: `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${u ? "text-orange-500 bg-orange-500/10 border border-orange-500/50" : "text-gray-400 bg-gray-900/50 border border-gray-800"}`,
                            style: u ? {
                                boxShadow: "0 0 20px rgba(255, 107, 0, 0.2)"
                            } : {},
                            children: [w.jsx(a, {
                                className: `w-4 h-4 ${u ? "text-orange-500" : "text-gray-500"}`
                            }), i.label]
                        }, i.id)
                    }
                    )
                })
            })]
        }), w.jsx(Z.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                duration: .3
            },
            className: "p-4 pb-24",
            children: r()
        }, t), w.jsx("div", {
            className: "fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-xl border-t border-gray-800 p-4",
            children: w.jsx("p", {
                className: "text-xs text-gray-600 text-center",
                children: "Aplicativo de simulação e personalização visual de configurações."
            })
        })]
    })
}
function lO() {
    const [t,e] = O.useState(!1)
      , [r,i] = O.useState(!1);
    return O.useEffect( () => {
        const a = setTimeout( () => i(!0), 500);
        return () => clearTimeout(a)
    }
    , []),
    t ? w.jsx(aO, {}) : w.jsxs("div", {
        className: "min-h-screen bg-black flex flex-col items-center justify-center p-6 overflow-hidden",
        children: [w.jsx("div", {
            className: "absolute inset-0 overflow-hidden",
            children: [...Array(20)].map( (a, u) => w.jsx(Z.div, {
                className: "absolute w-1 h-1 rounded-full bg-orange-500/30",
                initial: {
                    x: Math.random() * window.innerWidth,
                    y: Math.random() * window.innerHeight,
                    opacity: 0
                },
                animate: {
                    y: [null, Math.random() * -500],
                    opacity: [0, .5, 0]
                },
                transition: {
                    duration: 3 + Math.random() * 2,
                    repeat: 1 / 0,
                    delay: Math.random() * 2
                }
            }, u))
        }), w.jsxs(Z.div, {
            initial: {
                opacity: 0,
                scale: .8
            },
            animate: {
                opacity: 1,
                scale: 1
            },
            transition: {
                duration: .8,
                ease: "easeOut"
            },
            className: "relative z-10 flex flex-col items-center",
            children: [w.jsx(Z.div, {
                initial: {
                    y: -50,
                    opacity: 0
                },
                animate: {
                    y: 0,
                    opacity: 1
                },
                transition: {
                    delay: .3,
                    duration: .6
                },
                className: "mb-8",
                children: w.jsxs("div", {
                    className: "relative",
                    children: [w.jsx(Z.h1, {
                        className: "text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600",
                        style: {
                            textShadow: r ? "0 0 40px rgba(255, 107, 0, 0.5), 0 0 80px rgba(255, 107, 0, 0.3)" : "none"
                        },
                        animate: {
                            textShadow: ["0 0 20px rgba(255, 107, 0, 0.3)", "0 0 40px rgba(255, 107, 0, 0.6)", "0 0 20px rgba(255, 107, 0, 0.3)"]
                        },
                        transition: {
                            duration: 2,
                            repeat: 1 / 0
                        },
                        children: "SABOR"
                    }), w.jsx(Z.h1, {
                        className: "text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-orange-600 -mt-2",
                        animate: {
                            textShadow: ["0 0 20px rgba(255, 107, 0, 0.3)", "0 0 40px rgba(255, 107, 0, 0.6)", "0 0 20px rgba(255, 107, 0, 0.3)"]
                        },
                        transition: {
                            duration: 2,
                            repeat: 1 / 0,
                            delay: .5
                        },
                        children: "FANTA SENSI"
                    }), w.jsx("div", {
                        className: "absolute inset-0 blur-3xl bg-orange-500/20 -z-10"
                    })]
                })
            }), w.jsx(Z.p, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                transition: {
                    delay: .8,
                    duration: .6
                },
                className: "text-gray-400 text-center text-sm md:text-base mb-12 max-w-xs",
                style: {
                    fontStyle: "italic"
                },
                children: '"a evolução da fanta sensi não tem limites"'
            }), w.jsx(Z.div, {
                initial: {
                    scale: 0
                },
                animate: {
                    scale: 1
                },
                transition: {
                    delay: 1,
                    type: "spring",
                    stiffness: 200
                },
                className: "mb-8",
                children: w.jsx(Z.div, {
                    animate: {
                        rotate: [0, 360],
                        scale: [1, 1.1, 1]
                    },
                    transition: {
                        rotate: {
                            duration: 20,
                            repeat: 1 / 0,
                            ease: "linear"
                        },
                        scale: {
                            duration: 2,
                            repeat: 1 / 0
                        }
                    },
                    className: "w-20 h-20 rounded-full border-2 border-orange-500/50 flex items-center justify-center",
                    style: {
                        boxShadow: "0 0 30px rgba(255, 107, 0, 0.3), inset 0 0 30px rgba(255, 107, 0, 0.1)"
                    },
                    children: w.jsx(sv, {
                        className: "w-10 h-10 text-orange-500"
                    })
                })
            }), w.jsxs(Z.button, {
                initial: {
                    y: 50,
                    opacity: 0
                },
                animate: {
                    y: 0,
                    opacity: 1
                },
                transition: {
                    delay: 1.2,
                    duration: .6
                },
                whileHover: {
                    scale: 1.05
                },
                whileTap: {
                    scale: .95
                },
                onClick: () => e(!0),
                className: "relative px-16 py-4 rounded-2xl font-bold text-lg text-black overflow-hidden group",
                style: {
                    background: "linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #FF6B00 100%)",
                    boxShadow: "0 0 30px rgba(255, 107, 0, 0.5), 0 10px 40px rgba(255, 107, 0, 0.3)"
                },
                children: [w.jsx(Z.div, {
                    className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent",
                    animate: {
                        x: ["-200%", "200%"]
                    },
                    transition: {
                        duration: 2,
                        repeat: 1 / 0,
                        ease: "easeInOut"
                    }
                }), w.jsx("span", {
                    className: "relative z-10",
                    children: "INICIAR"
                })]
            })]
        }), w.jsx(Z.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            transition: {
                delay: 1.5
            },
            className: "absolute bottom-8 left-0 right-0 flex justify-center",
            children: w.jsx("div", {
                className: "flex gap-2",
                children: [...Array(5)].map( (a, u) => w.jsx(Z.div, {
                    className: "w-2 h-2 rounded-full bg-orange-500/50",
                    animate: {
                        opacity: [.3, 1, .3]
                    },
                    transition: {
                        duration: 1.5,
                        repeat: 1 / 0,
                        delay: u * .2
                    }
                }, u))
            })
        })]
    })
}
const uO = {
    Home: lO
}
  , Zx = {
    mainPage: "Home",
    Pages: uO
};
function cO() {
    const t = Sf()
      , {isAuthenticated: e} = Tw()
      , {Pages: r, mainPage: i} = Zx
      , a = i;
    return O.useEffect( () => {
        const u = t.pathname;
        let c;
        if (u === "/" || u === "")
            c = a;
        else {
            const f = u.replace(/^\//, "").split("/")[0];
            c = Object.keys(r).find(g => g.toLowerCase() === f.toLowerCase()) || null
        }
        e && c && Ms.appLogs.logUserInApp(c).catch( () => {}
        )
    }
    , [t, e, r, a]),
    null
}
function dO({}) {
    var a;
    const e = Sf().pathname.substring(1)
      , {data: r, isFetched: i} = bE({
        queryKey: ["user"],
        queryFn: async () => {
            try {
                return {
                    user: await Ms.auth.me(),
                    isAuthenticated: !0
                }
            } catch {
                return {
                    user: null,
                    isAuthenticated: !1
                }
            }
        }
    });
    return w.jsx("div", {
        className: "min-h-screen flex items-center justify-center p-6 bg-slate-50",
        children: w.jsx("div", {
            className: "max-w-md w-full",
            children: w.jsxs("div", {
                className: "text-center space-y-6",
                children: [w.jsxs("div", {
                    className: "space-y-2",
                    children: [w.jsx("h1", {
                        className: "text-7xl font-light text-slate-300",
                        children: "404"
                    }), w.jsx("div", {
                        className: "h-0.5 w-16 bg-slate-200 mx-auto"
                    })]
                }), w.jsxs("div", {
                    className: "space-y-3",
                    children: [w.jsx("h2", {
                        className: "text-2xl font-medium text-slate-800",
                        children: "Page Not Found"
                    }), w.jsxs("p", {
                        className: "text-slate-600 leading-relaxed",
                        children: ["The page ", w.jsxs("span", {
                            className: "font-medium text-slate-700",
                            children: ['"', e, '"']
                        }), " could not be found in this application."]
                    })]
                }), i && r.isAuthenticated && ((a = r.user) == null ? void 0 : a.role) === "admin" && w.jsx("div", {
                    className: "mt-8 p-4 bg-slate-100 rounded-lg border border-slate-200",
                    children: w.jsxs("div", {
                        className: "flex items-start space-x-3",
                        children: [w.jsx("div", {
                            className: "flex-shrink-0 w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center mt-0.5",
                            children: w.jsx("div", {
                                className: "w-2 h-2 rounded-full bg-orange-400"
                            })
                        }), w.jsxs("div", {
                            className: "text-left space-y-1",
                            children: [w.jsx("p", {
                                className: "text-sm font-medium text-slate-700",
                                children: "Admin Note"
                            }), w.jsx("p", {
                                className: "text-sm text-slate-600 leading-relaxed",
                                children: "This could mean that the AI hasn't implemented this page yet. Ask it to implement it in the chat."
                            })]
                        })]
                    })
                }), w.jsx("div", {
                    className: "pt-6",
                    children: w.jsxs("button", {
                        onClick: () => window.location.href = "/",
                        className: "inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500",
                        children: [w.jsx("svg", {
                            className: "w-4 h-4 mr-2",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            children: w.jsx("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 2,
                                d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                            })
                        }), "Go Home"]
                    })
                })]
            })
        })
    })
}
const fO = () => w.jsx("div", {
    className: "flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-white to-slate-50",
    children: w.jsx("div", {
        className: "max-w-md w-full p-8 bg-white rounded-lg shadow-lg border border-slate-100",
        children: w.jsxs("div", {
            className: "text-center",
            children: [w.jsx("div", {
                className: "inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-orange-100",
                children: w.jsx("svg", {
                    className: "w-8 h-8 text-orange-600",
                    fill: "none",
                    stroke: "currentColor",
                    viewBox: "0 0 24 24",
                    children: w.jsx("path", {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: "2",
                        d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    })
                })
            }), w.jsx("h1", {
                className: "text-3xl font-bold text-slate-900 mb-4",
                children: "Access Restricted"
            }), w.jsx("p", {
                className: "text-slate-600 mb-8",
                children: "You are not registered to use this application. Please contact the app administrator to request access."
            }), w.jsxs("div", {
                className: "p-4 bg-slate-50 rounded-md text-sm text-slate-600",
                children: [w.jsx("p", {
                    children: "If you believe this is an error, you can:"
                }), w.jsxs("ul", {
                    className: "list-disc list-inside mt-2 space-y-1",
                    children: [w.jsx("li", {
                        children: "Verify you are logged in with the correct account"
                    }), w.jsx("li", {
                        children: "Contact the app administrator for access"
                    }), w.jsx("li", {
                        children: "Try logging out and back in again"
                    })]
                })]
            })]
        })
    })
})
  , {Pages: e1, Layout: D0, mainPage: hO} = Zx
  , t1 = hO
  , pO = e1[t1]
  , F0 = ({children: t, currentPageName: e}) => D0 ? w.jsx(D0, {
    currentPageName: e,
    children: t
}) : w.jsx(w.Fragment, {
    children: t
})
  , mO = () => {
    const {isLoadingAuth: t, isLoadingPublicSettings: e, authError: r, navigateToLogin: i} = Tw();
    if (e || t)
        return w.jsx("div", {
            className: "fixed inset-0 flex items-center justify-center",
            children: w.jsx("div", {
                className: "w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"
            })
        });
    if (r) {
        if (r.type === "user_not_registered")
            return w.jsx(fO, {});
        if (r.type === "auth_required")
            return i(),
            null
    }
    return w.jsxs(aT, {
        children: [w.jsx(al, {
            path: "/",
            element: w.jsx(F0, {
                currentPageName: t1,
                children: w.jsx(pO, {})
            })
        }), Object.entries(e1).map( ([a,u]) => w.jsx(al, {
            path: `/${a}`,
            element: w.jsx(F0, {
                currentPageName: a,
                children: w.jsx(u, {})
            })
        }, a)), w.jsx(al, {
            path: "*",
            element: w.jsx(dO, {})
        })]
    })
}
;
function gO() {
    return w.jsx(v2, {
        children: w.jsxs(cE, {
            client: kE,
            children: [w.jsxs(cT, {
                children: [w.jsx(cO, {}), w.jsx(mO, {})]
            }), w.jsx(Ik, {})]
        })
    })
}
ub.createRoot(document.getElementById("root")).render(w.jsx(gO, {}));
