import React, {useState} from 'react';

export default function Contact(){
  const [form,setForm] = useState({name:'',email:'',phone:'',message:''});
  const [errors,setErrors] = useState({});

  const nameRegex = /^[A-Za-z\s]{2,50}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\d{10,15}$/;
  const messageRegex = /^.{20,500}$/;

  function handleChange(e){ setForm({...form,[e.target.name]: e.target.value}); }

  function validate(){
    const errs = {};
    if(!nameRegex.test(form.name)) errs.name = 'Name must be 2–50 letters.';
    if(!emailRegex.test(form.email)) errs.email = 'Enter a valid email.';
    if(!phoneRegex.test(form.phone)) errs.phone = 'Phone must be 10–15 digits.';
    if(!messageRegex.test(form.message)) errs.message = 'Message must be at least 20 characters.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e){
    e.preventDefault();
    if(validate()){
      alert('Form looks good (data not sent in this demo).');
      setForm({name:'',email:'',phone:'',message:''});
    }
  }

  return (
    <main className="container">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />
        <small className="error">{errors.name}</small>

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        <small className="error">{errors.email}</small>

        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} />
        <small className="error">{errors.phone}</small>

        <label>Message</label>
        <textarea name="message" value={form.message} onChange={handleChange} />
        <small className="error">{errors.message}</small>

        <div className="row">
          <button type="submit">Send</button>
          <button type="button" onClick={()=>{
            if(navigator.geolocation){
              navigator.geolocation.getCurrentPosition(pos=>{
                alert('Your coords: ' + pos.coords.latitude + ', ' + pos.coords.longitude);
              }, err=>alert('Could not get location: '+err.message));
            } else alert('Geolocation not supported.');
          }}>Detect My Location</button>
        </div>
      </form>
    </main>
  )
}