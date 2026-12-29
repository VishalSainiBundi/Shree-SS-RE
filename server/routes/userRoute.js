const express=require("express")
const { requireAdmin, requireClientSession, optionalClientSession, requireAuthenticatedUser, optionalAdmin } = require("../helper/adminSession")
const enquiryRateLimit = require("../middelwear/enquiryRateLimit")

const {status, getUser, getUserAll, getAuthenticatedProfile, login, verifyAdminLogin, requestPasswordReset, resetPassword, register,changePassword, userdelete,addAddress,updateAddress,deleteAddress, edituser, verify, resendOtp, visit_user, getAgentVisits, getOwnerVisits, send_contact_email}=require("../controllers/userController");


const UserRouter= express.Router();

UserRouter.post("/login",login)
UserRouter.post("/admin-login/verify", verifyAdminLogin)
UserRouter.post("/forgot-password", requestPasswordReset)
UserRouter.post("/reset-password", resetPassword)

UserRouter.get("/get",getUser)
UserRouter.get("/profile/:email",requireAuthenticatedUser,getAuthenticatedProfile)

UserRouter.get("/getall",requireAdmin,getUserAll)

UserRouter.post("/register",register)
UserRouter.post("/edituser/:id",optionalAdmin,edituser)
UserRouter.post("/verify",verify)
UserRouter.post("/resend-otp",resendOtp)
UserRouter.post("/bookvisit", optionalClientSession, visit_user)
UserRouter.get("/agent-visits/:email", requireAuthenticatedUser, getAgentVisits)
UserRouter.get("/owner-visits/:email", requireAuthenticatedUser, getOwnerVisits)
UserRouter.post("/send-email", enquiryRateLimit, optionalClientSession, send_contact_email)

UserRouter.patch("/status/:id",requireAdmin,status)


UserRouter.put("/change_password",changePassword)

UserRouter.delete("/delete/:_id",requireAdmin,userdelete)

UserRouter.patch("/add_address/:_id",addAddress)

UserRouter.patch("/update_address/:_id",updateAddress)

UserRouter.patch("/delete_address/:_id",deleteAddress)




module.exports=UserRouter
