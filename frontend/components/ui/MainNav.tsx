import { CategoriesResponseSchema } from "@/src/schemas";
import MainNavClient from "./MainNavClient";

async function getCategories() {
    const url = `${process.env.API_URL}/categories`
    const req = await fetch(url)
    const json = await req.json()
    const categories = CategoriesResponseSchema.parse(json)
    return categories
}

export default async function MainNav() {
    const categories = await getCategories()
    return <MainNavClient categories={categories} />
}