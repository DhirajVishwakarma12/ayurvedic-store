import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
const StoreContext=createContext(null);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
export function StoreProvider({children}){
 const [cart,setCart]=useState(()=>read('aranya-cart',[])); const [wishlist,setWishlist]=useState(()=>read('aranya-wishlist',[]));
 useEffect(()=>localStorage.setItem('aranya-cart',JSON.stringify(cart)),[cart]); useEffect(()=>localStorage.setItem('aranya-wishlist',JSON.stringify(wishlist)),[wishlist]);
 const addToCart=(product,variant=product.variants?.[0]||product.pack,qty=1)=>setCart(old=>{const key=product.id+'|'+variant;const found=old.find(x=>x.key===key);return found?old.map(x=>x.key===key?{...x,qty:x.qty+qty}:x):[...old,{key,product,variant,qty}]});
 const setQty=(key,qty)=>setCart(old=>qty<1?old.filter(x=>x.key!==key):old.map(x=>x.key===key?{...x,qty}:x));
 const removeFromCart=key=>setCart(old=>old.filter(x=>x.key!==key)); const toggleWishlist=id=>setWishlist(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 const value=useMemo(()=>({cart,wishlist,addToCart,setQty,removeFromCart,toggleWishlist,cartCount:cart.reduce((n,x)=>n+x.qty,0),subtotal:cart.reduce((n,x)=>n+x.product.price*x.qty,0)}),[cart,wishlist]);
 return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
export const useStore=()=>useContext(StoreContext);
