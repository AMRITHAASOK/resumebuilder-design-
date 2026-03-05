import { serverURL } from "./serverUrl";
import { commonAPI } from "./commonAPI";

//API CALL FUNCTIONS

//1 . Add resume = > POST 
export const addResumeAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/resumes`,reqBody)
}

