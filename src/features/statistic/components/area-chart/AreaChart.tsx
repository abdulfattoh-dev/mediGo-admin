import React, { useEffect, useState } from 'react'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
);

export const options = {
    responsive: true,
    plugins: {
        legend: {
            position: 'top' as const,
        },
        title: {
            display: true,
            text: 'Chart.js Line Chart',
        },
    },
};

const AreaChart = () => {
    const [data, setData] = useState<any>({ labels: [], datasets: [] })

    useEffect(() => {
        fetch("https://dummyjson.com/posts?limit=10")
            .then((res) => res.json())
            .then((res) => {
                console.log(res.posts);

                const labels = res.posts.map((post: any) => post.title);

                setData({
                    labels,
                    datasets: [
                        {
                            fill: true,
                            label: 'Views',
                            data: res.posts.map((post: any) => post.views),
                            borderColor: 'rgb(53, 162, 235)',
                            backgroundColor: 'rgba(53, 162, 235, 0.5)',
                        },
                    ],
                });
            });
    }, []);

    return (
        <Line options={options} data={data} />
    )
}

export default React.memo(AreaChart)