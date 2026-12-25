const express=require("express")
const { requireClientSession } = require("../helper/adminSession")

const {status, getUser, login, verifyAdminLogin, requestPasswordReset, resetPassword, register,changePassword, userdelete,addAddress,updateAddress,deleteAddress, edituser, verify, resendOtp, visit_user, getAgentVisits, send_contact_email}=require("../controllers/userController");


const UserRouter= express.Router();

UserRouter.post("/login",login)
UserRouter.post("/admin-login/verify", verifyAdminLogin)
UserRouter.post("/forgot-password", requestPasswordReset)
UserRouter.post("/reset-password", resetPassword)

UserRouter.get("/get",getUser)

UserRouter.post("/register",register)
UserRouter.post("/edituser/:id",edituser)
UserRouter.post("/verify",verify)
UserRouter.post("/resend-otp",resendOtp)
UserRouter.post("/bookvisit",visit_user)
UserRouter.get("/agent-visits/:email", getAgentVisits)
UserRouter.post("/send-email", requireClientSession, send_contact_email)

UserRouter.patch("/status/:id",status)


UserRouter.put("/change_password",changePassword)

UserRouter.delete("/delete/:_id",userdelete)

UserRouter.patch("/add_address/:_id",addAddress)

UserRouter.patch("/update_address/:_id",updateAddress)

UserRouter.patch("/delete_address/:_id",deleteAddress)




module.exports=UserRouter