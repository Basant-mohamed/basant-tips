import React from "react";
import "../../App.css";
import { TeamMember as Member } from "../../models/teamMember";
import TeamMember from "../teamMember/TeamMember";
import styles from "./OurTeam.module.css";

interface Props {
  teamMembers: Member[];
}

const OurTeam = ({ teamMembers }: Props) => {
  return (
    <div id="whoAmI">
      <div className="main-grey-bg">
        <div className="container py-5">
          <h1 className="text-center main-orange custom-h1">Who Am I ?</h1>
          <div className={styles.outerContainer}>
            {teamMembers.map((member) => (
              <TeamMember key={member.id} member={member} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurTeam;
