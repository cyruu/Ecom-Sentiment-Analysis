"use server"

import mongoose from "mongoose"

// import Products from "../model/ProductModels"

export default async function searchResult(str: string) {
    await mongoose.connect("mongodb://127.0.0.1:27017/nextProducts",{
        // useNewUrlParser: true,
        // useUnifiedTopology: true Not needed as it is already default
    })
    let searchQuery=`${str}`
}