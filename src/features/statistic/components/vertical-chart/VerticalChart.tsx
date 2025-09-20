import React, { useEffect, useState } from 'react'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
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
            text: 'Chart.js Bar Chart',
        },
    },
};

const VerticalChart = () => {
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
                            label: 'Dislikes',
                            data: res.posts.map((post: any) => post.reactions.dislikes),
                            backgroundColor: 'rgba(255, 99, 132, 0.5)',
                        },
                        {
                            label: 'Likes',
                            data: res.posts.map((post: any) => post.reactions.likes),
                            backgroundColor: 'rgba(53, 162, 235, 0.5)',
                        },
                    ],
                });
            });
    }, []);

    return (
        <Bar options={options} data={data} />
    )
}

export default React.memo(VerticalChart)