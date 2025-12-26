import express from "express";
import cors from "cors";
const server=express();
server.use(express.json());
server.use(cors());
const PORT=8030;
const tASKS_ITEMS = ["homework","cricket","market"];
server.get("/",(req,res)=>{
    return res.json({
        success:true,
        message:"Welcome to Api",
    });
    });
server.get("/health",(req,res)=>{
    return res.json({
        success:true,
        message:"Server is healthy",
    });
});
server.get("/todos",(req,res)=>{
    return res.json({
        success:true,
        data:tASKS_ITEMS,
        message: "Items fetched successfully",
    })
});
server.post("/todos",(req,res)=>{
const {todoitem}=req.body;
if(!todoitem){
    return res.json({
success:false,
message:"Items cannot be empty"

    });
}
tASKS_ITEMS.push(todoitem);
return res.json({
    success:true,
    data:todoitem,
    message:"Items added successfully",
});
});

server.delete("/todos",(req,res)=>{
    const {todoitem}=req.body;
    const index=tASKS_ITEMS.indexOf(todoitem);
    if(index==-1){
        return res.json({
            success:false,
            message:"Items not found"
        });
    }
    else{
tASKS_ITEMS.splice(index,1);
return res.json({
    success:true,
    data:todoitem,
    message:"Items deleted successfully"
});
    }

})


server.put("/todos", (req, res) => {
  const { oldtodoitem, newtodoitem } = req.body;

  const index = tASKS_ITEMS.indexOf(oldtodoitem);

  if (index === -1) {
    return res.json({
      success: false,
      message: "Old item not found"
    });
  } else {
    tASKS_ITEMS[index] = newtodoitem;
    return res.json({
      success: true,
      data: newtodoitem,
      message: "Item updated successfully"
    });
  }
});


server.listen(PORT,()=>{
    console.log(`Server is running on :${PORT}`);
})