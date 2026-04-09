import React, { useMemo } from 'react'

import { List } from './List'

export const MainList: React.FC = () => {
    const place = useMemo(() => {
        const { hostname } = location
        const path = hostname.split('.')[0]
        return path
    }, [])
    return <List place={place} />
}
