import { createBrowserRouter } from "react-router";

import { DriftPage } from "./Components/DriftPage";
import { ForzaPage } from "./Components/ForzaPage";
import { HomePage } from "./Components/HomePage";
import { TimeAttackPage } from "./Components/TimeAttackPage";

import { MainTemplate } from "./Components/MainTemplate";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainTemplate />,
        children: [
            {
                index: true, 
                element: <HomePage />,
            },
            {
                path: 'drift',
                element: <DriftPage />,
            },
            {
                path: 'forza',
                element: <ForzaPage />,
            },
            {
                path: 'timeattack',
                element: <TimeAttackPage/>,
            },
        ]
    }
])