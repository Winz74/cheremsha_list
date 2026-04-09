import React from 'react'
import { useParams } from 'react-router-dom'

import { List } from './List'

export const PathList: React.FC = () => {
    const { place } = useParams<{ place?: string }>()
    return <List place={place} />
}
