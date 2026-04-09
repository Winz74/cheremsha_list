import { Game } from 'app/modules/Layout/templates/Game'
import { MainList } from 'app/modules/List/templates/MainList'
import { PathList } from 'app/modules/List/templates/PathList'
import React from 'react'
import { Route, Routes } from 'react-router-dom'

import { AuthPages } from './AuthPages'

export const Pages: React.FC = () => (
    <Routes>
        <Route path="/auth/*" element={<AuthPages />} />

        <Route
            path={'/list'}
            element={
                <Game>
                    <PathList />
                </Game>
            }
        />
        <Route
            path={'/list/:place'}
            element={
                <Game>
                    <PathList />
                </Game>
            }
        />
        <Route
            path={'/'}
            element={
                <Game>
                    <MainList />
                </Game>
            }
        />
    </Routes>
)
