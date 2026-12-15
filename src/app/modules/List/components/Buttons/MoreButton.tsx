import { Button } from '@mui/material'
import React from 'react'

export const MoreButton: React.FC<{
    color: 'success' | 'inherit' | 'primary' | 'secondary' | 'error' | 'info' | 'warning'
    isOpen: boolean
    label: string
    onClick: () => void
}> = ({ color, label, isOpen, onClick }) => {
    return (
        <Button
            fullWidth
            color={color}
            variant={isOpen ? 'contained' : 'outlined'}
            sx={{
                height: '64px',
            }}
            onClick={onClick}
        >
            {isOpen ? 'назад' : label}
        </Button>
    )
}
