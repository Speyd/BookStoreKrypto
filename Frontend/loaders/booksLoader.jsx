import axios from "axios";
import { BOOKS } from "../api";

export const getBooks = async () => 
{
    const response = await axios.get(BOOKS);
    return response.data;
};
