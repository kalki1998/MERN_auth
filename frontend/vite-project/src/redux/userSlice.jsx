import {createSlice} from '@reduxjs/toolkit'
const userData=createSlice({
  name:"userData",
  initialState:{
    userInfo:null
  },
  reducers:{
    showData:(state,action)=>{
      console.log(action,"payload");
      state.userInfo=action.payload
    },
  }
})

export const {showData,DeleteData}=userData.actions
export default userData.reducer