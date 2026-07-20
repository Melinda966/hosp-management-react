import React, { useState } from "react";
import {
AppBar,Toolbar,Typography,Button,Container,Grid,Card,CardHeader,CardContent,
TextField,MenuItem,Checkbox,FormControlLabel,Box
} from "@mui/material";

const departments=["Cardiology","Neurology","Pediatrics","Orthopedics","General Medicine"];
const bloodGroups=["A+","A-","B+","B-","AB+","O+","O-"];
const genders=["Male","Female","Other"];

export default function PatientRegistration(){
const initial={fullName:"",age:"",gender:"",bloodGroup:"",phone:"",email:"",address:"",department:"",appointmentDate:"",symptoms:"",report:null,confirm:false};
const [form,setForm]=useState(initial);
const handle=(e)=>{
 const {name,value,type,checked,files}=e.target;
 setForm({...form,[name]:type==="checkbox"?checked:type=="file"?files[0]:value});
};
const submit=(e)=>{e.preventDefault();console.log(form);alert("Registration Submitted");};
return (
<Box sx={{bgcolor:"#f5f7fb",minHeight:"100vh"}}>
<AppBar position="static" sx={{bgcolor:"#D8B4F8",color:"#000"}}>
<Toolbar sx={{justifyContent:"space-between"}}>
<Typography variant="h5" fontWeight="bold">MEDLIFE</Typography>
<Box><Button color="inherit">Home</Button><Button color="inherit">About</Button><Button color="inherit">Contact</Button><Button color="inherit">FAQ</Button></Box>
</Toolbar></AppBar>
<Container sx={{py:5}}>
<Grid container spacing={4} alignItems="center">
<Grid item xs={12} md={5}>
<Box component="img" src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800" sx={{width:"100%",borderRadius:3,boxShadow:5}}/>
</Grid>
<Grid item xs={12} md={7}>
<Card elevation={5}>
<CardHeader title="Patient Registration" sx={{bgcolor:"#D8B4F8",color:"#fff",textAlign:"center"}}/>
<CardContent>
<Box component="form" onSubmit={submit}>
<Grid container spacing={2}>
<Grid item xs={12} md={6}><TextField fullWidth label="Full Name" name="fullName" value={form.fullName} onChange={handle}/></Grid>
<Grid item xs={12} md={6}><TextField fullWidth type="number" label="Age" name="age" value={form.age} onChange={handle}/></Grid>
<Grid item xs={12} md={6}><TextField select fullWidth label="Gender" name="gender" value={form.gender} onChange={handle}>{genders.map(g=><MenuItem key={g} value={g}>{g}</MenuItem>)}</TextField></Grid>
<Grid item xs={12} md={6}><TextField select fullWidth label="Blood Group" name="bloodGroup" value={form.bloodGroup} onChange={handle}>{bloodGroups.map(b=><MenuItem key={b} value={b}>{b}</MenuItem>)}</TextField></Grid>
<Grid item xs={12}><TextField fullWidth label="Phone Number" name="phone" value={form.phone} onChange={handle}/></Grid>
<Grid item xs={12}><TextField fullWidth type="email" label="Email" name="email" value={form.email} onChange={handle}/></Grid>
<Grid item xs={12}><TextField fullWidth multiline rows={3} label="Address" name="address" value={form.address} onChange={handle}/></Grid>
<Grid item xs={12} md={6}><TextField select fullWidth label="Department" name="department" value={form.department} onChange={handle}>{departments.map(d=><MenuItem key={d} value={d}>{d}</MenuItem>)}</TextField></Grid>
<Grid item xs={12} md={6}><TextField fullWidth type="date" name="appointmentDate" value={form.appointmentDate} onChange={handle} InputLabelProps={{shrink:true}} label="Appointment Date"/></Grid>
<Grid item xs={12}><TextField fullWidth multiline rows={3} label="Symptoms" name="symptoms" value={form.symptoms} onChange={handle}/></Grid>
<Grid item xs={12}><Button variant="outlined" component="label">Upload Medical Report<input hidden type="file" name="report" onChange={handle}/></Button>{form.report && <Typography sx={{ml:2,display:"inline"}}>{form.report.name}</Typography>}</Grid>
<Grid item xs={12}><FormControlLabel control={<Checkbox name="confirm" checked={form.confirm} onChange={handle}/>} label="I confirm that the above information is correct."/></Grid>
<Grid item xs={12}><Button type="submit" variant="contained" sx={{mr:2,bgcolor:"#6C63FF"}}>Register</Button><Button type="button" variant="outlined" onClick={()=>setForm(initial)}>Clear Form</Button></Grid>
</Grid>
</Box>
</CardContent></Card></Grid></Grid></Container>
<Box sx={{bgcolor:"#6C757D",color:"#fff",py:3,mt:4,textAlign:"center"}}>
<Typography fontWeight="bold">MEDLIFE Hospital Management System</Typography>
<Typography>Email: info@medlife.com | Phone: +91 9876543210</Typography>
<Typography>© 2026 All Rights Reserved</Typography>
</Box></Box>);
}
