import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import { useEffect, useState } from "react";
import RecipeCard from '../components/RecipeCard';
import Paper from '@mui/material/Paper';


export default function ProductPage() {
  const [productData, setProductData] = useState()

  async function fetchProducts() {
    try{
      const response = await fetch("https://dummyjson.com/recipes")
      const data = await response.json()
      console.log(data)
      setProductData(data)
    }
    catch(error){
      console.log(error)
    }
  }

  useEffect(()=>){
    fetchProducts()
  },[])
  if(!productData){
    return(
      <div>
      <p>Loading.....</p>
      </div>
    )
  }
  
  return (
    <div>
       <Grid container spacing={2}>
    {productData.products.map((product)=>
      <Grid rowSpacing={4} spacing={10} size={3}>
 <ProductCard title={product.title} description={product.description} image={product.thumbnail} price={product.price}/>
  </Grid>
)}

    </div>
  )
  }  

