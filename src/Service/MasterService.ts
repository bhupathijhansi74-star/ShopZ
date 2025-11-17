import axios from 'axios'
const url="https://localhost:7294/Api/Employee"
const dummyUrl="https://dummyjson.com/products"


// export const GetAllEmployees=()=>{
//     return axios.get(url).then((res:any)=>{
//         return res;
//     }).catch((error)=>{
//         console.error("error",error)
//     })
// }
export const Get: any = async (endpoint: any) => {
  const res = await axios.get(url + endpoint);
  return res;
};
export const GetById=(id:any)=>{
    return axios.get(url).then((res:any)=>{
        return res;
    })
}
export const GetAllImages=()=>{
    return axios.get(dummyUrl).then((res:any)=>{
        console.log("res",res)
        return res;
    }).catch((error)=>{
        console.log("error",error)
    })
}
