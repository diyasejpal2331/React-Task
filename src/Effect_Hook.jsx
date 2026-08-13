import {useEffect, useState} from "react";

function EffectHook() {
    const [cart,setCart]=useState(0);
    const[qty,setQty]=useState(50);

    function addToCart(){
        setCart(cart+1);
    }

    function updateQty(newQty){
        setQty(qty-1);
    }

    function display()
    {
        console.log("Display function called");
    }

    useEffect(()=>{
        return()=>{
        display();
        }
    },[]);
   

    return (
        <>
        <div>
            <p>Cart: {cart}</p>
            <p>Quantity: {qty}</p>
            <button onClick={addToCart}>Add to Cart</button>
            <button onClick={updateQty}>Update Quantity</button>
        </div>
    </>
    );
}
export default EffectHook;