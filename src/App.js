import React, { useState } from 'react';

// Initialize the data required for the table
const initialData = [
    { id: 1, date: "2022-09-01", views: 100, article: "Article 1" },
    { id: 2, date: "2023-09-01", views: 100, article: "Article 1" },
    { id: 3, date: "2023-09-02", views: 150, article: "Article 2" },
    { id: 4, date: "2023-09-02", views: 120, article: "Article 3" },
    { id: 5, date: "2020-09-03", views: 200, article: "Article 4" }
];

/**
 * Main component to display and sort the articles table.
 * It manages the current state of the data and handles sorting based on user input.
 */
const XTable = () => {
    // State to hold the data currently displayed in the table
    const [tableData, setTableData] = useState(initialData);

    /**
     * Sorting logic for 'Sort by Date':
     * 1. Primary: Date (Latest first - DESC)
     * 2. Secondary: Views (Highest first - DESC)
     */
    const sortByDate = () => {
        const sortedData = [...tableData].sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);

            // Primary Sort: Date (Latest first: B - A)
            // If dates are different, sort by date
            if (dateA.getTime() !== dateB.getTime()) {
                return dateB.getTime() - dateA.getTime();
            }

            // Secondary Sort: Views (Highest first: B - A)
            // If dates are the same, sort by views
            return b.views - a.views;
        });

        setTableData(sortedData);
    };

    /**
     * Sorting logic for 'Sort by Views':
     * 1. Primary: Views (Highest first - DESC)
     * 2. Secondary: Date (Latest first - DESC)
     */
    const sortByViews = () => {
        const sortedData = [...tableData].sort((a, b) => {
            // Primary Sort: Views (Highest first: B - A)
            // If views are different, sort by views
            if (a.views !== b.views) {
                return b.views - a.views;
            }

            // Secondary Sort: Date (Latest first: B - A)
            // If views are the same, sort by date
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            return dateB.getTime() - dateA.getTime();
        });

        setTableData(sortedData);
    };

    return (
        <div>
            <div>
                {/* Required Heading */}
                <h1>
                    Date and Views Table
                </h1>

                {/* Sorting Buttons */}
                <div>
                    <button
                        onClick={sortByDate}
                    >
                        Sort by Date
                    </button>
                    <button
                        onClick={sortByViews}
                    >
                        Sort by Views
                    </button>
                </div>

                {/* The Table */}
                <div>
                    <table>
                        <thead>
                            <tr>
                                <th
                                    scope="col"
                                >
                                    Date
                                </th>
                                <th
                                    scope="col"
                                >
                                    Views
                                </th>
                                <th
                                    scope="col"
                                >
                                    Article
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {tableData.map((item) => (
                                <tr key={item.id}>
                                    <td>
                                        {item.date}
                                    </td>
                                    <td>
                                        {item.views}
                                    </td>
                                    <td>
                                        {item.article}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Initial Data State Note */}
                <div>
                    <p>
                        Note: The table is initially rendered with the provided data in its original order. Click the buttons to sort the data according to the specified rules.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default XTable;
