import { createAsyncThunk } from "@reduxjs/toolkit";
import { Get } from "../../Service/MasterService";

export const GetImagesData: any = createAsyncThunk<any>("GetImagesData", async (payload: any) => {
    try {
      const res: any = await Get()
      return res?.data;
    } catch (error: any) {
      console.error(error);
    }
  });
  