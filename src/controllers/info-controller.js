import { StatusCodes } from "http-status-codes";

function info(req,res){
    return res.status(StatusCodes.OK).json({
        success: true, 
        message: "API is working fine",
    }); 
}

export default info;