import React from "react";
import "./Submit.css";
import { useState } from "react";
import Joi from "joi";
import { Link } from "react-router-dom";
import {
  ContactInfo,
  useSendContactMutation,
} from "../../services/contactApi";

function Submit() {
  let [validationError, setValidationError] = useState<any>([]);
  let [apiError, setApiError] = useState("");
  const [sendContact, { isLoading: isCallingApi }] = useSendContactMutation();
  let [user, setUser] = useState<ContactInfo>({
    full_name: "",
    email: "",
    phoneNumber: "",
    message: "",
  });
  function addUser(e: any) {
    let myUser: any = { ...user };
    myUser[e.target.name] = e.target.value;
    setUser(myUser);
  }
  // useEffect(() => {}, [user]);
  const sendUser = async (e: any) => {
    e.preventDefault();

    if (validateUserData()) {
      try {
        const data = await sendContact(user).unwrap();

        if (data.message === "success") {
          setApiError("");
        } else {
          setApiError(data.message);
        }
      } catch (error: any) {
        setApiError(error?.data?.message || "Something went wrong");
      }
    } else {
      setApiError("");
    }
  };
  function validateUserData() {
    const userValidation = Joi.object({
      full_name: Joi.string().min(3).max(20).required(),
      email: Joi.string()
        .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
        .required(),
      phoneNumber: Joi.string(),
      message: Joi.string().min(3).max(20).required(),
    });
    let res = userValidation.validate(user, { abortEarly: false });
    if (res.error) {
      console.log(res.error.details);
      setValidationError(res.error.details);
      setApiError("");
      return false;
    } else {
      return true;
    }
  }
  return (
    <div id="contactUs">
      <div className="submit">
        <div className="submit-text">
          <h2>Let's Start Your learning journy,</h2>
          <h2>Learn with Basant's Tips</h2>
          <p>
            <span>Address:</span> Giza, Egypt <br />
            <span>Phone:</span> +2 01228340873 <br />
            <span>Hours:</span> 9:00 am – 5:00 pm
          </p>
          <div className="submit-icons">
            <Link
              to="https://www.facebook.com/profile.php?id=100083680021059"
              target="_blank"
            >
              <i className="fa-brands fa-facebook-f  fa-3x"></i>
            </Link>

            {/* <i className="fa-brands fa-twitter fa-3x "></i>
            <i className="fa-brands fa-square-instagram px-4 fa-2x"></i> */}
            <Link
              to="https://www.linkedin.com/in/basantmohamed/"
              target="_blank"
            >
              <i className="fa-brands fa-linkedin-in fa-3x"></i>
            </Link>
            <Link
              to="https://www.youtube.com/channel/UCTkMk3dw6uR9Q7HOaT2-rOQ"
              target="_blank"
            >
              <i className="fa-brands fa-youtube fa-3x"></i>
            </Link>
          </div>
        </div>
        <div className="form-container">
          {apiError ? <h2 className="danger alert-danger">{apiError}</h2> : ""}

          <form
            className="submit-form"
            onSubmit={(e) => {
              sendUser(e);
            }}
          >
            <div>
              <input
                placeholder="Name*"
                className="u-border "
                name="full_name"
                type="text"
                onChange={(e) => addUser(e)}
              />
              {validationError
                .filter((fd: any) => fd.path[0] == "full_name")
                .map((error: any, index: any) => (
                  <p key={index} className="alert alert-danger">
                    {error.message}
                  </p>
                ))}
              {validationError.name && <span>{validationError.message}</span>}
            </div>

            <div>
              <input
                placeholder="Email*"
                className="u-border"
                type="email"
                name="email"
                onChange={(e) => addUser(e)}
              />
              {validationError
                .filter((fd: any) => fd.path[0] == "email")
                .map((error: any, index: any) => (
                  <p key={index} className="alert alert-danger">
                    {error.message}
                  </p>
                ))}
            </div>
            <div>
              <input
                placeholder="Phone Number*"
                className="u-border"
                name="phoneNumber"
                onChange={(e) => addUser(e)}
              />
              {validationError
                .filter((fd: any) => fd.path[0] == "phoneNumber")
                .map((error: any, index: any) => (
                  <p key={index} className="alert alert-danger">
                    {error.message}
                  </p>
                ))}
            </div>
            <div>
              <textarea
                placeholder="Message*"
                className=" textarea-name u-border"
                name="message"
                cols={50}
                rows={4}
                onChange={(e) => addUser(e)}
              />
              {validationError
                .filter((fd: any) => fd.path[0] == "message")
                .map((error: any, index: any) => (
                  <p key={index} className="alert alert-danger">
                    {error.message}
                  </p>
                ))}
            </div>

            <div className="u-align-left u-form-group u-form-submit">
              <button type="submit" className="form-btn">
                {isCallingApi === true ? (
                  <i className="fas fa-spinner fa-spin"></i>
                ) : (
                  " Submit"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Submit;
