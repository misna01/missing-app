import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../auth/AuthContext";
import AdminLayout from "../../components/AdminLayout";

const ManageUsers = () => {

const [users,setUsers] = useState([]);
const [loading,setLoading] = useState(true);

const {token} = useContext(AuthContext);


const fetchUsers = async()=>{

try{

setLoading(true);

const res = await axios.get(
"http://localhost:5000/api/users/users",
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

setUsers(res.data.users || []);

}catch(err){

console.log(err);

}finally{

setLoading(false);

}

};



const approveUser = async(id)=>{

try{

await axios.put(
`http://localhost:5000/api/users/approve/${id}`,
{},
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

fetchUsers();

}catch(err){
console.log(err);
}

};



const rejectUser = async(id)=>{

if(!window.confirm("Reject this user?")) return;

try{

await axios.delete(
`http://localhost:5000/api/users/reject/${id}`,
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

fetchUsers();

}catch(err){
console.log(err);
}

};



const suspendUser = async(id)=>{

try{

await axios.put(
`http://localhost:5000/api/users/suspend/${id}`,
{},
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

fetchUsers();

}catch(err){
console.log(err);
}

};



useEffect(()=>{

if(token) fetchUsers();

},[token]);


return(

<AdminLayout>

<div className="flex justify-between mb-6">

<h1 className="text-2xl font-bold">
User Management
</h1>

<p className="text-sm text-gray-500">
{users.length} Users
</p>

</div>


<div className="bg-white rounded-xl shadow">

{loading ?

<div className="p-10 text-center">
Loading users...
</div>

:

<table className="w-full">

<thead className="bg-slate-900 text-white">

<tr>

<th className="p-4">User</th>

<th className="p-4">Role</th>

<th className="p-4">Status</th>

<th className="p-4 text-right">Actions</th>

</tr>

</thead>


<tbody>

{users.map(user=>(

<tr key={user._id} className="border-b">

<td className="p-4">

<p className="font-semibold">
{user.name}
</p>

<p className="text-xs text-gray-500">
{user.email}
</p>

</td>


<td className="p-4">

{user.role}

</td>


<td className="p-4">

{user.status === "approved" &&
<span className="text-green-600">Approved</span>}

{user.status === "pending" &&
<span className="text-yellow-600">Pending</span>}

{user.status === "suspended" &&
<span className="text-red-600">Suspended</span>}

</td>


<td className="p-4 text-right space-x-2">

{user.status === "pending" &&

<button
onClick={()=>approveUser(user._id)}
className="bg-green-500 text-white px-3 py-1 rounded text-xs"
>
Approve
</button>

}


<button
onClick={()=>rejectUser(user._id)}
className="bg-red-500 text-white px-3 py-1 rounded text-xs"
>
Reject
</button>


{user.status !== "suspended" &&

<button
onClick={()=>suspendUser(user._id)}
className="bg-yellow-500 text-white px-3 py-1 rounded text-xs"
>
Suspend
</button>

}

</td>

</tr>

))}

</tbody>

</table>

}

</div>

</AdminLayout>

);

};

export default ManageUsers;