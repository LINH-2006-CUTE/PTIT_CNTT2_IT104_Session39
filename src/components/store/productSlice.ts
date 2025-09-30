import { createSlice} from "@reduxjs/toolkit";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  images: string[];
}

interface ProductState {
  products: Product[];
}

const initialState: ProductState = {
  products: [],
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addProduct: (state, action:any) => {
      state.products.push(action.payload);
    },
    deleteProduct: (state, action:any) => {
      state.products = state.products.filter(p => p.id !== action.payload);
    },
  },
});

export const { addProduct, deleteProduct } = productSlice.actions;
export default productSlice.reducer;
