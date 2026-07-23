import axios from 'axios'
import CryptoJS from 'crypto-js';
const url="https://localhost:7294/Api/Employee"
const dummyUrl="https://dummyjson.com/products"
// const addurl="https://localhost:7294/register"
const addurl="https://localhost:7112/Api/User"
const loginurl="https://localhost:7112/Api/User/login"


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

export const Adduser=(data:any)=>{
    return axios.post(addurl,data).then((res:any)=>{
        return res; 
    }).catch((error)=>{ 
        console.log("error",error)
    })
}
export const GetAllUsers=()=>{
    return axios.get(addurl).then((res:any)=>{
        console.log("res",res)
        return res;
    }).catch((error)=>{
        console.log("error",error)
    })
}
export const loginUser=(data:any)=>{
    return axios.post(loginurl,data).then((res:any)=>{
        return res; 
    }).catch((error)=>{ 
        console.log("error",error)
    })
}

// Encrypt
export const encrypt = (text: string) => {
  const key = CryptoJS.enc.Utf8.parse("THIS_IS_MY_SUPER_SECRET_KEY_123456789_ABCDEFGH_987654321");
  const inputArray = CryptoJS.enc.Utf8.parse(text);
  const encrypted = CryptoJS.TripleDES.encrypt(inputArray, key, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7,
  });
  return encrypted.toString();
};

export const decrypt = async (encryptedText: string) => {
    const key = CryptoJS.enc.Utf8.parse("THIS_IS_MY_SUPER_SECRET_KEY_123456789_ABCDEFGH_987654321");
    const decrypted = CryptoJS.TripleDES.decrypt(encryptedText, key, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    });
    return decrypted.toString(CryptoJS.enc.Utf8);
  };

