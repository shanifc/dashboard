import { RiArrowRightUpLine, RiArrowRightDownLine } from 'react-icons/ri';

const StatCard = ({ title, value, change, trend, icon: Icon }) => {
  const TrendIcon = trend === 'down' ? RiArrowRightDownLine : RiArrowRightUpLine;

  return (
    <div className="stat-card">
      <div className="stat-card__icon">{Icon && <Icon />}</div>
      <div className="stat-card__content">
        <p className="stat-card__title">{title}</p>
        <p className="stat-card__value">{value}</p>
      </div>
      <div className={`stat-card__trend ${trend === 'down' ? 'down' : 'up'}`}>
        <TrendIcon />
        <span>{change}</span>
      </div>
    </div>
  );
};

export default StatCard;

