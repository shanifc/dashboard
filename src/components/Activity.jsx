const Activity = ({ items }) => {
  return (
    <div className="activity-card">
      <div className="card-header">
        <p>Activity</p>
        <button type="button">View timeline</button>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <div className="dot" />
            <div>
              <p>{item.text}</p>
              <span>{item.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Activity;

