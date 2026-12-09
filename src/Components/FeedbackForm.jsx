import React, { useState } from 'react';
import './FeedbackForm.css'; // Import CSS for styling

const FeedbackForm = () => {
    const [formdata, setFormData] = useState({
        name: '',
        email: '',
        feedback: ''
    });
    const handleChange = (event) => {
        const { name, value} = event.target;
        setFormData({
            ...formdata,
            [name]: value
        })};
    const handleSubmit = (event) => {
        event.preventDefault();
        const confirmationMessage = `
        Name: ${formdata.name}
        Email: ${formdata.email}
        Feedback: ${formdata.feedback}
        `
        const isConfirmed = window.confirm(`Please confirm your information: \n\n${confirmationMessage}`);
        if (isConfirmed) {
            console.log('反馈提交', formdata);
            setFormData({
                name: '',
                email: '',
                feedback: ''
            });
            alert(`Thanks for your precious feedback!`);
        };
        
    }
  return (
    <>
    <nav>
    Tell Us What You Think
    </nav>
      <form onSubmit={handleSubmit} className="feedback-form">
        <h2>We'd Love to Hear From You!</h2>
        <p>Please share your feedback with us.</p>
        <input
        type='text'
        name='name'
        placeholder='Enter your name'
        onChange={handleChange}
        />
        <input
        type='email'
        name='email'
        placeholder='Enter your email'
        onChange={handleChange}
        />
        <textarea
        name='feedback'
        placeholder='Your feedback'
        onChange={handleChange}
        />
        <button type='submit'>Submit</button>
      </form>
    </>
  )
};

export default FeedbackForm;
