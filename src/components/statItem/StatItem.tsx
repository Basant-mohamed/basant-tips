import React from 'react'
import '../../App.css';
import styles from './StatItem.module.css';
import { Statistic } from '../../models/statistic';
import useCounter from '../../hooks/use-counter';


interface Props {
  stat: Statistic
}

const StatItem = ({ stat }: Props) => {
  const counter = useCounter(stat.value);


  return (
    <div className="col-md-6 col-lg-3 mt-5">
      <div className={`${styles['stat-card']} py-5`}>
        <div className="text-center d-flex flex-column jusify-content-center align-items-center">
          <div className={`${styles['stat-value']} mt-3 bg-orange`}>
            {counter}
          </div>
          <h2 className={`${styles['stat-name']} text-white text-uppercase`}>{stat.name}</h2>
        </div>

      </div>
    </div>
  )
}

export default StatItem;