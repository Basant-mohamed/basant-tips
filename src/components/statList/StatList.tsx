import React from "react";
import "../../App.css";
import styles from "./StatList.module.css";

import StatItem from "../statItem/StatItem";
import { Statistic } from "../../models/statistic";

interface Props {
  statistics: Statistic[];
}

export const StatList = ({ statistics }: Props) => {
  return (
    <div className={styles["stat-bg"]}>
      <div className={styles["overlay"]}>
        <div className="container py-5">
          <div className={styles.pBottom}>
            {statistics.map((stat) => (
              <StatItem key={stat.id} stat={stat} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatList;
