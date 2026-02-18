import './product.css';
import { useEffect, useState } from 'react';
import ProductCarousel from '../ProductCarousel/ProductCarousel';
import axios from 'axios';
import { useParams } from 'react-router-dom';
function Product(){
const [product,setProduct]= useState({})
const {id}=useParams();
console.log(id);

    useEffect(()=>{
        async function ProductDetails() {
            if(id){
                let product=await axios.get('https://dummyjson.com/products/'+id)
                console.log("Product Data: ",product.data)
                setProduct(product.data)
            }
        }
        ProductDetails()
    },[])
    return (
        <>
            <div className='ProductPage d-flex'>
                <div className='productImages halfDiv d-flex justify-content-center align-items-center'>
                    <ProductCarousel images={product.images}/>
                </div>
                <div className='productInfo halfDiv d-flex align-items-center'>
                 <div className='d-flex flex-column row-gap-4 p-4'>
                    <h1>{product.title}</h1>
                    <h3>Price ${product.price}</h3>
                    <h5>{product.category}</h5>
                    <p>{product.description}</p>
                
                    <button className='btn btn-primary btn-lg width-100px' onClick={ProductDetails()}>
                    Add To Cart
                    </button>
                 </div>
                </div>    
            </div>
        </>
    )
}
export default Product; 