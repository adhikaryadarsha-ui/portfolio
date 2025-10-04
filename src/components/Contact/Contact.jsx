import React from 'react'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'
import './Contact.css'

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "ebad3cec-78cd-4d9b-bb96-68f931eacb99");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div>
      <div className="contact">
        <div className="left-contact">
          <h4>Let's talk</h4>
          <p>
            I'm currently avaliable to take on new projects, so feel free to
            send me a message about anything that you want me to work on. You
            can contact anytime.
          </p>
          <ul className="address">
            <li>
              <img src={mail_icon} alt="icon" />
              adhikaryadarsha@gmail.com
            </li>
            <li>
              <img src={location_icon} alt="icon" />
              CA, United States
            </li>
            <li>
              <img src={call_icon} alt="icon" />
              9564790085
            </li>
          </ul>
        </div>
        <div className="right-contact">
          <form onSubmit={onSubmit} class="contact-right">
            <input
              type="hidden"
              name="subject"
              value="New Submission from Portfolio"
            />
            <label for="">Your Name</label>
            <input type="text" placeholder="Enter your name" name="name" />
            <label for="">Your Email</label>
            <input type="email" placeholder="Enter your email" name="email" />
            <label for="">Write your message here</label>
            <textarea
              name="message"
              rows="4"
              placeholder="Enter your message"
            ></textarea>
            <button type="submit" class="contact-submit btn">
              Submit now
            </button>
          </form>
          <span>{result}</span>
        </div>
      </div>
    </div>
  );
}

export default Contact
