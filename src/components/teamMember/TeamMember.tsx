import React from "react";
import "../../App.css";
import { TeamMember as Member } from "../../models/teamMember";
import "./TeamMember.css";
interface Props {
  member: Member;
}

const TeamMember = ({ member }: Props) => {
  return (
    <div className="text-center">
      <div className="custom-card pt-5">
        <div className="image-box p-5">
          <div
            className="member-image-box"
            style={{ backgroundImage: `url(${member.imageUrl})` }}
          ></div>
        </div>
        <div className="p-5 pl-5">
          <h2 className="member-name fs-1 fw-200">{member.name}</h2>
          <p className="fs-4 fst-italic">{member.summary}</p>
          <div className="">
            <p className="d-block mt-4 text-dark  fs-4 algin-item-left fw-bold">
              {member.job}
            </p>
          </div>
          <div className="fontawesome-icons d-flex justify-content-center align-items-center mt-5 gap-10px">
            <a href="https://www.facebook.com/profile.php?id=100083680021059">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href=" https://www.instagram.com/basantmtips/">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="https://www.linkedin.com/in/basantmohamed/">
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a href="https://www.tiktok.com/@basantstips">
              <i className="fa-brands fa-tiktok"></i>
            </a>
            <a href="https://www.youtube.com/@bassantstips397">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamMember;
