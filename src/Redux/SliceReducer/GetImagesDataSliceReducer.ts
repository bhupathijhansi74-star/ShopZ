
import { createSlice } from "@reduxjs/toolkit";
import {GetImagesData} from "../Action/GetImagesDataAction";


const initialState = {
    isLoading: false,
    data: null,
    isError: false
  }
  export const GetImgDataSliceReducer = createSlice({
    name: 'Images_data',
    initialState,
    reducers: {},
    extraReducers: ((builder: any) => {
      builder.addCase(GetImagesData.pending, (state: any, action: any) => {
        state.isLoading = true;
      });
      builder.addCase(GetImagesData.fulfilled, (state: any, action: any) => {
        state.isLoading = false;
        state.data = action?.payload;

      });
      builder.addCase(GetImagesData.rejected, (state: any, action: any) => {
        state.isLoading = false;
        state.isError = true;
      });
    }),
  });

  export default GetImgDataSliceReducer.reducer;
  
