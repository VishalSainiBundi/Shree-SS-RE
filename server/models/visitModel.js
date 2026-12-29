const mongoose= require('mongoose')

const visitSchema= new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,

        },
         email:{
           type: String,
      required: true,
      
      trim: true,
            
        },

owner_email:{
 type: String,
      default: "",
      
      trim: true,
            
},

agent_email:{
     type: String,
      default: "",
      
      trim: true,
            
},

        visitDate:{
            type:Date,
            required:true
        },

        bookingId:{
            type:String,
            unique:true,
            sparse:true
        },

        agentName:{
            type:String,
            default:""
        },

        propertyType:{
            type:String,
            default:""
        },
        state: {
      type: String,
      default: "",
    },

    city:{
        type:String,
        default:""
    },

    location: {
      type: String,
      default: "",
    },
    propertyName: { type: String, default: "" },
    contact:{
        type:String,
        default:"",
    },
    createdAt: {
    type: Date,
    default: Date.now,
  },

    }
)

// Remove each visit 24 hours after its scheduled visit time.
visitSchema.index({ visitDate: 1 }, { expireAfterSeconds: 86400 });

const VistModel= mongoose.model("visit",visitSchema)
module.exports= VistModel
