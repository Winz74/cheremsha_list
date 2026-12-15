import { AccessTime as AccessTimeIcon } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { Box } from '@mui/material'
import React, { useEffect, useMemo, useState } from 'react'
import { EStatus } from 'types'
import { IReservation, IReservationStatus } from 'types/ITable'

import { AddButton } from '../Buttons/AddButton'
import { MoreButton } from '../Buttons/MoreButton'
import { AddTimeControl } from './AddTimeControl'
import { EditButton } from './EditButton'
import { ResetButton } from './ResetButton'

interface Props {
    reservation: IReservation
    status: EStatus
    handleStatus: (status: IReservationStatus) => void
}

export const ActiveControl: React.FC<Props> = ({ reservation, status, handleStatus }) => {
    const isDemo = process.env.REACT_APP_PROJECT_TYPE === 'demo'
    const [isTimeEdit, setTimeEdit] = useState(false)
    const [isShowMore, setShowMore] = useState(false)

    const hasExpress = useMemo(() => {
        return reservation.items.findIndex((i) => i.position === 'express') !== -1
    }, [reservation])

    const hasHookah = useMemo(() => {
        return (
            reservation.items.findIndex(
                (i) => i.position === 'author' || i.position === 'double' || i.position === 'hookah'
            ) !== -1
        )
    }, [reservation])

    const toggleMore = () => {
        setShowMore((value) => !value)
    }

    useEffect(() => {
        setTimeEdit(false)
    }, [reservation])

    return (
        <>
            {!isTimeEdit && (
                <>
                    {isShowMore && (
                        <Box
                            sx={{
                                display: 'grid',
                                gap: 1,
                                gridTemplateColumns: '5fr 7fr',
                            }}
                        >
                            <AddButton
                                disabled={isDemo || hasExpress}
                                color="primary"
                                label="+ Парфюм"
                                position="perfume"
                            />
                            <AddButton disabled={isDemo} color="inherit" label="+ Сигара" position="cigar" />
                        </Box>
                    )}
                    <Box
                        sx={{
                            display: 'grid',
                            gap: 1,
                            gridTemplateColumns: '1fr 1fr',
                        }}
                    >
                        {!isShowMore && (
                            <>
                                <AddButton
                                    disabled={isDemo || hasHookah}
                                    color="info"
                                    label="+ Экспресс"
                                    position="express"
                                />
                                <AddButton
                                    disabled={isDemo || hasExpress}
                                    color="primary"
                                    label="+ Два сразу"
                                    position="double"
                                />
                            </>
                        )}
                        {isShowMore && (
                            <>
                                <AddButton
                                    disabled={isDemo || hasExpress}
                                    color="success"
                                    label="+ Авторский"
                                    position="author"
                                />
                                <AddButton disabled={isDemo} color="info" label="+ Церемония" position="tea" />
                            </>
                        )}
                    </Box>

                    <Box
                        sx={{
                            display: 'grid',
                            gap: 1,
                            gridTemplateColumns: !isShowMore ? '7fr 5fr' : '1fr',
                        }}
                    >
                        {!isShowMore && (
                            <AddButton
                                disabled={isDemo || hasExpress}
                                color="success"
                                label="+ Кальян"
                                position="hookah"
                            />
                        )}
                        <MoreButton isOpen={isShowMore} color="warning" label="Еще" onClick={toggleMore} />
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            gap: 1,
                        }}
                    >
                        <LoadingButton
                            loading={status === EStatus.PENDING}
                            fullWidth
                            color="error"
                            variant="contained"
                            sx={{
                                height: '64px',
                            }}
                            onClick={() => handleStatus('close')}
                        >
                            Закрыть бронь
                        </LoadingButton>

                        <LoadingButton
                            loading={status === EStatus.PENDING}
                            color="success"
                            variant="contained"
                            sx={{
                                height: '64px',
                            }}
                            onClick={() => setTimeEdit(true)}
                        >
                            <AccessTimeIcon />
                        </LoadingButton>

                        <EditButton reservation={reservation} status={status} />

                        <ResetButton reservation={reservation} status={status} />
                    </Box>
                </>
            )}
            {isTimeEdit && (
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1,
                    }}
                >
                    <AddTimeControl reservation={reservation} />

                    <LoadingButton
                        loading={status === EStatus.PENDING}
                        fullWidth
                        color="warning"
                        variant="contained"
                        sx={{
                            height: '64px',
                        }}
                        onClick={() => setTimeEdit(false)}
                    >
                        Назад
                    </LoadingButton>
                </Box>
            )}
        </>
    )
}
