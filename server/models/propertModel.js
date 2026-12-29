const mongoose = require('mongoose')

const PropertySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    state:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true
    },
    
    
    type:{
        type:String,
        // required:true,
    
    },

    propertyType :{
        type:String,
        // required:true,
    
    },

    location:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
    agent:{
        type:String,
    },
    area:{
        type:Number,
    },
    owner:{
        type:String,
        required:true
    },
    owner_email:{
        type:String,
        trim:true,
        lowercase:true,
        default:""
    },
    status:{
        type:Boolean,
        default:true
    },

    is_top:{
        type:Boolean,
        default:false
    },

    other_image:{
        type:[String],
        default:[]
    },
    other_image_public_ids:{
      type:[String],
      default:[]
    },
    front_image:{
        type:String,
    },
    front_image_public_id:{
      type:String,
      default:""
    },
    property_video:{
      type:String,
      default:""
    },
    property_video_public_id:{
      type:String,
      default:""
    },
    description:{
        type:String,
        
    
    },
    bad:{
        type:Number,
        
    
    },bath:{
        type:Number,
        
    
    },
    

},
{
timestamps:true
}
);

const Propertymodel= mongoose.model("property",PropertySchema)
module.exports =Propertymodel
