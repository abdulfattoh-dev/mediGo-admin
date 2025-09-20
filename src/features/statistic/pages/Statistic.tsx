import { memo } from "react";
import VerticalChart from "../components/vertical-chart/VerticalChart";
import AreaChart from "../components/area-chart/AreaChart";
import DoughnutChart from "../components/doughnut-chart/DoughnutChart";

const Statistic = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex">
        <div className="w-[50%]">
          <VerticalChart />
        </div>
        <div className="w-[50%]">
          <AreaChart />
        </div>
      </div>
      <div className="flex justify-center">
        <div className="w-[458px]">
          <DoughnutChart />
        </div>
      </div>
    </div>
  );
};

export default memo(Statistic);
