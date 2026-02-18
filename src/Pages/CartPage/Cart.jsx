import { useParams } from 'react-router-dom';
import './Cart.css';
import { useEffect, useState } from 'react';
function CartPage(){
    const [productsInCart,setProductsInCart]=useState([])
    const {id}=useParams();
    
    
        // useEffect(()=>{
        //     async function CartDetails() {
        //         if(id){
        //             let product=await axios.get('https://dummyjson.com/MyCart/products/'+id)
        //             setProductsInCart(product.data)
        //         }
        //     }
        // })

    const [orderValue,setOrderValue]=useState(0)
    useEffect(()=>{
        if(productsInCart && productsInCart.length > 0) {
            productsInCart.map(product=>{
                setOrderValue(prev=>prev+product.price)
            })
        }
    },[])
    return(
        <div className='d-flex'>
            <div className='listOfProducts w-75 d-flex flex-column row-gap-3 py-3'>
               {productsInCart && productsInCart.length > 0 && productsInCart.map((product)=>{
                return <div className='productInCart'>
                    <img src={product.thumbnail} alt="" width={'250px'} />
                    <div className='productInCartDetails'>
                        <h1>{product.title}</h1>
                        <h6>{product.description}</h6>
                        <h6>Quantity 1</h6>
                    </div>
                </div> 
               }) } 
                
            </div>

            <div className='OrderSummary w-25'>
                <h1>Order Summary</h1>
                <div className='productsInOrder '>
                    <div className=''>
                        {productsInCart && productsInCart.length > 0 && productsInCart.map((product)=>{
                    return <div className='d-flex'>
                        <img src={product.thumbnail} alt="" width={'150px'} />
                        <div className='productInCartDetails'>
                            <h3>{product.title}</h3>
                            <h6>Quantity 1</h6>
                            <h6>Price: {product.price}</h6>
                        </div>
                </div>
               }) } 
                    </div>

               <h3>Order Total: ${orderValue}</h3>
                    
                </div>
            </div>
        </div>
 
    )
}
export default CartPage;