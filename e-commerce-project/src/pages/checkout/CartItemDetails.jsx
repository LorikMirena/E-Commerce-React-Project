import axios from 'axios'
import { useState } from 'react'
import { formatMoney } from "../../utils/money"


export function CartItemDetails({ cartItem, loadCart }) {
const [ isUpdatingQunatity,  setIsUpdatingQuantity ] = useState(false)
  const [quantity, setQuantity] = useState(cartItem.quantity);



const HandleKeyDown = async (event) => {
  if(event.key === 'Enter') {
    await updateQuantity()
  }
}


const updateQuantity = async () => {
  if(isUpdatingQunatity) {
await axios.put(`/api/cart-items/${cartItem.productId}` , {
  quantity: Number(quantity)
}) 
    await loadCart()
    setIsUpdatingQuantity(false)
   
  }else {
    setIsUpdatingQuantity(true)
  }
}

 const updateQuantityInput = (event) => {
    setQuantity(event.target.value);
  };


  const deleteProduct = async () => {
    await axios.delete(`/api/cart-items/${cartItem.product.id}`)
    await loadCart()
  }



  return (

    <div className="cart-item-details">
      <div className="product-name">
        {cartItem.product.name}
      </div>
      <div className="product-price">
        {formatMoney(cartItem.product.priceCents)}
      </div>
      <div className="product-quantity">
        <span>
          Quantity: { isUpdatingQunatity 
          ? <input type="text" className="quantity-textbox"
                  value={quantity} onChange={updateQuantityInput}
                  onKeyDown={HandleKeyDown}
                />
          : <span className="quantity-label">{cartItem.quantity}</span>
          }
       </span>
        <span className="update-quantity-link link-primary" onClick={updateQuantity}>
          Update
        </span>
        <span className="delete-quantity-link link-primary" onClick={deleteProduct}>
          Delete
        </span>
      </div>
    </div>
  )
} 