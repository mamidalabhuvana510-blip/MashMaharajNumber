const express = require("express");
const app = express();
app.use(express.json());
app.post("/MashMaharaj",(req,res)=>
{
	let {a,b,c}=req.body;
	if(a==b && b==c && c==a)
	{
		res.send("MashMaharaj Number");
	}
	else if(a==b && b!=c && c!=a)
	{
		res.send("MashMaharaj Number");
	}
	else if(a!=b && b!=c && c!=a)
	{
		res.send("Not a MashMaharaj Number");
	}
});
app.listen(3000,()=>{
	console.log("Server running on port 3000");
});