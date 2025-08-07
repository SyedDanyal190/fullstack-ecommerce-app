(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/context/cardContext.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "CartProvider": (()=>CartProvider),
    "useCart": (()=>useCart)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function cartReducer(state, action) {
    switch(action.type){
        case "ADD_ITEM":
            {
                const existingItem = state.items.find((item)=>item.id === action.payload.id);
                const updatedItems = existingItem ? state.items.map((item)=>item.id === action.payload.id ? {
                        ...item,
                        quantity: item.quantity + 1
                    } : item) : [
                    ...state.items,
                    {
                        ...action.payload,
                        quantity: 1
                    }
                ];
                return {
                    items: updatedItems,
                    total: updatedItems.reduce((sum, item)=>sum + item.price * item.quantity, 0)
                };
            }
        case "REMOVE_ITEM":
            {
                const newItems = state.items.filter((item)=>item.id !== action.payload);
                return {
                    items: newItems,
                    total: newItems.reduce((sum, item)=>sum + item.price * item.quantity, 0)
                };
            }
        case "UPDATE_QUANTITY":
            {
                const updatedItems = state.items.map((item)=>item.id === action.payload.id ? {
                        ...item,
                        quantity: action.payload.quantity
                    } : item).filter((item)=>item.quantity > 0);
                return {
                    items: updatedItems,
                    total: updatedItems.reduce((sum, item)=>sum + item.price * item.quantity, 0)
                };
            }
        case "CLEAR_CART":
            return {
                items: [],
                total: 0
            };
        default:
            return state;
    }
}
function CartProvider({ children }) {
    _s();
    const [state, dispatch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducer"])(cartReducer, {
        items: [],
        total: 0
    });
    const addItem = (product)=>dispatch({
            type: "ADD_ITEM",
            payload: product
        });
    const removeItem = (id)=>dispatch({
            type: "REMOVE_ITEM",
            payload: id
        });
    const updateQuantity = (id, quantity)=>dispatch({
            type: "UPDATE_QUANTITY",
            payload: {
                id,
                quantity
            }
        });
    const clearCart = ()=>dispatch({
            type: "CLEAR_CART"
        });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
        value: {
            state,
            addItem,
            removeItem,
            updateQuantity,
            clearCart,
            items: state.items,
            total: state.total
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/cardContext.tsx",
        lineNumber: 91,
        columnNumber: 5
    }, this);
}
_s(CartProvider, "Vp+oVaXCHsbaLFwgBOsAtYS3HBE=");
_c = CartProvider;
function useCart() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
_s1(useCart, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "CartProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=context_cardContext_tsx_d586a3a8._.js.map