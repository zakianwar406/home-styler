import React, {useState} from 'react';

export default function Feedback(){
  const [form,setForm] = useState({name:'',email:'',message:''});
  const [errors,setErrors] = useState({});

  const nameRegex = /^[A-Za-z\s]{2,50}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const messageRegex = /^.{20,500}$/;

  function handleChange(e){ setForm({...form,[e.target.name]: e.target.value}); }
  function validate(){
    const errs = {};
    if(!nameRegex.test(form.name)) errs.name = 'Name must be 2–50 letters.';
    if(!emailRegex.test(form.email)) errs.email = 'Enter a valid email.';
    if(!messageRegex.test(form.message)) errs.message = 'Message must be at least 20 characters.';
    setErrors(errs);
    return Object.keys(errs).length===0;
  }
  function handleSubmit(e){
    e.preventDefault();
    if(validate()){
      alert('Thanks for the feedback! (Not saved in demo)');
      setForm({name:'',email:'',message:''});
    }
  }
  return (
    <main className="container">
      <h2>Feedback</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />
        <small className="error">{errors.name}</small>

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        <small className="error">{errors.email}</small>

        <label>Feedback</label>
        <textarea name="message" value={form.message} onChange={handleChange} />
        <small className="error">{errors.message}</small>

        <button type="submit">Submit Feedback</button>
      </form>
    </main>
  )
}