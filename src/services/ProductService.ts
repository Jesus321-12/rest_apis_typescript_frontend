import {  safeParse, pipe, number, parse, transform, string} from 'valibot'
import axios from 'axios';
import { DraftProductSchema, ProductSchema} from "../types"
import { ProductsSchema, type Product } from '../types';
import { toBoolean } from '../utils';

type ProductData = {
    [k: string]: FormDataEntryValue;
}

export async function addProduct(data: ProductData){
    try {
        const result = safeParse(DraftProductSchema, {
            name: data.name,
            price: +data.price
        })
        if(result.success){
            const url = `${import.meta.env.VITE_API_URL}/api/products`
             await axios.post(url, {
                name: result.output.name,
                price: result.output.price
            } )
           
        }else{
           throw new Error('Datos no validos') 
        }
    } catch (error) {
        console.log(error)
    }
}

export async function getProducts(){
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products`
        const {data} = await axios(url)
        //console.log(data.data)
        const result = safeParse(ProductsSchema,data.data)
        if(result.success){
            return result.output
        }else{
            throw new Error('Hubo un error...')
        }
    } catch (error) {
        console.log(error)
    }
}

export async function getProductById(id: Product['id']){
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        const {data} = await axios(url)
        //console.log(data.data)
        const result = safeParse(ProductSchema,data.data)
        
        if(result.success){
            return result.output
        }else{
            throw new Error('Hubo un error...')
        }
    } catch (error) {
        console.log(error)
    }
}

export async function updateProduct(data: ProductData, id: Product['id']) {
    try {


         const NumberSchema = pipe(
            string(), // Asume que data.price es string
            transform((input) => Number(input)),
            number()
        )
    //const NumberSchema = coerce(number(), Number)
    //const AvailabilitySchema = coerce(boolean(), Boolean)
    const result = safeParse(ProductSchema,{
        id,
        name: data.name,
        price: parse(NumberSchema,data.price),
        availability: toBoolean(data.availability.toString())

    })


    if(result.success) {
            const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
            //const { data: updatedProduct } =
             await axios.put(url, result.output)
            //return updatedProduct.data // Devuelve el producto actualizado
            // console.log(result)
       // } else {
          //  throw new Error('Datos no válidos')
        }


   
    } catch (error) {
        console.log(error)
    }
}

export async function deleteProduct(id: Product['id']){
    try {
     const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
     await axios.delete(url)
    } catch (error) {
        console.log(error)
    }
}

export async function updateProductAvailability(id:Product['id']) {
    try {
           const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
     await axios.patch(url)
    } catch (error) {
        console.log(error)
    }
}