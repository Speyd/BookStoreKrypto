import { getBooks } from "./booksloader";

export const getBook = async ({params}) => 
{
    const books = await getBooks();
    return books.find(b => b.id === parseInt(params.id));
};
