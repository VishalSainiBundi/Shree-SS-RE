// import axios from "axios";

// const getAgentData= async ()=>{
// try{
// const res= await axios.get(`${process.env.NEXT_PUBLIC_APIBASE_URL}user/get`)

// if(res.data.flag === 0 ){
//     const Agent= res.data.user.filter(
//         (a)=>{
//           return  a.type=="Agent"
//         }
//     )
// const property_owner= res.data.user.filter(
//         (a)=>{
//           return  a.type=="Property Owner"
//         }
//     )

//  const Client= res.data.user.filter(
//         (a)=>{
//           return  a.type=="Client"
//         }
//     )

//     return {
//         Agent:Agent,
//         Property_Owner:property_owner,
//         count:Agent.length,
//         user:res.data.user,
//         Client:Client
//     }
// }
// else{
//     return null
// }

// }catch (error){
// console.log(error.message)

// }

// }

// export default getAgentData




import axios from "axios";

const getAgentData = async () => {
  try {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_APIBASE_URL}user/get`
    );

    if (res.data?.flag === 0) {
      const users = res.data.user || [];

      const Agent = users.filter((a) => a.type === "Agent");
      const Property_Owner = users.filter(
        (a) => a.type === "Property Owner"
      );
      const Client = users.filter((a) => a.type === "Client");

      return {
        Agent,
        Property_Owner,
        Client,
        count: Agent.length,
        user: users,
      };
    }

    return {
      Agent: [],
      Property_Owner: [],
      Client: [],
      count: 0,
      user: [],
    };
  } catch (error) {
    return {
      Agent: [],
      Property_Owner: [],
      Client: [],
      count: 0,
      user: [],
    };
  }
};

export default getAgentData;
