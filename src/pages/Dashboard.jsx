import { RiUserSmileLine, RiShoppingCart2Line, RiMoneyDollarCircleFill, RiFileList2Line } from 'react-icons/ri';
import StatCard from '../components/StatCard';
import ChartBox from '../components/ChartBox';
import OrdersTable from '../components/OrdersTable';
import Activity from '../components/Activity';
import { statCards, chartData, recentOrders, activities } from '../data/dummyData';

const iconMap = {
  Users: RiUserSmileLine,
  Sales: RiShoppingCart2Line,
  Revenue: RiMoneyDollarCircleFill,
  Orders: RiFileList2Line,
};

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <div className="stat-grid">
        {statCards.map((card) => (
          <StatCard key={card.id} {...card} icon={iconMap[card.title]} />
        ))}
      </div>
      <div className="main-grid">
        <ChartBox data={chartData} />
        <OrdersTable orders={recentOrders} />
        <Activity items={activities} />
      </div>
    </div>
  );
};

export default Dashboard;

